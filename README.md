# Gopal Kundu — Portfolio

Static portfolio site (HTML + CSS + vanilla JS), deployed to GitHub Pages by `.github/workflows/static.yml`.
Live: https://gopalkundu.com

## Folder structure

```
├── index.html               Main page (markup only)
├── bicycle-cad-design.html  Search landing page for bicycle CAD services
├── model-viewer.html        3D exploded-view page (embedded in the home page via iframe)
├── Gopal-Kundu-Resume.pdf   Kept at the root so the public link keeps working
├── favicon.ico              Must stay at the root
├── robots.txt, sitemap.xml  Must stay at the root
│
├── assets/
│   ├── css/
│   │   ├── main.css             All styles for index.html
│   │   └── model-viewer.css     Styles for model-viewer.html
│   ├── js/
│   │   ├── portfolio.js         Projects + certificates showcase, #manage editor, theme sync
│   │   ├── enhancements.js      Scroll / interaction effects
│   │   ├── shop.js              Shop section data + rendering
│   │   ├── testimonials.js      Testimonial marquee
│   │   └── model-viewer.js      three.js viewer (ES module)
│   ├── images/
│   │   ├── brand/               avatar, logos, og-image, loader logo
│   │   ├── icons/               favicons, apple-touch-icon
│   │   ├── tools/               software logos (Skills section)
│   │   ├── projects/            project photos
│   │   ├── certificates/        certificate scans (cert-N.webp) + badges/
│   │   └── shop/                shop photos (+ aladdin/ galleries)
│   ├── video/                   project animations
│   └── models/                  .glb 3D models
│
├── data/
│   └── projects.json        Project + certificate content (edit this, not the HTML)
│
└── .github/
    ├── workflows/static.yml     GitHub Pages deploy
    └── SECURITY.md
```

## Editing content

* **Add / edit a project or certificate**: open `https://gopalkundu.com/#manage`, edit, click
  *Download projects.json*, then replace `data/projects.json` in the repo.
* **Images**: put files in `assets/images/projects/` (or the matching folder) and reference them as
  `assets/images/projects/<name>.jpg`. Keep them under ~300 KB (resize / use WebP).
  Note: images uploaded through the #manage editor are embedded in the downloaded JSON as base64.
  Save them as files and paste their paths instead, otherwise `projects.json` grows back to many MB.
* **3D models for projects**: drop the `.glb` into `assets/models/` and set the project's model path to
  `assets/models/<name>.glb`.

## Local preview

```
python3 -m http.server 8000     # then open http://localhost:8000
```
(Opening `index.html` directly with file:// will not work: `data/projects.json` is loaded with fetch().)
