---
id: core-cmd-time
title: Time
description: "AutoPi Core Time commands reference covering time.help, time.ntp, time.set, time.status with parameters and usage examples for managing your AutoPi device."
---

## `time.help`

Shows this help information.


----
## `time.ntp`

Enable or disable network time synchronization.

**OPTIONAL ARGUMENTS**

  - **`enable`** (bool): Default is `True`.


----
## `time.set`

Set system time.

**ARGUMENTS**

  - **`value`** (str): Time string to set.

**OPTIONAL ARGUMENTS**

  - **`adjust_system_clock`** (bool): Default is `False`.


----
## `time.status`

Show current time settings.
