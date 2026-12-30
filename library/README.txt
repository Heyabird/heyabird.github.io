Copy the entire reading-library folder beside your web page. Paste this inside the body where you want the library to appear.

<script src="./reading-library/embed.js"></script>

Host both on the same origin for automatic resizing. Adjust the folder path if needed. The iframe isolates the library CSS. No build, dependencies or server-side code required. Open reading-library/index.html for the standalone page. For a local embed test, serve the parent directory with python3 -m http.server 8000 --bind 127.0.0.1 and visit http://127.0.0.1:8000/demo.html.

Edit the pipe-separated entries in library.js in place. Each row uses title | month | location | viewing or reading language | creator | original language | genre | country | themes | year | day. The zero-based row number links each entry to its cover, type and special ordering. Keep row positions when editing. Replace images in covers/ using the same filenames. The legend totals are in index.html. Styles are in library.css.

Notes are stored per browser and origin in localStorage, with no sync. Existing personal notes are not in this package. The embedded and standalone website versions share storage on the same origin.

Gowun Dodum is included under LICENSE-font.txt. The third-party covers and posters are not covered by the font license. Check permissions before publishing them.
