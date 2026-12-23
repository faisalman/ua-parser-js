const assert = require('assert');
const { UAParser } = require('../../../src/main/ua-parser');
const { isAIAssistant, isAICrawler, isBot } = require('../../../src/bot-detection/bot-detection');
const { Bots, Emails } = require('../../../src/extensions/ua-parser-extensions');

describe('isAIAssistant()', () => {
    it('Can detect AI Assistants', () => {

        // AI Assistants
        const claudeAgent = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-Agent/1.0) Chrome/154.0.0.0 Safari/537.36';
        const googleAgent = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko; compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent) Chrome/W.X.Y.Z Safari/537.36';
        const exaUser = 'Mozilla/5.0 (compatible; ExaUser/1.0; +https://exauser.crawler.exa.ai)';
        const exaUserImages = 'Mozilla/5.0 (compatible; ExaUser-Images/1.0; +https://exauser-images.crawler.exa.ai)';

        assert.equal(isAIAssistant(claudeAgent), true);
        assert.equal(isAIAssistant(googleAgent), true);
        assert.equal(isAIAssistant(exaUser), true);
        assert.equal(isAIAssistant(exaUserImages), true);

        // Non-AI Assistants
        const chrome = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36';

        assert.equal(isAIAssistant(chrome), false);
    });
});

describe('isAICrawler()', () => {
    it('Can detect AI Crawlers', () => {
        
        // AI Crawlers
        const claudeBot = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)';
        const searchGPT = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot';
        const semrushAI = 'Mozilla/5.0 (compatible; SemrushBot-OCOB/1; +https://www.semrush.com/bot/)';

        const geminiNotebook = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36 (compatible; Google-GeminiNotebook; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-gemininotebook)';
        const mistralIndex = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; MistralAI-Index/1.0; +https://docs.mistral.ai/robots)';
        const mistralTraining = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; MistralAI-Training/1.0; +https://docs.mistral.ai/robots)';

        // Using string as param
        assert.equal(isAICrawler(claudeBot), true);
        assert.equal(isAICrawler(searchGPT), true);
        assert.equal(isAICrawler(semrushAI), true);
        assert.equal(isAICrawler(geminiNotebook), true);
        assert.equal(isAICrawler(mistralIndex), true);
        assert.equal(isAICrawler(mistralTraining), true);

        // Using IResult as param
        const botParser = new UAParser(Bots);
        const result = botParser.setUA(semrushAI).getResult();
        assert.equal(isAICrawler(result), true);

        // Non-AI Crawlers
        const firefox = 'Mozilla/5.0 (X11; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/111.0';

        assert.equal(isAICrawler(firefox), false);
    });
});

describe('isBot()', () => {
    it('Can detect general Bots', () => {
        
        // Bots
        const ahrefsBot = 'Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)';
        const scrapy = 'Scrapy/1.5.0 (+https://scrapy.org)';

        assert.equal(isBot(ahrefsBot), true);
        assert.equal(isBot(scrapy), true);

        // Non-bots
        const firefox = 'Mozilla/5.0 (X11; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/111.0';
        const thunderbird = 'Mozilla/5.0 (X11; Linux x86_64; rv:78.0) Gecko/20100101 Thunderbird/78.13.0';

        assert.equal(isBot(firefox), false);
        assert.equal(isBot(thunderbird), false);
    });
});