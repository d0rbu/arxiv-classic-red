# arXiv Classic Red

Firefox add-on that restores arXiv's current dark gray site header to the classic red `#AE2A24`.

The add-on is intentionally small: it ships one CSS content script scoped to the arXiv header and mobile navigation classes. It matches both `arxiv.org` and `arxiv.com`; `arxiv.com` currently redirects to `arxiv.org`.

This uses Firefox Manifest V2 so arXiv host access is requested through install-time `permissions`. Firefox Manifest V3 treats host access as opt-in before registered content scripts run on a site, which is unnecessary friction for this single-site CSS fix.

## Development

```sh
npm install
npm test
```

Use a current Node LTS release. The dev tooling supports Node `20.19+`, `22.13+`, and `24+`.

`npm test` runs:

- static checks for the manifest, arXiv match patterns, and classic red CSS
- `web-ext lint` with warnings treated as errors
- a live arXiv CSS behavior check that fetches `https://arxiv.org/`, confirms the current header CSS uses the new dark gray token, applies this add-on's stylesheet, and verifies that `.ds-site-header` computes to `rgb(174, 42, 36)`

Build a local add-on artifact with:

```sh
npm run build
```

The built `.zip`/`.xpi` is written to `web-ext-artifacts/`.
