# PillPal Web

Landing page and Android APK distribution portal for **PillPal** — deployed on **Vercel**.

## Local Development

```powershell
npm install
npm run dev
```

## Production Build

```powershell
npm run build
```

## Publishing a New Android APK

1. Build `app-release.apk` from the private `PillPal` Flutter repo and rename it to `pillpal.apk`.
2. Create a new **GitHub Release** in this repository (`stpnxx/Pillpal_Web`) and attach `pillpal.apk`.
3. The website automatically links to `https://github.com/stpnxx/Pillpal_Web/releases/latest/download/pillpal.apk` and displays the latest release version and file size.
