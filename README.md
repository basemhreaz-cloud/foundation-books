# English Seventh Books — foundation books store

A small static store for the three foundation books. No build step, no framework,
no paid hosting. It is plain HTML, one stylesheet, one tiny script, and images.

## Pages

- `index.html` — home: the three books, why the series, how to order.
- `book-l1.html` — Level 1, تأسيس الحروف / ABC Foundation (120 pages).
- `book-l2.html` — Level 2, تأسيس الأصوات / Phonics (253 pages).
- `book-l3.html` — Level 3, تأسيس الجمل / My First Sentences (176 pages).

Arabic is the default; the EN button in the header switches the whole page to
English and flips the layout left to right. The choice is remembered in the browser.

## How ordering works now

Every order button opens WhatsApp with a ready message that names the book.
No price is printed anywhere. The price and the shipping are agreed on WhatsApp
before an order is confirmed.

## Adding prices and shipping (no rebuild)

Everything commercial lives in `config.js`:

```js
books: {
  l1: { price: null, ... }   // set 80 to show "80 ج.م"
},
shipping: {
  fee: null,                 // set 50 to show a flat shipping fee
  freeOver: null,            // optional
  note: { ar: '...', en: '...' }
}
```

- `price: null` keeps the price hidden. `price: 80` shows it on the home page
  and on that book's page.
- `shipping.fee: 50` shows a shipping fee. Leave `null` and only the note shows.
- The order message text sits in `books.<id>.order.text`. If you change it,
  regenerate `order.url` (a `wa.me` link with the text already encoded) so the
  Arabic arrives correctly.

Editing `config.js` on GitHub and committing is enough. GitHub Pages serves the
change in about a minute; nothing needs rebuilding.

## Files

```
index.html  book-l1.html  book-l2.html  book-l3.html
style.css   app.js        config.js
assets/     covers, back covers, sample pages, logo
fonts/      IBM Plex Sans Arabic (400/600/700), Bricolage Grotesque (600/700)
favicon-64.png  apple-touch-icon.png  robots.txt  .nojekyll
```

## Notes

- The book covers and sample pages are the print files, exported to web images.
- Sample pages exist for Level 1 and Level 2. Level 3 shows its back cover only,
  because the full Level 3 print file is not in the Drive folder the others came from.
- Fonts are self-hosted, so the store makes no third-party requests.
- Images are lazy-loaded below the fold and total under 1 MB.
