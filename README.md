# FAITAN Loader Web Platform

Zero-dependency Node.js (18+) web portal, license key authentication API, cloud config storage, and binary download server for **Faitan.exe**.

## Push to GitHub

1. Create a new repository on [github.com/new](https://github.com/new) (e.g. `faitan-loader`).
2. Run inside this `faitan-web` folder:

```powershell
git remote add origin https://github.com/<YOUR_USERNAME>/faitan-loader.git
git push -u origin main
```

## Deploy Publicly (So Anyone Can Open It)

### Option A — Render.com (Free Public HTTPS URL)
1. Go to [dashboard.render.com](https://dashboard.render.com) and sign in with GitHub.
2. Click **New +** -> **Blueprint** (or **Web Service**) -> select your `faitan-loader` repository.
3. `render.yaml` auto-configures the Node.js service (`node server.js` + `/health`).
4. Click **Apply** / **Create Web Service**.
5. Once live, you get a public URL like `https://faitan-loader.onrender.com`.

### Option B — Railway.app
1. Go to [railway.app](https://railway.app) -> **New Project** -> **Deploy from GitHub repo** -> select `faitan-loader`.
2. Generate a public domain under **Settings -> Networking -> Generate Domain**.

## Connect `Faitan.exe` to Your Public Server

Open `Faitan.exe` -> in **Auth Server URL**, replace `http://localhost:3000` with your live public URL (for example `https://faitan-loader.onrender.com`) and activate with any key generated in the Admin Panel.

## Updating `Faitan.exe`

Replace `releases/Faitan.exe` with your latest build, commit, and push to `main`:

```powershell
copy ..\Faitan.exe .\releases\Faitan.exe
git add releases/Faitan.exe
git commit -m "Update Faitan.exe build"
git push
```
