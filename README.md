# FlashVM Docs

The documentation site for [FlashVM](https://github.com/daniel148148/FlashVM), an experimental Firecracker microVM manager.

The site is a static HTML, CSS, and JavaScript project. It has no build step or package dependencies.

## Preview locally

Serve the `site` directory with any local static web server. For example:

```bash
python3 -m http.server 8000 --directory site
```

Open <http://localhost:8000>. The site uses relative asset paths so it also works under the GitHub Pages repository subpath.

## Publish with GitHub Pages

1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Commit and push the changes to `main`. The included workflow uploads `site/` and deploys it to Pages.

The expected default URL is <https://daniel148148.github.io/FlashVM-Docs/>. GitHub displays the actual URL in the Pages settings and workflow run after deployment. The workflow can also be run manually from the Actions tab.

## Edit documentation

Edit `site/index.html` for content, `site/assets/style.css` for styling, and `site/assets/app.js` for search and navigation. The logo is copied from the FlashVM project. Keep examples and security claims aligned with the current product documentation, and verify command changes against the project before publishing.
