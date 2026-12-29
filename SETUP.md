# Setup & improvement guide — @Jeslito30 GitHub Profile

This repository is the special **profile repository** whose `README.md` appears at the top of [github.com/Jeslito30](https://github.com/Jeslito30).

## 1. Repository layout

```text
Jeslito30/
├── README.md                  # Profile README shown on GitHub
├── SETUP.md                   # This guide
├── assets/
│   ├── banner.svg             # Animated hero banner
│   ├── metrics.svg            # Developer focus strip
│   └── footer.svg             # Closing footer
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
- **Website / social links:** add your portfolio, LinkedIn, or email when available. You can then add matching badges to the README under **Let's connect**.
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

- **Featured projects:** confirm each description, replace any project link with the actual public repository URL, and remove projects you no longer want to highlight.
- **Tech stack:** edit the Shields.io badge rows in the **Tech I work with** section to add or remove tools you can confidently discuss. Badge logos use Simple Icons slugs via `logo=<slug>` and brand colors; copy an existing badge line as a template.
- **Contact links:** add LinkedIn, email, or portfolio badges in the **Let's connect** section once those links exist.
- **Stats cards:** the README uses third-party services:
  - GitHub Profile Summary Cards — `github-profile-summary-cards.vercel.app`
  - GitHub Readme Activity Graph — `github-readme-activity-graph.vercel.app`
  - Shields.io badges — `img.shields.io`

  These services can be rate-limited or temporarily unavailable; they are not official GitHub metrics. The previous `github-readme-stats.vercel.app` cards were replaced because that deployment was paused (`503`).
- **SVG assets:** the banner and footer use lightweight SVG/SMIL animation. Some clients may show them statically or sanitize animation; the artwork still has a clean static fallback. Keep SVGs self-contained (no external fonts, images, or scripts) so GitHub's image proxy can serve them.

## 5. Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> to inspect individual SVG assets, or push a branch and check the rendered profile on GitHub. GitHub's Markdown rendering (tables, badges, image proxy) is the final source of truth.

## 6. Notes

- The profile README and assets are public because the repository is public.
- Do not put passwords, API keys, access tokens, or private information in this repository.
- Never commit your `GH_TOKEN`; keep it only in your shell environment.
- Language cards report repository language data and may not fully represent all code you have written.
