# CodeMC Website and Documentation

This repository builds two sites with [Jekyll](https://jekyllrb.com/) and the
[Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/) theme, both hosted on Cloudflare
Pages. They share the theme, styles, navbar (`_data/navigation.yml`) and footer
(`_includes/footer.html`).

| Site | Sources | Build command |
|------|---------|---------------|
| [codemc.io](https://codemc.io) | `_pages/` | `bundle exec jekyll build` |
| [docs.codemc.io](https://docs.codemc.io) | `_docs/` | `bundle exec jekyll build --config _config.yml,_config.docs.yml` |

Both write to `_site/`. `_redirects` holds the Cloudflare redirects of the documentation's old pages.

## Writing documentation

Pages are Markdown files in `_docs/`; the URL follows the path (`_docs/faq/non-mc-projects.md` →
`/faq/non-mc-projects/`), and the sidebar is the `docs` list of `_data/navigation.yml`.
Besides plain Markdown, pages can use:

- notices: `<div class="notice--warning" markdown="1">` … `</div>` (also `--primary`, `--info`,
  `--success`, `--danger`), with `**Title**{: .notice__title}` as first line;
- tabs: `<div class="tabs">` containing `<div class="tab" data-tab="Label" markdown="1">` blocks;
- cards: `<div class="cards">` containing `<div class="card" markdown="1">` blocks, with
  `<p class="card__title" markdown="span">[Title](/url/)</p>`;
- Jenkins icons: `{% include jenkins-icon.html name="settings" %}` (see `_includes/icons/jenkins/`);
- `toc: true` in the front matter for the "On this page" box.

## Setup

1. Install Ruby and RubyGems. You can download Ruby from [here](https://www.ruby-lang.org/en/downloads/). RubyGems is included in the Ruby installation.
2. Install Jekyll and Bundler. Run `gem install jekyll bundler` in your terminal.
3. Clone this repository.
4. Run `bundle install` in the repository directory to install the required gems.
5. Run `bundle exec jekyll serve --livereload` to start the website at `http://localhost:4000`, or
   `bundle exec jekyll serve --livereload --config _config.yml,_config.docs.yml` for the documentation.
