# fran0324.github.io

Source for my personal site, <https://fran0324.github.io>. It is a plain
[Jekyll](https://jekyllrb.com) site: GitHub Pages rebuilds it every time
something is pushed to `main`, so there is nothing to compile by hand.

## Putting it online (once)

1. On GitHub, create a new **public** repository named exactly
   `fran0324.github.io`. Leave it empty (no README, no .gitignore).
2. Add these files to it. Either drag the contents of this folder into
   **Add file → Upload files** on the repository page, or from a terminal
   inside this folder:

   ```sh
   git init -b main
   git add .
   git commit -m "Personal site"
   git remote add origin https://github.com/fran0324/fran0324.github.io.git
   git push -u origin main
   ```

3. Wait a minute or two, then open <https://fran0324.github.io>. If nothing
   shows up, check **Settings → Pages** and set the source to *Deploy from a
   branch*, branch `main`, folder `/ (root)`.

## Where things live

| To change…                         | Edit…                          |
| ---------------------------------- | ------------------------------ |
| Headline, About text, quick facts  | `index.html`                   |
| Labs in the Research section       | `_data/research.yml`           |
| Publications                       | `_data/publications.yml`       |
| Projects                           | `_data/projects.yml`           |
| Email, GitHub and LinkedIn links   | `_config.yml`                  |
| Colours, type, spacing             | `assets/css/style.css` (variables at the top) |
| The interactive figure             | `assets/js/phase-portrait.js`  |

The three data files are lists. To add a lab, paper or project, copy an
existing block, paste it where it belongs in the order, and change the text.

## Writing a new thought

Add a Markdown file to `_posts/` named `YYYY-MM-DD-some-title.md`:

```markdown
---
title: Some title
description: One sentence, shown under the title in the list of thoughts.
---

The text of the note, in Markdown.
```

It appears on the home page and at `/thoughts/some-title/` after the next
push. You can do the whole thing in the browser with **Add file → Create new
file** on GitHub. A post dated in the future stays hidden until that day.

- **Equations.** Wrap LaTeX in double dollar signs, both inline
  (`$$e^{i\pi} = -1$$` inside a sentence) and on its own line for a displayed
  equation. Single dollar signs are not recognised.
- **Code.** Fenced blocks with a language name (` ```python `) are highlighted.
- **Images.** Put the file in `assets/img/` and write
  `![What it shows](/assets/img/name.png)`.
- **Footnotes.** `Some claim.[^1]` and, further down, `[^1]: The note.`

`_drafts/formatting-example.md` shows all of these. Files in `_drafts/` are
never published, so it is safe to keep as a reference.

## Previewing on your own computer (optional)

With Ruby installed:

```sh
bundle install
bundle exec jekyll serve
```

and open <http://localhost:4000>.

## Credits

Type: [STIX Two Text](https://github.com/stipub/stixfonts) and
[Fira Sans](https://github.com/mozilla/Fira), both under the SIL Open Font
License. Equations are rendered with [KaTeX](https://katex.org) (MIT).
Copies of the licenses are in `assets/fonts/` and `assets/lib/katex/`.
