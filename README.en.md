# 🎹 SignalRGB Redragon Ashe K626 Plugin

<p align="center">
  <a href="https://github.com/lucas-h-rosa/signalrgb-redragon-k626-plugin">
    <img src="https://img.shields.io/badge/GitHub-signalrgb--redragon--k626--plugin-181717?style=for-the-badge&logo=github">
  </a>
  <a href="https://www.linkedin.com/in/lucas-hochmann-rosa">
    <img src="https://img.shields.io/badge/LinkedIn-Lucas_Hochmann_Rosa-0A66C2?style=for-the-badge&logo=linkedin">
  </a>
  <a href="https://signalrgb.com/">
    <img src="https://img.shields.io/badge/SignalRGB-Plugin-ff6b00?style=for-the-badge">
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-2ea44f?style=for-the-badge">
  </a>
</p>

<p align="center"><a href="README.md">🇧🇷 Português</a> · 🇺🇸 English</p>

> Plugin that lets SignalRGB recognize and control the **Redragon Ashe RGB K626-KB-B PT-BROWN ABNT2 keyboard**, with a physical LED map built manually for the Brazilian layout. Open to community improvements, distributed under the MIT license with author attribution.

---

## 📌 Overview

**signalrgb-redragon-k626-plugin** is a device plugin for [SignalRGB](https://signalrgb.com/) that identifies the keyboard by VID/PID, validates the correct HID endpoint, and sends color packets over the Sinowealth-compatible protocol used by this model - using a fixed map of 79 LEDs, mapped key by key, for the ABNT2 layout.

---

## ✨ Key Features

- Device identification by VID/PID (`0x258A` / `0x0049`).
- HID endpoint validation through interface `1`.
- Physical ABNT2 mapping with 79 controllable LEDs.
- 18 x 5 visual layout on the SignalRGB canvas.
- **Canvas** mode to use the active SignalRGB effect.
- **Forced** mode to apply a fixed color to the keyboard.
- Configurable shutdown/suspend color.
- Ignores Fn secondary functions (PrtSc, ScrLk, Pause) because they don't have dedicated LEDs in this mapping.

---

## 🧭 Table of Contents

- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Ground Rules](#-project-ground-rules)
- [Requirements](#-requirements)
- [Installation](#-installation)
- [Usage](#-usage)
- [Device Details](#-device-details)
- [Device Image](#-device-image)
- [Local Validation](#-local-validation)
- [Known Limitations](#-known-limitations)
- [Repository Best Practices](#-repository-best-practices)
- [Disclaimer](#-disclaimer)
- [Author](#-author)
- [License](#-license)

---

## 🏗️ Architecture

```text
signalrgb-redragon-k626-plugin/
├── Redragon_Ashe_K626.js       # SignalRGB plugin for the Redragon Ashe K626 ABNT2 (single file)
├── assets/
│   └── Redragon-Ashe-K626.png  # Keyboard image for repository documentation
├── README.md                    # Portuguese documentation
├── README.en.md                 # This file (English)
└── LICENSE                      # MIT License
```

SignalRGB loads a device plugin as a single `.js` file read directly from the plugins folder - that's why `Redragon_Ashe_K626.js` keeps device identification, configurable parameters, LED mapping, and RGB packet delivery in one file instead of split across modules.

---

## 🧰 Tech Stack

- JavaScript (ES Modules)
- SignalRGB Plugin API
- HID reports through `device.send_report`
- Sinowealth base protocol
- Redragon Ashe RGB K626-KB-B PT-BROWN ABNT2

---

## 📐 Project Ground Rules

- Identifiers, UI text (parameter labels/descriptions), and function names stay in English, following the SignalRGB API.
- Code comments stay in Portuguese, reserved for non-obvious decisions - the "why", not the "what" (e.g. why the payload is filled with black before writing the LEDs, where the physical mapping indexes come from) - the author's native language, since this is a personal project.
- The plugin is a single file by SignalRGB's own requirement - it isn't split into modules.
- No credentials or sensitive data are versioned.

---

## ⚙️ Requirements

- Windows with [SignalRGB](https://signalrgb.com/) installed.
- **Redragon Ashe RGB K626-KB-B PT-BROWN ABNT2** keyboard.
- Access to the local SignalRGB plugins directory.

> This plugin was developed and mapped specifically for the K626 ABNT2. Other models, revisions, or layouts may require changes to the VID/PID, endpoint, physical LED indexes, or visual layout.

---

## 🔧 Installation

Copy the plugin file:

```txt
Redragon_Ashe_K626.js
```

to the local SignalRGB plugins directory:

```txt
C:\Users\YOUR_USER\Documents\WhirlwindFX\Plugins
```

Then fully close SignalRGB from the Windows system tray and open it again.

---

## ▶️ Usage

In SignalRGB, select the device recognized as **Redragon Ashe K626 ABNT2** and configure the available parameters:

| Parameter | Description |
| --------- | ----------- |
| `Lighting Mode` | Switches between the SignalRGB canvas effect and a fixed color |
| `Forced Color` | Color applied when `Forced` mode is enabled |
| `Shutdown Color` | Color sent to the keyboard during shutdown or suspend |

---

## 🧩 Device Details

| Field | Value |
| ----- | ----- |
| Model | Redragon Ashe RGB K626-KB-B PT-BROWN |
| Physical layout | ABNT2 |
| Mapped LEDs | 79 |
| VID | `0x258A` |
| PID | `0x0049` |
| Validated interface | `1` |
| Base protocol | Sinowealth |
| Canvas size | `18 x 5` |

---

## 🖼️ Device Image

The repository keeps the keyboard image at `assets/Redragon-Ashe-K626.png` for documentation and project organization. The plugin uses the GitHub Raw URL directly so SignalRGB receives the PNG with the expected transparency and formatting:

```js
const DEVICE_IMAGE_URL = "https://raw.githubusercontent.com/lucas-hochmann-rosa/signalrgb-redragon-k626-plugin/main/assets/Redragon-Ashe-K626.png";
```

---

## 🧪 Local Validation

After installing the file, restart SignalRGB and confirm:

- The keyboard appears as **Redragon Ashe K626 ABNT2**.
- **Canvas** mode follows the active SignalRGB effect.
- **Forced** mode applies the selected color to all mapped keys.
- The ABNT2 Enter key appears visually across two rows but uses only one physical LED.
- Keys without dedicated LEDs do not appear as independent LEDs.

---

## 🚧 Known Limitations

- The physical mapping is only validated for the **Redragon Ashe RGB K626-KB-B PT-BROWN ABNT2** - other K626 variants/layouts may have LEDs in different positions.
- No official Sinowealth protocol documentation: the HID report header and LED indexes were discovered by observing/reverse-engineering USB traffic, not from a public spec.
- Only works with SignalRGB running on Windows.

---

## 🔐 Repository Best Practices

- Keep `README.md`, `README.en.md`, and `LICENSE` up to date.
- Do not publish credentials, tokens, or sensitive data.
- Use branches and pull requests for relevant changes.
- Enable Dependabot alerts, secret scanning, push protection, and code scanning on GitHub when the repository is published.
- Use Git LFS if large images or assets become part of the project history.

---

## ⚠️ Disclaimer

This is an independent community plugin, developed through reverse engineering of the keyboard's HID protocol. It is not affiliated with, endorsed by, or certified by Redragon or WhirlwindFX/SignalRGB. SignalRGB and Redragon trademarks belong to their respective owners. Use at your own risk.

---

## 👨‍💻 Author

**Lucas Hochmann Rosa**

- Repository: <https://github.com/lucas-h-rosa/signalrgb-redragon-k626-plugin>
- GitHub: <https://github.com/lucas-h-rosa>
- LinkedIn: <https://www.linkedin.com/in/lucas-hochmann-rosa>

---

## 📄 License

Licensed under MIT. Feel free to use, modify, and distribute, while keeping the copyright notice and crediting **Lucas Hochmann Rosa**.

---
