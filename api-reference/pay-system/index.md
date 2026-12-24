# Payment Systems: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Payment systems accept payments from customers. For example, you can integrate bank acquiring or an online payment service. The customer selects a payment method during the checkout process, after which the system processes the transaction.

Through the REST API, you can register a handler for an external payment service, create a payment system, configure its parameters, and initiate payment.

> Quick navigation: [all methods](#all-methods)

## Relationships with Other Objects

The payment system operates in conjunction with the payer type, payment, order, and handler. These connections determine the availability of the system and the external service through which the payment is processed.

**Payer Type.** The parameter `PERSON_TYPE_ID` defines which type of payer the payment system operates for.

**Payment.** The parameters `PAYMENT_ID` and `PAY_SYSTEM_ID` link the payment to a specific payment system. The payment settings are returned by the method [sale.paysystem.settings.payment.get](./sale-pay-system-settings-payment-get.md). Once the payment service confirms the payment, mark the payment as paid with [sale.paysystem.pay.payment](./sale-pay-system-pay-payment.md).

**Order.** In the CRM invoice scenario, payment is executed through the associated order at the API level. When paying the invoice, the system changes the payment status of that order. The link between the invoice and the order is returned by the method [crm.orderentity.list](../crm/universal/order-entity/crm-order-entity-list.md).

**REST Handler.** The code `BX_REST_HANDLER` connects the payment system with an external payment provider. Handler codes are returned by the method [sale.paysystem.handler.list](./sale-pay-system-handler-list.md). Only payment systems with a REST handler can be updated and deleted via the API. System payment systems, for example those with the `bill` handler, are read-only and available through [sale.paysystem.list](./sale-pay-system-list.md). A handler can be deleted once no payment systems use it.

## Payment System Binding Types

The `ENTITY_REGISTRY_TYPE` parameter defines where the payment system will be available.

#|
|| **Value** | **Where the Payment System Works** ||
|| `ORDER` | Store orders, deals, smart processes ||
|| `CRM_INVOICE` | CRM invoices ||
|| `CRM_QUOTE` | CRM estimates ||
|#

The binding type is set once when the payment system is created using the method [sale.paysystem.add](./sale-pay-system-add.md). If the parameter is not provided, the payment system is created with the `CRM_INVOICE` type. The payer type `PERSON_TYPE_ID` must belong to the same binding type, otherwise the method returns the `ERROR_PERSON_TYPE_NOT_FOUND` error.

## REST Handler Operating Modes

The mode defines how the customer reaches the payment. The mode is set when the handler is registered using the method [sale.paysystem.handler.add](./sale-pay-system-handler-add.md): pass one of the three objects in the `SETTINGS` parameter.

#|
|| **Mode** | **What Happens During Payment** | **When to Use** ||
|| `FORM_DATA` | Bitrix24 displays a form and sends its data to the `ACTION_URI` address of the payment service | Little or no data is required from the customer ||
|| `CHECKOUT_DATA` | Bitrix24 sends the payment data to `ACTION_URI`, the service creates a payment and returns a link to its own payment page | The payment is processed on the payment service side ||
|| `IFRAME_DATA` | Bitrix24 loads the payment service page in an iframe on the payment page | The payment is processed on the service side, but without leaving the Bitrix24 page ||
|#

## How to Get Started

1. Obtain the payer type identifier `PERSON_TYPE_ID` using the method [sale.persontype.list](../sale/person-type/sale-person-type-list.md).
2. Register the REST handler using the method [sale.paysystem.handler.add](./sale-pay-system-handler-add.md). Select the handler operating mode. Handlers and payment systems can be configured by a CRM administrator with the "Allow to modify settings" permission.
3. Create the payment system using the method [sale.paysystem.add](./sale-pay-system-add.md). Pass `PERSON_TYPE_ID`, the handler code `BX_REST_HANDLER`, and the binding type `ENTITY_REGISTRY_TYPE`.
4. Check the result using the method [sale.paysystem.list](./sale-pay-system-list.md). If necessary, update the data using the method [sale.paysystem.update](./sale-pay-system-update.md).
5. Configure the operational parameters using the methods [sale.paysystem.settings.get](./sale-pay-system-settings-get.md) and [sale.paysystem.settings.update](./sale-pay-system-settings-update.md).
6. To process the order payment, obtain `PAYMENT_ID` using the method [sale.payment.list](../sale/payment/sale-payment-list.md). Once the payment service confirms the payment, mark the payment as paid using the method [sale.paysystem.pay.payment](./sale-pay-system-pay-payment.md).
7. For the CRM invoice, use a separate scenario: obtain `orderId` via [crm.orderentity.list](../crm/universal/order-entity/crm-order-entity-list.md), then find `PAYMENT_ID` in [sale.payment.list](../sale/payment/sale-payment-list.md) with the filter `{"=orderId": <orderId>}` and pass this identifier to [crm.item.payment.pay](../crm/universal/payment/crm-item-payment-pay.md).

## What the Methods Return

- [sale.paysystem.add](./sale-pay-system-add.md) returns the identifier of the new payment system, while [sale.paysystem.update](./sale-pay-system-update.md) and [sale.paysystem.delete](./sale-pay-system-delete.md) return a boolean `result`
- [sale.paysystem.list](./sale-pay-system-list.md) returns an array of payment systems with identifiers, names, payer types, and binding types. The method returns all matching records in a single response without pagination, and the filter supports exact matches only. The full structure of the [`sale_paysystem`](../sale/data-types.md#sale_paysystem) object is described in the data type reference
- [sale.paysystem.settings.get](./sale-pay-system-settings-get.md) returns a settings object: its keys are codes from the handler's `CODES`, and its values are objects with the `TYPE` and `VALUE` keys, for example `{"REST_SERVICE_ID": {"TYPE": "VALUE", "VALUE": "shop-001"}}`
- [sale.paysystem.settings.payment.get](./sale-pay-system-settings-payment-get.md) returns the resolved setting values for a specific payment rather than their sources, for example `{"REST_SERVICE_ID": "shop-001"}`
- [sale.paysystem.pay.payment](./sale-pay-system-pay-payment.md) returns a boolean `result` indicating whether the payment was marked as paid. A response example is provided on the method page

## Overview of Methods {#all-methods}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Who can execute the methods: depending on the method

### REST Handlers for Payment Systems

#|
|| **Method** | **Description** ||
|| [sale.paysystem.handler.add](./sale-pay-system-handler-add.md) | Adds a REST handler for the payment system ||
|| [sale.paysystem.handler.update](./sale-pay-system-handler-update.md) | Updates a REST handler for the payment system ||
|| [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) | Returns a list of REST handlers for the payment system ||
|| [sale.paysystem.handler.delete](./sale-pay-system-handler-delete.md) | Deletes a REST handler for the payment system ||
|#

### Payment Systems

#|
|| **Method** | **Description** ||
|| [sale.paysystem.add](./sale-pay-system-add.md) | Adds a payment system ||
|| [sale.paysystem.update](./sale-pay-system-update.md) | Modifies a payment system ||
|| [sale.paysystem.list](./sale-pay-system-list.md) | Returns a list of payment systems ||
|| [sale.paysystem.delete](./sale-pay-system-delete.md) | Deletes a payment system ||
|| [sale.paysystem.settings.get](./sale-pay-system-settings-get.md) | Returns settings for the payment system ||
|| [sale.paysystem.settings.update](./sale-pay-system-settings-update.md) | Updates settings for the payment system ||
|| [sale.paysystem.settings.payment.get](./sale-pay-system-settings-payment-get.md) | Returns settings for the payment system for a specific payment ||
|| [sale.paysystem.pay.payment](./sale-pay-system-pay-payment.md) | Marks an order payment as paid after the payment service confirms it ||
|#

Methods for old CRM invoices are listed in the [deprecated methods group](./outdated/index.md).
