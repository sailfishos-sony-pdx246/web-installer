// SPDX-FileCopyrightText: Johannes Meyer zum Alten Borgloh
// SPDX-License-Identifier: BSD-3-Clause
//
// Device profile for the Sony Xperia 10 VI (pdx246): USB identities, the partitions this
// page may write, known releases with their SHA-256 sums, and the pre-flight check of
// flash-preflight.sh (droid-config-pdx246, sparse/boot), which the image's flash-config.sh
// runs as "run ./flash-preflight.sh --reboot-fastboot".

export const MiB = 1024 * 1024;

export const pdx246 = {
  name: "Sony Xperia 10 VI",
  codename: "pdx246",

  // USB identities: Sony's bootloader in fastboot mode, and fastbootd of the LineageOS
  // recovery. Anything else is identified with getvar:is-userspace.
  modeOf(vendorId, productId) {
    if (vendorId === 0x0fce && productId === 0x0dde) return "bootloader";
    if (vendorId === 0x18d1 && productId === 0x4ee0) return "fastbootd";
    return "unknown";
  },

  // "vvvv:pppp" of a mode, for remembering which identities this browser has allowed.
  identityOf(mode) {
    return { bootloader: "0fce:0dde", fastbootd: "18d1:4ee0" }[mode] || null;
  },

  // The Sony bootloader answers getvar:max-download-size with FAIL (it garbles long variable
  // names), so host fastboot would send a whole image at once and be refused. 256 MiB pieces
  // are what "fastboot -S 256M" uses for super.img on this phone; fastbootd reports 256 MiB.
  maxDownloadSize: 256 * MiB,
  queryMaxDownloadIn: ["fastbootd"],

  // VALID_PRODUCTS of flash-config.sh, for the flow that uses no Sailfish OS zip.
  products: ["pdx246", "XQ-ES54", "XQ-ES72"],
  lockedCheck: {
    name: "secure",
    value: "yes",
    message:
      "The bootloader reports secure=yes: it looks locked. Only a phone with an unlocked bootloader can be flashed.",
  },

  // Everything any flow of this page writes; FLASH_OPS naming anything else is refused.
  allowedPartitions: ["boot_a", "vendor_boot_a", "dtbo_a", "recovery_a", "vendor_dlkm_a", "userdata"],

  releases: [
    {
      tag: "v5.2.0.22-20261212",
      file: "Sailfish_OS-5.2.0.22-pdx246-0.0.1.202612120634.zip",
      size: 888176857,
      sha256: "a4105dd1ff1364e0347b4d7178f5ffb6197bcf6ee7eda98e37a5faa76c0f5c17",
      url: "https://github.com/sailfishos-sony-pdx246/main/releases/tag/v5.2.0.22-20261212",
    },
    {
      tag: "v5.2.0.22-20261211",
      file: "Sailfish_OS-5.2.0.22-pdx246-0.0.1.202612111308.zip",
      size: 887717988,
      sha256: "e14fc8e620f798291fd17edd2d98a8ebd32dfd39abbd75190dc173cdaa2735f9",
      url: "https://github.com/sailfishos-sony-pdx246/main/releases/tag/v5.2.0.22-20261211",
    },
    {
      tag: "v5.2.0.22-20261206",
      file: "Sailfish_OS-5.2.0.22-pdx246-0.0.1.202612051545.zip",
      size: 887091416,
      sha256: "c9528ed4273d01dd370c419764d7069d117c99fc7072b07a2e11b9fdcfbae6e5",
      url: "https://github.com/sailfishos-sony-pdx246/main/releases/tag/v5.2.0.22-20261206",
    },
    {
      tag: "v5.2.0.22-20261205",
      file: "Sailfish_OS-5.2.0.22-pdx246-0.0.1.202612051410.zip",
      size: 887038282,
      sha256: "b91be1a23ec324444ffe448af75d2bf9948a2aa9a226a8f18508338c8c8b401a",
      url: "https://github.com/sailfishos-sony-pdx246/main/releases/tag/v5.2.0.22-20261205",
    },
    {
      tag: "v5.2.0.22-20261121",
      file: "Sailfish_OS-5.2.0.22-pdx246-0.0.1.202611210911.zip",
      size: 886602322,
      sha256: "3be5714ea7eeb54561354359b8143f8f94fdc620f4417621b369f7f63913151b",
      url: "https://github.com/sailfishos-sony-pdx246/main/releases/tag/v5.2.0.22-20261121",
    },
    {
      tag: "v5.2.0.22-20261120",
      file: "Sailfish_OS-5.2.0.22-pdx246-0.0.1.202611202002.zip",
      size: 885779383,
      sha256: "d480c146c08613f6fea8c0b647e5e099018d95915abfcc1c43d85d68291046a1",
      url: "https://github.com/sailfishos-sony-pdx246/main/releases/tag/v5.2.0.22-20261120",
    },
    {
      tag: "v5.2.0.22-20261101",
      file: "Sailfish_OS-5.2.0.22-pdx246-0.0.1.202611011745.zip",
      size: 881934459,
      sha256: "48baee0a5a7d8c54a8eca3854d5ad9bea1dd8caedb04781d28ca50dd11b5870d",
      url: "https://github.com/sailfishos-sony-pdx246/main/releases/tag/v5.2.0.22-20261101",
    },
  ],

  // LineageOS 23.2 for pdx246 (Android 16) on slot a, which Sailfish OS runs on: any of its
  // builds. The published releases this page knows are listed, newest first, with the SHA-256
  // sums of their images (to install again over Sailfish OS and to go back, INSTALL.md
  // sections 4 and 5) and of their OTA zips (to install from Sony's Android); tested: whether
  // Sailfish OS was tested on that release. The page suggests the newest, for its security
  // fixes. Other 23.2 builds, and releases not tested, are accepted with a note.
  lineage: {
    url: "https://github.com/johanneszab/lineageos-pdx246-releases/releases",
    // LineageOS 23.2 is Android 16; an OTA zip of another Android version is refused.
    sdkLevel: "36",
    releases: [
      {
        tag: "v23.2-20261128",
        tested: true,
        url: "https://github.com/johanneszab/lineageos-pdx246-releases/releases/tag/v23.2-20261128",
        zip: {
          file: "lineage-23.2-20261128-UNOFFICIAL-pdx246.zip",
          size: 1393298875,
          sha256: "d512e51ea2ae7677f45c97eb23a421afc65b31e0d8625a73967818849fb9e754",
        },
        images: {
          "boot.img": { size: 100663296, sha256: "cc0183bdba41d62825020b3adcf28b6f0d0f9e69675a6347d6ce52a7fe8e1429" },
          "vendor_boot.img": { size: 100663296, sha256: "fab116c9493dfa8b17bce214f4106ddc1b910ea733acbdd3cf0688413ba257da" },
          "dtbo.img": { size: 25165824, sha256: "6bfe5ecaea11cc107b5f0638294bb2d140ddf49d2d063f8a6252ce5e491acebc" },
          "vendor_dlkm.img": { size: 69554176, sha256: "57e8fc3aaa2c096cec0d260625a6672ee98bf7bc5961e62c05ec4f70f43b9303" },
          "recovery.img": { size: 104857600, sha256: "db704cb7a9f809f870512a5f4d3ae17839ebba12413cd71429ef54edfdedfae0" },
        },
      },
      {
        tag: "v23.2-20261102",
        tested: true,
        url: "https://github.com/johanneszab/lineageos-pdx246-releases/releases/tag/v23.2-20261102",
        zip: {
          file: "lineage-23.2-20261102-UNOFFICIAL-pdx246.zip",
          size: 1392458150,
          sha256: "1671cba7418666e4406a764d825c81cca1c208b3d620dbc69dbbb88290b985ba",
        },
        images: {
          "boot.img": { size: 100663296, sha256: "8cd6999ce053003cbdc41722bdf1b5b95516e65754c8ba73a0ea1a7472751d50" },
          "vendor_boot.img": { size: 100663296, sha256: "e0566459cdb1659dbee7228d1910955f8b600108984552146f9c53557b978a1f" },
          "dtbo.img": { size: 25165824, sha256: "6bfe5ecaea11cc107b5f0638294bb2d140ddf49d2d063f8a6252ce5e491acebc" },
          "vendor_dlkm.img": { size: 69554176, sha256: "4614447fd92a0da858db5aaa31ebafb13a66b4551f3cc3f5e569113f1ad4d009" },
          "recovery.img": { size: 104857600, sha256: "2b2745554476ace153fb97aa6afa688c75e44f1263757e955dc009b65dd66578" },
        },
      },
      {
        tag: "v23.2-20260924",
        tested: true,
        url: "https://github.com/johanneszab/lineageos-pdx246-releases/releases/tag/v23.2-20260924",
        zip: {
          file: "lineage-23.2-20260924-UNOFFICIAL-pdx246.zip",
          size: 1394134959,
          sha256: "1808691f97a66ec959f0978002d86284980542a3628bcc8f6ba0f30400fe9eb4",
        },
        images: {
          "boot.img": { size: 100663296, sha256: "c9f9f9aeb15a89ee6827c377d595c99a3583f4a87c5cecd4c4572d2c2586c93f" },
          "vendor_boot.img": { size: 100663296, sha256: "e2bed09884588f46ac104e1217fa7fa73e8e17b6cb31b54f0a69e1a233408caf" },
          "dtbo.img": { size: 25165824, sha256: "6bfe5ecaea11cc107b5f0638294bb2d140ddf49d2d063f8a6252ce5e491acebc" },
          "vendor_dlkm.img": { size: 69554176, sha256: "1737d196093af5dd9b9d91defa3ef61f74cfc25062679693513aa362e185ec5e" },
          "recovery.img": { size: 104857600, sha256: "caf9215e86d0d324ee9fbade19e752671c01c9385d92e4d28d9ed80b97dab9f4" },
        },
      },
    ],
    // The images the page uses (those of every release)
    imageNames: ["boot.img", "vendor_boot.img", "dtbo.img", "vendor_dlkm.img", "recovery.img"],
  },

  // Installing from Sony's Android: LineageOS's OTA zip is written straight to slot a, the
  // way a build's images are flashed with fastboot (no recovery, no sideload).
  stock: {
    // The LineageOS release notes ask for Sony's firmware 70.2.A or newer; the bootloader
    // reports it as version-baseband ("70.2.A.4.22").
    minFirmware: [70, 2],
    // Sony's unlock code: 16 hexadecimal digits, which developer.sony.com gives for the IMEI.
    unlockCode: /^[0-9A-F]{16}$/,
    unlockCommand: (code) => `oem unlock 0x${code}`,
    // From the payload: these in the bootloader, ...
    physical: [
      ["boot", "boot_a"],
      ["vendor_boot", "vendor_boot_a"],
      ["dtbo", "dtbo_a"],
      ["recovery", "recovery_a"],
      ["vbmeta", "vbmeta_a"],
      ["vbmeta_system", "vbmeta_system_a"],
    ],
    // ... and the dynamic partitions in fastbootd, in this group, after the table of super
    // has been replaced by the build's empty one.
    group: "somc_dynamic_partitions",
    logical: ["system", "vendor", "vendor_dlkm", "system_ext", "odm", "product"],
    // The table as the pdx246 build writes it (BoardConfig.mk, build_super_image.py), checked
    // against the LineageOS build's own super.img.
    superLayout: {
      deviceSize: 17179869184,
      metadataMaxSize: 65536,
      metadataSlots: 3,
      blockSize: 4096,
      alignment: 1 * MiB,
      virtualAb: true,
    },
  },

  scripts: {
    "./flash-preflight.sh": preflight,
  },
};

