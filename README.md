# ClipBridge
### Your text, photos and files — between Windows and iPhone.

[English](README.md) · [Türkçe](README.tr.md) · [Setup guide](docs/QUICKSTART.md) · [Apple Shortcuts](docs/SHORTCUTS.md)

ClipBridge is a Windows–iPhone clipboard bridge. Run an Apple Shortcut to send or
receive an item, then keep working on your other device. Use **local HTTPS on a
trusted network**, without Tailscale, or separate **Tailscale Shortcuts** remotely.

> **Version 1.2.3 · Single-file experimental pre-release**
>
> [Download ClipBridgeSetup.exe](https://github.com/LionKing53/ClipBridge/releases/download/v1.2.3-experimental.1/ClipBridgeSetup.exe)
> and verify it against [SHA256SUMS.txt](https://github.com/LionKing53/ClipBridge/releases/download/v1.2.3-experimental.1/SHA256SUMS.txt).
> The installer contains its payload: **no ZIP extraction or adjacent folder needed**.
> [Source download and optional ZIP](https://github.com/LionKing53/ClipBridge/releases/tag/v1.2.3-experimental.1).
> This is **not a stable release**. The source-built installer
> has **not been tested on clean Windows or with a real iPhone transfer**.
> The libvips source rebuild and Windows DLL compatibility checks have passed.
> Automated/library tests do not replace clean-device installation and transfer tests.

The same **ClipBridge** name is used in both languages. Existing PanoKopru
installations and iPhone identities are not silently renamed or migrated.
[Naming and compatibility](docs/BRANDING.md)

## A look at the desktop

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/history-dark.png">
  <img src="docs/images/history-light.png" alt="English desktop: transfer history, text, image and PDF cards, favorites, search and local HTTPS status" width="1440">
</picture>

*Screenshots show the real English app interface with synthetic demo data.
They do not constitute a clean Windows/iPhone acceptance test.*
[How the screenshots are made](docs/SCREENSHOTS.md)

## What you can do

| Feature | How it works |
| --- | --- |
| **Text, photos and files** | Transfer in both directions using Apple Shortcuts |
| **iPad HEIC/HEIF images** | Incoming images become PNG before storage/clipboard; requires a suitable installed Windows HEIF codec |
| **Local HTTPS** | Connect on approved home, Ethernet or personal hotspot networks; no Tailscale required |
| **Remote access** | Use separate, optional Tailscale send/receive Shortcuts |
| **Desktop history** | Revisit transfers, add favorites and search filenames or text previews |
| **English and Turkish** | Choose Settings → Language; your preference is saved across restarts |
| **Light and dark themes** | Choose the desktop appearance |
| **Trusted networks** | Add/remove networks, repair permissions and clean up owned Windows firewall rules |
| **Storage controls** | Choose a retention threshold and explicitly clean up managed incoming files |

There is **no automatic iPhone clipboard synchronization or automatic
local/Tailscale switching**. You choose and run the Shortcut. Back Tap is an
optional iPhone setting for triggering it.

Goodnotes and iPad **Copy and Delete** images use the existing send Shortcut;
no Goodnotes-specific Shortcut is required. HEIC conversion uses the same path
for local HTTPS and Tailscale. JPEG/PNG, text and documents keep their existing
flow. Conversion depends on Windows codecs and is bounded to 20 seconds,
40 million pixels and 64 MiB PNG output; codec availability varies by computer.

After first setup, **Connect another device** offers a temporary QR for the
existing **public CA certificate only**. It does not carry the access key or
register a device. Compare the fingerprint and manually enable certificate trust
on the phone/tablet, then configure the existing send/receive Shortcuts. All
devices still share the access key. Windows may request a narrow permission on
TCP 32148 for an already trusted Private network; this action does not change
the network category or restart local HTTPS. Real-device QR/permission acceptance
and clean Windows/iPad setup are still pending.

## How the connection works

```mermaid
flowchart LR
    I["iPhone<br/>Run an Apple Shortcut"]
    L["Same trusted network<br/>Local HTTPS"]
    T["Remote use<br/>Separate Tailscale Shortcut"]
    W["Windows<br/>ClipBridge"]
    I <-->|"Choose local route"| L
    I <-->|"Choose remote route"| T
    L <--> W
    T <--> W
```

| Direction | Everyday action | Result |
| --- | --- | --- |
| **iPhone → Windows** | Copy an item → run the send Shortcut → Ctrl+V on Windows | Text pastes; photos/files can be pasted into Explorer or the desktop |
| **Windows → iPhone** | Ctrl+C → run the receive Shortcut | Text goes to the clipboard; images can be saved to Photos; files go to your chosen location |

The receive Shortcut fetches content and its type separately. Keep the Windows
clipboard unchanged between those requests. A desktop **ready** indicator means
the Windows listener is ready; it does not verify phone connectivity.

## Setup, in four steps

For the new 1.2.3 delivery, download `ClipBridgeSetup.exe` and verify it against
its paired `SHA256SUMS.txt`. The matching `ClipBridge-1.2.3-sources.zip` must be
available at the same location for rebuilding; you do not need to open it to
install. The installer is unsigned and real-device acceptance is pending.
Use the [1.2.3 experimental release](https://github.com/LionKing53/ClipBridge/releases/tag/v1.2.3-experimental.1).

1. **Install on a clean Windows x64 computer.** The 1.2.3 download is a
   standalone `ClipBridgeSetup.exe`; no ZIP extraction or adjacent payload is
   needed. Run it as a normal user. The published 1.2.1 ZIP still requires its
   original external payload and is not silently replaced by this source change.
2. **Choose a network you control.** Approve the narrow Windows permission
   request. Setting the network to **Private** can also affect other apps'
   existing Private-profile rules.
3. **Verify and trust your certificate.** Compare the certificate fingerprint
   on Windows and iPhone before enabling trust. Finish the local HTTPS pairing.
4. **Create two Apple Shortcuts.** Use your own endpoint and access key for send
   and receive. Test both directions with sample text, a photo and a PDF.

**[Read the full English setup guide →](docs/QUICKSTART.md)**

[Kurulum rehberi — Türkçe](docs/QUICKSTART.tr.md)

![English desktop interface of the first-time setup dialog: choose a trusted network and approve Windows permissions](docs/images/first-time-setup.png)

The initial, short-lived HTTP link downloads **only the public CA certificate**.
Clipboard data and pairing credentials use HTTPS. Full trust in an iPhone root
certificate is broader than permission for this one application; compare the
fingerprint independently and never bypass a certificate warning.

## You control network access

![English desktop interface of trusted-network management with synthetic home network details](docs/images/trusted-networks.png)

**Remove a network** revokes ClipBridge's trust in that network. It does not revert
the Windows network profile or delete firewall rules. **Clean up permissions** is
a separate, administrator-approved operation that removes owned ClipBridge rules;
it leaves Windows profiles and Tailscale settings unchanged.

Trust only networks you control. A network name alone is not authentication:
the application also checks its saved network/adapter, certificate and access key.

## Requirements and limits

The first installer targets **Windows x64**: Windows 11 or Windows 10 build
19045+, with a standard, non-redirected user profile. ARM64 and 32-bit builds are
not supported. Keep the operating system supported and updated.

- **iPhone:** Apple Shortcuts; local use requires the same trusted network.
- **WebView2:** Evergreen Runtime is required. Setup can open Microsoft's
  official download page; it does not automatically install the Runtime.
- **Node.js:** bundled in the download; developers install Node separately.
- **Tailscale:** optional for remote use.
- **Inbound files/video:** 512 MiB. **Inbound text/image processing:** 64 MiB.
- The outbound path has no equivalent overall limit. The 256 MiB history cache
  budget is not a total application disk quota.

The first version supports **clean installs only** and refuses existing program
or data folders. Automatic updates, production rollback and legacy data migration
are deferred. Removal preserves user data; retained data prevents another clean
install under the same account. See the setup guide for the removal procedure.

## Help and guides

| Topic | Guide |
| --- | --- |
| Installation, pairing and removal | [English setup guide](docs/QUICKSTART.md) · [Türkçe](docs/QUICKSTART.tr.md) |
| Language selection | [English / Turkish support](docs/LOCALIZATION.md) |
| Apple Shortcut actions | [Send and receive guide · EN/TR](docs/SHORTCUTS.md) |
| Network and certificate security | [Local-network model](LOCAL-NETWORK.md) |
| Troubleshooting | [Troubleshooting](docs/TROUBLESHOOTING.md) |
| Changes | [Changelog](CHANGELOG.md) |

## For developers and distributors

The source repository retains code, tests and development rules. Start with
[AGENTS.md](AGENTS.md), [project status](PROJECT-STATUS.md),
[roadmap](docs/ROADMAP.md), [testing](docs/TESTING.md) and
[local/Cloud coordination](docs/CLOUD-WORKFLOW.md).
See [architecture](docs/ARCHITECTURE.md), [native build](docs/NATIVE-BUILD.md),
[native rebuild/recombination](docs/NATIVE-REBUILD.md),
[source delivery](docs/DISTRIBUTION-SOURCES.md) and [screenshots](docs/SCREENSHOTS.md).
The source guard intentionally blocks production startup; do not remove it.

Version 1.2.3 embeds the verified payload and licenses in one Setup EXE. Optional
convenience ZIPs contain that EXE and EN/TR guides, not an external payload.
The matching source ZIP is a separate download for rebuilding, not
an installation step. The EXE and source ZIP must be delivered together with their hashes
and exact source commit. Review reports and CI evidence are separate outputs.
[Native build evidence](https://github.com/LionKing53/ClipBridge/actions/runs/38056080637/job/114224790630)
· [Windows DLL checks](https://github.com/LionKing53/ClipBridge/actions/runs/38058678968).

## License

ClipBridge is licensed under **GPL-3.0-or-later**. See [LICENSE](LICENSE).
Third-party components retain their own licenses and
[notices](THIRD-PARTY-NOTICES.md). Source and native rebuild provisions have been
reviewed; final paired-download review and binary publication approval remain
separate. The source repository contains no personal clipboard
history, access keys, certificates or installed user profiles.
