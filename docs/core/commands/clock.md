---
id: core-commands-clock
title: Clock
description: "AutoPi Core Clock commands reference covering clock.help, clock.ntp, clock.set, clock.status with parameters and usage examples for managing..."
---

## `clock.help`

Shows this help information.


----
## `clock.ntp`

Enable or disable network time synchronization.

**OPTIONAL ARGUMENTS**

  - **`enable`** (bool): Default is `True`.


----
## `clock.set`

Set system time.

**ARGUMENTS**

  - **`value`** (str): Time string to set.

**OPTIONAL ARGUMENTS**

  - **`adjust_system_clock`** (bool): Default is `False`.


----
## `clock.status`

Show current time settings.
