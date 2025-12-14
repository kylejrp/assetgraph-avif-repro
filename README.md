# assetgraph AVIF Support - Minimal Reproduction

This is a minimal reproduction for [assetgraph issue #1140](https://github.com/assetgraph/assetgraph/issues/1140).

## The Problem

When HTML contains `<picture>` elements with AVIF sources, assetgraph throws warnings:

```
⚠ WARN: test.avif - spawn file ENOENT
```

This is because assetgraph doesn't recognize `.avif` as a known image type.

## Reproduce

```bash
npm install
npm run reproduce
```

## Files

- `index.html` - HTML with `<picture>` containing AVIF source
- `test.avif` - Minimal AVIF file
- `reproduce.mjs` - Script that runs subfont to trigger the warning
- `GITHUB_COMMENT_DRAFT.md` - Draft comment for GitHub issue

## Proposed Fix

Add `lib/assets/Avif.js` to assetgraph:

```javascript
const Image = require("./Image");

class Avif extends Image {}

Object.assign(Avif.prototype, {
  contentType: "image/avif",
  supportedExtensions: [".avif"],
});

module.exports = Avif;
```
