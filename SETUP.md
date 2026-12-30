# Setup & improvement guide — @Jeslito30 GitHub Profile

This repository is the special **profile repository** whose `README.md` appears at the top of [github.com/Jeslito30](https://github.com/Jeslito30).

## 1. Repository layout

```text
Jeslito30/
├── README.md                  # Profile README shown on GitHub
├── SETUP.md                   # This guide
├── assets/
│   ├── banner.svg             # Animated hero banner
│   ├── about.svg              # Visual about / profile bento card
│   ├── footer.svg             # Closing footer
│   └── projects/              # Visual project cards (linked SVG cards)
│       ├── project-d.svg
│       ├── schedify.svg
│       ├── media-streaming.svg
│       ├── more-projects.svg
│       ├── vouchedu.svg
│       └── zentra.svg
└── scripts/
    └── update-repo-metadata.sh  # Optional: set repo descriptions & topics via API
```

## 2. Publish changes

```bash
git add README.md SETUP.md assets/ scripts/
git commit -m "Improve profile README and assets"
git push origin main
```

If you ever need to recreate the repository: the repository name must match the username exactly (`Jeslito30`) and be **public**.
Official guide: <https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme>

## 3. High-impact profile settings (do these on GitHub)

These are set in the GitHub UI, not in this repository, and make a big difference to how the profile looks.

### Profile bio

Open **GitHub → Settings → Public profile**:

- **Name:** `Jeslito G. Geverola`
- **Bio (suggested):** `IT student · Full-Stack & Mobile Developer · Flutter, React Native, Node.js, Supabase · Building IoT systems`
- **Location:** `Davao Oriental, Philippines`
- **Website / social links:** add your portfolio, LinkedIn, or email when available. You can then add matching badges next to the action badges beneath the banner.
- **Profile picture:** use a clear, recent photo or a consistent personal logo.

### Pin your best repositories

On your profile, click **Customize your pins** and pin up to six repositories, for example:

1. `coil-projectD`
2. `schedify`
3. `mediaStreamingSuite`
4. `usc-ems-app-mobile`
5. `usc-ems-app-backend`
6. `api-quest`

Remove pins for unfinished or empty repositories so the first impression is your strongest work.

### Add descriptions and topics to repositories

Most of your public repositories do not have a description or topics yet, which makes them harder to find and less inviting to explore.

Option A — run the helper script (recommended):

```bash
export GH_TOKEN=ghp_your_token_here   # token needs permission to administer these repos
./scripts/update-repo-metadata.sh
```

Option B — set each description and topic list manually in **Repository → About (gear icon)**. Focus on your pinned repositories first.

### Clean up and polish repositories

- **Archive or delete empty/scratch repos** (for example `weather_app`, `Practice1`, `Source-Code`, `jes`, `my-data-host`) and unneeded forks such as `codebility-assessment`.
- **Replace default Expo READMEs** in `usc-ems-app-mobile`, `api-quest`, `firebase`, and `TODO-Application` with a short project overview, setup steps, and screenshots.
- **Add screenshots or a short GIF** to the README of every pinned project. Visuals make mobile and dashboard projects stand out.
- **Check for secrets** before making any repository public: never commit `.env` files, keys, or tokens. `coil-projectD` already includes `.gitleaks.toml`; consider running a secret scan on the others.

## 4. Customize the README

- **Visual profile:** the README is intentionally visual and minimal — no paragraphs or stats sections. It is built from SVG components: banner, about card, tech badges, project cards, and footer.
- **Featured projects:** each project is an SVG card in `assets/projects/`. Edit the SVG to change wording or stack chips, update the repository link in `README.md`, or remove the `<a>` wrapper / card you no longer want to highlight. `vouchedu.svg` and `zentra.svg` are intentionally unlinked private prototypes.
- **About card:** edit `assets/about.svg` to update focus areas, education details, or status chips.
- **Tech stack:** edit the Shields.io badge rows in the middle block of `README.md` to add or remove tools you can confidently discuss. Badge logos use Simple Icons slugs via `logo=<slug>` and brand colors; copy an existing badge line as a template. Blank lines separate badge rows.
- **Action badges:** add LinkedIn, email, or portfolio badges alongside the existing repository/follow badges once those links exist.
- **External services:** the README only depends on Shields.io (`img.shields.io`) for the badges and GitHub's image proxy for local SVG assets — no third-party stats cards.
- **SVG assets:** keep SVGs self-contained (no external fonts, images, or scripts) so GitHub's image proxy can serve them. The banner and about card use lightweight SVG/SMIL animation; some clients may show them statically.
- **Typography:** all SVGs share one type system — a sans stack (`Inter` → SF Pro / Segoe UI / Roboto / Ubuntu / Cantarell / Noto Sans / Arial) for names, titles and body copy, and a monospace stack (`JetBrains Mono` → Fira Code / SF Mono / Consolas / Menlo) for category eyebrows, labels, code and footer metadata. These are system fonts on purpose: GitHub's SVG image proxy blocks external font requests, so avoid Google Fonts `@import` or `<link>` tags. Keep the existing sizes and weights when editing copy, and leave a little horizontal room because fallback fonts render slightly wider than Inter.

## 5. Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> to inspect individual SVG assets (for example `assets/about.svg` or `assets/projects/project-d.svg`), or push a branch and check the rendered profile on GitHub. GitHub's Markdown rendering (badges, image proxy, responsive `<img>` scaling) is the final source of truth.

## 6. Notes

- The profile README and assets are public because the repository is public.
- Do not put passwords, API keys, access tokens, or private information in this repository.
- Never commit your `GH_TOKEN`; keep it only in your shell environment.
