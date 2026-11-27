# Clusters of Grey - website

Plain HTML/CSS/JS with no build step. Upload the whole folder to the web host root.

```
index.html
css/style.css
js/main.js
assets/images/   hero-duo, glenda-caricature, rashid-caricature, confessions-cover
assets/audio/    5 song previews (MP3)
```

## To-do for Kai (search the files for "KAI:")
1. **Subscribe form** (`js/main.js` → SUBSCRIBE): activate FormSubmit after going live, then swap in the alias endpoint.
2. **Share preview** (`index.html` <head>): confirm the domain in `og:url` / `og:image` / `twitter:image`.
3. **Favicon** (`index.html` <head>): add one if available.
4. **Release date** (`index.html`, Confessions label): update when the date is set.
5. **Songs** (`js/main.js` → TRACKS): add or reorder songs there.

Breakpoint: below 760px the header becomes a "Menu" overlay, the hero meta stacks, and the social links become tappable rows.
