# fran0324.github.io

Source for my personal site, <https://fran0324.github.io>, built with
[Hugo](https://gohugo.io). Every push to `main` rebuilds and publishes the
site through the workflow in `.github/workflows/hugo.yaml`, so there is
nothing to compile by hand.

One-time setup on GitHub: **Settings → Pages → Build and deployment → Source →
GitHub Actions**. Until that is set, GitHub publishes its own build of the
repository after each push and the workflow then publishes the Hugo site over
it, so the page can show this README for about a minute after a change.

## Where things live

| To change…                              | Edit…                        |
| --------------------------------------- | ---------------------------- |
| About text on the home page             | `content/_index.md`          |
| Email, Google Scholar, GitHub, LinkedIn, photo | `hugo.toml` |
| Teaching and community                  | `data/activities.yaml`       |
| Labs in the Research section            | `data/research.yaml`         |
| Publications                            | `data/publications.yaml`     |
| Projects (the questions and answers)    | `data/projects.yaml`         |
| Readings (its own page, `/readings/`)   | `data/readings.yaml`         |
| Thoughts (its own page, `/thoughts/`)   | files in `content/thoughts/` |
| Colours, type, spacing                  | `assets/css/style.css` (variables near the top) |
| Page structure                          | `layouts/`                   |

The files in `data/` are lists. To add a lab, paper, project or reading, copy
an existing block, paste it where it belongs in the order, and change the text.
Each file starts with a comment that explains its fields.

To change the picture, replace `static/img/francesco-plastina.jpg` with a
square image of the same name (or put a new file in `static/img/` and update
`photo` in `hugo.toml`).

## Writing a new thought

Add a Markdown file to `content/thoughts/`, for example
`content/thoughts/some-title.md`:

```markdown
---
title: Some title
date: 2027-01-15
description: One sentence, shown under the title in the list of thoughts.
---

The text of the note, in Markdown.
```

It appears on the Thoughts page and at `/thoughts/some-title/` after the next
push. You can do the whole thing in the browser with **Add file → Create new
file** on GitHub. A post dated in the future, or with `draft: true`, stays
hidden.

- **Equations.** LaTeX between single dollar signs stays inline (`$e^{i\pi} = -1$`);
  between double dollar signs on its own line it becomes a displayed equation.
  Write `\$` for an actual dollar sign.
- **Code.** Fenced blocks with a language name (` ```python `) are highlighted.
- **Images.** Put the file in `static/img/` and write
  `![What it shows](/img/name.png)`.
- **Footnotes.** `Some claim.[^1]` and, further down, `[^1]: The note.`

`content/thoughts/formatting-example.md` shows all of these. It is marked as a
draft, so it is never published.

## Previewing on your own computer (optional)

[Install Hugo](https://gohugo.io/installation/) (version 0.158 or newer), then:

```sh
hugo server -D
```

and open <http://localhost:1313>. The `-D` flag also shows drafts.

## Credits

Type: [STIX Two Text](https://github.com/stipub/stixfonts) and
[Fira Sans](https://github.com/mozilla/Fira), both under the SIL Open Font
License. Equations are rendered with [KaTeX](https://katex.org) (MIT). The
email, Google Scholar, GitHub and LinkedIn icons are from
[Font Awesome Free](https://fontawesome.com) (CC BY 4.0).
Copies of the licenses are in `static/fonts/`, `static/lib/katex/` and
`assets/icons/`.
