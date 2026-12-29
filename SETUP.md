# Setup — @Jeslito30 GitHub Profile

## 1. Create the profile repository

1. Sign in to GitHub as `Jeslito30`.
2. Create a **public** repository named exactly `Jeslito30`.
3. Add a `README.md` (or create an empty repository and add the file locally).
4. Keep the repository name identical to your username. GitHub uses this special repository to show its README at the top of your profile.

Official guide: https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme

## 2. Add the files

Copy the package contents into the root of that repository. Preserve this structure:

```text
Jeslito30/
├── README.md
├── SETUP.md
└── assets/
    ├── banner.svg
    ├── tech-stack.svg
    ├── metrics.svg
    └── footer.svg
```

Commit and push:

```bash
git add README.md SETUP.md assets/
git commit -m "Add custom GitHub profile"
git push origin main
```

If you have not cloned the repository yet:

```bash
git clone https://github.com/Jeslito30/Jeslito30.git
cd Jeslito30
# Copy README.md, SETUP.md, and assets/ into this folder
git add .
git commit -m "Add custom GitHub profile"
git push
```

## 3. Customize before publishing

- **Projects:** Confirm each project description and replace any project links with its actual public repository URL.
- **Tech stack:** Remove tools you no longer use and add technologies you can confidently discuss.
- **Contact:** Add a professional email, LinkedIn, portfolio, or other public contact link if you want them visible.
- **Stats:** The README uses third-party GitHub stats image services. They may occasionally be unavailable or rate-limited; the profile README itself will still work.
- **SVG animation:** The banner and footer use SVG animation. GitHub may sanitize or render some SVG features differently over time. If animation does not display in a particular client, the artwork still has a static fallback appearance.

## 4. Notes

- The profile README and assets are public because the repository is public.
- Do not put passwords, API keys, access tokens, or private information in this repository.
- GitHub statistics cards are external services, not official GitHub metrics.
- The language card reports repository language data and may not fully represent all code you've written.
