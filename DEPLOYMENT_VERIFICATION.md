# Deployment verification

Verified on 2026-09-07 at https://gta-sa-full.web.app/.

The live page renders the GTA SA mission dashboard, 3D Armory navigation, layered broadcast card with embedded YouTube preview, and the Firebase authentication panel. The authentication panel displays email/password, Google, GitHub, Facebook, X/Twitter, Microsoft, Apple, SMS, and anonymous entry points. The exact Hosting URL is https://gta-sa-full.web.app/.

The Firebase CLI deployment completed successfully to project `gamesiteonline-tz` and Hosting site `gta-sa-full`. The web Firebase app is registered as `GTA SA Full Web`. Provider-specific sign-in methods still need to be enabled in Firebase Console; providers requiring third-party credentials cannot be activated from the frontend alone.
