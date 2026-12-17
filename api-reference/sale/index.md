# Online Store: Overview of Sections

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Online store methods work with Bitrix24 orders and their parts: the cart, shipments, payments, properties, and statuses. An external system uses them to create orders, track payment and delivery, and configure payer types, order properties, and order statuses.

The sections of the online store cover the main scenarios:

- creating and modifying orders
- managing the cart and shipment composition
- configuring order properties and their display conditions
- tracking payments, statuses, and cash operations
- integrating with delivery services and handling events

> Quick navigation: [all sections of the online store](#all-methods)
>
> User documentation:
> - [Online Store in Bitrix24: Getting Started](https://helpdesk.bitrix24.com/open/25809723/)
> - [How to Create and Configure an Online Store in Bitrix24](https://helpdesk.bitrix24.com/open/25757867/)
> - [Frequently Asked Questions about the Online Store](https://helpdesk.bitrix24.com/open/25861023/)

## How to Get Started

A typical sequence is an order with a product, a shipment, and a payment:

1. Retrieve a payer type with the [sale.persontype.list](./person-type/sale-person-type-list.md) method and create an order with the [sale.order.add](./order/sale-order-add.md) method: pass `lid`, `personTypeId`, and `currency`. In `lid`, pass the site code: in cloud Bitrix24 it is `s1`, the same value that is returned in the `lid` field of existing orders in the [sale.order.list](./order/sale-order-list.md) response. The method returns the order `id`
2. Add products to the order cart with the [sale.basketitem.add](./basket-item/sale-basket-item-add.md) method: pass `orderId`, `productId`, `currency`, and `quantity`. The method returns the cart item `id`
3. Create a shipment with the [sale.shipment.add](./shipment/sale-shipment-add.md) method and add products to it with the [sale.shipmentitem.add](./shipment-item/sale-shipment-item-add.md) method: pass the shipment `id` in `orderDeliveryId` and the cart item `id` in `basketId`
4. Create a payment with the [sale.payment.add](./payment/sale-payment-add.md) method: pass `orderId`, `paySystemId` from [sale.paysystem.list](../pay-system/sale-pay-system-list.md), and `sum`. A new payment is automatically linked to the shipments already created for the order
5. Check and, if necessary, change the links: payments to shipments — with the [sale.paymentitemshipment.*](./payment-item-shipment/index.md) methods, cart items to payments for partial payment — with the [sale.paymentitembasket.*](./payment-item-basket/index.md) methods. A shipment created after a payment is not linked to it: link them with the [sale.paymentitemshipment.add](./payment-item-shipment/sale-payment-item-shipment-add.md) method
6. To get notified about changes to orders, payments, and shipments without polling, subscribe to [events](./events/index.md)

General format rules:

- list methods, such as [sale.order.list](./order/sale-order-list.md), return up to 50 records per call. Request the next page with the `start` parameter; its value for the next call is returned in the `next` field of the response
- fields of most objects are written in camelCase: `orderId`, `paySystemId`. Delivery services and payment systems have uppercase fields: `ID`, `NAME`, `PERSON_TYPE_ID`
- flags are passed as the string `Y` or `N`
- on error, a method returns the HTTP status `400` and the `error` and `error_description` fields. Some errors have the code `0`; distinguish them by the `error_description` text. Error codes are listed on the method pages

Fields and types of all objects are described on the page [Data Types and Object Structure in the Online Store REST API](./data-types.md).

{% note tip "User Documentation" %}

- [How to Place an Order in the Store](https://helpdesk.bitrix24.com/open/17300484/)
- [How to Create an Order within CRM](https://helpdesk.bitrix24.com/open/8271153/)
- [How to Operate in the Store without Orders](https://helpdesk.bitrix24.com/open/13727858/)

{% endnote %}

## Access Permissions {#permissions}

Methods of the sections on this page check the user's permission for the Online Store module:

- a user with access to the Online Store can retrieve data. Some read methods, such as [sale.shipment.get](./shipment/sale-shipment-get.md), also require permission to read the order in CRM
- a user with permission to modify Online Store data can add, update, and delete data

[Delivery services](./delivery/index.md) and [payment systems](../pay-system/index.md) have their own permission requirements — they are listed on the pages of these sections and methods.

Access permission settings are not available on all plans. By default, only the Bitrix24 administrator can configure permissions, but they can grant these permissions to other employees. Access permissions for the Sites and Stores sections are shared: if you change them in one section, the changes will apply to the other.

{% note tip "User Documentation" %}

- [How to Configure Access Permissions for Sites and Online Stores](https://helpdesk.bitrix24.com/open/22057418/)

{% endnote %}

## Relationships with Other Objects

**CRM.** An order is linked to CRM in two ways:

- the order customer is a CRM contact or company. They are returned in the `clients` field of the order; the structure is described in the [sale_order_crm_client](./data-types.md#sale_order_crm_client) type
- an order is linked to a deal or an invoice with the [crm.orderentity.*](../crm/universal/order-entity/index.md) methods: pass `orderId`, the CRM object type in `ownerTypeId`, and its identifier in `ownerId`

**Product Catalog.** The online store utilizes product data from the catalog: products, prices, properties, and stock levels. For these scenarios, use the [Product Catalog](../catalog/index.md), [Products](../catalog/product/index.md), and [Price](../catalog/price/index.md) method groups.

**Delivery Services.** Delivery is related to shipments, shipment properties, and transport requests in the [Delivery Services](./delivery/index.md) section.

**Payment Systems.** An order payment is always linked to a payment system: its identifier is passed in `paySystemId`. Payment systems and their handlers are configured with the methods of the [Payment Systems](../pay-system/index.md) section, which has its own scope `pay_system`.

{% note tip "User Documentation" %}

- [CRM + Online Store: Getting Started](https://helpdesk.bitrix24.com/open/13727458/)

{% endnote %}

## Overview of Online Store Sections {#all-methods}

> Scope: [`sale`](../scopes/permissions.md)
>
> Who can perform the methods: see [Access Permissions](#permissions)

### Order and Cart

#| 
|| **Section** | **Description** ||
|| [Order](./order/index.md) | `sale.order.*` methods: creating, retrieving, updating, and deleting orders ||
|| [Cart](./basket-item/index.md) | `sale.basketitem.*` methods: managing products and services within an order ||
|| [Cart Properties](./basket-properties/index.md) | `sale.basketproperties.*` methods: managing additional product item data ||
|| [Order Sources](./trade-platform/index.md) | `sale.tradePlatform.*` methods: retrieving the sources from which orders originate ||
|| [Binding Orders to Sources](./trade-binding/index.md) | `sale.tradeBinding.*` methods: retrieving bindings of orders to sources ||
|#

### Order Properties

#| 
|| **Section** | **Description** ||
|| [Order Properties](./property/index.md) | `sale.property.*` methods: configuring fields completed in an order ||
|| [Property Groups](./property-group/index.md) | `sale.propertygroup.*` methods: grouping order and shipment properties ||
|| [Order Property Variants of type ENUM](./property-variant/index.md) | `sale.propertyvariant.*` methods: configuring selection options for ENUM properties ||
|| [Property Binding](./property-relation/index.md) | `sale.propertyRelation.*` methods: configuring conditions for displaying order properties ||
|| [Property Values](./property-value/index.md) | `sale.propertyvalue.*` methods: retrieving and updating property values in orders ||
|#

### Payments and Shipments

#| 
|| **Section** | **Description** ||
|| [Payments](./payment/index.md) | `sale.payment.*` methods: creating and updating order payments ||
|| [Shipments](./shipment/index.md) | `sale.shipment.*` methods: creating and updating order shipments ||
|| [Shipment Item Table](./shipment-item/index.md) | `sale.shipmentitem.*` methods: managing product items in a shipment ||
|| [Shipment Properties](./shipment-property/index.md) | `sale.shipmentproperty.*` methods: configuring shipment fields ||
|| [Shipment Property Values](./shipment-property-value/index.md) | `sale.shipmentpropertyvalue.*` methods: retrieving, updating, and deleting shipment property values ||
|| [Binding Cart Items to Payments](./payment-item-basket/index.md) | `sale.paymentitembasket.*` methods: distributing product items among payments ||
|| [Binding Payments to Shipments](./payment-item-shipment/index.md) | `sale.paymentitemshipment.*` methods: linking payments to shipments ||
|| [Delivery Services](./delivery/index.md) | `sale.delivery.*` methods: connecting delivery handlers and managing transport requests ||
|| [Cash Registers](./cashbox/index.md) | `sale.cashbox.*` methods: configuring cash registers and working with receipts ||
|| [Payment Systems](../pay-system/index.md) | `sale.paysystem.*` methods: configuring payment systems and their handlers. A separate section with the `pay_system` scope ||
|#

### Payer Types

#| 
|| **Section** | **Description** ||
|| [Payer Types](./person-type/index.md) | `sale.persontype.*` methods: configuring customer types. A payer type identifier is required to create an order ||
|| [Individual or Legal Entity for a Payer Type](./business-value-person-domain/index.md) | `sale.businessValuePersonDomain.*` methods: specifying who pays under a payer type — an individual `I` or a legal entity `E`. Required for exporting orders to an ERP system and for business meanings — settings that map order data to the fields of payment systems ||
|#

### Statuses and Events

#| 
|| **Section** | **Description** ||
|| [Statuses](./status/index.md) | `sale.status.*` methods: configuring order and delivery statuses ||
|| [Localization of Statuses](./status-lang/index.md) | `sale.statusLang.*` methods: configuring status names and descriptions in different languages ||
|| [Events](./events/index.md) | `OnSaleOrderSaved`, `OnPaymentEntitySaved`, `OnShipmentEntitySaved`, and other events: tracking changes to orders, payments, shipments, and properties ||
|#
