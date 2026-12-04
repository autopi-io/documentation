---
id: core-returners-intro
title: Introduction
supportedDevices: ['cm4', 'pro', 'pro_case']
description: "This guide provides a comprehensive reference for returners, which are responsible for transferring command results, events."
---
import CardGrid from "/components/CardGrid";
import DeviceSupportBanner from '@site/src/components/DeviceSupportBanner';

<DeviceSupportBanner supported={frontMatter.supportedDevices} />
---

Returners deliver command results, events, and other device data to a specified destination. Destinations can include AutoPi Cloud, external systems, event handlers, and MQTT brokers.

:::note
Returner availability depends on the device model and the feature being configured. Refer to the device-specific instructions below to find the supported configuration options.
:::

## Returner types

The following returner types are available in this documentation:

- **[Cloud Returner](https://docs.autopi.io/core/returners/core-returners-cloud/)** - sends data directly to AutoPi Cloud for storage and analysis.
- **[Cloud JSONL Returner](https://docs.autopi.io/core/returners/core-returners-cloud-jsonl/)** - writes data to cloud storage in JSON Lines (JSONL) format.
- **[Event Returner](https://docs.autopi.io/core/returners/core-returners-event/)** - sends events to the AutoPi Cloud event system for processing.
- **[Event Result Returner](https://docs.autopi.io/core/returners/core-returners-event-result/)** - sends results produced by event-triggered actions.
- **[JSONL Returner](https://docs.autopi.io/core/returners/core-returners-jsonl/)** - writes command results and other data in JSONL format for external processing.
- **[MQTT Returner](https://docs.autopi.io/core/returners/core-returners-mqtt/)** - sends device data and events to an MQTT broker. See [Configuring MQTT](https://docs.autopi.io/developer_guides/configuring-mqtt/) for setup and usage instructions.

---

## Configure returners by device

### AutoPi CAN-FD Pro

On CAN-FD Pro devices, returners are configured separately for decoded logger data and query responses.

#### Return decoded logger data to AutoPi Cloud

1. Open the device in AutoPi Cloud and go to **CAN Logging**.
2. Create a logger or edit an existing one.
3. In step 4, **Outputs**, open **Decoded Data**.
4. Enable **Cloud Storage**.

The logger now sends decoded data to AutoPi Cloud.

#### Configure a returner for query responses

1. Open the device in AutoPi Cloud and go to **CAN Logging**.
2. Create a query or edit an existing one.
3. Open **Response** and find **Returners**.
4. To send query responses to AutoPi Cloud, select `cloud_data`.

### AutoPi TMU CM4

On TMU CM4 devices, you can configure returners for loggers, service workflows, custom code, and jobs.

#### Loggers

1. Open the device in AutoPi Cloud and go to **Loggers**.
2. Create a logger or edit an existing one.
3. Open **Advanced** and find **Returners**.
4. Select the returner for the destination where you want to send the logger data.

#### Service workflows

You can add returners to worker, reactor, and hook workflows:

1. Open the device in AutoPi Cloud and go to **Services**.
2. Select an existing service or create one.
3. Open **Workers**, **Reactors**, or **Hooks**.
4. Select an existing item or create one.
5. Under **Workflow**, add and configure the returner for your destination.

#### Custom code

To create a custom returner, go to **Device** > **Custom Code**. Create or edit a module, then set **Type** to **Returner**.

#### Jobs

To configure a returner for a scheduled job, go to **Device** > **Jobs**. Create or edit a job, then select the appropriate option under **Returner**.

:::tip
You can create a custom returner for a specialized destination or use case. See [Create Custom Returners](/cloud/device_management/services/create-custom-returners/) for an implementation example.
:::


