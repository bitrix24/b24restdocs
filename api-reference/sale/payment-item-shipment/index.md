# Linking Payments to Shipments in the Online Store: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

An order can include several payments and several shipments. A link shows which shipment a payment relates to: it stores the payment ID `paymentId`, the shipment ID `shipmentId`, and the external ID `xmlId`. A link has no amount or quantity: it records only the relationship.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Payment Systems for Online Stores](https://helpdesk.bitrix24.com/open/25826751/)

## How to Get Started

1. Retrieve the order ID using [sale.order.list](../order/sale-order-list.md).
2. Retrieve the order payments using [sale.payment.list](../payment/sale-payment-list.md) and the order shipments using [sale.shipment.list](../shipment/sale-shipment-list.md). In both methods, filter by `orderId`.
3. Check which links already exist using [sale.paymentitemshipment.list](./sale-payment-item-shipment-list.md) with a filter by `paymentId`.
4. Create a missing link using [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md): pass `paymentId` and `shipmentId`. To link a payment to several shipments, call the method separately for each shipment.
5. Pass the link ID `id` from the response of the add or list methods to [sale.paymentitemshipment.get](./sale-payment-item-shipment-get.md), [sale.paymentitemshipment.update](./sale-payment-item-shipment-update.md), and [sale.paymentitemshipment.delete](./sale-payment-item-shipment-delete.md).

## Relationship with Other Objects

A link connects a payment and a shipment of the same order. The fields of the link object are described in the [sale_payment_item_shipment](../data-types.md#sale_payment_item_shipment) reference.

**Order.** The payment from `paymentId` and the shipment from `shipmentId` must belong to the same order. If the payment belongs to a different order, [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md) returns an error. When an order is deleted using [sale.order.delete](../order/sale-order-delete.md), its links are deleted automatically.

**Payment.** One payment can relate to several shipments, and one shipment can relate to several payments. The "payment + shipment" pair is unique: linking the same pair again using [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md) returns an error. If a new payment has no links of its own, [sale.payment.add](../payment/sale-payment-add.md) automatically links it to all existing non-system shipments of the order. When a payment is deleted using [sale.payment.delete](../payment/sale-payment-delete.md), its links are deleted.

**Shipment.** If a shipment is added using [sale.shipment.add](../shipment/sale-shipment-add.md) after the payment, link it using [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md). When a shipment is deleted using [sale.shipment.delete](../shipment/sale-shipment-delete.md), the links to it remain. Delete them using [sale.paymentitemshipment.delete](./sale-payment-item-shipment-delete.md).

**Basket items.** Which products a payment includes is shown by the links of basket items to payments, the [sale.paymentitembasket.*](../payment-item-basket/index.md) methods.

## Limitations and Specifics

- You cannot change the payment or the shipment in a link: delete the link using [sale.paymentitemshipment.delete](./sale-payment-item-shipment-delete.md) and create a new one using [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md)

## Overview of Methods {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the methods: retrieve links and the field description — a user with access to the Online Store, add, update, and delete links — a user with permission to modify data in the Online Store

#|
|| **Method** | **Description** ||
|| [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md) | Adds a payment link to a shipment ||
|| [sale.paymentitemshipment.update](./sale-payment-item-shipment-update.md) | Updates the external ID of a payment link to a shipment ||
|| [sale.paymentitemshipment.get](./sale-payment-item-shipment-get.md) | Returns a payment link to a shipment by ID ||
|| [sale.paymentitemshipment.list](./sale-payment-item-shipment-list.md) | Returns a list of payment links to shipments based on a filter ||
|| [sale.paymentitemshipment.delete](./sale-payment-item-shipment-delete.md) | Deletes a payment link to a shipment ||
|| [sale.paymentitemshipment.getfields](./sale-payment-item-shipment-get-fields.md) | Returns the description of the fields of a payment link to a shipment ||
|#