export class PreflightError extends Error {
  constructor(title, advice) {
    super(title);
    this.name = "PreflightError";
    this.advice = advice;
  }
}

// flash-preflight.sh: from the bootloader, restart into fastbootd (the reply to that often
// gets lost, which is harmless), then check in fastbootd that it runs from slot a, that no
// Virtual A/B merge is pending, and that vendor_dlkm_a is a logical partition of slot a.
// Nothing is written before these checks pass.
export async function preflight(ctx, args) {
  if (args.includes("--reboot-fastboot")) {
    await ctx.rebootTo("fastboot", {
      slowAdvice:
        "If the phone shows the Sailfish OS start screen or its security code keypad instead of fastbootd, " +
        "its boot partition already holds Sailfish OS, and fastbootd cannot be reached that way. Nothing has " +
        "been written yet. Switch the phone off, start it in fastboot mode again, and choose “Install again” " +
        "above with the LineageOS images.",
    });
  }
  const fb = ctx.device("fastbootd");
  const check = async (name, want, title, advice) => {
    const v = await fb.tryGetVar(name);
    ctx.log(`   ${name}: ${v === null ? "(not supported)" : v}`);
    if (v !== want) throw new PreflightError(title.replace("%s", v === null ? "nothing" : `“${v}”`), advice);
  };
  await check(
    "is-userspace",
    "yes",
    "The phone is not in fastbootd.",
    "From the bootloader, the phone has to restart into the fastbootd screen of the LineageOS recovery.",
  );
  await check(
    "current-slot",
    "a",
    "fastbootd runs from slot %s, not slot a.",
    "Start again from the bootloader; this page makes slot a active first.",
  );
  await check(
    "snapshot-update-status",
    "none",
    "A system update of LineageOS is not finished (status %s).",
    "Restart the phone into LineageOS, wait at the home screen for a minute so that the update completes, " +
      "then switch it off and start again in fastboot mode.",
  );
  await check(
    "is-logical:vendor_dlkm_a",
    "yes",
    "vendor_dlkm_a is not a logical partition of slot a.",
    "Slot a does not hold a complete LineageOS 23.2 installation. Install LineageOS to slot a, start it once " +
      "to the home screen and wait a minute, then start again in fastboot mode.",
  );
  ctx.log("   pre-flight check passed: fastbootd on slot a, no pending merge, vendor_dlkm_a present");
}
preflight.title = "Restart into fastbootd and check the phone";
