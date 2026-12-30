---
title: "A New Home Screen for My Geely Coolray, From the Dashboard to My Phone"
date: 2026-12-30T11:00:00+03:00
draft: false
tags: [ "Geely Coolray", "Infotainment", "Android", "Car Technology" ]
publishDate: 2026-12-30T11:00:00+03:00
author: "Mohammed Lotfy"
# expiryDate: 2030-05-01T11:00:00+07:00
---

For a while, I stopped using Eco mode in my 2024 Geely Coolray. Every time I selected it, the car turned engine Start/Stop back on. I’d go back to the screen, find the switch and turn it off again.

That little routine explains a lot about why I built Geely Helper. Some settings should only need my attention once. Others, like seat ventilation, should be a single tap away. With **Geely Helper v0.67**, I can finally decide which controls deserve a place on the car’s home screen.

![The new Geely Helper dashboard with a silver Coolray, four information cards and a row of app shortcuts](1.png)

*I took these screenshots on Android emulators. A dash means the car hasn’t supplied a reading. The phone can be connected to Helper even when vehicle data is unavailable.*

## What belongs on the home screen?

I wanted to see how far I could drive and how many litres were left in the tank, side by side. They answer different questions. The range is useful for planning a stop. The litres make more sense to me when I’m filling up.

The launcher has four configurable information cards. I can put range and fuel together, then use the other cards for speed, vehicle health and battery voltage. If the fuel reading is ambiguous, Helper leaves it blank. An approximate volume carries an ≈ sign.

The Coolray in the middle is a shortcut too. A tap opens **Vehicle**, where I can check the available readings, open the window and lighting controls, or go straight to the factory controls.

![Launcher settings showing the thirteen Coolray paint choices and a preview of the selected colour](2.png)

I used the same camera angle for all 13 paint colours. Picking a different finish keeps the wheels in the same place. The car stays still on the dashboard, while the model in **Windows & roof** rotates so I can look around it.

## A tap for the setting, a long press for the details

My three default shortcuts are driver seat ventilation, passenger seat ventilation and ambient lighting. When Helper knows the current seat level, each tap cycles through **Off → 3 → 2 → 1 → Off**. A long press opens Climate without changing the level. That’s where I can adjust airflow, fan speed, temperature and both seats.

The bottom row has room for six apps or widgets. I can replace Radio with a navigation app, move it closer to me or leave the space empty. Holding the sidebar’s Back button opens recent apps.

![Geely Helper showing individual window sliders, group controls and the sunroof tab](3.png)

The four window sliders move in 10% steps. The group buttons operate all four windows, and the sunroof and shade have their own controls.

As for Eco mode, **Disable Start/Stop in Eco** asks the car to switch Start/Stop off once when I select Eco with the physical selector. If I turn it back on myself, Helper leaves that choice alone for the rest of that Eco session.

## Where the phone fits in

While taking the screenshots for this post, I changed Helper’s language on the car. The connected phone switched to Arabic too. That’s a small example of how **Companion v1.8** shares settings with the car.

![Companion v1.8 connected to Geely Helper v0.67, showing windows, lighting and the Eco preference on an Android phone](4.png)

To pair them, I enable Companion under **Settings → Connectivity** on the car and set a password. On the phone, I open **Settings → Connection** and scan or enter the address shown by the car. I use a trusted Wi-Fi network or hotspot because the local connection is unencrypted. The address in the screenshot belongs to the emulator.

Companion can also send an APK from the phone to the car. For troubleshooting, I can start a screen recording from Engineering Mode, approve it on the car and save the silent MP4 on my phone. That’s how I can capture a glitch that disappears before I can take a screenshot.

## Trying it without changing Home

I’d start with **Settings → Launcher → View dashboard**. The preview keeps the factory launcher as Home. The default can only be changed through Helper’s settings on the car. Hide mode temporarily restores the factory launcher and keeps my saved choice.

I tested the layout, saved preferences, Hide mode and phone recording on emulators. The Android 9 emulator needed a system command to simulate the privileged Home change. I still need to verify that **plugin v4.15** can make that change on the Coolray’s IHU715P, that the physical Home button honours it, and that the fuel readings and climate controls match the car.
