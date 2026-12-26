# Tyller landing page

Open `index.html` in a browser. The page uses local assets and needs no build or package installation. To preview a project subpath locally, serve the parent directory and visit `http://localhost:8000/tyller-site/`.

```sh
python3 -m http.server 8000 --bind localhost --directory ..
```

The page requests the latest Tyller release from GitHub. Download links lead to the release list until a matching installer is available. macOS defaults to Apple silicon and Linux defaults to x64 unless the browser reports ARM. Both architectures are listed under Install.

## Publishing

Once the repository has a remote, select GitHub Actions as the source in Settings → Pages. A push to `main` runs `.github/workflows/pages.yml` and publishes the static files. The links work under the project path. Set an absolute Open Graph image URL after choosing the public domain for crawlers that require one.

## Assets

The logo, icon and Apache 2.0 licence come from Tyller. Inter and JetBrains Mono use the SIL Open Font License. The inline Hugeicons use the MIT licence. See the notices in `assets/`. The screenshots show a real Tyller workspace with a synthetic project and demo agents.
