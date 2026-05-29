#!/usr/bin/env node

import { existsSync } from "node:fs";
import { join } from "node:path";
import { platform } from "node:os";
import { spawnSync } from "node:child_process";

const MIN_NODE = "22.11.0";
const MIN_NPM = "11.11.0";
const MIN_JAVA_MAJOR = 17;
const ANDROID_PLATFORM = "android-36";
const ANDROID_BUILD_TOOLS = "36.0.0";
const ANDROID_NDK = "27.1.12297006";

const args = new Set(process.argv.slice(2));
const checkOnly = args.has("--check-only");
const skipInstall = args.has("--skip-install") || checkOnly;
const skipPods = args.has("--skip-pods") || checkOnly;
const isWindows = platform() === "win32";
const isMac = platform() === "darwin";

let hasError = false;

function log(message = "") {
  console.log(message);
}

function ok(message) {
  console.log(`[ok] ${message}`);
}

function info(message) {
  console.log(`[info] ${message}`);
}

function fail(message) {
  hasError = true;
  console.error(`[error] ${message}`);
}

function run(command, commandArgs = [], options = {}) {
  if (isWindows && command === "npm") {
    return spawnSync([command, ...commandArgs].join(" "), {
      cwd: options.cwd ?? process.cwd(),
      encoding: "utf8",
      shell: true,
      stdio: options.stdio ?? "pipe",
    });
  }

  return spawnSync(command, commandArgs, {
    cwd: options.cwd ?? process.cwd(),
    encoding: "utf8",
    stdio: options.stdio ?? "pipe",
  });
}

function readCommand(command, commandArgs = []) {
  const result = run(command, commandArgs);

  if (result.error || result.status !== 0) {
    return null;
  }

  return `${result.stdout ?? ""}${result.stderr ?? ""}`.trim();
}

function compareVersions(actual, required) {
  const actualParts = actual
    .split(".")
    .map((part) => Number.parseInt(part, 10));
  const requiredParts = required
    .split(".")
    .map((part) => Number.parseInt(part, 10));
  const length = Math.max(actualParts.length, requiredParts.length);

  for (let index = 0; index < length; index += 1) {
    const actualPart = actualParts[index] ?? 0;
    const requiredPart = requiredParts[index] ?? 0;

    if (actualPart > requiredPart) return 1;
    if (actualPart < requiredPart) return -1;
  }

  return 0;
}

function firstVersion(text) {
  return text.match(/\d+\.\d+\.\d+/)?.[0] ?? null;
}

function androidSdkRoot() {
  return process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || null;
}

function checkVersionedCommand({
  name,
  command,
  args: commandArgs,
  minVersion,
  installHint,
}) {
  const output = readCommand(command, commandArgs);

  if (!output) {
    fail(
      `${name} is not installed or is not available on PATH. ${installHint}`,
    );
    return;
  }

  const version = firstVersion(output);

  if (!version) {
    fail(`${name} is installed, but its version could not be detected.`);
    return;
  }

  if (compareVersions(version, minVersion) < 0) {
    fail(
      `${name} ${version} is installed, but ${minVersion} or newer is required. ${installHint}`,
    );
    return;
  }

  ok(`${name} ${version}`);
}

function checkGit() {
  checkVersionedCommand({
    name: "Git",
    command: "git",
    args: ["--version"],
    minVersion: "2.0.0",
    installHint: "Install Git from https://git-scm.com/downloads.",
  });
}

function checkNode() {
  const version = process.versions.node;

  if (compareVersions(version, MIN_NODE) < 0) {
    fail(
      `Node.js ${version} is running, but ${MIN_NODE} or newer is required for the mobile workspace. Install a newer Node.js version, then rerun this script.`,
    );
    return;
  }

  ok(`Node.js ${version}`);
}

function checkNpm() {
  checkVersionedCommand({
    name: "npm",
    command: "npm",
    args: ["--version"],
    minVersion: MIN_NPM,
    installHint:
      "Run `corepack enable` and `corepack prepare npm@11.11.0 --activate`, or install a newer npm version.",
  });
}

