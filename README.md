# xelektapaul.net — Android & iPhone app project

This project turns the live xelektapaul.net website into an Android and iPhone app using Capacitor. One codebase produces both apps. The app opens the live site below, so website updates appear in the app without rebuilding it. An internet connection is required.

- App name: `xelektapaul.net`
- App ID: `net.xelektapaul.app`
- Live website opened by the app: https://di106mky3jv6h.cloudfront.net/
- Fallback website files: `www/index.html`
- Support email in the app: xelektapaul962@gmail.com
- Payment numbers/content: whatever the live website shows, because the app opens that live site

## Important before publishing

The current website runs in the browser only. Admin uploads are session-only and paid downloads do not unlock automatically for every customer. Before charging the public through the stores, connect the app to a server with:

1. Secure admin login
2. Movie/poster storage and streaming/download delivery
3. Customer accounts
4. Payment confirmation for Airtel/MTN (manual approval or a payment provider)
5. Subscription expiry checks (Daily UGX 2,000; Weekly 5,000; Monthly 15,000; 3 Months 40,000; 6 Months 70,000; Yearly 100,000)
6. A privacy policy URL and terms
7. Proof/permission for any movies distributed

Google Play and Apple may reject apps that distribute copyrighted movies without rights, and store rules may require Google Play Billing / Apple In-App Purchase for digital subscriptions sold inside the store apps. Check this before submitting with direct mobile-money payment.

## Build the Android app

You need Node.js and Android Studio.

```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```

In Android Studio:
- Test on an Android phone/emulator.
- For a shareable test file: Build > Build APK(s).
- For Google Play: Build > Generate Signed App Bundle / APK, create and safely back up your signing key, then build a release `.aab`.
- Upload the `.aab` in Google Play Console. A Play developer account is required (one-time US$25 at the time of writing).

Never lose the Android signing key/password. Keep backups outside this project folder. Do not commit `.jks`/`.keystore` files to a public repository.

## Build the iPhone app

You need a Mac with Xcode and an Apple Developer Program account (US$99/year at the time of writing). Apple does not allow final iOS App Store builds to be signed and submitted from Linux/Windows.

```bash
npm install
npx cap add ios
npx cap sync ios
npx cap open ios
```

In Xcode:
- Select your Apple Developer team under Signing & Capabilities.
- Confirm bundle ID `net.xelektapaul.app`.
- Test on an iPhone/simulator.
- Product > Archive, then distribute to App Store Connect / TestFlight.

## Updating the app

Replace `www/index.html` with the newest website file, then run:

```bash
npx cap sync
```

Then rebuild/release through Android Studio and Xcode.

## App icons and splash screens

Replace `www/icon.svg` with final artwork, and generate native icon/splash sizes before store submission. Stores require specific PNG sizes; do not submit with placeholder artwork if you want a professional listing.
