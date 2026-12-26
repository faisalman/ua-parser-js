const assert = require('assert');
const { UAParser } = require('../../src/main/ua-parser');

const MAX_MS = 100;

const elapsedMs = (fn) => {
    const start = process.hrtime.bigint();
    fn();
    return Number(process.hrtime.bigint() - start) / 1e6;
};

describe('ReDoS: crafted input should be parsed in linear time', () => {

    const cases = [

        // GHSA-9h5v-pfqq-x599
        {
            desc    : 'Client Hints `sec-ch-ua-model`',
            parse   : () => UAParser({
                'sec-ch-ua-platform'  : '"Android"',
                'sec-ch-ua-mobile'    : '?1',
                'sec-ch-ua-model'     : '"' + 'A '.repeat(25000) + '"'
            }).withClientHints()
        },

        // Archos (issue #855)
        {
            desc    : 'Archos device regex',
            parse   : () => UAParser('archos '.repeat(15) + '1'.repeat(395))
        },

        // Naver
        {
            desc    : 'Naver InApp browser regex',
            parse   : () => UAParser('naver('.repeat(28) + '1.1'.repeat(110))
        }
    ];

    cases.forEach(({ desc, parse }) => {
        it(`${desc} completes within ${MAX_MS}ms`, () => {
            assert(elapsedMs(parse) < MAX_MS);
        });
    });

    // The single-parse Archos case above still took tens of ms after
    // #855: the two unbounded `[\w ]*` segments around `[t1789] ?\d`
    // keep redistributing the digit run when `( b|\))` never matches.
    // Repeating the parse makes that residual cost unambiguous.
    it('Archos device regex stays fast over repeated parses', () => {
        const ua = 'archos '.repeat(15) + '1'.repeat(395);
        assert(elapsedMs(() => {
            for (let i = 0; i < 20; i++) UAParser(ua);
        }) < MAX_MS);
    });

    it('Archos device regex still detects a real Archos tablet', () => {
        const device = UAParser(
            'Mozilla/5.0 (Linux; Android 13; ARCHOS T101 FHD WiFi Build/T00624; wv) ' +
            'AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/124.0.6367.159 Safari/537.36'
        ).device;
        assert.strictEqual(device.vendor, 'Archos');
        assert.strictEqual(device.model, 'T101 FHD WiFi');
        assert.strictEqual(device.type, 'tablet');
    });

    it('Archos device regex still detects a long-model Archos tablet', () => {
        const device = UAParser(
            'Mozilla/5.0 (Linux; Android 7.0; Archos Access 101 3G V2 Platinum Edition Build/NRD90M; wv) ' +
            'AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/59.0.3071.125 Safari/537.36'
        ).device;
        assert.strictEqual(device.vendor, 'Archos');
        assert.strictEqual(device.model, 'Access 101 3G V2 Platinum Edition');
        assert.strictEqual(device.type, 'tablet');
    });
});