# GTA SA Compendium Android wrapper

This module packages the production web build as an offline-capable Android WebView application and initializes Firebase Analytics.

## Firebase setup

The Firebase Console account currently shows these projects: `tanchat-6f06f`, `print-request-system-bce8b`, `gamesiteonline-tz`, and `gen-lang-client-0706532447`. No project named `gta sa` was visible, and the guessed project ID `gta-sa` does not exist or is not accessible.

Create or select the intended Firebase project, register an Android app with this package name:

```text
com.gamesiteonline.gtasa
```

Download the generated `google-services.json` and place it at:

```text
android/app/google-services.json
```

The real file is intentionally ignored by Git. Use `google-services.json.example` only as a shape reference; do not commit API keys or project credentials unless Firebase explicitly requires the generated file for your deployment policy.

## Build

From the repository root, build the web bundle first so the Android assets are current:

```bash
npm install
npm run build
rm -rf android/app/src/main/assets/site
mkdir -p android/app/src/main/assets/site
cp -a dist/. android/app/src/main/assets/site/
```

Then open the `android/` folder in Android Studio and run the Gradle sync. The wrapper uses the requested Firebase configuration:

```kotlin
id("com.google.gms.google-services") version "4.5.0" apply false
implementation(platform("com.google.firebase:firebase-bom:34.18.0"))
```

The app launches the bundled site from `file:///android_asset/site/index.html`, so it remains usable without a network connection. Firebase Analytics is initialized from `MainActivity` after the real `google-services.json` is added.
