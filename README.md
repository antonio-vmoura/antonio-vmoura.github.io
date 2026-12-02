# My Resume

This repository contains a personal resume built with a static theme using **Jekyll**, hosted on **GitHub Pages**. You can view the live version [here](https://antonio-vmoura.github.io/).

## Table of Contents
- [Introduction](#introduction)
- [Prerequisites](#prerequisites)
- [Running Locally](#running-locally)

## Introduction

This project leverages **Jekyll** to generate a static site, making it easy to deploy and manage. To run the site locally, follow the steps outlined below.

## Prerequisites

Before you begin, ensure the following tools are installed on your system:

- [Ruby](https://www.ruby-lang.org/en/documentation/installation/) (at least version 2.5)
- [Bundler](https://bundler.io/) gem
- Basic familiarity with **GitHub Pages** and **Jekyll**

For detailed instructions on Jekyll installation, refer to the official [Jekyll documentation](https://jekyllrb.com/docs/installation/).

## Running Locally

Follow these steps to clone and run the project locally:

1. Clone the resume repository:

   ```bash
   git clone https://github.com/antonio-vmoura/antonio-vmoura.github.io.git
   ```

2. Navigate to the project directory::

   ```bash
   cd antonio-vmoura.github.io.git
   ```

3. Install the project dependencies::

   ```bash
   bundle install
   ```

4. Run Jekyll::

   ```bash
   bundle exec jekyll serve
   ```

5. Open your browser and go to::

   ```bash
   http://localhost:4000
    ```

## Editing the content

All résumé content lives in a single file: `_data/resume.yml`. Every visible text has an `en` and a `pt` version, with no HTML. Interface labels (menu, section titles, buttons) live in `_data/ui.yml`.

- `_config.yml` holds only site settings (SEO title and description, theme, PDF paths).
- `_layouts/default.html` puts the page together; each part is in `_includes/` (`hero.html`, `highlights.html`, `nav.html`, `footer.html`) and `_includes/resume/` (one file per section, plus `entry.html` for experience and research blocks).
- `assets/css/site.css` is the whole stylesheet: plain CSS, no Sass. Colors are CSS variables at the top, one block per theme.
- `assets/js/site.js` handles the language and theme buttons, the active menu item and the scroll animation.

The language is chosen from the visitor's browser and can be forced with `?lang=pt` or `?lang=en`. The theme can be forced with `?theme=dark` or `?theme=light`.
