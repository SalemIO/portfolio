# Salem Alsultan · Engineering portfolio

[**Open the live portfolio**](https://salem-alsultan.vercel.app/) · [Try both demos](https://salem-alsultan.vercel.app/#projects) · [View the source](./index.html)

My Computer Engineering coursework, recreated as two interactive browser demos. You can step through each design and see where its outputs change.

[![Traffic light controller and two-digit counter](./demos.svg)](https://salem-alsultan.vercel.app/#projects)

## What to try

| Demo | Action | Expected result |
| --- | --- | --- |
| Traffic light controller | Press **Step** three times from reset. | Road A turns amber, both roads pause on red, then road B turns green. |
| Up/down counter | Step from 9 to 10 and once more. | The binary display goes from `1001` to `1010` and back to `1001`. |

Use **Run** for continuous playback or **Reset** to return to the initial state. Both demos are JavaScript models of my coursework. The original Verilog and microcontroller firmware are separate from this site.

## Particle sculpture

Click the sculpture to switch between a ring, a sphere and a trefoil knot. Drag to rotate it. With the sculpture focused, use the arrow keys to turn it, Enter to switch shapes and Space to pause.

The renderer gives each particle a position on all three surfaces and interpolates between those positions. It draws them in one WebGL batch and falls back to Canvas 2D. A smaller point set keeps the mobile version lighter. The page respects the browser’s reduced-motion preference.

## Run locally

Open [index.html](./index.html) in a modern browser. It contains the page, styles, graphics and JavaScript, so it also works offline. There are no packages to install.

## Check the public build

With Node.js 18 or later, run the following command from the repository root.

```sh
node github-check.cjs
```

The [checks](./github-check.cjs) verify page references, demo metadata, JavaScript syntax and particle output at desktop and mobile sizes. They also flag embedded editor controls or email addresses. Use the table above to check the demo behavior in a browser.

The live site is hosted on Vercel. This repository contains the public build as uploaded to Vercel.
