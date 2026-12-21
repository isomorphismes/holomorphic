# C67 local development APK

The checked shader was compiled from the application commit in producer-identity.tsv with the pinned GLSL ES backend. It matched the independently generated copy byte for byte. The project’s Grease binder generated a header from the source hash, length and commit identities. Native code included this header.

Both application C files were compiled to AArch64 assembly with Android ICK fbe86e23d55cfec2000c08e61deea2a407fd7175 at API 26, Fortify 2, stack protection and O2. The shared Fortify adapter came from ai-ci 66eba2c0e02276386ed9d736614348fd3416d48a. NDK r27c supplied the Android headers, NativeActivity glue, assembly and linking. The stripped library has 16 KiB aligned load segments.

Manifest, DEX, and fixed resources remained unchanged from the public development C67 [build artifact](https://github.com/isomorphismes/holomorphic/actions/runs/43715628850/artifacts/14163882886) at ddff5af67b4a3f1c288eaaef9ed434641dc3b80c. The baseline APK SHA-256 was 865ea55d2d235f0678622c4125619ebabb1be9d45d76a368721a14797178e10a. The asset and native payload were rebuilt. Android Build Tools 35 aligned and signed the package with the established public development identity. The app still targets SDK 36.

This local method differs from the hosted NDK r29 / Build Tools 36 workflow. The package inspector and negative control used the installed SDK and NDK paths. The producer accepted the C67-only ABI set and rejected the three-ABI target. The native verifier accepted the generated source and receipt, then rejected a changed byte and a changed compiler identity independently. No device installation, launch, frame rate or hardware rendering is claimed.

The motion evidence uses the application's actual handle_input with synthetic Android event accessors, a no-op logger and a trap for unintended worker publication. Android ICK compiled this probe for x86-64. NDK assembly and host linking with unused sections removed produced the locally executed probe. The original baseline failed 8 of the 12 assertions. Several assertions depend on the same gesture sequence.
