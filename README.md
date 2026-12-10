# UkrainiX homepage (first draft)

A plain HTML + CSS site. No frameworks, no build step and nothing to install.

**To view it:** open `index.html` in any browser (double-click it).

**To publish it:** upload the whole folder to any static host (GitHub Pages, Netlify drag-and-drop, or a school or club web server).

```
index.html      the page: all text lives here
css/style.css   the look: colours, fonts and layout for phone, tablet and computer
css/fonts.css   brand fonts (Comfortaa, Montserrat), stored in fonts/
js/main.js      small helpers: phone menu, header and menu highlight, tabs, slider arrows, running line
images/         placeholder pictures (photo-*.svg) and the cross-stitch band
images/photos/  real team photos (from the team portfolios)
images/logo/    the logo files the site shows now
images/logo-sets/  logo versions for seasons and events (main, winter, ...)
renders/        screenshots of this draft
```

Every block in `index.html` starts with a comment in capitals (`LATEST NEWS`, `EVENTS`, ...) that explains how to edit it. You only need a text editor such as VS Code or Notepad.

---

## Add a news item (the block that changes most often)

1. In `index.html`, find `LATEST NEWS`.
2. Copy one whole `<article class="news-card ...">` ... `</article>` block.
3. Paste it at the **top** of the list, because the newest item goes first.
4. Change the date, the tag (the small pill), the title and the text.
5. Delete the **last** card, so there are still 8.

There are two kinds of card:

| Kind | Class | What it has |
|---|---|---|
| Photo card | `news-card news-card--photo` | an `<img>`, a tag, a date, a title and text |
| Colour card | `news-card news-card--blue` (or `--yellow`, `--orange`, `--outline`) | a big date instead of a photo |

On a computer the 8 cards form a 4 x 2 grid. To keep the checkerboard look, alternate photo and colour cards (row 1: colour, photo, colour, photo; row 2: photo, colour, photo, colour). On phones the cards become a row you swipe, so the order there is simply newest first.

Example of a colour card:

```html
<article class="news-card news-card--yellow">
  <p class="news-card__date"><b>20</b> January 2027</p>
  <div>
    <span class="pill pill--blue">Robot Games</span>
    <h3 class="news-card__title">Short title</h3>
    <p class="news-card__text">One or two sentences.</p>
  </div>
</article>
```

## Other blocks

- **Events** (`EVENTS`): edit the text inside each tab panel. The button under the text can link anywhere.
- **What we've built** (`PROJECTS`): one `<article class="slide project">` per project. If you add or remove one, update the `01 / 05` numbers. Put the real links in the Documentation and 3D model buttons (they are `#` for now), or delete a button if there's no file yet.
- **Achievements** (`ACHIEVEMENTS`): one `<li class="award ...">` per award. Write each award once; the script repeats the row so it loops. Colours: `award--blue`, `--yellow`, `--outline`, `--orange`.
- **Our story** (`OUR STORY`): each year is a button plus a panel with the same number. To add a year, add both and change `--years: 5` on the `<div class="story">` line. `--active: 1` is the year that opens first (counting from 0, so 1 = 2024).
- **People** (`OUR MOST EXPERIENCED`): one `<article class="slide person">` per person. Check consent before you publish the full name or photo of anyone under 18.
- **Partners** (`PARTNERS`): one `<article class="partner">` each. Every second one has `partner--flip`, so the rows zigzag.
- **Sister teams** (`SISTER TEAMS`): to add a team, copy one `<article class="team-card">` block and paste it just above the dashed "Your school next?" card, which always stays last. Change the initials in the circle, the FTC number, the city, the name and the text. The circle colours alternate by themselves, and you can put the team's logo inside the circle instead of the letters.

## Photos

Real photos live in `images/photos/`. Slots that still show a coloured placeholder (`images/photo-blue.svg`, `photo-yellow.svg`, ...) are waiting for a photo.

