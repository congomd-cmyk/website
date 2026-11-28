# elcongoallen.com

The website of Daniel "El Congo" Allen in English, German and Spanish. Live on Netlify: https://elcongoallen.netlify.app (GitHub repo and photos are already set up).

## Setup (one time, about 30 minutes)

1. **Photos:** copy the `assets` folder from your current website into `src/assets/`. Keep the file names: `el-congo-allen-golden-trumpet.jpeg`, `live.jpg`, `gallery-01.jpg` … `gallery-08.jpg` and `homepage-logo.png`.
2. **GitHub:** create a free account at github.com and a new repository called `elcongoallen-site`. Upload all the files from this folder to it.
3. **Netlify:** create a free account at netlify.com and choose *Add new site → Import from Git → GitHub → elcongoallen-site*. Netlify reads `netlify.toml` and builds the site by itself.
4. **Admin login:** in Netlify, go to *Project configuration → Access & security → OAuth → Install provider → GitHub*. Paste in the Client ID and Secret from a GitHub OAuth app. To create the app, go to github.com → Settings → Developer settings → OAuth Apps, and set the callback URL to `https://api.netlify.com/auth/done`.
5. In `src/admin/config.yml`, replace `YOUR-GITHUB-USERNAME` with your GitHub username.
6. **Booking form:** in Netlify, go to *Forms → enable form detection*. Then, under *Forms → Form notifications*, add an email notification to your booking address. Every enquiry from the site arrives there.
7. **Domain:** in Netlify, go to *Domain management → Add domain → elcongoallen.com*, then follow the DNS instructions at your domain provider.

## Making changes (the "back door")

Go to **https://elcongoallen.com/admin** and log in with GitHub. From there you can:

- **Texts (EN / DE / ES):** edit headlines, the biography, the three service pages and the Google titles and descriptions.
- **Concerts, music & photos:** add a concert. Upcoming dates appear at the top automatically, and past dates move to "Recent shows".
- **Contact & settings:** change your email, social media links and main photos.

Click **Save/Publish**. The live site updates in about one minute.

Note: concerts move from "Upcoming" to "Recent shows" every time the site rebuilds. If you want this to happen every day even when you change nothing, add a daily *Build hook* in Netlify.

## SEO checklist after launch

- [ ] Google Search Console: add the domain and submit `https://elcongoallen.com/sitemap.xml`
- [ ] Create a Google Business Profile as a "Musician" in Berlin, and link it to the website
- [ ] Put the website link in your Instagram, YouTube, Spotify for Artists and Bandcamp profiles, then add those links in Admin → Contact & settings
- [ ] Ask festivals, labels and partners (No Boundaries e.V., Agogo Records and others) to link to elcongoallen.com
- [ ] Fill in the Impressum address (required in Germany)

## For developers

```
npm install
npm start      # local preview at http://localhost:8080
npm run build  # output in _site/
```

The project uses Eleventy 3 and Sveltia CMS (which is compatible with Decap CMS). Content lives in `src/_data/`: `text/*.json` for page text, `ui/*.json` for buttons and labels, plus `events.json`, `media.json`, `gallery.json`, `people.json` and `site.json`.
