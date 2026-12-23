#### Featured Sponsors

<p><a href="https://deviceatlas.com/upgrade-from-uaparser?utm_campaign=62381205-DA_2026_UAParser_Website&utm_source=UAParser-website&utm_medium=package-options-link"><img src="https://github.com/user-attachments/assets/be525980-baaa-4882-b241-0f3a4d2d7151" alt="DeviceAtlas: enterprise grade device intelligence" width="100%"></a></p>

---

<p><a href="https://uaparser.dev"><img src="https://raw.githubusercontent.com/faisalman/ua-parser-js/gh-pages/images/uap-header.png" alt="UAParser.js" width="100%"></a></p>
<p align="center">
    <a href="https://docs.uaparser.dev/api/submodules/bot-detection/is-ai-crawler/"><img src="https://github.com/user-attachments/assets/a626166c-17cc-45e3-8ff6-d7e948a5ded0" alt="UAParser.js can detect AI crawlers" width="33%"></a>
    <a href="https://docs.uaparser.dev/api/main/idata/with-client-hints/"><img src="https://github.com/user-attachments/assets/50da50fc-7c8a-46e3-a2bc-6a8249914372" alt="UAParser.js can utilize Client Hints on top of User-Agent" width="33%"></a>
    <a href="https://docs.uaparser.dev/info/device/type/"><img src="https://github.com/user-attachments/assets/9f2aaff0-a9b4-4ac9-bdf3-eea8081a2582" alt="UAParser.js can determine device type" width="33%"></a>
</p>
<p align="center">
    <a href="https://docs.uaparser.dev/guides/how-to-detect-ios-26-using-javascript/"><img src="https://docs.uaparser.dev/images/detect-ios-26.png" alt="UAParser.js can detect real iOS version" width="33%"></a>
    <a href="https://docs.uaparser.dev/guides/how-to-detect-ipad-using-javascript/"><img src="https://docs.uaparser.dev/images/detect-ipad.png" alt="UAParser.js can detect iPad posing as Macintosh" width="33%"></a>
    <a href="https://docs.uaparser.dev/guides/how-to-detect-macos-10157-using-javascript/"><img src="https://docs.uaparser.dev/images/detect-macos-10157.png" alt="UAParser.js can detect real macOS version" width="33%"></a>
</p>
<p align="center">
    <a href="https://docs.uaparser.dev/guides/how-to-detect-windows-11-using-javascript/"><img src="https://docs.uaparser.dev/images/detect-windows-11.png" alt="UAParser.js can detect Windows 11" width="33%"></a>
    <a href="https://docs.uaparser.dev/guides/how-to-identify-android-k-device/"><img src="https://docs.uaparser.dev/images/detect-android-k.png" alt="UAParser.js can identify the real model of an Android K device" width="33%"></a>
    <a href="https://docs.uaparser.dev/guides/how-to-track-ai-visit-using-javascript/"><img src="https://docs.uaparser.dev/images/detect-ai-agents.png" alt="UAParser.js can track AI visits" width="33%"></a>
</p>

# UAParser.js

Powerful, compact, and actively maintained User-Agent detection. Identifies browsers, OS, devices, bots, apps, AI crawlers, and more. Battle-tested and trusted by those who build the web, from startups to leading tech companies. Runs in browsers, Node.js, and other modern JavaScript runtimes.

# Quick Start

```js
// ESM: import { UAParser } from 'ua-parser-js';
// CommonJS: const { UAParser } = require('ua-parser-js');
const result = new UAParser('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36').getResult();
```

# Demo

  * Live demo: https://uaparser.dev

# Documentation

  * `version 1.x` : https://docs.uaparser.dev/v1
  * `version 2.x` : https://docs.uaparser.dev

Before upgrading from `v0.7` / `v1.0`, please read [CHANGELOG](CHANGELOG.md) to see what's new & breaking.

# Package Options

