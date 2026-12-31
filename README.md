# Harithasree Sreedevan — Academic Website

A responsive, multi-page static academic website designed for GitHub Pages.

## Included pages
- Home
- About
- Research themes
- Publications
- Projects index and five individual project pages
- Medium blog feed
- CV
- Contact

## Publish with GitHub Pages
1. Extract this ZIP file.
2. Upload all files and folders to the root of your public repository named `YOURUSERNAME.github.io`.
3. Commit the changes to the `main` branch.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
6. Visit `https://YOURUSERNAME.github.io/`.

## Before publishing: personalise the site
1. **Contact details:** Edit `contact.html` and replace the email and profile placeholders with your public professional links.
2. **Medium:** Edit `assets/site.js`. Set `MEDIUM_USERNAME` to the username used in your Medium profile URL (without `@`) and set `MEDIUM_PROFILE_URL` to your profile URL.
3. **CV:** Add your PDF to the website root and name it exactly `Harithasree_Sreedevan_CV.pdf`.
4. **Publications:** Edit `publications.html` and add complete, verified citations, author lists, journal details and DOI links. The current entries are prompts/placeholders, not a complete bibliography.
5. **About/affiliation:** Review the academic biography and update position, institutional affiliation and dates to reflect your current status.
6. **Projects:** Review each project page and add exact datasets, dates, figures, findings and repository links. Text is intentionally general where detailed project metadata needs confirmation.

## Structure
```text
.
├── index.html
├── about.html
├── research.html
├── publications.html
├── projects.html
│   └── project detail pages
├── blog.html
├── cv.html
├── contact.html
└── assets/
    ├── style.css
    └── site.js
```

The site does not require a build system, package manager or local server. It is plain HTML, CSS and JavaScript.
