# CodeMC Website

This is the repository for the CodeMC website, [codemc.io](https://codemc.io). The website is built using [Jekyll](https://jekyllrb.com/), a static site generator, with the [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/) theme. The website is hosted on Cloudflare Pages.

The documentation, [docs.codemc.io](https://docs.codemc.io), lives in [CodeMC/Documentation](https://github.com/CodeMC/Documentation) (MkDocs). Its header and footer have the same links as this site's navbar (`_data/navigation.yml`) and footer (`_includes/footer.html`): keep them in sync.

## Setup

1. Install Ruby and RubyGems. You can download Ruby from [here](https://www.ruby-lang.org/en/downloads/). RubyGems is included in the Ruby installation.
2. Install Jekyll and Bundler. Run `gem install jekyll bundler` in your terminal.
3. Clone this repository.
4. Run `bundle install` in the repository directory to install the required gems.
5. Run `bundle exec jekyll serve --livereload` to start the Jekyll server. The website will be available at `http://localhost:4000`.
