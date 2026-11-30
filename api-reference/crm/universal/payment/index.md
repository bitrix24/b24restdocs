# Payments in Universal CRM Objects: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The methods `crm.item.payment.*` work with payments associated with universal CRM objects. For example, you can create a payment for a deal, mark the receipt of funds, or generate a payment link for the client.

This is necessary to synchronize the status and parameters of payments in the CRM with external payment systems. Bitrix24 stores payment data separately from the main fields of the object but links them through identifiers.

> Quick navigation: [all methods](#all-methods)

## Linking Payments to Other Objects

**CRM Object.** To create and retrieve a list of payments, use the parameter pair `entityTypeId` and `entityId`. The first indicates the [type of CRM object](../../data-types.md#object_type), while the second refers to a specific element of that type.

Not all CRM objects support payments.

#|
|| **CRM Object** | **`entityTypeId`** ||
|| Deal | `2` ||
|| Invoice | `31` ||
|#

For other objects, such as a lead or a smart process, the [crm.item.payment.add](./crm-item-payment-add.md) method returns an error with the code `0` and the text `Cannot create payment for this entity.`, and [crm.item.payment.list](./crm-item-payment-list.md) returns an empty array.

**Payment Systems.** The payment data returns `paySystemId` and `paySystemName`. You can access available payment systems using the [sale.paysystem.list](../../../pay-system/sale-pay-system-list.md) method.

**Payment Line Items.** Each payment can contain a set of line items. The composition of the payment is managed by the [crm.item.payment.product.*](./products-in-payment/index.md) methods.

**Delivery Items.** A payment can be linked to delivery items. They are handled by the [crm.item.payment.delivery.*](./delivery-in-payment/index.md) methods.

## How to Work with Payments in CRM

1. Define the CRM object type `entityTypeId` and its identifier `entityId`.
2. Create a payment using the [crm.item.payment.add](./crm-item-payment-add.md) method.
3. If necessary, add products to the payment using the [crm.item.payment.product.*](./products-in-payment/index.md) methods or delivery services using the [crm.item.payment.delivery.*](./delivery-in-payment/index.md) methods.
4. Retrieve the list of payments for the object using the [crm.item.payment.list](./crm-item-payment-list.md) method and select the desired payment by `id`.
5. Get the details of a specific payment using the [crm.item.payment.get](./crm-item-payment-get.md) method and update the data if necessary using the [crm.item.payment.update](./crm-item-payment-update.md) method.
6. Change the payment status using the [crm.item.payment.pay](./crm-item-payment-pay.md) or [crm.item.payment.unpay](./crm-item-payment-unpay.md) methods.
7. If a payment link for the client is needed, use [salescenter.payment.getPublicUrl](./salescenter-payment-get-public-url.md).
8. If the payment is no longer needed, delete it using the [crm.item.payment.delete](./crm-item-payment-delete.md) method.

## Limitations and Features

- Only the [crm.item.payment.add](./crm-item-payment-add.md) and [crm.item.payment.list](./crm-item-payment-list.md) methods accept the `entityTypeId` and `entityId` pair. Other methods work with a payment by its `id`, and the line item methods work by `paymentId` or the `id` of the line item
- A new payment is created with the amount `0`. The amount is recalculated automatically when products and delivery are added to or removed from the payment
- Products and delivery cannot be changed in a paid payment: the [crm.item.payment.product.*](./products-in-payment/index.md) and [crm.item.payment.delivery.*](./delivery-in-payment/index.md) methods return the `ACCESS_DENIED` error. A paid payment cannot be deleted either. First remove the paid mark using the [crm.item.payment.unpay](./crm-item-payment-unpay.md) method
- The [crm.item.payment.unpay](./crm-item-payment-unpay.md) method does not clear the `datePaid` and `empPaidId` fields: they keep the data of the last payment
- List methods return all records in a single response and do not support the `start` parameter. The `filter` and `order` parameters accept fields from the method response. The exception is [crm.item.payment.delivery.list](./delivery-in-payment/crm-item-payment-delivery-list.md): set the delivery document in the filter with the `entityId` field, not `deliveryId`
- Many errors are returned with the code `0`. Determine the cause by the text in `error_description`
- The [salescenter.payment.getPublicUrl](./salescenter-payment-get-public-url.md) method requires the `salescenter` scope

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md), [`salescenter`](../../../scopes/permissions.md)
>
> Who can execute the methods: depending on the method

### Main Payment Methods

#|
|| **Method** | **Description** ||
|| [crm.item.payment.add](./crm-item-payment-add.md) | Creates a payment for a CRM object ||
|| [crm.item.payment.update](./crm-item-payment-update.md) | Modifies the set of payment fields ||
|| [crm.item.payment.get](./crm-item-payment-get.md) | Returns brief information about the payment ||
|| [crm.item.payment.list](./crm-item-payment-list.md) | Returns a list of payments for a specific CRM object ||
|| [crm.item.payment.delete](./crm-item-payment-delete.md) | Deletes a payment ||
|| [crm.item.payment.pay](./crm-item-payment-pay.md) | Changes the payment status to "Paid" ||
|| [crm.item.payment.unpay](./crm-item-payment-unpay.md) | Changes the payment status to "Unpaid" ||
|#

### Public Payment Link

#|
|| **Method** | **Description** ||
|| [salescenter.payment.getPublicUrl](./salescenter-payment-get-public-url.md) | Generates a public payment link ||
|#

### Line Items in Payment

#|
|| **Method** | **Description** ||
|| [crm.item.payment.product.add](./products-in-payment/crm-item-payment-product-add.md) | Adds a line item to the payment ||
|| [crm.item.payment.product.list](./products-in-payment/crm-item-payment-product-list.md) | Returns a list of line items in the payment ||
|| [crm.item.payment.product.delete](./products-in-payment/crm-item-payment-product-delete.md) | Deletes a line item from the payment ||
|| [crm.item.payment.product.setQuantity](./products-in-payment/crm-item-payment-product-set-quantity.md) | Changes the quantity of a product in the payment line item ||
|#

### Deliveries in Payments

#|
|| **Method** | **Description** ||
|| [crm.item.payment.delivery.add](./delivery-in-payment/crm-item-payment-delivery-add.md) | Adds a delivery item to the payment ||
|| [crm.item.payment.delivery.list](./delivery-in-payment/crm-item-payment-delivery-list.md) | Returns a list of delivery items for a specific payment ||
|| [crm.item.payment.delivery.delete](./delivery-in-payment/crm-item-payment-delivery-delete.md) | Deletes a delivery item from the payment ||
|| [crm.item.payment.delivery.setDelivery](./delivery-in-payment/crm-item-payment-delivery-set-delivery.md) | Reassigns a delivery item to another delivery document ||
|#

## Continue Learning

- [{#T}](../invoice.md)
- [{#T}](../delivery/index.md)
- [{#T}](../product-rows/index.md)