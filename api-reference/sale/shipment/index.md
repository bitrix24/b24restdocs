# Shipments in the Online Store: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Shipments allow you to see which products have been sent, in what quantities, and when. This helps manage delivery statuses. An order can be shipped in parts, meaning as several independent shipments. Each shipment has its own delivery service, status, and contents.

Date and time fields are returned in ISO 8601 format in the Bitrix24 server time zone, for example `2024-04-10T10:00:00+02:00`. The user's time zone does not affect the value. A value without an offset in a request is treated as server time, while a value with an offset is converted to the server time zone.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Delivery Services](https://helpdesk.bitrix24.com/open/17297482/)

## Connection of Shipments with Other Objects

**Order.** Create or modify an order using the methods [sale.order.*](../order/index.md).

**Delivery Services.** Create or modify a delivery service using the methods [sale.delivery.*](../delivery/delivery/index.md).

**Statuses.** Specify the delivery status identifier. Use one of the [default statuses](../status/index.md) or create a new status using the method [sale.status.add](../status/sale-status-add.md).

**Shipment Item Table.** Add or modify items in the shipment using the methods [sale.shipmentitem.*](../shipment-item/index.md).

**Shipment Properties.** If there are multiple shipments in the order, create shipment properties using the methods [sale.shipmentproperty.*](../shipment-property/index.md). For example, if there are three books in the order that need to be sent to different addresses. To specify the address for each shipment, create shipment properties.

**Linking Payments to Shipments.** Specify which shipments have been paid for. Use the methods [sale.paymentItemShipment.*](../payment-item-shipment/index.md).

## How to Get Started

1. Create an order using [sale.order.add](../order/sale-order-add.md) or find an existing order using [sale.order.list](../order/sale-order-list.md).
2. Select a delivery service in [Delivery Services](../delivery/delivery/index.md).
3. Add a shipment using [sale.shipment.add](./sale-shipment-add.md).
4. Add products to the shipment using [sale.shipmentitem.*](../shipment-item/index.md).
5. Check the shipment state using [sale.shipment.get](./sale-shipment-get.md) or [sale.shipment.list](./sale-shipment-list.md).

## Overview of Methods {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can perform the methods: administrator

#| 
|| **Method** | **Description** ||
|| [sale.shipment.add](./sale-shipment-add.md) | Adds a shipment ||
|| [sale.shipment.update](./sale-shipment-update.md) | Modifies a shipment ||
|| [sale.shipment.get](./sale-shipment-get.md) | Returns values of all shipment fields ||
|| [sale.shipment.list](./sale-shipment-list.md) | Returns a list of shipments ||
|| [sale.shipment.delete](./sale-shipment-delete.md) | Deletes a shipment ||
|| [sale.shipment.getFields](./sale-shipment-get-fields.md) | Returns available shipment fields ||
|#