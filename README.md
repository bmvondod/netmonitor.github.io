# NetMonitor website

Product and download website for **NetMonitor**, a lightweight desktop tool that
measures useful traffic, protocol overhead, retransmissions, latency, network
availability, and data-bundle consumption.

The site is designed for static publication on GitHub Pages. It uses a neutral,
responsive 12-column layout and provides download cards for Windows, macOS, and
Ubuntu.

## Requirements

- Node.js 22.13 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local address displayed in the terminal, normally
`http://localhost:3000`.

## Add the installers

Copy the release files into `public/downloads/` with these exact names:

```text
NetMonitor-Windows-x64-Setup.exe
NetMonitor-macOS-Universal.dmg
NetMonitor-Ubuntu-amd64.deb
```

The download buttons use relative URLs, so they continue to work when the site
is hosted under a GitHub Pages repository path.

Do not commit placeholder files with installer extensions. Publish only tested,
signed release artifacts.

## Build

Create the production application bundle:

```bash
npm run build
```

For GitHub Pages, start the production server and generate the portable static
snapshot:

```bash
npm run start -- --port 4173
```

In a second terminal:

```bash
npm run export:static
```

The static website is written to `dist/client/`.

## Publish with GitHub Pages

1. Push this directory as the root of a GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select **GitHub Actions**.
4. Push to the `main` branch or run the workflow manually.

The workflow at `.github/workflows/pages.yml` installs dependencies, builds the
site, creates the static export, and deploys `dist/client/`.

## Project structure

```text
app/                         Page, layout, metadata, and global styles
public/downloads/            NetMonitor installer files
public/netmonitor-social.png Social sharing image
scripts/export-static.mjs    GitHub Pages static-export helper
.github/workflows/pages.yml  Automatic Pages deployment
```

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production bundle |
| `npm run start` | Serve the production bundle locally |
| `npm run export:static` | Generate `dist/client/index.html` for Pages |
| `npm run lint` | Run the project linter |
| `npm run format` | Format the source files |

## Privacy and release notes

The website describes NetMonitor as a local-first monitoring application. Keep
the claims on the page aligned with the behavior of each published binary,
especially payload handling, capture permissions, signing, and export formats.

## License

Add the project license in a `LICENSE` file before public distribution.
