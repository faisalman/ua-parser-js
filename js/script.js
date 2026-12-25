import { UAParser } from '../src/main/ua-parser.mjs';
import { CLIs, Crawlers, Emails, ExtraDevices, Fetchers, Libraries, InApps, Vehicles } from '../src/extensions/ua-parser-extensions.mjs';
import { isBot, isAICrawler } from '../src/bot-detection/bot-detection.mjs';
import { isChromeFamily } from '../src/browser-detection/browser-detection.mjs';

$(document)
  .ready(function() {

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var FADE_OUT_MS = reduceMotion ? 0 : 220;
    var IMAGE_WAIT_MS = 700;
    var renderToken = 0;
    var $demoResult = $('#demo-result');
    var $uaInput = $('#ua-txt');
    var $uaConsole = $uaInput.closest('.demo-console');
    var lastUA = '';

    var autosizeUA = function () {
        var el = $uaInput.get(0);
        if (!el) return;
        // Measure natural content height without the flex stretch from the neighbouring window
        el.style.flexGrow = '0';
        el.style.height = 'auto';
        el.style.height = el.scrollHeight + 'px';
        el.style.flexGrow = '';
    };

    var syncDirty = function () {
        $uaConsole.toggleClass('is-dirty', $uaInput.val().trim() !== lastUA);
    };

    $demoResult.find('.demo-tile').each(function (i) {
        this.style.setProperty('--i', i);
    });

    var valueLabel = function (color, icon, text) {
        var $label = $('<span class="ui basic label">').addClass(color);
        if (icon) {
            $label.append($('<i class="icon">').addClass(icon));
        }
        return $label.append(document.createTextNode(text));
    };

    var setValue = function (id, main, detail) {
        var $el = $(id).empty();
        if (!main) {
            $el.append(valueLabel('grey', 'question circle outline', 'Not detected'));
            return;
        }
        var $label = valueLabel('violet', null, main);
        if (detail !== undefined && detail !== '') {
            $label.append($('<span class="detail">').text(detail));
        }
        $el.append($label);
    };

    var setFlag = function (id, flag) {
        $(id).empty().append(flag
            ? valueLabel('green', 'check circle', 'Yes')
            : valueLabel('grey', 'times circle outline', 'No'));
    };

    var loadImage = function (id, dir, name) {
        var fallback = 'images/' + dir + '/default.png';
        var src = name ? 'images/' + dir + '/' + name.toLowerCase() + '.png' : fallback;
        return new Promise(function (resolve) {
            var img = new Image();
            img.onload = function () { resolve(src); };
            img.onerror = function () { resolve(fallback); };
            img.src = src;
        }).then(function (finalSrc) {
            $(id).attr('src', finalSrc);
        });
    };

    var wait = function (ms) {
        return new Promise(function (resolve) { setTimeout(resolve, ms); });
    };

    var renderResult = function (result) {
        var browser = result.browser, engine = result.engine, os = result.os,
            cpu = result.cpu, device = result.device;
        setValue('#browser-txt', browser.name, browser.version);
        setValue('#engine-txt', engine.name, engine.version);
        setValue('#os-txt', os.name, os.version);
        setValue('#cpu-txt', cpu.architecture);
        setValue('#type-txt', device.type);
        setValue('#device-txt', device.vendor || device.model, device.vendor && device.model);
        setValue('#category-txt', browser.type || (engine.name && 'browser'));
        setFlag('#ischrome-txt', isChromeFamily(result));
        setFlag('#isbot-txt', isBot(result));
        setFlag('#isaibot-txt', isAICrawler(result));

        return Promise.all([
            loadImage('#browser-img', 'browsers', browser.name),
            loadImage('#os-img', 'os', os.name),
            loadImage('#cpu-img', 'cpu', cpu.architecture),
            loadImage('#type-img', 'types', device.type),
            loadImage('#device-img', 'companies', device.vendor)
        ]);
    };

    var highlight = function (el) {
        if (window.hljs && el) {
            el.removeAttribute('data-highlighted');
            hljs.highlightElement(el);
        }
    };

    var updateDemo = function (result) {
        if(!result) return;
        var token = ++renderToken;
        var json = JSON.stringify(result, null, '  ');

        // Don't fade the editor out when it already shows the submitted UA
        var $demoFades = $('#ua-result-wrap');
        if ($uaInput.val().trim() !== result.ua) {
            $demoFades = $demoFades.add($uaInput);
        }
        lastUA = result.ua;
        syncDirty();

        $demoResult.addClass('is-updating');
        $demoFades.addClass('is-updating');

        wait(FADE_OUT_MS).then(function () {
            if (token !== renderToken) return;
            if ($uaInput.val().trim() !== result.ua) {
                $uaInput.val(result.ua);
            }
            autosizeUA();
            syncDirty();
            highlight($('#ua-result').text(json).get(0));
            $('#ua-result-wrap').scrollTop(0);
            return Promise.race([renderResult(result), wait(IMAGE_WAIT_MS)]);
        }).then(function () {
            if (token !== renderToken) return;
            requestAnimationFrame(function () {
                $demoResult.removeClass('is-updating');
                $('#ua-txt, #ua-result-wrap').removeClass('is-updating');
            });
        });
    };

    var extensions = [CLIs, Crawlers, Emails, ExtraDevices, Fetchers, Libraries, InApps, Vehicles];
    var detectCurrent = function () {
        (UAParser(extensions).withFeatureCheck()).withClientHints().then(function(result) {
            updateDemo(result);
        });
    };
    var getQueryUA = function () {
        return window.URLSearchParams ? new URLSearchParams(window.location.search).get('ua') : null;
    };
    var scrollToResult = function () {
        var target = document.querySelector('.demo-flow');
        if (!target) return;
        var rect = target.getBoundingClientRect();
        if (rect.top < 80 || rect.top > window.innerHeight * 0.5) {
            target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        }
    };
    var showUA = function (ua, scroll, $source) {
        ua = (ua || '').trim();
        if (!ua) {
            $source = $source || $uaInput;
            $source.closest('.ui.input, .demo-console').transition('shake');
            $source.trigger('focus');
            return;
        }
        if (ua !== getQueryUA()) {
            history.pushState({ ua: ua }, '', '?ua=' + encodeURIComponent(ua) + window.location.hash);
        }
        if (scroll !== false) {
            scrollToResult();
        }
        updateDemo(UAParser(ua, extensions));
    };

    var heroSamples = [
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1',
        'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)',
        'Mozilla/5.0 (Linux; Android 14; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/25.0 Chrome/121.0.0.0 Mobile Safari/537.36',
        'Mozilla/5.0 (PlayStation; PlayStation 5/2.26) AppleWebKit/605.1.15 (KHTML, like Gecko)',
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0',
        'Mozilla/5.0 (X11; GNU/Linux) AppleWebKit/537.36 (KHTML, like Gecko) Chromium/79.0.3945.130 Chrome/79.0.3945.130 Safari/537.36 Tesla/2024.44.6',
        'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'
    ];

    var startHero = function () {
        var $visual = $('.hero-visual');
        var uaEl = document.getElementById('hero-ua');
        var resultEl = document.getElementById('hero-result');
        var progressEl = document.getElementById('hero-progress-bar');
        if (!$visual.length || !uaEl || !resultEl) return;

        var $status = $('#hero-status');
        var $source = $('#hero-source');
        var $transform = $('#hero-transform');
        var paused = false, hovered = false, offscreen = false;
        var syncPaused = function () {
            paused = hovered || offscreen;
            $visual.toggleClass('is-paused', paused);
        };

        var items = [{ label: 'your browser', result: UAParser(extensions) }];
        heroSamples.forEach(function (ua, i) {
            items.push({ label: 'sample ' + (i + 1) + '/' + heroSamples.length, result: UAParser(ua, extensions) });
        });
        UAParser(extensions).withClientHints().then(function (result) {
            items[0].result = result;
        });

        var buildLines = function (result) {
            var sections = [
                ['browser', result.browser, ['name', 'version', 'type']],
                ['engine', result.engine, ['name', 'version']],
                ['os', result.os, ['name', 'version']],
                ['device', result.device, ['type', 'vendor', 'model']],
                ['cpu', result.cpu, ['architecture']]
            ].map(function (section) {
                var fields = section[2].filter(function (key) {
                    return section[1][key] !== undefined && section[1][key] !== '';
                }).map(function (key) {
                    return [key, section[1][key]];
                });
                return [section[0], fields];
            }).filter(function (section) {
                return section[1].length;
            });

            var lines = [];
            var line = function () {
                var el = document.createElement('span');
                el.className = 'hero-line';
                Array.prototype.forEach.call(arguments, function (part) {
                    if (typeof part === 'string') {
                        el.appendChild(document.createTextNode(part));
                    } else {
                        var span = document.createElement('span');
                        span.className = part[0];
                        span.textContent = part[1];
                        el.appendChild(span);
                    }
                });
                el.style.setProperty('--i', lines.length);
                lines.push(el);
            };
            sections.forEach(function (section, si) {
                line(['json-key', JSON.stringify(section[0])], ': {');
                section[1].forEach(function (field, fi) {
                    line('  ', ['json-key', JSON.stringify(field[0])], ': ',
                        ['json-value', JSON.stringify(field[1])], fi < section[1].length - 1 ? ',' : '');
                });
                line(si < sections.length - 1 ? '},' : '}');
            });
            return lines;
        };

        var showResult = function (result) {
            resultEl.replaceChildren.apply(resultEl, buildLines(result));
        };

        if (reduceMotion) {
            uaEl.textContent = items[0].result.ua;
            $source.text(items[0].label);
            showResult(items[0].result);
            $(resultEl).addClass('is-shown');
            return;
        }

        // Pause-aware timer: only advances while the hero is visible and not hovered
        var heroWait = function (ms, onProgress) {
            return new Promise(function (resolve) {
                var elapsed = 0, last = performance.now();
                var tick = function (now) {
                    if (!paused) {
                        elapsed += Math.min(now - last, 100);
                    }
                    last = now;
                    var progress = Math.min(elapsed / ms, 1);
                    if (onProgress) onProgress(progress);
                    if (progress >= 1) {
                        resolve();
                    } else {
                        requestAnimationFrame(tick);
                    }
                };
                requestAnimationFrame(tick);
            });
        };

        var setStatus = function (parsing) {
            $status.toggleClass('is-parsing', parsing)
                .children('span').text(parsing ? 'parsing user-agent...' : 'user-agent detected');
        };

        var setProgress = function (p) {
            if (progressEl) progressEl.style.transform = 'scaleX(' + p + ')';
        };

        var play = async function () {
            for (var i = 0; ; i = (i + 1) % items.length) {
                var item = items[i];
                var ua = item.result.ua;

                setStatus(true);
                setProgress(0);
                $(uaEl).add(resultEl).addClass('is-leaving');
                await heroWait(280);

                resultEl.replaceChildren();
                $(resultEl).removeClass('is-leaving is-shown');
                $(uaEl).removeClass('is-leaving').addClass('is-typing');
                uaEl.textContent = '';
                $source.text(item.label);
                await heroWait(Math.min(Math.max(ua.length * 9, 700), 1500), function (p) {
                    uaEl.textContent = ua.slice(0, Math.ceil(p * ua.length));
                });

                $transform.addClass('is-scanning');
                await heroWait(700);
                $transform.removeClass('is-scanning');
                $(uaEl).removeClass('is-typing');

                showResult(item.result);
                void resultEl.offsetWidth;
                $(resultEl).addClass('is-shown');
                setStatus(false);
                await heroWait(4200, setProgress);
            }
        };

        $visual.on('mouseenter', function () {
            hovered = true; syncPaused();
        }).on('mouseleave', function () {
            hovered = false; syncPaused();
        });
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                offscreen = !entries[0].isIntersecting;
                syncPaused();
            }).observe($visual.get(0));
        }
        play();
    };
    startHero();

    var qs = getQueryUA();
    if (qs) {
        $('#featured').get(0).scrollIntoView();
        updateDemo(UAParser(qs, extensions));
    } else {
        detectCurrent();
    }

    $(window).on('popstate', function () {
        var ua = getQueryUA();
        if (ua) {
            updateDemo(UAParser(ua, extensions));
        } else {
            detectCurrent();
        }
    });

    var i;
    var values = [];
    for(i = 0; i < uaExampleList.length; i++){
        values.push({ name: uaExampleList[i], value: uaExampleList[i]});
    }
    $('#demo-select').dropdown({
        values: values,
        onChange: function (val) {
            if (val) showUA(val);
        }
    });
    $('#demo-reset').click(function () {
        $('#custom-ua').val('');
        $('#demo-select').dropdown('clear');
        if (getQueryUA()) {
            history.pushState({}, '', window.location.pathname + window.location.hash);
        }
        scrollToResult();
        detectCurrent();
    });
    var $customUA = $('#custom-ua');
    $('#custom-ua-btn').click(function () {
        showUA($customUA.val(), true, $customUA);
    });
    $customUA.on('keydown', function (e) {
        if (e.key === 'Enter' && !e.originalEvent.isComposing) {
            e.preventDefault();
            showUA($customUA.val(), true, $customUA);
        }
    });
    $('#demo-btn').click(function() {
        showUA($uaInput.val(), false);
    });
    $uaInput.on('keydown', function (e) {
        if (e.key === 'Enter' && !e.originalEvent.isComposing) {
            e.preventDefault();
            showUA($uaInput.val(), false);
        }
    }).on('input', function () {
        // User-Agents are single-line; flatten pasted newlines
        var val = $uaInput.val();
        if (/[\r\n]/.test(val)) {
            $uaInput.val(val.replace(/[\r\n]+/g, ' '));
        }
        autosizeUA();
        syncDirty();
    });
    $(window).on('resize', autosizeUA);