1. Put the photo in `images/photos/` (JPG, about 1200 to 1600 px on the long side is plenty).
2. Change `src="images/photo-blue.svg"` to your file name, for example `src="images/photos/robot-games-dec.jpg"`.
3. Rewrite the `alt="..."` text so it says what the photo shows. Screen readers read it out.

Photos are cropped to fit automatically, so their exact size doesn't matter. If a crop cuts off heads, add `style="object-position: 50% 20%"` to the `<img>`: the second number moves the visible part up (smaller) or down (bigger).

## Menu (header)

On phones and tablets the menu is a bar that stays at the top of the screen. On computers 1200 px and wider it becomes a slim sidebar fixed on the left, with the yellow "Contact us" button and social links at the bottom. Both use the same links, in the `<nav class="nav">` block near the top of `index.html`. To add a menu item, copy one `<a href="#...">` line and point it at a section's `id`. The sidebar marks the section you are reading with a yellow line. Its width is `--sidebar-w` in `css/style.css`.

## Logo, cat and seasonal logos

All logo pictures live in `images/logo/`, as three files with fixed names:

| File | Where it shows |
|---|---|
| `logo.svg` | header and footer (logo for blue backgrounds) |
| `logo-primary.svg` | inside the round cream badge at the top of the page (logo with the blue pill) |
| `cat.svg` | the cat lying on the projects slider and on the footer |

The page always shows whatever is in `images/logo/`, so **to change the logo you only replace files. You never edit the code.**

All of these are exported from the team's Figma "Brand" file. Each SVG starts with a comment that names the Figma layer it came from.

**For a season or special event**, ready-made sets are in `images/logo-sets/`, each with all three files:

| Set | Header and footer | Round badge | Cat |
|---|---|---|---|
| `main` | the everyday logo | cat on the blue pill | the cat |
| `winter` | cat in a Santa hat | round winter logo (snow) | cat in a Santa hat |
| `spring` | green pill | round spring logo (meadow) | the cat |
| `summer` | sand pill | round summer logo (beach) | the cat |
| `red-black` | red pill | round red and black logo | the cat |
| `robot-games` | logo with "ROBOT GAMES" in yellow | logo with "ROBOT GAMES" | the cat |

1. Copy the three files from a set's folder into `images/logo/`, replacing the old ones.
2. To go back, copy the files from `images/logo-sets/main/`.

Every set has all three files, so switching straight from one set to another (winter to spring, say) never leaves an old file behind.

**To add a new set:** export the version from Figma as SVG, save it in a new folder in `images/logo-sets/` with the same three file names, and copy `cat.svg` from `main/` if the cat doesn't change. Other names or PNG files work too, but then you have to change the file name in `index.html`.

The header and footer logos have a fixed height (set in `css/style.css`), so a taller logo, like the winter one with its hat, shows a little smaller. If a new cat lies a little too high or too low on the slider and footer, change `--cat-floor` at the top of `css/style.css`. It says where the cat's belly is, as a share of the cat's width measured from the bottom of the picture. The tail hangs below that line, over the edge.

The cat is a free Freepik (now Magnific) image, and its licence requires a credit, so the footer bar says "Cat illustration: Designed by Magnific". Keep that line while the cat is on the site.

## Contacts

- The `CONTACT` block has no form, just a list of ways to reach the team: email (ukrainix.ftc@gmail.com), two Telegram accounts (@wilofer for the team and @MarynGo for Maryna, the main mentor), Instagram and Facebook.
- Each contact is one `<li>` line. To add, remove or change one, edit that line: the small grey label is in `<small>`, the big blue text in `<b>`, and the link in `href`.
- The footer's "Contact" column has the same email, Instagram, Facebook and Telegram (@wilofer) links.

## Colours and fonts

All brand colours are at the top of `css/style.css` (`--blue`, `--cream`, `--orange`, `--yellow` ...), taken from the team's Figma "Brand" file. Change a value there and it changes across the whole page. Orange is never used for text on cream, because it's too hard to read.
