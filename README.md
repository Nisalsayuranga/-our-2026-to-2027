# 2026 → 2027: Our Memory Journey Museum ❤️

An interactive 3D WebGL (Three.js) Memory Museum game that carries your favorite 2026 memories into 2027, featuring a private password-protected Admin Panel backed by **Vercel Blob Storage** (so no personal photos are stored in GitHub).

## Folder Structure
```text
├── package.json
├── index.html          # 3D Interactive 2026 → 2027 Memory Game (Public Viewer)
├── admin.html          # Password-protected Photo Uploader (Admin Only)
├── api/
│   ├── photos.js       # Lists photos from Vercel Blob
│   ├── upload.js       # Password-protected photo upload to Vercel Blob
│   └── delete.js       # Password-protected photo deletion
├── .gitignore
└── README.md
```

## Setup & Deployment Guide (GitHub + Vercel)

1. **Upload to GitHub:**
   - Extract this ZIP folder and upload all files inside it to a new GitHub repository.
2. **Deploy on Vercel:**
   - Go to [Vercel](https://vercel.com), click **Add New Project**, import your GitHub repository, and click **Deploy**.
3. **Enable Vercel Blob Storage:**
   - Open your deployed project in Vercel → go to the **Storage** tab → click **Create Database** → choose **Blob** and connect it to the project. (`BLOB_READ_WRITE_TOKEN` is added automatically.)
4. **Set Your Admin Password:**
   - Go to **Settings** → **Environment Variables**.
   - Add Key: `ADMIN_PASSWORD`
   - Add Value: Your secret password (e.g., `MySecret2026!`)
   - Click **Save**.
5. **Redeploy:**
   - Go to the **Deployments** tab, click the three dots on the latest deployment, and select **Redeploy** so the environment variable takes effect.
6. **Upload Your 2026 Photos:**
   - Open `https://your-project-name.vercel.app/admin.html`
   - Enter your `ADMIN_PASSWORD` and upload your 2026 photos.
7. **Share:**
   - Share `https://your-project-name.vercel.app/` (or turn it into a Heart QR Code using QRCode Monkey).

## Customizing the 2027 Letter
Open `index.html` and search for `<!-- YOUR 2027 LETTER -->` to edit your personal New Year message before uploading to GitHub.