//    if (!uaparser.getGPU().vendor) {
        $('#gpu-divider,#gpu-segment').hide();
//    }

    $('.ui.rating').rating();

    const showcaseUseCases = {
        'https://github.com/microsoft/accessibility-insights-web': {
            category: 'Compatibility',
            description: 'Blocks unsupported browsers and selects the right extension adapter.'
        },
        'https://github.com/httptoolkit/httptoolkit-ui': {
            category: 'Traffic inspection',
            description: 'Identifies browsers, devices, and apps in intercepted requests.'
        },
        'https://github.com/gitpod-io/gitpod': {
            category: 'Adaptive UI',
            description: 'Links users to the right browser extension store.'
        },
        'https://github.com/aws/amazon-chime-sdk-js': {
            category: 'Analytics',
            description: 'Adds browser, OS, device, and engine data to SDK telemetry.'
        },
        'https://github.com/facebook/fbjs/tree/main/packages/fbjs': {
            category: 'Compatibility',
            description: 'Exposes browser, platform, engine, and device checks for feature gating.'
        },
        'https://github.com/pinterest/gestalt': {
            category: 'Adaptive UI',
            description: 'Renders the Gestalt docs for mobile or desktop.'
        },
        'https://github.com/Automattic/wp-calypso/tree/trunk/client': {
            category: 'Logging',
            description: 'Adds normalized browser details to request logs.'
        },
        'https://github.com/amplitude/Amplitude-JavaScript': {
            category: 'Analytics',
            description: 'Adds OS and browser data to analytics events.'
        },
        'https://github.com/optimizely/javascript-sdk': {
            category: 'Analytics',
            description: 'Adds OS and device data to Optimizely Data Platform events.'
        },
        'https://github.com/Shopify/quilt/tree/%40shopify/react-form%400.12.0/packages/browser': {
            category: 'Adaptive UI',
            description: 'Historically exposed browser and device helpers for adaptive UI.'
        },
        'https://github.com/Shopify/blockchain-components/tree/main/packages/connect-wallet': {
            category: 'Compatibility',
            description: 'Selects wallet links and Safari-specific navigation.'
        },
        'https://github.com/google/tachometer': {
            category: 'Testing',
            description: 'Labels benchmark results by browser and version.'
        },
        'https://github.com/vercel/next.js': {
            category: 'Framework API',
            description: 'Powers the userAgent API for Middleware and Edge requests.'
        },
        'https://github.com/ProtonMail/WebClients': {
            category: 'Compatibility',
            description: 'Adapts behavior by browser, OS, device, and desktop app.'
        },
        'https://github.com/mozilla/addons-frontend': {
            category: 'Compatibility',
            description: 'Gates add-on installs by Firefox platform and version.'
        },
        'https://github.com/livechat/emoji-keyboard': {
            category: 'Adaptive UI',
            description: 'Historically linked to OS-specific emoji guidance.'
        },
        'https://github.com/RocketChat/Rocket.Chat': {
            category: 'Security & UI',
            description: 'Supports compatibility checks, login alerts, and visitor details.'
        },
        'https://github.com/8thwall/8thwall': {
            category: 'Compatibility',
            description: 'Gates WebAR by device, browser, and in-app capabilities.'
        },
        'https://github.com/heremaps/harp.gl/tree/master/%40here/harp-test-utils': {
            category: 'Testing',
            description: 'Historically labeled visual baselines by browser and platform.'
        },
        'https://github.com/SalesforceCommerceCloud/pwa-kit/tree/v2.11.0': {
            category: 'Adaptive UI',
            description: 'Classifies devices for SSR rendering and cache keys.'
        }
    };
    const showcaseCategoryColors = {
        'Compatibility': 'orange',
        'Traffic inspection': 'red',
        'Adaptive UI': 'teal',
        'Analytics': 'violet',
        'Logging': 'grey',
        'Testing': 'blue',
        'Framework API': 'black',
        'Security & UI': 'red',
        'Attribution': 'olive',
        'Historical': 'grey'
    };
    const attributionPattern = /(acknowledgements|credits|dependenc|legal-notices|licenses|open-source|third.party|thanks)/i;

    $('#showcase .column').each(function () {
        const $column = $(this);
        const $image = $column.children('img');
        const $popup = $column.children('.ui.popup');

        if (!$image.length || !$popup.length) {
            return;
        }

        const company = $image.attr('alt').replace(/ logo$/i, '');
        const $list = $('<div class="ui relaxed divided list showcase-projects"></div>');

        $popup.find('a').each(function () {
            const $link = $(this);
            const href = $link.attr('href');
            const project = $link.text().replace(/\s+/g, ' ').trim();
            const useCase = showcaseUseCases[href] || (attributionPattern.test(href) ? {
                category: 'Attribution',
                description: 'Its open-source notices confirm UAParser.js usage.'
            } : {
                category: 'Undocumented',
                description: 'UAParser.js was found in this product.'
            });
            const color = showcaseCategoryColors[useCase.category] || '';
            const $icon = $link.find('i').first().detach().addClass('large middle aligned');
            const $content = $('<div class="content"></div>');
            const $header = $('<div class="header"></div>').text(project);
            const $description = $('<div class="description"></div>');
            const $label = $('<span class="ui mini label"></span>')
                .addClass(color)
                .text(useCase.category);

            if (useCase.category !== 'Attribution' && useCase.category !== 'Undocumented') {
                $header.append($label);
            }
            if (useCase.description) {
                $description.append(document.createTextNode(useCase.description));
            }
            $content.append($header, $description);
            $link
                .empty()
                .removeClass()
                .addClass('item')
                .attr('rel', 'noopener')
                .append($icon, $content);
            $list.append($link);
        });

        $popup
            .empty()
            .addClass('inverted')
            .append($('<div class="ui tiny header showcase-company"></div>').text(company))
            .append($list);
    });

    $('#showcase img').popup({
        inline: true,
        hoverable  : true,
        position   : 'top center',
        delay: {
          show: 100,
          hide: 300
        }
    });
    $(window).on('scroll', function () {
        if ($('#showcase img').offset().top < $(window).scrollTop() + $(window).height()) {
            $('#showcase img')
                .transition({
                    animation : 'jiggle',
                    duration  : 1000,
                    interval  : 500
            });
            $(window).off('scroll');
        }
    });

    var clipboard = new ClipboardJS('#btn-clipboard');
    clipboard.on('success', function(e) {
        $('.mini.modal').modal('setting', 'transition', 'vertical flip').modal('show');
        e.clearSelection();
    });
    hljs.highlightAll();

    $('.menu .item').tab();
});