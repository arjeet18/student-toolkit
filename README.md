# Student Toolkit

Free, open-source study tools that run entirely in your browser.

## Features
- Focus timer with adjustable session length and a 5-minute break
- Percentage calculator with input validation
- Local study checklist (saved in your browser)
- CGPA conversion with configurable institutional multiplier
- Exam countdown with locally saved exam date

## Try it
Open `index.html` in a modern browser. No build tools, accounts, or API keys required.

## Deploy with GitHub Pages
Go to **Settings → Pages → Build and deployment → Deploy from a branch**, choose `main` and `/ (root)`, then save. GitHub will provide a public URL after publishing.

## Privacy
Tasks and exam details are stored only in your browser's localStorage. On GitHub Pages, cookie-free Vercel Analytics counts visits without sending study data. [Visit preferences](https://arjeet18.github.io/boardmaths-10/visit-preferences.html).

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Bug reports and practical improvements are welcome.

## License
MIT — see [LICENSE](LICENSE).

## Maintainer
[arjeet18](https://github.com/arjeet18). This is an early-stage project, not an established open-source ecosystem project.

## Automated tests
Run `node --test tests/*.test.js` using Node.js 18 or later. GitHub Actions runs the tests and JavaScript syntax checks on pushes and pull requests. See [TESTING.md](TESTING.md) for manual browser checks. Automated tests cover calculation and date logic, not the full browser UI.
