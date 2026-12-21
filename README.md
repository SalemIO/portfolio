# Salem Alsultan · Engineering portfolio

[**Open my portfolio**](https://salem-alsultan.vercel.app/) · [All six projects](https://salem-alsultan.vercel.app/#projects) · [Site source](./index.html)

I study computer engineering at the American University of the Middle East in Kuwait. This portfolio brings together my browser apps, digital design projects and interactive WebGL work.

## Ayn IQ V4

[**Open the demo**](https://salemio.github.io/ayn-iq/app/) · [Compare detection modes](https://salemio.github.io/ayn-iq/report/) · [App and model source](https://github.com/SalemIO/ayn-iq)

Ayn IQ tracks people in video and checks whether a track crosses into a marked zone. A delivery at the door and an entry into a private passage are separate events. The browser prototype also checks for an object left behind, a possible delivery that needs human review.

**How did the two modes compare?** The study compared an earlier detector with two YOLOX configurations on 150 frames from two held-out MOT17 clips. The same person can appear in many frames. Recall measures how many labeled appearances the detector found. Precision measures how many of its detections matched a label.

| Detector | Recall | Precision | Speed on a separate Mac demo |
| --- | ---: | ---: | ---: |
| V3 | 27.9% | 82.8% | — |
| V4 Fast | 58.1% | 91.5% | 23.7 FPS |
| V4 Detail | 72.7% | 93.5% | 6.4 FPS |

Detail found 1,126 of 1,548 labeled appearances, leaving 422 missed. Against the unmodified YOLOX-M baseline, training added 35 correct detections and nine false detections. In the crowded night scene, recall was about 49%.

A doorway trial would need to measure missed entries, duplicate alerts, time to alert and false alarms per hour. The portfolio viewer presents recorded research results and never requests camera access. The [research release](https://github.com/SalemIO/ayn-iq) includes the detector, trained weights, generated demo clips and original noncommercial research notices.

## Browser apps

| App | What to try | Code |
| --- | --- | --- |
| [Cove Health](https://covehealth.netlify.app/) | Sign in to view a digital member card, compare plan coverage and follow a sample claim. Use fictional claim details. | [Source](https://github.com/SalemIO/cove-health) |
| [Faceprint](https://salemio.github.io/faceprint/) | Use the fictional sample photo, save a profile and rescan to see a suggested match. Face detection and matching run in the browser. | [Source](https://github.com/SalemIO/faceprint) |
| [Gradebook](https://salemio.github.io/gpa-calculator/) | Change a grade in the example, or import a screenshot and review the detected courses before calculating your GPA. | [Source](https://github.com/SalemIO/gpa-calculator) |

## Digital design

[![Traffic light controller and two-digit counter](./demos.svg)](https://salem-alsultan.vercel.app/#traffic)

| Demo | Action | Expected result |
| --- | --- | --- |
| [Traffic light controller](https://salem-alsultan.vercel.app/#traffic) | Press **Step** three times from reset. | Road A turns amber, both roads pause on red, then road B turns green. |
| [Up/down counter](https://salem-alsultan.vercel.app/#counter) | Step from 9 to 10 and once more. | The binary display goes from `1001` to `1010` and back to `1001`. |

Use **Run** for continuous playback or **Reset** to return to the initial state. Both demos are JavaScript models of my coursework. The original Verilog and microcontroller firmware are separate from this site.

## Particle sculpture

Click the sculpture to switch between a ring, a sphere and a trefoil knot. Drag to rotate it. With the sculpture focused, use the arrow keys to turn it, Enter to switch shapes and Space to pause.

The renderer gives each particle a position on all three surfaces and interpolates between those positions. It draws them in one WebGL batch and falls back to Canvas 2D. A smaller point set keeps the mobile version lighter. The page respects the browser’s reduced-motion preference.

## Run locally

Open [index.html](./index.html) in a modern browser. It contains the page, styles, graphics and JavaScript, so the site and circuit simulations work offline. Links to the four apps open their separate deployments. There are no packages to install.

## Check the public build

With Node.js 18 or later, run the following command from the repository root.

```sh
node github-check.cjs
```

The [checks](./github-check.cjs) verify page references, project links, demo metadata, JavaScript syntax and particle output at desktop and mobile sizes. They also flag embedded editor controls or email addresses. Use the table above to check the demo behavior in a browser.

The live site is hosted on Vercel. This repository contains the public build as uploaded to Vercel.
