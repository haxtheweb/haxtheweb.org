# HAXTheWeb.org

[![Project Status: Active – The project has reached a stable, usable state and is being actively developed.](https://www.repostatus.org/badges/latest/active.svg)](https://www.repostatus.org/#active)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/haxtheweb/haxtheweb.org/badge)](https://securityscorecards.dev/viewer/?uri=github.com/haxtheweb/haxtheweb.org)
[![License](https://img.shields.io/github/license/haxtheweb/haxtheweb.org)](https://github.com/haxtheweb/haxtheweb.org/blob/master/LICENSE.md)

The front door to HAX, published at [haxtheweb.org](https://haxtheweb.org): why HAX is for you, and every way to get it. From here people go on to try HAX at [browser.hax.cloud](https://browser.hax.cloud), learn it at [learn.hax.cloud](https://learn.hax.cloud), and install it.

This repository is the site itself: a HAXsite that loads HAX from the CDN and deploys to GitHub Pages.

## Working on the site

- `npm start` (or `hax serve` with the [HAX CLI](https://github.com/haxtheweb/create) installed) runs the site locally with [haxcms-nodejs](https://github.com/haxtheweb/haxcms-nodejs).
- Site structure lives in `site.json` ([JSON Outline Schema](https://github.com/haxtheweb/json-outline-schema)); page content lives in `pages/<id>/index.html`.
- Change structure through the HAX editor or the `hax` CLI. Generated files (`llms.txt`, feeds, search index, manifests) are rebuilt by tooling, so don't hand-edit them.
- Agents: start with [AGENTS.md](AGENTS.md).

## Contributing

New to HAX? The [onboarding guide](https://github.com/haxtheweb/issues/blob/master/CONTRIBUTING.md) covers getting set up. Issues for this site go in the unified queue at [haxtheweb/issues](https://github.com/haxtheweb/issues).

## License

[Apache 2.0](LICENSE.md)
