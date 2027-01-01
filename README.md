# DukaanAI website

The website for dukaanai.live. Plain HTML, CSS and JavaScript, so there is nothing to install or build.

**Engineers: start with [ENGINEERS.md](ENGINEERS.md).** How publishing works, and its history, is in [PIPELINE.md](PIPELINE.md).

## See it on your computer

Download the repository and open `index.html` in a browser.

## Where to change things

| I want to change | File |
| --- | --- |
| WhatsApp number and email | `js/config.js` |
| Headlines and text | `index.html` |
| Who the systems are for, problem cards, business types, check questions | `js/main.js` (lists at the top) |
| Colours and fonts | `css/style.css` (top of the file) |
| Card pictures | `images/art-*.svg` (keep the same file name to swap one) |
| Moving pattern at the top | `js/kolam.js` |

Every text is written twice, in English (`class="en"`) and Hindi (`class="hi"`). Change both.

To edit on GitHub, open the file, press the pencil icon, make the change and press **Commit changes**. Once this repository is connected in the Vercel project (Settings, Git), each change goes live by itself.

## Pictures and fonts

The logo, card pictures and moving pattern were drawn for DukaanAI. The pattern is a kolam, the dot-and-line design drawn outside homes in India.

Fonts are Hanken Grotesk, Source Serif 4, Anek Devanagari and Tiro Devanagari Hindi, all under the SIL Open Font License (`fonts/`).
