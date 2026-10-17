#!/bin/bash
# Run this on your Mac, from the project folder:   bash tools/ios-setup.sh
# It installs everything, creates/updates the Xcode project, sets the permission texts and the
# app icon, then opens Xcode. Safe to run again after every change to the game.
set -e
cd "$(dirname "$0")/.."

need() { command -v "$1" >/dev/null 2>&1 || { echo "❌ Missing: $1. $2"; exit 1; }; }
need node   "Install Node.js from https://nodejs.org (LTS)."
need xcodebuild "Install Xcode from the Mac App Store, open it once, then run: sudo xcode-select -s /Applications/Xcode.app"
need pod    "Install CocoaPods:  brew install cocoapods   (no Homebrew? https://brew.sh)"

echo "▶ Installing packages..."
npm install

echo "▶ Building the game into www/..."
npm run build

if [ ! -d ios ]; then
  echo "▶ Creating the iOS project (CocoaPods)..."
  npx cap add ios --packagemanager CocoaPods
fi

echo "▶ Syncing the game and plugins into Xcode..."
npx cap sync ios

PLIST="ios/App/App/Info.plist"
echo "▶ Permission texts, display name, language..."
plutil -replace NSMicrophoneUsageDescription -string "המיקרופון פועל רק כשאתה מחזיק את כפתור הדיבור, כדי שתוכל לדבר עם הדמויות במשחק. / The mic is only on while you hold the talk button, so you can talk to the characters." "$PLIST"
plutil -replace NSSpeechRecognitionUsageDescription -string "זיהוי הדיבור הופך את מה שאמרת לטקסט כדי שהדמויות יגיבו לך. / Speech recognition turns what you say into text so the characters can answer." "$PLIST"
plutil -replace CFBundleDisplayName -string "PrankDialer" "$PLIST"
plutil -replace CFBundleDevelopmentRegion -string "he" "$PLIST"
plutil -replace ITSAppUsesNonExemptEncryption -bool NO "$PLIST"
# Portrait only on iPhone
plutil -replace UISupportedInterfaceOrientations -json '["UIInterfaceOrientationPortrait"]' "$PLIST"

echo "▶ App icon..."
ICONSET="ios/App/App/Assets.xcassets/AppIcon.appiconset"
cp icons/icon-1024.png "$ICONSET/AppIcon-512@2x.png"

echo ""
echo "✅ Done. Xcode is opening. Next steps are in store/APP-STORE-GUIDE.md (section 3)."
npx cap open ios
