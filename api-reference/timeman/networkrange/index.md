# Office Networks: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

An office network is a set of IP address ranges of the organization's local network. Based on these ranges, the time control report shows whether an employee was in the office network at the start and end of each report record, which is either an absence or a workday event.

You can use the methods in this section to:

- set the office network addresses and ranges
- check whether an IP address belongs to the office network

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Working Time Control](https://helpdesk.bitrix24.com/open/24640398/)

## How to Get Started

1. Retrieve the current ranges using [timeman.networkrange.get](./timeman-networkrange-get.md)
2. Add the new addresses to the current ones and store the complete list using [timeman.networkrange.set](./timeman-networkrange-set.md)
3. Check an IP address using [timeman.networkrange.check](./timeman-networkrange-check.md). If no address is passed, the method checks the address the request came from

## Section Limitations

- A range can be a single IPv4 address, such as `10.10.0.1`, or two addresses separated by a hyphen, such as `10.0.0.0-10.255.255.255`. The [timeman.networkrange.set](./timeman-networkrange-set.md) method does not accept masks such as `10.0.0.0/24` or IPv6 addresses
- The [timeman.networkrange.set](./timeman-networkrange-set.md) method replaces the entire list. If at least one range is invalid, the method does not store any of the supplied ranges
- While the list of ranges is empty, any IP address counts as an office address, both in the [timeman.networkrange.check](./timeman-networkrange-check.md) method and in the time control report

## Relation to Other Objects

**Time control.** The [timeman.timecontrol.reports.get](../timecontrol/timeman-timecontrol-reports-get.md) method returns the start and end IP addresses of each report record in the `ip_start` and `ip_finish` fields. If an address belongs to the office network, the `ip_start_network` or `ip_finish_network` field contains the matching range. If an address does not belong to the network, the field contains `false`. The method checks the addresses against the current list of ranges at the time of the request: if you change the list, the result changes for older records as well. For more on reports, see [Time Control](../timecontrol/index.md).

## Overview of Methods {#all-methods}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the methods: administrator, and in cloud Bitrix24 also an integrator

#| 
|| **Method** | **Description** ||
|| [timeman.networkrange.get](./timeman-networkrange-get.md) | Retrieves the office network ranges ||
|| [timeman.networkrange.set](./timeman-networkrange-set.md) | Sets the office network ranges and replaces the entire list ||
|| [timeman.networkrange.check](./timeman-networkrange-check.md) | Checks whether an IP address belongs to the office network ||
|#

## Continue Learning

- [{#T}](../timecontrol/index.md)
- [{#T}](../index.md)
