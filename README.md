# ★ UjalaOS ★

An interactive Y2K / Windows 98-style digital art space by Ujala Mazhar: studio gallery, MS Paint, collaborative poetry, mehndi studio, truck art racer, dhol beats, chat and guestbook.

## Files

| File | What's in it |
|---|---|
| `index.html` | The page layout: desktop, icons, windows |
| `style.css` | All the colors, fonts, animations and window styles |
| `script.js` | Everything interactive: windows, music, games, chat, guestbook |
| `images/` | Wallpaper and artwork |
| `media/` | The "Depressed" short film |

## Adding new artwork

1. Put the image in `images/` (for example `images/my-new-piece.webp`).
2. In `script.js`, find `STUDIO_ART_PIECES` and add an entry:
   `{"title": "My New Piece", "src": "images/my-new-piece.webp"}`
