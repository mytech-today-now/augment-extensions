# Release and Signing

Use this rule when preparing platform builds, setting app identity, adding CI release steps, or reviewing signing and store readiness.

## Reproduce the project build

1. Start from the checked-in lockfile and the exact Cordova CLI, platform, and plugin versions selected by the project.
2. Check `cordova requirements` and the current platform guide for OS, SDK, JDK, Gradle, Android Gradle Plugin, Kotlin, Xcode, Node, and deployment target requirements.
3. Run the project's documented release build and capture the resolved tool versions, build mode, target platform, and output artifact metadata.
4. Inspect generated manifests and app resources for application ID or bundle ID, version, permissions, privacy descriptions, URL schemes, entitlements, icons, and environment endpoints.
5. Install and exercise the release artifact on representative target devices. Debug builds, unit tests, and a successful compile do not prove the release package or store submission is ready.

Use `cordova build <platform> --release` only when its behavior matches the installed CLI and project scripts. Cordova forwards platform-specific flags after its documented `--` separator; shell quoting differs, so verify the actual argument array on each build system. Do not copy signing flags from an older tutorial without checking the platform version's guide.

An example platform build command is:

```sh
cordova build android --release
```

This command is illustrative. It does not configure a signing identity, verify the resulting signature, install the artifact, or establish store readiness.

## Protect signing identities

- Keep private keystores, upload keys, certificates, passwords, provisioning profiles, and access tokens in an approved secret store or platform signing service. Do not commit them, embed them in `www/`, or print them in CI logs.
- Restrict CI identity access to the required release job and repository. Prefer short-lived or managed credentials when the platform supports them.
- For Android, understand the distinction between the upload key and the key Google Play uses to sign delivered artifacts. Verify the Play App Signing state and preserve the required upgrade key continuity.
- For iOS, confirm the bundle ID, developer team, entitlements, certificate, provisioning profile, and distribution method in the generated Xcode project. Use Xcode-managed signing only when the team and CI environment support it.
- Validate secret redaction, key rotation or recovery procedures, and access revocation without exposing a real signing key in a test.

## Recheck store requirements

Store SDK targets, privacy disclosures, permission review, app identity rules, and submission requirements can change independently of Cordova. Check the current Google Play and Apple documentation for the release date and target audience. A Cordova platform release note or local build is not a guarantee of store approval.

## Keep release evidence distinct

Record the source revision, dependency lockfile, Cordova CLI and platform versions, native toolchain, build command, signing method, artifact digest, target OS range, and device or store checks performed. Report compile success, signature verification, device installation, TestFlight or Play track upload, and public store approval as separate results.

## References

See the Cordova [Android guide](../sources.md#apache-cordova), [iOS guide](../sources.md#apache-cordova), [Android app signing](../sources.md#android), and [Apple distribution guide](../sources.md#apple-platforms). Sources checked 2026-12-04.
