# Studio site: scroll story

Seven 1920×1080 scenes as one continuous, scroll-scrubbed story:
You're welcome → to the process → and the result → ready TO SEE? → ON AIR (Channel 14) → what WE DO → so let's TALK.
The blue sunglasses fly from scene 01 and land on the desk in scene 02.

No build step. Serve the folder with any static server:

```bash
cd studio-site && python3 -m http.server 8080
# open http://localhost:8080
```

| URL flag | What it does |
| --- | --- |
| `?ref=1` (or **Alt+R**) | overlays the reference frame on each scene |
| `?static` | forces the no-animation version (same as `prefers-reduced-motion`) |

## Structure

```
index.html              page shell, real HTML text, scene nav
css/main.css            layers, typography, gallery, contact form, reduced motion
js/config.js            ALL copy, every position (frame pixels), mobile layouts, scroll timing
js/main.js              boot, master scroll timeline, snapping, intro replay, nav
js/core/stage.js        fits each scene to the screen; per-breakpoint layout groups
js/core/text.js         headlines (per-letter), Hebrew copy, taglines, badge
js/scenes/welcome.js    01: letters rise; smile drawn; letters scatter on scroll
js/scenes/process.js    02: desk builds; glasses land
js/scenes/result.js     03: RESULT stamp + echoes; lid opens; screen loads
js/scenes/works.js      04: works in groups, B&W → colour, page glides up
js/scenes/channel.js    05: Channel 14 on cobalt, works switch on like a TV
js/scenes/skills.js     06: skill cards sliding sideways with the scroll
js/scenes/contact.js    07: centred title + handset, centred form
js/scenes/spotlight.js  the large view of a work (04 and 05)
js/objects/glasses.js   the glasses' flight path (01 → 02)
assets/scene/           glasses, smile, telephone cut-outs
assets/works/           portfolio images and videos
```

### Editing
* **Text / positions:** `js/config.js` (pixels of the 1920×1080 frame; phone
  layouts are in `layouts.mobile` of each scene).
* **Pace:** `TIMING` and `ANCHORS` in `js/config.js` (one timeline, 0–100).
* **Works:** `WORKS.groups` (and `CHANNEL.items`) in `js/config.js`.
* **Skills:** `SKILLS.items` in `js/config.js`.

## Libraries (CDN, pinned)
GSAP 3.12.5 + ScrollTrigger · Lenis 1.1.13 · Google Fonts.

## Still to finish
* Real Hebrew copy (01/02 still have placeholder text) and real contact details.
* The contact form needs a sending service (it currently shows the thank-you state only).
