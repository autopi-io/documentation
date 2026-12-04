---
id: core-services-intro
title: Introduction
supportedDevices: ['cm4','pro','pro_case']
description: "This guide provides a comprehensive reference for the services running on your AutoPi device. Understand how services are structured and configured."
---
import CardGrid from "/components/CardGrid";
import DeviceSupportBanner from '@site/src/components/DeviceSupportBanner';

<DeviceSupportBanner supported={frontMatter.supportedDevices} />
---

This guide provides a comprehensive reference for the services running on your AutoPi device. Understand how services are structured and configured, learn how workers and workflows process data, configure reactors to automate responses to device events, and extend functionality using custom hooks for specialized processing.


### Key features:
- Modular service architecture with configurable settings.
- Worker threads with customizable timing and execution parameters.
- Two workflow types (Simple and Extended) for different processing needs.
- Workflow steps with defined responsibilities (handler, converter, trigger, filter, enricher, returner).
- Reactor system for event-driven automation.
- Custom hook support for extensible data processing.
- Cloud-based service management and configuration.

:::note
Services can be setup and configured from the [AutoPi](https://www.autopi.io) [Cloud](https://www.autopi.io/software-platform/cloud-management). When logged in go to: _Device_ > _Services_
:::


## Built-in Services

The following services are available by device type:

| Service | Description | Available On | Core Specs |
|:---:|:---:|:---:|:---:|
| `acc_manager` | Manages the accelerometer hardware and provides access to motion and orientation data. | AutoPi TMU CM4, AutoPi CAN-FD Pro | [acc_manager](https://docs.autopi.io/core/services/core-services-acc-manager/) |
| `audio_manager` | Controls audio output on the device, such as playing sounds or alerts. | AutoPi TMU CM4, AutoPi CAN-FD Pro | [audio_manager](https://docs.autopi.io/core/services/core-services-audio-manager/) |
| `cloud_manager` | Handles buffering of data, and sending data in batches to the cloud server. | AutoPi TMU CM4, AutoPi CAN-FD Pro | [cloud_manager](https://docs.autopi.io/core/services/core-services-cloud-manager/) |
| `modem_manager` | Manages the cellular modem, including connectivity, signal monitoring, and data sessions. | AutoPi TMU CM4, AutoPi CAN-FD Pro | [modem_manager](https://docs.autopi.io/core/services/core-services-modem-manager/) |
| `event_reactor` | Listens for internal events fired by other services and triggers configured reactions in response. | AutoPi TMU CM4, AutoPi CAN-FD Pro | [event_reactor](https://docs.autopi.io/core/services/core-services-event-reactor/) |
| `obd_manager` | Communicates directly with the STN chip to query vehicle data over the OBD-II interface. | AutoPi TMU CM4 | [obd_manager](https://docs.autopi.io/core/services/core-services-obd-manager/) |
| `spm_manager` | Interfaces with the Smart Power Manager (SPM) to handle power states and wake-up logic. | AutoPi TMU CM4, AutoPi CAN-FD Pro | [spm_manager](https://docs.autopi.io/core/services/core-services-spm-manager/) |
| `gnss_manager` | Manages the GNSS/GPS module and provides location and positioning data. | AutoPi TMU CM4, AutoPi CAN-FD Pro | [gnss_manager](https://docs.autopi.io/core/services/core-services-gnss-manager/) |
| `crypto_manager` | Controls and holds the connection to the secure element. | AutoPi TMU CM4, AutoPi CAN-FD Pro | [crypto_manager](https://docs.autopi.io/core/services/core-services-crypto-manager/) |
| `can0_manager` | Handles communication to and from the vehicle via the SocketCAN `channel_1` interface. | AutoPi CAN-FD Pro | [can_manager](https://docs.autopi.io/core/services/core-services-can-manager/) |
| `can1_manager` | Handles communication to and from the vehicle via the SocketCAN `channel_2` interface.  | AutoPi CAN-FD Pro | [can_manager](https://docs.autopi.io/core/services/core-services-can-manager/) |
| `disk_housekeeper` | Performs file deletion to avoid the disks running full. | AutoPi CAN-FD Pro | [disk_housekeeper](https://docs.autopi.io/core/commands/core-commands-disk-housekeeper/) |

In addition to these built-in services, it is also possible to create fully custom services that run alongside the defaults on device boot, you can read more here: [Create Custom Service](https://docs.autopi.io/cloud/device_management/services/create-custom-services/). Custom services support PIP package requirements, giving you the flexibility to integrate third-party Python libraries as needed.

---

## Configuring a Service

Clicking on any service in the list opens its detail page, which is organized into four tabs:

![Configuring a Service](/img/cloud/device_management/services/services_edit.png)

### Workers

Workers define workflows that run continuously on the device. Each worker executes a sequence of steps — referred to as a workflow — at a configurable interval and loop count. Workers are the primary mechanism for reading data from hardware, transforming it, and delivering it to a destination.

See the [Create Custom Workers](/cloud/device_management/services/create-custom-workers/) guide for a full walkthrough.

Within a service multiple worker threads can run. Each worker is setup to process one or more workflows sequentially for a limited period of time or indefinitely.

Available options for a worker instance:

| Field | Type | Description | Default Value |
| :------: | :------: | :------: | :------: |
| `name` | Text | System name to identify the given worker. | - |
| `delay` | Decimal | Initial delay in seconds before starting the worker. No delay if left empty. | - |
| `interval` | Decimal | Pause in seconds between each run. Enter `0` if no pause. | `1` |
| `loop` | Integer | How many runs should the worker do? Enter `-1` if infinite. | `-1` |
| `suppress_exceptions` | Boolean | Suppress errors/exceptions so that they do not kill the worker thread? | `True` |
| `kill_upon_success` | Boolean | Kill the worker thread after the first successful run? Successful means that no errors/exceptions occurred. | `False` |
| `transactional` | Boolean | Ensure that consecutive workflows are processed in an uninterrupted sequence and not potentially mixed with others from other workers? | `False` |

### Reactors

Reactors allow the device to respond to incoming events. Each reactor defines a regex pattern to match against event names, along with one or more actions to execute when a match is found. This makes it straightforward to implement event-driven logic directly on the device.

Reactors can be managed using the `reactor.manage` command, which provides runtime control over the reactor service. 

**Supported commands**: 
``` python
reactor.manage reactor list
reactor.manage reactor show <name>
``` 

**Example Usage:**
```python
reactor.manage reactor list
reactor.manage reactor show enable_obd_on_motion_shaking
```

* These commands allow you to list all available reactors and view detailed information about a specific reactor.

**Example: Automatic OBD Logger Pausing**
An illustrative use case involves the automatic pausing of the OBD logger based on vehicle motion:
1. Enable Motion Events: ensure that motion events are enabled in the device settings.
2. Configure Reactors: navigate to Services > event_reactor > Reactors in the AutoPi Cloud interface.
3. Enable Specific Reactors: Activate the following reactors:
    * `enable_obd_on_motion_shaking`
    * `disable_obd_on_motion_steady_or_trip_end`
        * These reactors respond to motion events, enabling or disabling the OBD logger accordingly.


### Hooks

Hooks extend the behavior of a worker's workflow by registering custom functions at specific points in the pipeline. When creating a hook, you can select one of the following types:

| Hook Type | Description |
|:---:|:---:|
| **Handler** | The entry point of the workflow. Communicates with the device hardware and produces the initial output. |
| **Converter** | Transforms the handler output into a more usable format. |
| **Trigger** | Executes logic based on the result, regardless of whether earlier steps failed. Useful for alerts and events. |
| **Filter** | Determines whether the data is significant enough to continue processing. Returns a falsy value to halt the workflow. |
| **Enricher** | Augments the data by appending computed or supplementary values. |
| **Returner** | Delivers the final result to a destination, such as a file or a cloud endpoint. |


#### Creating Custom Hooks
Steps to create a custom hook:
* Create a Custom Code: navigate to device > Custom Code in the AutoPi Cloud interface > Click create > Type: Execution. 
* Define the Hook Function.
* Register the Hook by going to the relevant service's Hooks section (e.g., Services > obd_manager > Hooks) and register the new hook.
* Integrate into workflow: edit the desired worker's workflow to include the custom hook in the appropriate step (e.g., as a filter or returner).


#### Hook Behavior
* Hooks receive the output from the previous step in the workflow and return a modified result.
* If a hook returns a falsy value (e.g., None, False), the workflow is halted at that point.
* Hooks are ideal for data validation, transformation, or conditional processing within the workflow.

We have a guides on how to create a custom returners and triggers to fit into your use case, check them out: 
* [Create Custom Returners](https://docs.autopi.io/cloud/device_management/services/create-custom-returners/)
* [Create Custom Trigger](https://docs.autopi.io/cloud/device_management/services/create-custom-triggers/).

### Settings

The Settings tab allows you to adjust the configuration of the service without modifying its code. Settings are passed as a JSON object and are accessible from within the service at runtime, making it easy to tune behavior per environment or deployment.

![Settings on Service](/img/cloud/device_management/services/services_settings.png)

:::note
At startup, a service is initialized with the given settings. They vary between different services but usually contains connection strings, timeout threshold etc.
:::

---

## Workflows

A worker can process one or more workflows in a sequence. A worflow consists of a number of steps. The primary step of a workflow is called __`handler`__ and is always required. Then more steps may occur both before and/or after, and are not normally required. At present, there are two built-in workflows. Below is an overview of the steps in the first workflow called `simple`:

| __`handler`__ | → | _`trigger`_ | → | _`filter`_ | → | _`returner`_ |
| ------ | ------ | ------ | ------ | ------ | ------ | ------ |

And secondly the `extended` workflow:

| _`validator`_ | → | __`handler`__ | → | _`converter`_ | → | _`trigger`_ | → | _`filter`_ | → | _`enricher`_ | → | _`returner`_ |
| ------ | ------ | ------ | ------ | ------ | ------ | ------ | ------ | ------ | ------ | ------ | ------ | ------ |

Each step in a workflow has a defined area of responsibility:

| Step | Description | Example |
| ------ | ------ | ------ |
| _`validator`_ | Validates the request and decide whether or not to proceed to the handler. | - |
| __`handler`__ | Produces a result typically by interacting with an external device or system. | [See](https://docs.autopi.io/core/services/core-services-obd-manager/#handlers) |
| _`converter`_ | Converts the result returned from the handler into a more usable format. | [See](https://docs.autopi.io/core/services/core-services-obd-manager/#converters) |
| _`trigger`_ | Decides whether to trigger an event based on the result. | [See](https://docs.autopi.io/core/services/core-services-obd-manager/#triggers) |
| _`filter`_ | Filters out result if insignificant. | [See](https://docs.autopi.io/core/services/core-services-obd-manager/#filters) |
| _`enricher`_ | Enriches result with additional information. Could for example be calculations. | [See](https://docs.autopi.io/core/services/core-services-acc-manager/#enrichers) |
| _`returner`_ | Returns the final result to an external system or service. | [See](https://docs.autopi.io/core/returners/) |

