<!--
The banner is drawn by scripts/banner.mjs: change it there and run `node scripts/banner.mjs`. It needs Node.js 24.
Once after cloning, turn on the git hooks: `git config core.hooksPath .githooks`. They run `node scripts/check.mjs`.
-->

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
  <img src="assets/banner-dark.svg" width="900" alt="David Pérez Salort, Senior Android Software Engineer">
</picture>

![Kotlin](https://img.shields.io/badge/Kotlin-7F52FF?style=flat-square&logo=kotlin&logoColor=white)
![Kotlin Multiplatform](https://img.shields.io/badge/Kotlin_Multiplatform-5B3FD6?style=flat-square&logo=kotlin&logoColor=white)
![Jetpack Compose](https://img.shields.io/badge/Jetpack_Compose-2F6FDB?style=flat-square&logo=jetpackcompose&logoColor=white)
![Android](https://img.shields.io/badge/Android-0A7D42?style=flat-square&logo=android&logoColor=white)
![Bluetooth](https://img.shields.io/badge/Bluetooth-0082FC?style=flat-square&logo=bluetooth&logoColor=white)

</div>

## About

I build software that talks to hardware: native Kotlin apps, shared logic with Kotlin Multiplatform and Bluetooth
connectivity with the vehicle. I currently work on Stellantis vehicle platforms, remotely from Galicia, Spain.

I have been on Android since 2015. I started with Java and today I work with Kotlin, Jetpack Compose, Coroutines and
Flow. My professional work is not public. What you find here is what I build on my own.

## What I build

<table>
<tr>
<td width="50%" valign="top">

**Phone-to-vehicle connectivity**<br>
A Bluetooth link modelled as a state machine, which reconnects on its own and respects the Android lifecycle.

</td>
<td width="50%" valign="top">

**Shared logic with KMP**<br>
Domain models, use cases and network contracts in common code, with their tests.

</td>
</tr>
<tr>
<td width="50%" valign="top">

**Telecare on the TV**<br>
Video calls, cameras and a BLE remote on a TV box, while moving a legacy codebase from Java to Kotlin.

</td>
<td width="50%" valign="top">

**Products of my own**<br>
Apps, a library and game addons, from the first sketch to the store.

</td>
</tr>
</table>

## Selected work

| Project | What it does | Stack |
| --- | --- | --- |
| [Azucarillo](https://github.com/enylrad/Azucarillo) | Tells a child with type 1 diabetes where the next insulin injection goes. Not a medical device. | Kotlin, Compose |
| [Luzhora](https://github.com/enylrad/luzhora) | Spain's electricity tariff period and live PVPC prices. On [Google Play](https://play.google.com/store/apps/details?id=es.enylrad.luzhora). | Kotlin, Compose |
| [Trivial: La Última y Apago](https://dperez.dev/luya/) | Video game trivia that works offline. On [Google Play](https://play.google.com/store/apps/details?id=es.enylrad.luya), coming soon to iPhone and iPad. | KMP, Compose Multiplatform |
| [nearby-rooms](https://github.com/enylrad/nearby-rooms) | Rooms between nearby Android phones and iPhones, with no internet. In alpha. | KMP library |

## World of Warcraft addons

| Addon | What it does |
| --- | --- |
| [XPLedger](https://github.com/enylrad/XPLedger) | Experience per hour, time to level and the leveling history of every character. |
| [OMW?](https://github.com/enylrad/OMW) | Who is really on the way to the dungeon, and how long they need. |
| [This One!](https://github.com/enylrad/assistant-button-visualizer) | The spell the Assistant Button suggests, anywhere on the screen. Formerly Assistant Button Visualizer. |
| [Theatrics](https://github.com/enylrad/Theatrics) | A radial wheel for roleplay: emotes, voice lines and chat languages one key away. Formerly RolePing. |
| [AddonCheckup](https://github.com/enylrad/AddonCheckup) | Which addons freeze the game when you log in, and how much each one weighs. |

## Stack

<details open>
<summary><b>Core</b></summary>

Kotlin · Kotlin Multiplatform · Java · Coroutines and Flow

</details>

<details>
<summary><b>UI and architecture</b></summary>

Jetpack Compose · Hilt · Koin · Clean Architecture · MVVM

</details>

<details>
<summary><b>Connectivity and data</b></summary>

Bluetooth and BLE · Room · Ktor · Retrofit

</details>

<details>
<summary><b>Quality, tooling and CI</b></summary>

JUnit · MockK · coroutines-test · SonarQube · Gradle · Git · TeamCity

</details>

## Principles

- Clear architecture, so that an app holds up over time
- Reviewed code, covered by tests
- AI every day, always with judgement: what it writes goes through review and tests

## Now building

- Trivial: La Última y Apago for iOS
- nearby-rooms, towards its 1.0
- This One! 2.1.0, with its new name and a window to change the button

## Contact

[dperez.dev](https://dperez.dev) · [LinkedIn](https://www.linkedin.com/in/davidperezsalort/)
