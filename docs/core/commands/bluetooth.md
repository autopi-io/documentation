---
id: core-commands-bluetooth
title: Bluetooth Core Commands
sidebar_label: Bluetooth
description: "AutoPi Core Bluetooth commands reference covering bluetooth.help, bluetooth.scan with parameters and usage examples for managing your AutoPi device."
---

## `bluetooth.help`

Shows this help information.


----
## `bluetooth.scan`

Return list of BLE devices in the proximity.

**OPTIONAL ARGUMENTS**

  - **`hci`** (int) Interface number for scan: Default is 0.
  - **`sensitivity`** (int): Default is -128 dbm.
  - **`timeout`** (int): Default is 4 seconds.
  - **`verbose`** (bool): Default is True.
  - **`sort_by`** (str): Default is `rssi`.
