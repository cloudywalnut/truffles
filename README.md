# Truffles website

Next.js 16 (App Router), React 19, TypeScript and plain CSS. No database: all pages are built in advance.

    npm install
    npm run dev       # work on it at http://localhost:3000
    npm run check     # formatting and types
    npm run build     # build the live site; also checks the content
    npm start         # run the built site

## Where things are

| Folder         | What it holds                                                                                        |
| -------------- | ---------------------------------------------------------------------------------------------------- |
| `content/`     | Every text, photo reference and list. **Most changes happen only here.**                             |
| `public/work/` | Photos in use. `photos-removed/` holds photos that were not sharp enough; the site never shows them. |
| `app/`         | One folder per page.                                                                                 |
| `components/`  | The parts of each page, grouped by page. `ui/` holds the shared ones.                                |
| `styles/`      | One stylesheet per area. Colours are at the top of `base.css`.                                       |
| `lib/`         | Logo drawings, the opening sound and small helpers.                                                  |

## Common changes

- **Phone, WhatsApp, menu, greeting messages:** `content/site.ts`
- **Headline, slideshow, home page sections:** `content/home.ts`. To remove a section, delete its line in `app/page.tsx`.
- **Services:** `content/services.ts`. The home page tiles fill the grid exactly with six services.
- **About page, story, client list:** `content/about.ts`
- **Titles and introductions of the other pages:** `content/pages.ts`
- **Company profile:** replace `public/Truffles-Company-Profile.pdf` with a new file of the same name.

**Add a photo:** put a sharp `.jpg` in `public/work`, then add a line in `content/photos.ts`. Give a replaced photo a new file name, because browsers keep the old one for a month.

**Add a project:** add an entry in `content/projects.ts`. Its page, card and filter are made automatically. `hidden: true` takes a project off the site. International Industries, Golootlo and street activations are hidden until they have sharp photos.

**Add a blog article:** copy a file in `content/blog`, change it, and add it to the list in `content/blog/index.ts`. `draft: true` keeps it off the site.

If something is wrong, such as a missing photo or a link to a hidden project, `npm run dev` and `npm run build` stop and say what to fix (`content/check.ts`).

## Opening animation

`lib/opening.ts` decides when it plays, `styles/intro.css` draws the logo, `components/home/Intro.tsx` turns it into the seal and `lib/chime.ts` plays the sound (`VOLUME` sets how loud). To turn it off, remove `<Intro />` from `app/page.tsx` and the `openingScript` line from `app/layout.tsx`.

## Going live

On Netlify or Vercel, import the GitHub repository and deploy; no settings are needed. The site's address, used by link previews and the sitemap, is found automatically. On other hosting, set `NEXT_PUBLIC_SITE_URL`, for example `https://example.com`, before building.
