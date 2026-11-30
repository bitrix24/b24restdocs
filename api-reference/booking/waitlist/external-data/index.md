# Linking Objects to a Waitlist Entry: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

You can link additional objects to a waitlist entry. This helps synchronize sales and utilize automation, such as Automation rules in a deal.

> Quick navigation: [all methods](#all-methods)

## How to Start

1. Create a waitlist entry using the [booking.v1.waitlist.*](../index.md) methods
2. Retrieve the CRM deal `ID`
3. Link the deal using [booking.v1.waitlist.externalData.set](./booking-v1-waitlist-externaldata-set.md)
4. Check the linked data using [booking.v1.waitlist.externalData.list](./booking-v1-waitlist-externaldata-list.md)

## Relationship with Other Objects

**Waitlist.** To link data to a waitlist entry, specify the entry `ID` in the `waitListId` parameter. You can obtain the `ID` using [booking.v1.waitlist.add](../booking-v1-waitlist-add.md) or [booking.v1.waitlist.list](../booking-v1-waitlist-list.md).

{% note info "" %}

Currently, only CRM deals can be linked to a waitlist entry. Other modules and object types are not supported yet.

{% endnote %}

**Deal.** To create a link to a deal, pass the `ID` of the deal in the `value` parameter. You can obtain the `ID` using the [creation](../../../crm/deals/crm-deal-add.md) or [filtering](../../../crm/deals/crm-deal-list.md) methods. Use fixed values for the parameters `moduleId = crm` and `entityTypeId = DEAL`.

## Overview of Methods {#all-methods}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can perform the methods: any user

#|
|| **Method** | **Description** ||
|| [booking.v1.waitlist.externalData.list](./booking-v1-waitlist-externaldata-list.md) | Retrieves links for a waitlist entry ||
|| [booking.v1.waitlist.externalData.set](./booking-v1-waitlist-externaldata-set.md) | Establishes links for a waitlist entry ||
|| [booking.v1.waitlist.externalData.unset](./booking-v1-waitlist-externaldata-unset.md) | Removes links for a waitlist entry ||
|#
