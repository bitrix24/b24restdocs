# Shipments in the Online Store: Overview of Methods and Events

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A shipment describes the delivery of order products: the delivery service, delivery cost, status, the delivery-allowed and shipped flags, and the tracking number. An order can be shipped in parts: one order can have several shipments, each with its own delivery service, status, and set of products. Shipment fields are described in the [sale_order_shipment](../data-types.md#sale_order_shipment) reference.

> Quick navigation: [all methods and events](#all-methods)
>
> User documentation: [Delivery Services](https://helpdesk.bitrix24.com/open/17297482/)

## How to Get Started

1. Get the order ID using the method [sale.order.list](../order/sale-order-list.md) or create an order using the method [sale.order.add](../order/sale-order-add.md).
2. Get the delivery service ID using the method [sale.delivery.getlist](../delivery/delivery/sale-delivery-get-list.md).
3. Create a shipment using the method [sale.shipment.add](./sale-shipment-add.md): pass `orderId`, `deliveryId`, `allowDelivery`, and `deducted`. The method returns the shipment `id`.
4. Add products to the shipment using the method [sale.shipmentitem.add](../shipment-item/sale-shipment-item-add.md): pass the shipment `id` in `orderDeliveryId` and the basket item ID from [sale.basketitem.list](../basket-item/sale-basket-item-list.md) in `basketId`.
5. Change the status, tracking number, and shipment flags using the method [sale.shipment.update](./sale-shipment-update.md). Check the shipment state using the methods [sale.shipment.get](./sale-shipment-get.md) and [sale.shipment.list](./sale-shipment-list.md).

## Connection with Other Objects

A shipment belongs to an order and references a delivery service and a delivery status. Products, properties, and payments are linked to a shipment.

**Order.** A shipment is linked to an order through the `orderId` field; the order cannot be changed after creation. The method [sale.shipment.list](./sale-shipment-list.md) with the filter `{"orderId": <order id>}` returns all shipments of an order. When an order is deleted using the method [sale.order.delete](../order/sale-order-delete.md), its shipments are deleted.

**Delivery service.** A shipment references a delivery service through the `deliveryId` field. The method [sale.delivery.getlist](../delivery/delivery/sale-delivery-get-list.md) returns the list of services and their IDs. If you do not pass the delivery cost, Bitrix24 calculates it based on the delivery service when the shipment is created.

**Delivery status.** The status is stored in the `statusId` field, `DN` by default. The method [sale.status.list](../status/sale-status-list.md) with the filter `{"type": "D"}` returns delivery statuses; you can create your own status using the method [sale.status.add](../status/sale-status-add.md).

**Shipment products.** The contents of a shipment is its item list: order basket items with quantities. Manage it using the [sale.shipmentitem.*](../shipment-item/index.md) methods, where the shipment is specified in the `orderDeliveryId` field. The method [sale.shipment.get](./sale-shipment-get.md) returns the contents in the `shipmentItems` field.

**Shipment properties.** If order products need to be sent to different addresses, create shipment properties using the [sale.shipmentproperty.*](../shipment-property/index.md) methods and fill in their values using the [sale.shipmentpropertyvalue.*](../shipment-property-value/index.md) methods.

**Payments.** The [sale.paymentitemshipment.*](../payment-item-shipment/index.md) methods define which payments relate to a shipment: a link stores `shipmentId` and `paymentId`.

## Limitations and Specifics

- Each order has a service system shipment that holds products not allocated to shipments. REST methods do not return it, and for its `id` they return the error `201140400001`
- [sale.shipment.update](./sale-shipment-update.md) does not update fields partially: pass all fields you want to keep in each call. What happens to fields that are not passed is described on the method page
- A shipment with `deducted` = `Y` cannot be deleted: first clear the flag using the method [sale.shipment.update](./sale-shipment-update.md)
- If the user has no access to the order in CRM, [sale.shipment.list](./sale-shipment-list.md) returns an empty list, and [sale.shipment.get](./sale-shipment-get.md) returns the error `200040300010`
- Dates are returned in ISO 8601 format in the Bitrix24 server time zone, for example `2024-04-10T08:00:00+01:00`. A value without an offset in a request is treated as server time

## Overview of Methods and Events {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can perform the methods: retrieve shipments — user with access to the Online Store and permission to read the order in CRM, retrieve the field description — any user, add, update, and delete shipments — user with permission to modify Online Store data

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [sale.shipment.add](./sale-shipment-add.md) | Adds a shipment ||
    || [sale.shipment.update](./sale-shipment-update.md) | Modifies a shipment ||
    || [sale.shipment.get](./sale-shipment-get.md) | Returns a shipment by ID ||
    || [sale.shipment.list](./sale-shipment-list.md) | Returns a list of shipments ||
    || [sale.shipment.delete](./sale-shipment-delete.md) | Deletes a shipment ||
    || [sale.shipment.getFields](./sale-shipment-get-fields.md) | Returns available shipment fields ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [OnShipmentEntitySaved](../events/on-shipment-entity-saved.md) | After a shipment is created or modified ||
    || [OnShipmentDeleted](../events/on-shipment-deleted.md) | When a shipment is deleted ||
    |#

{% endlist %}