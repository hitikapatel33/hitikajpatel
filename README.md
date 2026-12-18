# Hitika Patel • Mechanical engineering portfolio

[Requirements and nine-phase roadmap](docs/portfolio-plan.md)

Phase 8 prerenders the homepage and all six detail pages, then React activates the interactive controls. The gallery and internship summaries link to six detail pages. The theme selector offers System, Light and Dark. Manual choices persist when browser storage is available. Assemble and Explode change the conceptual chamber illustration. The illustration is schematic. The only PDF bundled is a separate one-page résumé for review. About uses the UConn portrait and Leadership features the Diwali podium photo and two group photos. The original PDFs and employer images are excluded from production.

## GitHub Pages

The [Publish portfolio workflow](https://github.com/hitikapatel33/hitikajpatel/actions/workflows/pages.yml) checks and builds the site on each push to main. Only `dist/` is included in the Pages artifact.

1. In [Settings → Pages](https://github.com/hitikapatel33/hitikajpatel/settings/pages), set the source to **GitHub Actions**.
2. Open **Publish portfolio** in Actions, choose **Run workflow** on `main` and confirm. A build made before Pages activation skips the deployment job.
3. After deployment, check [the homepage](https://hitikapatel33.github.io/hitikajpatel/), a directly opened case study and the résumé download. Future pushes to main deploy automatically.

To roll back a change, revert the affected commit on main and check the new deployment.

## Local setup

Use Node.js 24 and npm. From the project folder run

```sh
npm ci
npm run dev
```

Open the Vite URL ending in `/hitikajpatel/`. Press Ctrl+C to stop.

## Checks

```sh
npm run lint
npm run build
npm run preview
```

Build runs strict TypeScript checks and writes production assets to `dist/`. The default path matches the repository name for GitHub Pages. For a custom domain, set the origin and root path together, for example `SITE_ORIGIN=https://example.com npm run build -- --base=/`.

Check both themes and keyboard focus with Tab and Enter. With reduced motion enabled, the layers should move immediately. At 320 px the diagram should fit without horizontal scrolling.

### Accessibility, speed and search

- After building, run `CHROME_CHANNEL=chrome npm run audit` with local Google Chrome. Alternatively, install Chromium with `npx playwright install chromium` and run `npm run audit`. The script starts and closes a temporary preview. It checks seven routes at five widths, doubled text at 640 px, axe rules on desktop and mobile, the skip link, menu focus and saved theme.
- For a manual check, use VoiceOver or another screen reader to navigate headings, read the verification table and operate the diagram controls. Automated checks cover only part of WCAG.
- The December 16, 2026 local Lighthouse 13.8 mobile homepage run scored 100 in performance, accessibility, best practices and SEO. Largest Contentful Paint was 0.8 s and Cumulative Layout Shift was 0.014. Rerun Lighthouse against the deployed URL to measure actual hosting conditions.
- Review `dist/sitemap.xml` and the generated canonical URLs before publishing. The default origin is derived from the current repository owner and set in `scripts/detail-pages.mjs`.
- To refresh the social preview after design changes, build first, run `CHROME_CHANNEL=chrome npm run social` and rebuild to include the new `public/portfolio.png`.

### Navigation and theme checks

- Open the local URL with `#projects` appended. Follow a section link, then use Back and Forward. Check that the underline follows the section and headings clear the sticky header.
- At mobile width, open Menu, tab through the links and press Escape. Focus should return to Menu. Select a link to close the menu and visit its section.
- Select Dark and reload. Choose System and change the OS theme. With storage blocked, check that theme changes still work for the visit.

### Introduction checks

- Choose Explore my work to reach Experience. The chamber caption goes directly to the thermal chamber case study.
- Download Résumé and confirm that the one-page PDF opens. Its editable source is [docs/resume.html](docs/resume.html). To update the download, print the source to PDF in Chromium using US Letter, default margins and no browser headers or footers. Replace `public/Hitika-Patel-Resume.pdf` after reviewing it.
- The optional portrait setting in the profile accepts a path relative to `public/` in `src`, pixel `width` and `height`, `alt`, a CSS `focalPoint` such as `50% 35%`, and `placement` of `intro`, `about` or `both`. Omit the setting for a portrait-free layout.

### Photo review

Open any Leadership photo to view it full size. Use the arrow keys to browse and Escape to close. The image descriptions and captions live in `src/components/CommunityPhotos.tsx`.

The two manufacturing photos, slip table rendering and 2016 controller screenshot in the ignored `local-photos/` folder are for development on localhost only. They are omitted from the production build. Do not expose the development server publicly. Review employer permissions before adding those assets to the public site.

### Experience checks

- Open `#about`, follow the quality link, and use Tab plus Enter or Space to toggle each question. Follow the manufacturing link at the bottom.
- Refresh `experience/quality/` and `experience/manufacturing/` under the site base. Both pages should load directly. Back to experience should focus the homepage section below the sticky header.
- Edit the shared internship and rotation records in `src/content/experience.ts`. Keep slugs stable for existing links. The postbuild script writes both static entry files using those records. The page body renders in React.

### Project checks

- Open `#projects` and tab to each title. Press Enter, refresh the page, then use All projects to return. Each case also links to the next one.
- Verify the thermal comparison at phone width. Requirements, ANSYS predictions and planned measurements should remain distinct.
- To add a project, duplicate a record in `src/content/projects.ts`. Use a unique lowercase slug with hyphens. Choose an illustration from `src/components/ProjectDrawing.tsx` or add a drawing and extend the illustration type. Leave status and dates out when unconfirmed.
- `npm run build` runs `scripts/detail-pages.mjs` to create one HTML entry per project and experience. Keep the trailing slash in shared URLs.

### Expertise through Contact

- Follow the six examples in Expertise. Five open case studies or internship pages. Community leadership scrolls to the volunteer timeline.
- Review the graduation date, GPA, coursework, leadership dates and contact details against current records before publication. The email link uses the visitor’s default mail app. The contact and introduction downloads should match.
- Edit skills, coursework and events in `src/content/background.ts`. Edit the email address, LinkedIn URL and expected graduation date in `src/content/profile.ts`. The résumé PDF is maintained separately.

### Motion and project media

- Scroll through the homepage. Sections reveal once, and desktop browsers with scroll timeline support move the drawing grid slightly. Compatible browsers transition between pages. All content remains available without these effects.
- Open each project. Use Tab and arrow keys or touch to compare heating patterns, follow the signal path, change the illustrative fan speed or assemble the shaker drawing. Choose Stopped to halt the fan. With reduced motion enabled, the captions and selections still change and the fan remains stationary.
- In `src/content/projects.ts`, optional `preview` records accept a caption and a still image or a video with poster, transcript and optional WebVTT captions. Provide captions for spoken content. Use paths relative to `public/` for still images and base-aware URLs for video sources and posters. The gallery uses animated drawings. Photos and screenshots appear inside case studies. Videos play on request on the detail page. A model record currently displays its fallback image.
- The chamber chart uses the six heating samples in the ANSYS screenshot. Select an hour or use the arrow keys to inspect the three temperatures. Click an engineering figure to enlarge it. No project films or native CAD models are bundled. Animation timing is illustrative. Drawings remain usable without network media.

## Editing the preview

- Section labels and IDs live in `src/content/sections.ts`. The matching content lives in `src/pages/Home.tsx`.

- Change the name, tagline, introduction and interests in `src/content/profile.ts`. Save to see the result in the development server.
- Edit palette and typography in `src/styles/system.css`. The Latin font files come from local Fontsource packages.
- The chamber study in `src/components/MaterialStudy.tsx` illustrates the three materials on page 6 of the portfolio. The geometry is schematic and dimensions are exaggerated.
- `src/types/portfolio.ts` describes future projects, experience, optional portraits and evidence. For example, a modeled result can be recorded as `{ kind: 'simulation', description: 'ANSYS predicted a 138.9°F exterior.' }`.

Keep private originals outside the repository. Only approved files should enter the website.
