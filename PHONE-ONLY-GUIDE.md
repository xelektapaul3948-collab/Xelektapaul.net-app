# xelektapaul.net app — phone-only guide

You do not need your own computer to start. The app can be built in the cloud.

Live site inside the app: https://di106mky3jv6h.cloudfront.net/

## Android test app (APK) from your phone

1. Create a free GitHub account in your phone browser: https://github.com
2. Create a new repository, for example `xelektapaul-app`.
3. Upload the *contents* of this `xelektapaul-app` folder to the repository root. The `.github/workflows/build-android-apk.yml` file must be included.
4. Open the repository **Actions** tab.
5. Choose **Build Android APK** and tap **Run workflow**.
6. When it finishes, open the run and download the artifact named `xelektapaul-android-apk`.
7. Unzip it and install `app-debug.apk` on an Android phone for testing.

This test APK can be shared directly for testing. Android may warn about installing apps from outside Google Play. For Google Play, you need a Play developer account (one-time US$25 at the time of writing) and a signed release app bundle (`.aab`), which can also be built in the cloud once your signing key is stored safely as a secret.

## iPhone app from your phone

Apple is stricter:
- You need an Apple Developer account (US$99/year at the time of writing).
- The final app must be signed with your Apple certificate and uploaded to App Store Connect/TestFlight.
- You do not need to own a Mac if you use a cloud Mac/build service (for example Codemagic or a GitHub Actions macOS runner with your signing secrets), but you do need the Apple account and signing setup.
- There is no legal way to give everyone an installable iPhone app file outside the App Store/TestFlight without Apple signing.

## Fastest option while store accounts are not ready

Share the website link and tell customers:
- Android Chrome: open link > menu > Install app / Add to Home screen
- iPhone Safari: open link > Share > Add to Home Screen

That puts an icon on their phone immediately, with no store approval. It is not the same as a Play Store/App Store listing, but customers can start using it today.

## Accounts checklist

- [ ] GitHub account (free) — cloud building
- [ ] Google Play developer account — Android store listing
- [ ] Apple Developer account — iPhone store listing
- [ ] Privacy policy page
- [ ] App icon and screenshots
- [ ] Permission/rights for movies distributed in the app
