# Mohammad Badawi: Portfolio

My personal portfolio site, built like a bug collector's cabinet: my QA work, live apps, experience and skills.

- English and Arabic, with full right-to-left layout (`?lang=ar` links straight to Arabic)
- Light, dark and system themes, plus a hidden one
- Bugs crawl across the page. Catch all 8 to unlock the hidden theme
- A button that breaks the website, and another that ships the hotfix
- Respects reduced motion and works with the keyboard

**▶ Live: https://mo-badawi.github.io/portfolio/**

Plain HTML, CSS and JavaScript, with no build step.

## Structure

```
index.html   Page content, in English
style.css    All styles
i18n.js      Arabic text, jokes and the bug list
main.js      Themes, language, bugs and interactions
icon.svg     Logo
manifest.webmanifest  Name and icons for the phone home screen
assets/      App screenshots, the link preview image and icon sizes
```

To change text, edit it in `index.html`, then update the same `data-t` key in `i18n.js`.

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publishing

GitHub Pages serves the `main` branch from the root folder, so every push to `main` updates the site.

## Contact

[LinkedIn](https://www.linkedin.com/in/badawi-mohammad/) · [mohammadadbadawi@gmail.com](mailto:mohammadadbadawi@gmail.com)