<table>
    <thead>
        <tr>
            <th></th>
            <th colspan="2">Open-Source Editions</th>
            <th colspan="3">PRO / Commercial Editions</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>License options</td>
            <td>MIT (v1.x)</td>
            <td>AGPL (v2.x)</td>
            <td>PRO Personal</td>
            <td>PRO Business</td>
            <td>PRO Enterprise</td>
        </tr>
        <tr>
            <td>Browser Detection</td>
            <td><a href="#demo" title="Basic detection">⚠️</a></td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>CPU Detection</td>
            <td><a href="#demo" title="Basic detection">⚠️</a></td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Device Detection</td>
            <td><a href="#demo" title="Basic detection">⚠️</a></td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Rendering Engine Detection</td>
            <td><a href="#demo" title="Basic detection">⚠️</a></td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>OS detection</td>
            <td><a href="#demo" title="Basic detection">⚠️</a></td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Enhanced+ Accuracy</td>
            <td>❌</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Bot Detection</td>
            <td>❌</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>AI Detection</td>
            <td>❌</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Extra Detections (Apps, Libs, Emails, Media Players, Crawlers, and more)</td>
            <td>❌</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Client Hints Support</td>
            <td>❌</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>CommonJS Support</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>ESM Support</td>
            <td>❌</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>TypeScript Definitions</td>
            <td><a href="#demo" title="Community version">✅</a></td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>npm Module Available</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Direct Downloads Available</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Commercial Use Allowed</td>
            <td>✅</td>
            <td>✅</td>
            <td>❌</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Permissive (non-Copyleft) License</td>
            <td>✅</td>
            <td><strong title="Copyleft license">❌</strong></td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>No Open-Source Obligations</td>
            <td>✅</td>
            <td><strong title="Copyleft license">❌</strong></td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Unlimited End-Products</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td><strong title="1 end-product per license">❌</strong></td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Unlimited Deployments</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td><strong title="1 TLD or deliverable per license">❌</strong></td>
            <td>✅</td>
        </tr>
        <tr>
            <td>1-year Product Support</td>
            <td>❌</td>
            <td>❌</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Lifetime Updates</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td>Price</td>
            <td><strong title="Pay as you want">FREE<sup>*</sup> (<a target="_blank" href="https://raw.githubusercontent.com/faisalman/ua-parser-js/1.0.x/license.md">License</a>)</strong></td>
            <td><strong title="Pay as you want">FREE<sup>*</sup> (<a target="_blank" href="https://raw.githubusercontent.com/faisalman/ua-parser-js/master/LICENSE.md">License</a>)</strong></td>
            <td><strong title="$14 (one-time fee)">$14 (<a target="_blank" href="https://raw.githubusercontent.com/faisalman/ua-parser-js/pro-personal/LICENSE.md">License</a>)</strong></td>
            <td><strong title="$29 (one-time fee)">$29 (<a target="_blank" href="https://raw.githubusercontent.com/faisalman/ua-parser-js/pro-business/LICENSE.md">License</a>)</strong></td>
            <td><strong title="$599 (one-time fee)">$599 (<a target="_blank" href="https://raw.githubusercontent.com/faisalman/ua-parser-js/pro-enterprise/LICENSE.md">License</a>)</strong></td>
        </tr>
    </tbody>
    <tfoot>
        <tr>
            <th align="right" colspan="6">
                <h3><a target="_blank" href="https://uaparserjs.lemonsqueezy.com/buy/e236ea87-9b2b-400e-9683-24367f731b35"> GET THE PRO PACKAGES 📥</a></h3>
            </th>
        </tr>
    </tfoot>
</table>

# Development

## Contributors

This project wouldn't be possible without all the amazing people in the open-source community. Thanks to everyone who contributed, reported issues, and shared feedback.

<a href="https://github.com/faisalman/ua-parser-js/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=faisalman/ua-parser-js" />
</a>

Made with [contributors-img](https://contrib.rocks).

Contributions are welcome! Please read the [CONTRIBUTING GUIDE](CONTRIBUTING.md) first for detailed contribution instructions.

## Backers & Sponsors

<a href="https://opencollective.com/ua-parser-js"><img src="https://opencollective.com/ua-parser-js/organizations.svg?avatarHeight=64"></a>
<a href="https://opencollective.com/ua-parser-js"><img src="https://opencollective.com/ua-parser-js/individuals.svg?avatarHeight=64"></a>

Support the **open-source editions** of UAParser.js through one of the following options:

[![OpenCollective](https://img.shields.io/badge/OpenCollective-dddddd?style=for-the-badge&logo=opencollective&color=dddddd
)](https://opencollective.com/ua-parser-js)
[![GitHub Sponsors](https://img.shields.io/badge/GitHub_Sponsors-333333?style=for-the-badge&logo=githubsponsors&color=333333
)](https://github.com/sponsors/faisalman)
[![PayPal](https://img.shields.io/badge/Paypal-003087?style=for-the-badge&logo=paypal&color=003087
)](https://paypal.me/faisalman)
[![WeChat/Alipay](https://img.shields.io/badge/Other_Payment_Methods-Including_Alipay_/_WeChat_Pay-09b83e?style=for-the-badge&logo=mastercard&color=09b83e
)](https://uaparserjs.lemonsqueezy.com/checkout/buy/3d71f2f3-cf4d-473c-892a-9d4497c890be)
