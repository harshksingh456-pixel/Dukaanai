# Engineers: start here

This is the one page to open before you change the DukaanAI website. It links to everything you need.

## Quick links

| What | Where | Who can open it |
| --- | --- | --- |
| Live website | https://dukaanai.live | Everyone |
| Code | https://github.com/harshksingh456-pixel/Dukaanai | Everyone can read. Saving changes needs an invite. |
| Edit in the browser | https://github.dev/harshksingh456-pixel/Dukaanai | Anyone signed in to GitHub |
| Proposed changes | https://github.com/harshksingh456-pixel/Dukaanai/pulls | Everyone |
| Bugs and to-dos | https://github.com/harshksingh456-pixel/Dukaanai/issues | Everyone |
| Publishing (Vercel) | https://vercel.com/celestial-engine/dukaanai/deployments | The owner only |
| How publishing works, and its history | [PIPELINE.md](PIPELINE.md) | Everyone |

## Getting access

Ask the owner to invite your GitHub username under
[Settings, Collaborators](https://github.com/harshksingh456-pixel/Dukaanai/settings/access).
Accept the invite from your email. Without one you can still fork the repository and open a pull request.

## Make a change

1. Get the code and start a branch:

   ```sh
   git clone https://github.com/harshksingh456-pixel/Dukaanai.git
   cd Dukaanai
   git switch -c fix-form-text
   ```

2. Run the site. There is nothing to install or build:

   ```sh
   python3 -m http.server 8000
   ```

   Open http://localhost:8000. Reload the page after each edit.

3. Go through the checks below, then push and open a pull request into `main`:

   ```sh
   git commit -am "Shorten the form heading"
   git push -u origin fix-form-text
   ```

4. Someone else reads it, then merges it.
5. Publish it. See "Is publishing automatic?" in [PIPELINE.md](PIPELINE.md). Then open the live website and check your change there.

Small text fix? Open the file on GitHub, press the pencil, and choose
"Create a new branch and start a pull request" when you save.

## Where things are

| To change | File |
| --- | --- |
| Contact email and WhatsApp number | `js/config.js` |
| Headlines and page text | `index.html` |
| Audiences and their systems, problem list, business types, check questions | `js/main.js`, lists at the top |
| Form, language button, moving tabs | `js/main.js`, below the lists |
| Colours and fonts | `css/style.css`, top of the file |
| Moving pattern at the top | `js/kolam.js` |
| Card pictures | `images/art-*.svg` |
| Files kept off the live site | `.vercelignore` |
| Forward from the old address | `vercel.json` |

## Check before you merge

- [ ] Every text you changed is changed in both English and Hindi. On the page these are `class="en"` and `class="hi"`; in the `js/main.js` lists they sit side by side.
- [ ] The page looks right at phone width and on a desktop.
- [ ] The हिंदी / English button still switches everything.
- [ ] The tab marker still moves as you scroll.
- [ ] The form still makes a message, and its send button opens an email (or WhatsApp, once a number is set).
- [ ] The browser console shows no errors.

## Good to know

- **This repository is public.** Never commit passwords, API keys or customer details. Everything in `js/config.js` is visible to visitors.
- **The form has no server.** It opens the visitor's own email app or WhatsApp with the message written. Nothing is stored, so there is no list of enquiries to look up.
- **WhatsApp wins over email.** As soon as `whatsapp` in `js/config.js` has a number, the form sends there.
- **Keep the ids in the lists.** In `js/main.js`, ids such as `b-wa` tie the cards, buttons and form together. Change the words freely, but rename an id everywhere or not at all.