function checkJava() {
  const output = readCommand("java", ["-version"]);

  if (!output) {
    fail(
      "JDK is not installed or Java is not available on PATH. Install JDK 17 and set JAVA_HOME.",
    );
    return;
  }

  const version =
    output.match(/version "([^"]+)"/)?.[1] ?? firstVersion(output);

  if (!version) {
    fail("Java is installed, but its version could not be detected.");
    return;
  }

  const major = version.startsWith("1.")
    ? Number.parseInt(version.split(".")[1], 10)
    : Number.parseInt(version.split(".")[0], 10);

  if (Number.isNaN(major) || major < MIN_JAVA_MAJOR) {
    fail(
      `Java ${version} is installed, but JDK ${MIN_JAVA_MAJOR} or newer is required. Install JDK 17 and set JAVA_HOME.`,
    );
    return;
  }

  ok(`Java ${version}`);
}

function checkAndroidSdk() {
  const sdkRoot = androidSdkRoot();

  if (!sdkRoot) {
    fail(
      "ANDROID_HOME or ANDROID_SDK_ROOT is not set. Install Android Studio, install the SDK, then set one of those environment variables.",
    );
    return;
  }

  if (!existsSync(sdkRoot)) {
    fail(`Android SDK path does not exist: ${sdkRoot}`);
    return;
  }

  ok(`Android SDK found at ${sdkRoot}`);

  const requiredPaths = [
    {
      label: `Android SDK Platform ${ANDROID_PLATFORM}`,
      path: join(sdkRoot, "platforms", ANDROID_PLATFORM),
    },
    {
      label: `Android Build-Tools ${ANDROID_BUILD_TOOLS}`,
      path: join(sdkRoot, "build-tools", ANDROID_BUILD_TOOLS),
    },
    {
      label: `Android NDK ${ANDROID_NDK}`,
      path: join(sdkRoot, "ndk", ANDROID_NDK),
    },
  ];

  for (const item of requiredPaths) {
    if (existsSync(item.path)) {
      ok(item.label);
    } else {
      fail(
        `${item.label} is missing. Install it from Android Studio SDK Manager.`,
      );
    }
  }

  const adbOutput = readCommand("adb", ["version"]);

  if (!adbOutput) {
    fail(
      "adb is not available on PATH. Add the Android SDK platform-tools directory to PATH.",
    );
    return;
  }

  ok("adb is available");
}

function checkIosTools() {
  if (!isMac) {
    info("Skipping iOS checks because this machine is not macOS.");
    return;
  }

  const xcodeOutput = readCommand("xcodebuild", ["-version"]);

  if (!xcodeOutput) {
    fail(
      "Xcode command line tools are not available. Install Xcode and run `xcode-select --install`.",
    );
  } else {
    ok(xcodeOutput.split("\n")[0]);
  }

  const podOutput = readCommand("pod", ["--version"]);

  if (!podOutput) {
    fail(
      "CocoaPods is not installed. Install it with `sudo gem install cocoapods`.",
    );
  } else {
    ok(`CocoaPods ${podOutput.split("\n")[0]}`);
  }
}

function runRequiredStep(label, command, commandArgs, options = {}) {
  log("");
  info(label);

  const result = run(command, commandArgs, {
    cwd: options.cwd,
    stdio: "inherit",
  });

  if (result.error || result.status !== 0) {
    fail(`${label} failed.`);
    process.exit(1);
  }

  ok(label);
}

function printUsage() {
  log(`Usage: node scripts/setup-dev-env.mjs [options]

Options:
  --check-only    Verify required tools without installing project dependencies.
  --skip-install  Skip npm install.
  --skip-pods     Skip CocoaPods install on macOS.
`);
}

if (args.has("--help") || args.has("-h")) {
  printUsage();
  process.exit(0);
}

log("Checking development environment...");
checkGit();
checkNode();
checkNpm();
checkJava();
checkAndroidSdk();
checkIosTools();

if (hasError) {
  log("");
  fail(
    "Development environment setup stopped. Fix the errors above, then rerun this script.",
  );
  process.exit(1);
}

if (skipInstall) {
  info("Skipping npm install.");
} else {
  runRequiredStep("Installing npm workspace dependencies", "npm", ["install"]);
}

if (isMac && !skipPods) {
  runRequiredStep("Installing iOS CocoaPods dependencies", "pod", ["install"], {
    cwd: join(process.cwd(), "apps", "mobile", "ios"),
  });
} else if (!isMac) {
  info("Skipping CocoaPods install because this machine is not macOS.");
} else {
  info("Skipping CocoaPods install.");
}

log("");
ok("Development environment setup is complete.");
log(
  "Run `npm run dev` from the repository root to start web and mobile development servers.",
);
