# Agent Activity Log & Project Configuration

This file tracks major setup and configuration changes to ensure consistency across sessions.

## 2026-03-09: GitHub Pages Deployment (MIT Enterprise)

Successfully deployed the Next.js application to MIT's GitHub Enterprise Pages.

### Key Configurations

- **Target URL**: `https://github.mit.edu/pages/taka1005/miteddy-park/`
- **Next.js Config**:
  - `output: 'export'` for static hosting.
  - `basePath: '/pages/taka1005/miteddy-park'`: Required to match the MIT Enterprise URL structure.
  - `trailingSlash: true`: Ensures consistent path resolution.
- **Deployment Strategy**:
  - Switched from GitHub Actions to the `gh-pages` npm package due to "Actions" tab being disabled.
  - Command: `gh-pages -r <repo_url> -d out -t --nojekyll`
- **Critical Fixes**:
  - **.nojekyll**: Added to the `public` folder to prevent GitHub from blocking the `_next` directory.
  - **-t (dotfiles) flag**: Added to the `gh-pages` command to ensure `.nojekyll` is actually pushed.
  - **404.html Fallback**: Created a copy of `index.html` as `404.html` in the build process (`package.json` predeploy). This handles dynamic routes (like `/play/swings-1`) by redirecting unknown paths back to the main app for client-side routing.
  - **Static Params**: Expanded `generateStaticParams` in `app/play/[roomId]/page.js` to pre-render common rooms.

### Deployment Command
```bash
npm run deploy
```
This builds the project, sets up the 404 fallback, and pushes the `out` directory to the `gh-pages` branch.
