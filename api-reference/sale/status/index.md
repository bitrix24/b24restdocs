# Statuses in the Online Store: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Statuses allow tracking the stages of processing and fulfilling orders. Customers can see the current order status on the website and receive notifications via e-mail.

There are two types of statuses:
- `O` — order status,
- `D` — delivery status.

> Quick navigation: [all methods](#all-methods)
> 
> User documentation: [Configure Order and Delivery Statuses in Bitrix24](https://helpdesk.bitrix24.com/open/26012583/)

## Default Statuses

In Bitrix24, there is a default set of statuses for orders and deliveries. Some statuses are system statuses and cannot be deleted.

#|
|| **Status Identifier** | **Type**  | **Description** | **System** ||
|| `N` | Order | Accepted, awaiting payment | Yes ||
|| `S` | Order | Shipped | No ||
|| `P` | Order | Paid, preparing for shipment | No ||
|| `D` | Order | Canceled | No ||
|| `F` | Order | Completed | Yes ||
|| `DN` | Delivery | Awaiting processing | Yes ||
|| `DD` | Delivery | Canceled | No ||
|| `DF` | Delivery | Shipped | Yes ||
|#

## Relationship of Statuses with Other Objects

**Order.** Create or modify an order using the methods [sale.order.*](../order/index.md).

**Shipments.** Create or modify a shipment using the methods [sale.shipment.*](../shipment/index.md). If the `statusId` parameter does not specify the delivery status identifier when creating a shipment, it will have the status `DN` "Awaiting processing."

**Localization of Statuses.** Adapt statuses for different languages using the methods [sale.statusLang.*](../status-lang/index.md).

## How to Get Started

1. Select the status type: `O` for an order or `D` for a delivery
2. Check existing statuses using [sale.status.list](./sale-status-list.md)
3. Create a new status using [sale.status.add](./sale-status-add.md) if the default statuses are not enough. Set the status identifier yourself: one or two Latin letters, for example `A` or `PR`. Digits and other characters are not allowed. The identifier must be unique regardless of case and across statuses of both types: you cannot create a delivery status with the identifier `N` if an order status already uses it
4. Add status names for the required languages using [sale.statusLang.*](../status-lang/index.md)

## Overview of Methods {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the methods: administrator

#|
|| **Method** | **Description** ||
|| [sale.status.add](./sale-status-add.md) | Creates an order or delivery status ||
|| [sale.status.update](./sale-status-update.md) | Updates a status ||
|| [sale.status.get](./sale-status-get.md) | Returns the values of all status fields by identifier ||
|| [sale.status.list](./sale-status-list.md) | Returns a list of statuses ||
|| [sale.status.delete](./sale-status-delete.md) | Deletes a status ||
|| [sale.status.getFields](./sale-status-get-fields.md) | Returns available status fields ||
|#