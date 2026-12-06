# Tablecraft Studio for GitHub Pages

The static site runs in modern Safari on iPhone, iPad, and Mac. Drag the table to orbit, use the download icons to save PNG and PDF files, and use **Download Android app** on Android to get the included APK.

## Publish

1. Extract the ZIP into your GitHub repository so that `index.html` and `.nojekyll` sit at the repository root. Keep the relative file layout.
2. Commit and push the files to `main`.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, then choose **main** and **/ (root)**. Select **Save**.
4. When deployment finishes, open the URL shown in **Settings → Pages**. For a project repository it usually looks like `https://OWNER.github.io/REPOSITORY/`.

There is no build step or backend. All app assets are served from the repository-relative URL.
