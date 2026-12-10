# Personal Profile React WebApp

MOBPROG Midterm Requirement. Built with React + Vite.

## Run it on your computer

```bash
npm install      # run once (downloads the packages)
npm run dev      # starts the website, open the link shown in the terminal
```

Because of GitHub Pages, the local link ends with the repository name,
for example `http://localhost:5173/mobprog-personal-profile/`.

## Folder structure

```
mobprog-personal-profile/
├── index.html                  page shell + Google Fonts link
├── vite.config.js              "base" = your GitHub repository name
├── package.json                scripts and packages
├── public/
│   ├── favicon.svg
│   └── images/                 PUT YOUR PHOTOS HERE (profile + gallery)
└── src/
    ├── main.jsx                starts React
    ├── App.jsx                 puts all components together
    ├── index.css               colors, fonts, base styles
    ├── data/
    │   └── profile.js          YOUR CONTENT (name, bio, skills, ...)
    ├── hooks/useActiveSection.js
    ├── utils/assetPath.js
    └── components/
        ├── Sidebar/            icon navigation (left on desktop, bottom on phone)
        ├── About/              circle photo + name + about me
        ├── Skills/
        ├── Projects/
        ├── Experience/
        ├── Gallery/            React picture gallery with photo viewer
        ├── Guestbook/          React form (no saving yet)
        ├── Contacts/
        ├── Footer/             copyright line
        ├── Section/            shared section wrapper
        └── Reveal/             fade-up scroll transition
```

## How to customize

1. Open `src/data/profile.js` and replace the placeholder text with your own.
2. Copy your photos into `public/images/` and update the file names in `profile.js`
   (for example `images/profile.jpg`).
3. Colors and fonts are at the top of `src/index.css` (the `:root` block).

## Deploy to GitHub Pages

1. In `vite.config.js`, make sure `base` matches your repository name.
2. Run `npm run deploy`.
3. On GitHub: Settings > Pages > Source: "Deploy from a branch" > Branch: `gh-pages` / `(root)` > Save.
4. Your link: `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`

## Resources

Credits are documented in the separate Word/PDF document.
