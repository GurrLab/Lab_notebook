<!--
  ✅ MAINTAINER CHECKLIST (this comment is hidden on GitHub)
  Before sharing this template with the lab, search this file for "REPLACE-ME" and fill in:
    1. COMES website URL
    2. Lab contact names / channel
  Repo settings to set once on GurrLab/Lab_notebook: Settings → General → tick "Template repository";
  Settings → Pages → main / (root); About ⚙️ → tick "Use your GitHub Pages website".
  Also double-check the OSU brand guide link in the "Logos" section.
-->

# 🌊 Gurr Lab Notebook Template

**Welcome to the Gurr Lab!** 👋

This repository is a template for your personal **open lab notebook**: a website where you keep
research notes, document protocols, and track your projects. It's built on GitHub Pages, so it's free,
it's online, and you write everything in plain Markdown. No web design experience needed.

By the end of this guide you'll have:

- ✅ your own copy of this repository
- ✅ a live website at `https://<your-username>.github.io/...`
- ✅ your first notebook post and your first project
- ✅ your name, title, logo and colors on the site

Plan on about **20 minutes** for the whole thing.

---

## 📚 Contents

1. [Lab links](#-lab-links)
2. [What you're getting](#-what-youre-getting)
3. [Before you start](#-before-you-start)
4. [Step 1: Get your own copy of the repository](#-step-1-get-your-own-copy-of-the-repository)
5. [Step 2: Turn on your website](#-step-2-turn-on-your-website)
6. [Step 3: Put your name on it](#-step-3-put-your-name-on-it)
7. [Naming your website: title and web address](#-naming-your-website)
8. [Map of the repository: what to edit and what to leave alone](#-map-of-the-repository)
9. [Adding a notebook post](#-adding-a-notebook-post)
10. [Adding a project](#-adding-a-project)
11. [Make it your own: titles, themes, logos and more](#-make-it-your-own)
12. [Working on your computer instead of the browser](#-working-on-your-computer-optional)
13. [Lab notebook good practice](#-lab-notebook-good-practice)
14. [Troubleshooting](#-troubleshooting)
15. [Cheat sheet](#-cheat-sheet)

---

## 🔗 Lab links

| | |
|---|---|
| 🌐 **Gurr Lab website** | [gurr-lab.com](https://gurr-lab.com) |
| 🧭 **Gurr Lab onboarding** (start here if you're new!) | [GurrLab Onboarding & Resources](https://gurrlab.github.io/Onboarding/) |
| 🐙 **Lab GitHub organization** | [github.com/GurrLab](https://github.com/GurrLab) |
| 🦪 **Coastal Oregon Marine Experiment Station (COMES)** | [REPLACE-ME: COMES website](https://REPLACE-ME) |
| 🦫 **Oregon State University** | [oregonstate.edu](https://oregonstate.edu) |
| 💬 **Questions?** | Ask in REPLACE-ME (lab Slack/Teams channel) or contact REPLACE-ME (lab manager) |

> **New to the lab?** Work through the onboarding guide first (accounts, safety training, data policies),
> then come back here to set up your notebook.

---

## 🧰 What you're getting

| Page | What it does |
|---|---|
| **Home** | Your intro, your 5 most recent notebook posts, and your active projects |
| **Notes** | Every notebook post, newest first, filterable by course/category and tag |
| **Projects** | A board with columns *Ideas → In progress → Paused → Done* and automatic progress bars |
| **About** | A page about you and your research |
| **Search** | Press <kbd>/</kbd> anywhere to search all notes and projects |

It also includes Oregon State colors and logos, light and dark mode, a phone-friendly layout,
math equations (LaTeX), and code highlighting.

---

## ✅ Before you start

You need:

1. **A GitHub account.** Sign up free at [github.com/signup](https://github.com/signup).
   Your username becomes part of your website address, so choose something professional
   (e.g. `jsmith-osu`, not `fishlover99`).
2. **A web browser.** That's it. You can do everything below on github.com.

> 🎓 **Tip:** Students can get free extra GitHub features (including Codespaces hours) through
> [GitHub Education](https://education.github.com/pack).

---

## 🍴 Step 1: Get your own copy of the repository

Pick **one** option. If you're not sure, use **Option A**.

### Option A: "Use this template" (recommended, all in the browser)

1. Go to the template repository: **[github.com/GurrLab/Lab_notebook](https://github.com/GurrLab/Lab_notebook)**
2. Click the green **Use this template** button (top right) → **Create a new repository**.
3. Fill in the form:
   - **Owner:** your GitHub username
   - **Repository name:** choose one:

     | Name your repo… | Your site address will be… | Use it when… |
     |---|---|---|
     | `<your-username>.github.io` | `https://<your-username>.github.io` | This is your main personal site (you can only have one of these) |
     | `lab-notebook` (or any name) | `https://<your-username>.github.io/lab-notebook` | You already have a personal site, or want to keep it separate |

   - **Visibility:** **Public** (free GitHub Pages sites need a public repo)
4. Click **Create repository**. You now have your own copy, and nothing you do will affect the template or anyone else's site.

### Option B: Clone it to your computer with Git

Use this if you're comfortable with the command line and want to edit locally.

1. First do **Option A** (so you have your own repo on GitHub to push to).
2. Clone **your** new repo (not the template):

   ```bash
   # Pick where you keep your code, e.g. ~/Documents/GitHub
   cd ~/Documents/GitHub

   # Replace <your-username> and <repo-name> with yours
   git clone https://github.com/<your-username>/<repo-name>.git
   cd <repo-name>
   ```

3. After you edit files, send your changes back to GitHub:

   ```bash
   git add .
   git commit -m "Add notebook post for Dec 3 respirometry trial"
   git push
   ```

> Prefer buttons to commands? [GitHub Desktop](https://desktop.github.com) does the same thing:
> **File → Clone repository**, edit your files, then **Commit** and **Push origin**.

---

## 🚀 Step 2: Turn on your website

### 2a. Publish the site

1. In **your** repository, click **⚙️ Settings** (top menu) → **Pages** (left sidebar).
2. Under **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` and folder `/ (root)` → **Save**
3. Wait about 1 to 2 minutes. Click the **Actions** tab to watch the build. A green ✅ means it's live.
4. Go back to **Settings → Pages**. Your site's address is shown at the top, for example
   `https://<your-username>.github.io/<repo-name>/`. Bookmark it! 🎉

### 2b. Put a clickable link to your site in the repo's About box

Visitors to your repository should be able to click straight through to your notebook website.
This link lives in the **About** box on the right-hand side of your repo's main page. It's a repository
setting, so it **does not copy over** from the template. Every lab member sets it once:

1. Go to your repository's main page (the **<> Code** tab).
2. On the right, find **About** and click the **⚙️ gear icon** next to it.
3. In the box that opens:
   - **Description:** one line about your notebook, e.g. `Jordan Smith's lab notebook · Gurr Lab, OSU`
   - **Website:** tick ✅ **Use your GitHub Pages website**. This fills in your site address for you.
     (Don't see the checkbox? Finish **2a** first and wait for the green ✅, or paste the address from
     **Settings → Pages** into the Website box yourself.)
   - **Topics** (optional): e.g. `lab-notebook`, `gurr-lab`, `oregon-state`
4. Click **Save changes**.

Your site's link now appears under **About** with a 🔗 icon. Click it to open your notebook.

> 🔁 **If you rename your repository later**, your site address changes too (see
> [Naming your website](#-naming-your-website)). Repeat **2b** afterwards so the About link points to the new address.

---

## ✏️ Step 3: Put your name on it

All your basic settings live in **one file**:

📄 **`_config.yml`** (in the top folder of your repository)

To edit it in the browser: open the file on GitHub → click the ✏️ pencil icon → make changes →
click **Commit changes…** → **Commit changes**.

Change these lines:

```yaml
title: "My Notebook"          # → e.g. "Jordan's Lab Notebook" (browser tab)
author: "Your Name"           # → your name (also builds the home page heading)
home_heading: ""              # → optional custom home page heading
tagline: "Notes, projects, and things I'm learning."   # → one line about your research
description: "An open-source notebook for my classes and projects."

links:
  github: "your-github-username"   # → your GitHub username
  email: ""                        # → e.g. "smithj@oregonstate.edu"
  website: ""
  linkedin: ""                     # → just the part after linkedin.com/in/
```

### Your home page heading

The big heading on your home page reads **"Your Name's Lab Notebook"** until you change it.
It's built from `author:` in 📄 **`_config.yml`**, so changing your name there updates the heading:

| In `_config.yml` | Home page heading |
|---|---|
| `author: "Jordan Smith"` | Jordan Smith's Lab Notebook |
| `author: "Jordan"` | Jordan's Lab Notebook |

**Want different wording?** Fill in `home_heading:` and it replaces the automatic heading:

```yaml
home_heading: "Chris' Lab Notebook"           # names ending in "s"
home_heading: "Jordan Smith · Oyster Physiology Notebook"
home_heading: ""                              # back to the automatic "<author>'s Lab Notebook"
```

> Your name also appears in the footer (© year Your Name). Changing `author:` updates both.

Next, swap the placeholder profile picture and team profile link for your own.
See [Your profile picture and team profile link](#your-profile-picture-and-team-profile-link).

Then rewrite 📄 **`about.md`** in your own words: who you are, what you study, your role in the lab.

Wait about a minute, refresh your site, and you'll see your name in the heading. ✨

> ⚠️ In `_config.yml`, keep the spacing exactly as it is. Use **spaces, not tabs**, and wrap any
> text containing a colon (`:`) in quotes.

---

## 🏷️ Naming your website

Your website has two names. You can change either one at any time:

| What | Where it shows | How to change it |
|---|---|---|
| **Site title** | Browser tab, search results, link previews | `title:` in 📄 `_config.yml` |
| **Home page heading** | The big heading on your home page | `author:` (or `home_heading:`) in 📄 `_config.yml`. See [Step 3](#-step-3-put-your-name-on-it) |
| **Web address (URL)** | The address bar, and the link in your repo's About box | Your **repository's name** |

### Change the site title
Open 📄 `_config.yml`, click ✏️, and edit the first setting:

```yaml
title: "Jordan Smith's Lab Notebook"
```

Commit, and the browser tab shows the new name in about a minute.
To also show it in the top bar, set `show_title_in_header: true`.

### Change the web address
Your address is built from your GitHub username and your repository's name:

| Repository name | Website address |
|---|---|
| `Lab_notebook` | `https://<your-username>.github.io/Lab_notebook/` |
| `jsmith-notebook` | `https://<your-username>.github.io/jsmith-notebook/` |
| `<your-username>.github.io` | `https://<your-username>.github.io/` (your one main personal site) |

To rename it:

1. Go to **⚙️ Settings** → **General**.
2. Under **Repository name**, type the new name (lowercase and dashes are easiest, e.g. `jsmith-notebook`) → **Rename**.
3. Wait 1 to 2 minutes for the site to rebuild at the new address. **The old address stops working.**
4. Redo [Step 2b](#2b-put-a-clickable-link-to-your-site-in-the-repos-about-box) so the About link uses the new address.
5. Update anywhere else you shared the old link (email signature, CV, the lab website).

> 💡 You don't need to change any files when you rename. The template works out the new address by itself.
> The one exception is images you added with a path starting `/<old-repo-name>/assets/...`: change those to the new name.

---

## 🗺️ Map of the repository

Paths are from the top (root) folder of your repo. If you cloned it to `~/Documents/GitHub/lab-notebook`,
then `_notes/welcome.md` is at `~/Documents/GitHub/lab-notebook/_notes/welcome.md`, and on GitHub it's at
`https://github.com/<your-username>/<repo-name>/blob/main/_notes/welcome.md`.

```text
<repo-name>/
├── _config.yml                  ✏️  EDIT: your name, title, theme, logos, links, board columns
├── about.md                     ✏️  EDIT: your About page
├── README.md                    ✏️  optional: this guide (not shown on your site)
│
├── _notes/                      ➕  ADD your notebook posts here (one .md file each)
│   ├── welcome.md                   example (delete when ready)
│   ├── 2026-11-12-rna-extraction-batch-1.md   example lab-day post, linked to the qPCR project
│   ├── markdown-cheatsheet.md       example and handy reference
│   ├── cs101-recursion.md           example
│   └── linear-algebra-vectors.md    example
│
├── _projects/                   ➕  ADD your projects here (one .md file each)
│   ├── qpcr-10-gene-panel.md        example: full qPCR workflow, figures, draft methods
│   ├── personal-website.md          example
│   └── study-group-app.md           example
│
├── _templates/                  📋  COPY from here when making new files (not shown on site)
│   ├── note.md                      blank notebook post
│   └── project.md                   blank project
│
├── assets/
│   ├── img/                     ➕  ADD images, your photo, and logos here
│   │   ├── osu-logo-light.png       logo for light mode (white header)
│   │   ├── osu-logo-dark.png        logo for dark mode (black header)
│   │   ├── profile-placeholder.png  placeholder profile picture (replace with your photo)
│   │   ├── gurrlab-logo-light.png   Gurr Lab logo, light mode
│   │   └── gurrlab-logo-dark.png    Gurr Lab logo, dark mode
│   ├── css/style.css            🎨  optional: colors, fonts, logo size, themes
│   └── js/main.js               🚫  leave alone: search, filters, dark-mode button
│
├── _layouts/                    🚫  leave alone unless you know HTML: page structure
├── _includes/                   ⚙️  advanced: header, footer, cards
│   ├── header.html                  menu links
│   ├── footer.html                  footer text and links
│   └── head.html                    browser-tab icon
│
├── index.html                   ⚙️  advanced: home page layout
├── notes.html                   ⚙️  advanced: Notes page layout
├── projects.html                ⚙️  advanced: Projects board layout
├── search.json, 404.html        🚫  leave alone
├── Gemfile, .gitignore, LICENSE 🚫  leave alone
```

**Rule of thumb:** day to day, you'll only touch **`_notes/`**, **`_projects/`** and **`assets/img/`**.
Setup is **`_config.yml`** and **`about.md`**.

---

## 📝 Adding a notebook post

Each notebook post is one Markdown (`.md`) file in the **`_notes/`** folder.

### In the browser

1. Open the template: 📄 **`_templates/note.md`** → click the **Copy raw file** button (📋 icon).
2. Go to the 📁 **`_notes/`** folder → **Add file** → **Create new file**.
3. Name the file, for example:

   ```text
   _notes/2026-12-03-oyster-respirometry-trial-1.md
   ```

   **File name rules:** lowercase, words separated by dashes `-`, no spaces, ends in `.md`.
   Starting with the date (`YYYY-MM-DD-`) keeps the folder in order. The file name becomes the web address:
   `https://<your-site>/notes/2026-12-03-oyster-respirometry-trial-1/`
4. Paste the template, fill in the top section, write your notes, and click **Commit changes**.

### What goes at the top ("front matter")

The block between the two `---` lines tells the site about your post:

```yaml
---
title: "Oyster respirometry: trial 1"
date: 2026-12-03
course: "Respirometry"
tags: [oysters, respirometry, methods]
summary: "First run of the new chambers. Calibration notes and issues."
project: "Oyster Thermal Tolerance"
math: true
---
```

| Field | Required? | What it does |
|---|---|---|
| `title` | ✅ yes | Title of the post. Use quotes if it contains a colon. |
| `date` | ✅ yes | `YYYY-MM-DD`. Posts are sorted by this. |
| `course` | optional | A category, shown as a colored label and a filter button. Use it for a class (`"FW 315"`), an experiment, or a theme (`"Field work"`, `"Protocols"`, `"Lab meeting"`). |
| `tags` | optional | Keywords in square brackets, separated by commas. Each one becomes a filter button. |
| `summary` | optional | One sentence shown on the post's card. |
| `project` | optional | Links the post to a project. Must **exactly match** that project's `title`. |
| `math` | optional | `true` turns on LaTeX math: `$inline$` and `$$display$$`. |

### Example post

```markdown
---
title: "Oyster respirometry: trial 1"
date: 2026-12-03
course: "Respirometry"
tags: [oysters, methods]
summary: "First run of the new chambers."
project: "Oyster Thermal Tolerance"
---

## Goal
Test the new chambers with 6 juvenile oysters at 15 °C.

## Setup
- Chamber volume: 250 mL
- Sensor calibrated at 0% and 100% air saturation

## Results
![O2 trace from chamber 3](/assets/img/notes/2026-12-03-chamber3.png)

| Chamber | Oyster mass (g) | MO₂ (µmol/h) |
|---|---|---|
| 1 | 2.1 | 4.3 |

## Problems / next time
- [ ] Chamber 5 leaked; replace the O-ring
- [ ] Ask about the flush timing at lab meeting
```

### Adding images to a post

1. Go to 📁 **`assets/img/`** → **Add file** → **Upload files**.
   To keep things tidy, create a subfolder by typing `notes/` before the file name, e.g.
   `assets/img/notes/2026-12-03-chamber3.png`.
2. In your post: `![Describe the image](/assets/img/notes/2026-12-03-chamber3.png)`

> 💡 **Images that always work**, whatever your repo is named: write the path like this
> (see `_projects/qpcr-10-gene-panel.md` for a real example):
> `![Describe the image]({{ '/assets/img/notes/2026-12-03-chamber3.png' | relative_url }})`
>
> 💡 Keep images under ~1 MB (export as `.jpg` for photos, `.png` for plots).
> If your repo is **not** named `<username>.github.io`, start the path with your repo name:
> `/lab-notebook/assets/img/...`

### Want to see everything Markdown can do?

Open the example post 📄 **`_notes/markdown-cheatsheet.md`**. It has headings, lists, checklists,
code, tables, math and images, and you can copy from it.

---

## 🗂️ Adding a project

Each project is one Markdown file in the **`_projects/`** folder. It shows up as a card on the
**Projects** board, and active ones also appear on your home page.

### In the browser

1. Copy 📄 **`_templates/project.md`**.
2. Go to 📁 **`_projects/`** → **Add file** → **Create new file**.
3. Name it, e.g. `_projects/oyster-thermal-tolerance.md`
   (address: `https://<your-site>/projects/oyster-thermal-tolerance/`).
4. Paste, fill in, and commit.

### Project front matter

```yaml
---
title: "Oyster Thermal Tolerance"
status: active
summary: "How do juvenile oysters respond to marine heatwaves?"
start: 2026-10-01
due: 2027-06-15
tags: [oysters, physiology]
repo: "https://github.com/<you>/oyster-thermal"
demo: ""
tasks:
  - name: "Write experimental design"
    done: true
  - name: "Build respirometry chambers"
    done: true
  - name: "Run trial 1"
    done: false
  - name: "Analyze data in R"
    done: false
---

## Goal
## Methods
## Log
**Dec 3.** First respirometry trial. See notes.
## Resources
```

| Field | Required? | What it does |
|---|---|---|
| `title` | ✅ yes | Project name. Notes link to it by this exact text. |
| `status` | ✅ yes | Which column it appears in: `idea`, `active`, `paused` or `done`. |
| `summary` | optional | One sentence on the card. |
| `start`, `due` | optional | Dates as `YYYY-MM-DD`. Cards in a column are sorted by due date. |
| `tags` | optional | Keywords shown on the card. |
| `repo`, `demo` | optional | Links to code or a live demo. Leave as `""` to hide. |
| `tasks` | optional | Checklist. The **progress bar** is calculated from it: 2 of 4 `done: true` = 50%. |

### Everyday project updates

| To… | Do this |
|---|---|
| Move a project to another column | Change `status:` (e.g. `active` → `done`) |
| Tick off a task | Change that task's `done: false` → `done: true` |
| Add a task | Copy a `- name: … / done: …` pair and keep the same indentation |
| Show a note on the project page | Add `project: "Exact Project Title"` to the note's front matter |
| Keep a running log | Add dated entries under `## Log` below the front matter |

> ⚠️ YAML is picky about indentation. Each task starts with **two spaces**, then `- name:`,
> and `done:` lines up under `name:`.

---

## 🎨 Make it your own

Everything below is optional. Change as much or as little as you like.

### Site title, name and tagline
📄 `_config.yml` → `title` (browser tab), `author` (home page heading and footer), `home_heading` (custom heading), `tagline`, `description`. See [Step 3](#-step-3-put-your-name-on-it).

### Your profile picture and team profile link
Your home page shows a round profile picture next to the heading, plus a **"View my Gurr Lab team profile →"** link.
Clicking either one opens your profile on the lab website. Both start as **placeholders** (an OSU logo, and the main
team page), so replace them:

1. **Add your photo.** Go to 📁 `assets/img/` → **Add file** → **Upload files** and upload a photo of yourself,
   e.g. `assets/img/me.jpg`. A square photo (at least 300 × 300 px) works best. It's shown as a circle.
2. **Find your team profile.** Go to [gurr-lab.com/team](https://gurr-lab.com/team), click your profile, and copy its address
   from the browser's address bar. Not listed yet? Ask the lab manager to add you, and leave the placeholder in for now.
3. **Update 📄 `_config.yml`:**

   ```yaml
   avatar: "/assets/img/me.jpg"                       # was /assets/img/profile-placeholder.png
   team_profile: "https://gurr-lab.com/team/..."      # paste your profile's address here
   ```

| To… | Set |
|---|---|
| Use your own photo | `avatar: "/assets/img/me.jpg"` |
| Hide the picture | `avatar: ""` |
| Link to your team profile | `team_profile: "<your profile address>"` |
| Remove the profile link | `team_profile: ""` (the picture stays, but isn't a link) |

> 💡 You can delete `assets/img/profile-placeholder.png` once you've added your own photo.
> The circle's size is set by `.avatar { width: 112px; height: 112px; }` in 📄 `assets/css/style.css`.

### Theme and colors
📄 `_config.yml`:

```yaml
color_theme: "osu"        # Oregon State: Beaver Orange + black
# color_theme: "default"  # Clean, neutral look
accent_color: "#2f6feb"   # Only used by the default theme. Any CSS color.
```

| Theme | Light mode | Dark mode |
|---|---|---|
| `osu` | White header, orange stripe, orange links | Black header, orange stripe, brighter orange links |
| `default` | Neutral grays + your `accent_color` | Dark grays + your `accent_color` |

Visitors switch between light and dark with the 🌓 button. The site starts in whichever mode their device uses.

**Make your own theme:** open 📄 `assets/css/style.css`, find the block that starts with
`/* ---------- Theme: Oregon State University`, copy the whole block, replace every `osu` with a new
name (e.g. `ocean`), change the colors, then set `color_theme: "ocean"` in `_config.yml`.

### Logos
The header shows one logo in light mode and another in dark mode. Set them in 📄 `_config.yml`:

```yaml
logo: "/assets/img/osu-logo-light.png"      # light mode (white header). "" = no logo
logo_dark: "/assets/img/osu-logo-dark.png"  # dark mode (black header). "" = use the light logo in both
logo_alt: "Oregon State University, Coastal Oregon Marine Experiment Station"
```

To **swap in a different logo** (e.g. another unit or program):

1. Upload it to 📁 `assets/img/`. Use a **PNG with a transparent background** for light mode and a
   white-text ("reverse") version for dark mode.
2. Update the paths and `logo_alt` (screen readers read this aloud) in `_config.yml`.

To **remove the logo**, set `logo: ""` and `logo_dark: ""`.

### Lab symbol and notebook icon
The header starts with a large 📓 at the far left, and shows the Gurr Lab logo next to your site title.
The lab logo has a light-mode version (grey text) and a dark-mode version (light text). In 📄 `_config.yml`:

```yaml
symbol: "/assets/img/gurrlab-logo-light.png"      # light mode. "" = no lab logo
symbol_dark: "/assets/img/gurrlab-logo-dark.png"  # dark mode. "" = use the light one in both
symbol_alt: "Gurr Lab"
show_notebook_icon: true                   # false = hide the 📓
show_title_in_header: false                # true = show your site title in the top bar too
```

Your site `title` always appears in the browser tab and search results, even when it's hidden from the top bar.

Sizes are set in 📄 `assets/css/style.css`: `.brand-notebook { font-size: 52px; }` for the 📓 and
`.brand-symbol { height: 62px; }` for the lab logo. To use a different emoji, change 📓 in 📄 `_includes/header.html`.

To **change the logo size**, edit 📄 `assets/css/style.css`:

```css
.brand-logo { height: 70px; ... }               /* desktop */
.header-inner:has(.brand-logo) { height: 88px; } /* header height */
@media (max-width: 600px) { .brand-logo { height: 52px; } }  /* phones */
```

> 🦫 **About the OSU logos:** they are university trademarks. Use them as provided: don't stretch,
> recolor, crop or redraw them. See the [OSU brand guide](https://communications.oregonstate.edu/brand-guide)
> for the rules.

### Browser-tab icon (favicon)
📄 `_includes/head.html` → find the line with `<link rel="icon"` and change the emoji `📓`
to any emoji (🦪 🌊 🐟 🧪). Or upload `assets/img/favicon.png` and replace the whole line with:
`<link rel="icon" href="{{ '/assets/img/favicon.png' | relative_url }}">`

### Project board columns
📄 `_config.yml` → `project_statuses`. Rename labels, reorder, add or remove columns:

```yaml
project_statuses:
  - id: idea
    label: "💡 Ideas"
  - id: active
    label: "🧪 Running"
  - id: analysis          # new column. Projects use  status: analysis
    label: "📊 Analyzing"
  - id: done
    label: "📄 Published"
```

> If you remove a column, change any project using that status, or it will disappear from the board.

### Menu links
📄 `_includes/header.html`: copy one of the `<a href=…>Notes</a>` lines to add a link.
For example, a link to the lab website:
`<a href="https://gurr-lab.com">Gurr Lab</a>`

### Footer
📄 `_config.yml` → `links:` controls the GitHub / Email / Website / LinkedIn links.
For other footer text, edit 📄 `_includes/footer.html`.

### Add a whole new page (e.g. "Publications" or "Protocols")
1. Create 📄 `publications.md` in the top folder:

   ```markdown
   ---
   title: Publications
   permalink: /publications/
   ---
   - Smith J, Gurr S (2027). Title. *Journal*.
   ```

2. Add a menu link in 📄 `_includes/header.html`:
   `<a href="{{ '/publications/' | relative_url }}">Publications</a>`

### Fonts, spacing and colors in detail
📄 `assets/css/style.css`: the variables at the top (`--bg`, `--text`, `--font`, …) control the whole site.

### Clear out the examples
When you're ready, delete the example files in 📁 `_notes/` and 📁 `_projects/`
(open the file → **⋯** menu → **Delete file**). Keep 📁 `_templates/` so you can copy from it.

---

## 💻 Working on your computer (optional)

**Quickest: github.dev.** On your repo page, press the <kbd>.</kbd> key. A full code editor opens
in your browser. Edit several files, then use the Source Control panel to commit them all at once.

**Preview the site before publishing.** You need [Ruby](https://www.ruby-lang.org/en/documentation/installation/):

```bash
cd ~/Documents/GitHub/<repo-name>
bundle install                 # first time only
bundle exec jekyll serve       # then open http://localhost:4000
```

No Ruby? On your repo page click **Code → Codespaces → Create codespace**, then run the same two commands there.

**Editors we like:** [VS Code](https://code.visualstudio.com) (with the Markdown preview), or
[RStudio](https://posit.co/download/rstudio-desktop/) for Markdown files next to your R analysis.

---

## 🧪 Lab notebook good practice

- 🔒 **Your site is public.** Don't post unpublished data, sample locations, or anything covered by a
  data agreement without checking with the PI first. When in doubt, describe the method and leave out the numbers.
- 📅 **Write it the same day.** Short and timely beats long and late. Use the date-first file names.
- 🔁 **Make it reproducible.** Record conditions, equipment, versions of scripts, and what went wrong.
- 🔗 **Link everything.** Link notes to projects (`project:`), link to code repos, and link to raw data
  where it's stored (not the data itself).
- 💬 **Write useful commit messages.** "Add trial 1 respirometry notes" beats "update".
- 🧾 **It's a record.** Fix typos freely, but add corrections as new log entries rather than quietly changing results.

---

## 🛠️ Troubleshooting

| Problem | Fix |
|---|---|
| Site didn't update | Wait 2 minutes, then hard-refresh (<kbd>Ctrl/Cmd</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>). Check the **Actions** tab. |
| Red ❌ in the **Actions** tab | Click the failed run → it names the file and line. Usually a front matter typo. |
| Front matter errors | Check both `---` lines are there, you used spaces (not tabs), and titles with `:` are in quotes. |
| Post doesn't appear | Is it in `_notes/` (with the underscore)? Does it end in `.md`? Does it have a `date:`? |
| Project not on the board | Its `status:` must match an `id` in `project_statuses` in `_config.yml`. |
| Note not showing on project page | `project:` must match the project's `title:` exactly, including capitals. |
| Images broken | Check the path and capitals (`Photo.JPG` ≠ `photo.jpg`). Add your repo name to the path if it isn't `<username>.github.io`. |
| Site has no styling | Remove any `baseurl:` line you added to `_config.yml`. |
| 404 at your site address | Check **Settings → Pages** is set to `main` / `/ (root)` and the repo is public. Renamed the repo? The address changed: see [Naming your website](#-naming-your-website). |
| No website link in the About box | It doesn't copy from the template. Follow [Step 2b](#2b-put-a-clickable-link-to-your-site-in-the-repos-about-box). |
| Build fails: "The … theme could not be found" | In `_config.yml`, the setting must be `color_theme:`, not `theme:`. Jekyll reserves `theme:` for installable themes. |
| Math shows as `$...$` | Add `math: true` to that note's front matter. |

Still stuck? Ask in REPLACE-ME (lab channel). Include a link to your repo and a screenshot.

---

## ⚡ Cheat sheet

| I want to… | File or folder |
|---|---|
| Change the site title (browser tab) | `_config.yml` → `title` |
| Change my web address | Rename the repo: **Settings → General** (then redo Step 2b) |
| Add my site link to the repo's About box | About ⚙️ → **Use your GitHub Pages website** |
| Change my name / home page heading / tagline | `_config.yml` → `author`, `home_heading`, `tagline` |
| Change theme or accent color | `_config.yml` → `color_theme`, `accent_color` |
| Change my profile picture / team link | `assets/img/` + `_config.yml` → `avatar`, `team_profile` |
| Change logos | `assets/img/` + `_config.yml` → `logo`, `logo_dark` |
| Change the lab logo / 📓 | `_config.yml` → `symbol`, `symbol_dark`, `show_notebook_icon` |
| Edit my About page | `about.md` |
| Add a notebook post | new file in `_notes/` (copy `_templates/note.md`) |
| Add a project | new file in `_projects/` (copy `_templates/project.md`) |
| Add images | `assets/img/` |
| Move a project to "Done" | `_projects/<project>.md` → `status: done` |
| Rename board columns | `_config.yml` → `project_statuses` |
| Add a menu link | `_includes/header.html` |
| Change the tab icon | `_includes/head.html` |
| Change colors / logo size | `assets/css/style.css` |

---

Welcome aboard, and happy note-taking! 🦪🌊

*This template is open source under the [MIT License](LICENSE). Improvements are welcome: open an
issue or pull request on the template repository.*
