---
title: "LocalSend for KDE Plasma"
date: 2026-12-22
short: "LocalSend for KDE Plasma"
weight: 10
cover: "popup-preview.png"
eyebrow: "Plasma 6 widget"
description: "Send and receive files on your local network from the Plasma panel."
summary: "A Plasma 6 widget that sends files to, and receives them from, any device running LocalSend on the same network."
tags: ["KDE Plasma", "QML", "Python"]
links:
  - name: "Install"
    url: "#install"
  - name: "Download"
    url: "https://github.com/motangpuar/kde-applet-localsend/releases/latest"
  - name: "Source code"
    url: "https://github.com/motangpuar/kde-applet-localsend"
  - name: "Changelog"
    url: "https://github.com/motangpuar/kde-applet-localsend/blob/main/CHANGELOG.md"
  - name: "Report a problem"
    url: "https://github.com/motangpuar/kde-applet-localsend/issues"
---

I work on a Plasma desktop and carry an Android phone, and files move between the two all the time.
LocalSend already does this over the local network, with no cable and no cloud account. On the PC it is
one more app, and it has to be running before the phone can find the machine. I wanted it in the panel,
next to Wi-Fi and Bluetooth, ready after login. So I wrote a widget that speaks the LocalSend protocol
itself.

![The widget popup twice: the Devices tab with an incoming offer, a running transfer and three devices, and the Recent tab with past transfers grouped by day](popup-preview.png "The Devices tab in Breeze light and the Recent tab in Breeze dark. Sample data.")

The phone keeps the normal [LocalSend](https://localsend.org) app. The PC needs only the widget.

## What it does

- **Send.** Press **Send Files…** next to a device, or drop files on its row. A second send waits until
  the first one ends.
- **Receive.** Accept or decline from the notification or the popup. Files land in
  `~/Downloads/LocalSend`, or in a folder you pick.
- **Trust.** Mark your own phone as trusted, turn on **Accept from trusted devices**, and the prompt is
  gone.
- **Retry.** One click sends the failed files again and skips the ones that arrived.
- **History.** The Recent tab keeps 90 days, up to 200 transfers. Click a file to open it. Right click
  to show it in its folder.

## Themes

I set no colours or fonts in the popup. Plasma draws every part of it, so it looks like the rest of your
desktop.

![The same popup in five Plasma themes, side by side](popup-themes.png "From left: Breeze, Oxygen, Sweet, WhiteSur dark, ChromeOS.")

## Firewall

A firewall can hide the PC from the phone while the PC still sees the phone. That is confusing to debug,
so the widget checks firewalld and shows a warning when the current network blocks LocalSend. Press
**Allow…**, type the administrator password, and the ports open. The widget never changes the firewall
on its own.

![The firewall warning above an empty device list, with the buttons Allow and Firewall Settings](popup-firewall.png "The firewall warning in Breeze light and Breeze dark.")

Only root can read ufw rules, so with ufw you get a hint when no device shows up. The README has the
[commands for both](https://github.com/motangpuar/kde-applet-localsend#firewall).

## Install

You need Plasma 6 and Python 3.11 or newer.

1. Download the `.plasmoid` file from the
   [latest release](https://github.com/motangpuar/kde-applet-localsend/releases/latest).
2. Right click the panel, then **Add Widgets**, **Get New Widgets**, **Install Widget From Local
   File**. Pick the file.
3. Open **Add Widgets** again and drag **LocalSend** to the panel.

Or from a terminal, in the download folder:

```
kpackagetool6 --type Plasma/Applet \
  --install io.github.localsend.plasmoid-*.plasmoid
```

To update later, use `--upgrade` in place of `--install`.

## Privacy

Files go straight from one device to the other over HTTPS, inside your network. There is no account, no
relay server and no telemetry.

## Limits

- Files only. Text and clipboard messages do not work yet.
- If the LocalSend app also runs on the PC, the widget takes the next free port, 53318 or higher. Open
  that port in the firewall too.

## Source

This is my own project, separate from the official LocalSend app. The backend is Python, the popup is
QML, and the code is on [GitHub](https://github.com/motangpuar/kde-applet-localsend) under the MIT
licence.
