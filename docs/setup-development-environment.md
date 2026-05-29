# Setup Development Environment

This guide walks from a fresh machine to running the web and mobile development
servers for this monorepo.

## 1. Install Required Tools

### Git

Install Git first so you can clone the repository.

- Windows: install Git for Windows from <https://git-scm.com/download/win>.
- macOS: install Xcode Command Line Tools with `xcode-select --install`, or use
  Homebrew with `brew install git`.
- Linux: install Git with your distribution package manager, such as
  `sudo apt install git`.

Verify:

```sh
git --version
```

### Node.js And npm

Use Node.js `22.11.0` or newer. The mobile workspace declares this requirement,
and the root package manager is npm `11.11.0`.

Recommended installation options:

- Windows: install Node.js from <https://nodejs.org>, or use `nvm-windows`.
- macOS/Linux: use `nvm`, `fnm`, or another Node version manager.

After installing Node.js, enable Corepack and prepare the npm version used by
this repository:

```sh
corepack enable
corepack prepare npm@11.11.0 --activate
```

Verify:

```sh
node --version
npm --version
```

### Java Development Kit

Install JDK 17 for Android development. React Native Android builds run through
Gradle and the Android Gradle Plugin, so a full JDK is required.

Recommended installation options:

- Windows/macOS/Linux: install Temurin JDK 17 from
  <https://adoptium.net/temurin/releases/>.
- macOS with Homebrew: `brew install --cask temurin17`.

Set `JAVA_HOME` to the JDK installation directory and make sure `java` is on
your `PATH`.

Verify:

```sh
java -version
```

### Android Studio

Install Android Studio for Android emulator, SDK, platform tools, and build
tools support.

1. Download Android Studio from <https://developer.android.com/studio>.
2. Open Android Studio and complete the setup wizard.
3. Open SDK Manager and install:
   - Android SDK Platform 36
   - Android SDK Build-Tools 36.0.0
   - Android SDK Platform-Tools
   - Android SDK Command-line Tools
   - Android Emulator
   - NDK 27.1.12297006
4. Open Device Manager and create an Android Virtual Device.

Set Android environment variables:

Windows PowerShell:

```powershell
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "$env:LOCALAPPDATA\Android\Sdk", "User")
[Environment]::SetEnvironmentVariable("ANDROID_SDK_ROOT", "$env:LOCALAPPDATA\Android\Sdk", "User")
```

macOS/Linux shell profile:

```sh
export ANDROID_HOME="$HOME/Library/Android/sdk"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export PATH="$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$PATH"
```

On Linux, Android Studio usually installs the SDK at `$HOME/Android/Sdk`, so use
that path instead if needed.

Verify:

```sh
adb version
```

### iOS Tools

iOS development requires macOS.

1. Install Xcode from the Mac App Store.
2. Open Xcode once and accept the license.
3. Install command line tools:

```sh
xcode-select --install
```

4. Install CocoaPods:

```sh
sudo gem install cocoapods
```

Verify:

```sh
xcodebuild -version
pod --version
```

## 2. Clone The Repository

Clone the repository and enter the project directory:

```sh
git clone <repository-url>
cd react-client-monorepo
```

Replace `<repository-url>` with the actual Git URL for this project.

## 3. Install Dependencies

From the repository root:

```sh
npm install
```

This installs dependencies for the root workspace, `apps/web`, `apps/mobile`,
and packages under `packages`.

You can also run the project setup helper from the repository root:

```sh
npm run setup:dev
```

The helper checks Git, Node.js, npm, JDK, Android SDK tools, and macOS iOS tools
when applicable. It exits with a clear error if a required tool is missing or too
old, then installs npm dependencies after the checks pass.

To only verify installed tools without installing dependencies:

```sh
npm run setup:dev -- --check-only
```

## 4. Install iOS Pods

Skip this section if you are not developing on macOS or do not need iOS.

From the repository root:

```sh
cd apps/mobile/ios
pod install
cd ../../..
```

Run `pod install` again whenever native iOS dependencies change.

## 5. Start Development

From the repository root, start all workspace development tasks:

```sh
npm run dev
```

This runs Turborepo's `dev` task across workspaces:

- `apps/web` starts the Vite development server.
- `apps/mobile` starts the React Native Metro server.

Open the Vite URL printed in the terminal to view the web app in a browser.

## 6. Launch Mobile Development

Metro must be running before the native app can load the JavaScript bundle. Keep
the `npm run dev` terminal open, then use a second terminal for the native app.

### Android

Start an Android emulator from Android Studio Device Manager, or connect a real
device with USB debugging enabled.

Then run from the repository root:

```sh
npm --workspace mobile run android
```

The Android app should build, install, and connect to the Metro server started
by `npm run dev`.

### iOS

On macOS, run from the repository root:

```sh
npm --workspace mobile run ios
```

The iOS app should build, open in the simulator, and connect to Metro.

## 7. Useful Development Commands

Run only web:

```sh
npm run dev -- --filter=web
```

Run only Metro:

```sh
npm run dev -- --filter=mobile
```

Run checks:

```sh
npm run lint
npm run build
npm run check-types
```

Format files:

```sh
npm run format
```

## Troubleshooting

If the web app does not start, confirm dependencies are installed and rerun:

```sh
npm install
npm run dev -- --filter=web
```

If Android cannot find the SDK, confirm `ANDROID_HOME`, `ANDROID_SDK_ROOT`, and
`PATH` point to the SDK installed by Android Studio.

If Android builds fail after SDK changes, clean the Android build:

```sh
cd apps/mobile/android
./gradlew clean
cd ../../..
```

On Windows, use:

```powershell
cd apps/mobile/android
.\gradlew.bat clean
cd ../../..
```

If iOS dependencies fail to resolve, reinstall pods:

```sh
cd apps/mobile/ios
pod install
cd ../../..
```

If Metro serves stale files, restart the mobile dev server with cache reset:

```sh
npm --workspace mobile run start -- --reset-cache
```
