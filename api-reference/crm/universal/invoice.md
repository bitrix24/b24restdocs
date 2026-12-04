# Invoices: Overview of Methods and Events

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

An invoice is the final stage of a deal. It is created when all discussions are complete and the terms of the agreement are agreed upon. Multiple invoices can be created for different products and services within a single deal.

An invoice can be generated from a template and sent to the client as a document. In the invoice detail form, you can:

- Manage the sales process of a product or service
- Track the stages of working with the invoice
- Accept online payments

Invoices are a separate CRM object type with the identifier `entityTypeId = 31`. Work with them using the universal `crm.item.*` methods and pass `entityTypeId = 31` in every call.

{% note warning "" %}

The `crm.item.*` methods work only with new-type invoices `entityTypeId = 31`. For old-type invoices `entityTypeId = 5`, they return the `ENTITY_TYPE_NOT_SUPPORTED` error. Methods for old invoices are described in the [Old Invoices](../outdated/invoice/index.md) section.

{% endnote %}

> Quick navigation: [all methods and events](#all-methods)
>
> User documentation: [New invoices in CRM](https://helpdesk.bitrix24.com/open/14809588/)

## Current API Version {#actual-version}

Development of the `crm.item.*` methods has been halted. For new development, use the invoice methods in [REST 3.0](../rest-v3/items/index.md): the object type is set by the `smartinvoice` segment in the method name, and the `entityTypeId` parameter is not needed. REST 3.0 methods are called at `/rest/api/`. Retain the `crm.item.*` methods in existing integrations and where REST 3.0 has no equivalent. Replacements for all CRM methods are listed on the [Migrating to the New CRM Methods](../migration.md) page.

#|
|| **Previous Version Method** | **REST 3.0 Equivalent** ||
|| `crm.item.add`, `crm.item.update`, `crm.item.get`, `crm.item.list`, `crm.item.delete` with `entityTypeId = 31` | [crm.smartinvoice.add](../rest-v3/items/crm-entity-add-rest-v3.md), [crm.smartinvoice.update](../rest-v3/items/crm-entity-update-rest-v3.md), [crm.smartinvoice.get](../rest-v3/items/crm-entity-get-rest-v3.md), [crm.smartinvoice.list](../rest-v3/items/crm-entity-list-rest-v3.md), [crm.smartinvoice.delete](../rest-v3/items/crm-entity-delete-rest-v3.md). Invoice fields in REST 3.0 are described on the [Invoice Fields in REST 3.0](../rest-v3/items/fields-smart-invoice.md) page ||
|| `crm.item.fields` with `entityTypeId = 31` | [crm.smartinvoice.field.list](../rest-v3/fields/crm-entity-field-list-rest-v3.md) ||
|| `crm.item.productrow.*` with `ownerType = SI` | The `crm.smartinvoice.productrow.*` methods from the [Product Items in REST 3.0](../rest-v3/product-rows/index.md) section ||
|| `crm.item.payment.*`, `salescenter.payment.getPublicUrl` | No equivalent, use the previous-version methods ||
|#

## Getting Started

This sequence is for previous-version methods. For new development, use the equivalents in [Current API Version](#actual-version).

1. Retrieve the list of available invoice fields using the [crm.item.fields](./crm-item-fields.md) method with `entityTypeId = 31`
2. Create an invoice using the [crm.item.add](./crm-item-add.md) method. Link it to a deal through `parentId2` and specify the client in the `companyId` and `contactIds` fields:

    ```json
    {
        "entityTypeId": 31,
        "fields": {
            "title": "Invoice for deal 15",
            "parentId2": 15,
            "companyId": 8,
            "contactIds": [12]
        }
    }
    ```

    The method returns the created invoice in `result.item`. Pass its ID `result.item.id` in the next steps: in `ownerId` of the product items and in `entityId` of the payment
3. Add product items using the [crm.item.productrow.*](./product-rows/index.md) methods with `ownerType = SI`
4. Create a payment using the [crm.item.payment.add](./payment/crm-item-payment-add.md) method and get a link for the client using the [salescenter.payment.getPublicUrl](./payment/salescenter-payment-get-public-url.md) method
5. Track the invoice status using the [crm.item.get](./crm-item-get.md) and [crm.item.list](./crm-item-list.md) methods, and change it using the [crm.item.update](./crm-item-update.md) method

## Linking Invoices with Other CRM Objects

**Deal.** Pass the deal ID in the `parentId2` parameter to link the new invoice with the deal.

**Estimate.** Pass the estimate ID in the `parentId7` parameter to link the new invoice with the estimate.

**Client.** This field in the invoice detail form consists of the associated company and contacts. All activities related to calls, e-mails, and chats with the contact or company will be saved in the invoice detail form. There can be one company in the field, and it is referenced through the invoice field `companyId`. Multiple contacts can be specified, and interactions with them are managed through the `contactIds` field; pass an array of contact IDs in this field.

**Products.** Adding, modifying, and deleting product items in invoices can be done through the group of methods [crm.item.productrow.*](./product-rows/index.md).

**Payments.** Adding, modifying, and deleting payment documents in invoices can be done through the group of methods [crm.item.payment.*](./payment/index.md).

**Your Company Details.** Specify your company ID in the `mycompanyId` field so that its details are automatically used in documents. You can obtain your company ID using the method [crm.item.list](./crm-item-list.md): pass `entityTypeId = 4` and the filter `isMyCompany = Y`.

**Online Store Orders.** An order can be linked to an invoice using the [crm.orderentity.*](./order-entity/index.md) methods by passing `ownerTypeId = 31` and the `ownerId` of the invoice.

{% note tip "User Documentation" %}

- [How to accept payments from clients and work with receipts in Bitrix24](https://helpdesk.bitrix24.com/open/23570150/)
- [How to add products to deals, leads, and estimates](https://helpdesk.bitrix24.com/open/14303190/)
- [How to use your company details](https://helpdesk.bitrix24.com/open/16059544/)

{% endnote %}

## Invoice Detail Form

The main workspace in invoices is the General tab of the detail form. It consists of two parts:

- The left part contains fields with information. If the system fields are insufficient, you can create your own custom fields. These allow you to store information in various data formats: string, number, link, address, and others. To create, modify, retrieve, or delete custom fields for invoices, use the group of methods [userfieldconfig.*](./userfieldconfig/index.md) with `entityId = CRM_SMART_INVOICE`.

- The right part contains the invoice timeline. In it, you can create, edit, filter, and delete CRM activities — the group of methods [crm.activity.*](../timeline/activities/index.md), and timeline records — the group of methods [crm.timeline.*](../timeline/index.md).

The parameters of the invoice detail form can be managed through the group of methods [crm.item.details.configuration.*](./item-details-configuration/index.md).

{% note tip "User Documentation" %}

- [CRM Detail Form: Features and Settings](https://helpdesk.bitrix24.com/open/22879716/)
- [System Fields in CRM](https://helpdesk.bitrix24.com/open/18529390/)
- [Custom Fields in CRM](https://helpdesk.bitrix24.com/open/22067852/)
- [Timeline in CRM item form](https://helpdesk.bitrix24.com/open/16767378/)

{% endnote %}

## Widgets

You can embed an application into the invoice detail form. This allows you to use the application without leaving the invoice detail form.

There are two embedding scenarios:

- Use special [embedding locations](../../widgets/crm/index.md). For example, by creating your own tab.
- Create a [custom field](../../../tutorials/crm/crm-widgets/widget-as-field-in-lead-page.md) where the interface of your application will be loaded.

### Embedding Locations for New Invoices

- [`CRM_SMART_INVOICE_DETAIL_TAB`](../../widgets/crm/detail-tab.md) — a tab in the detailed view of the CRM object

- [`CRM_SMART_INVOICE_DETAIL_ACTIVITY`](../../widgets/crm/detail-activity.md) — a button above the timeline of the detail form

- [`CRM_SMART_INVOICE_DETAIL_TOOLBAR`](../../widgets/crm/detail-toolbar.md) — an item in the dropdown menu of the top button in the detail form

- [`CRM_SMART_INVOICE_DOCUMENTGENERATOR_BUTTON`](../../widgets/crm/document-generator-button.md) — an item in the dropdown menu of the document generator

- [`CRM_SMART_INVOICE_LIST_MENU`](../../widgets/crm/list-menu.md) — an item in the context menu in the list of entities

- [`CRM_SMART_INVOICE_LIST_TOOLBAR`](../../widgets/crm/list-toolbar.md) — an item in the dropdown menu above the list of entities

- [`CRM_SMART_INVOICE_ACTIVITY_TIMELINE_MENU`](../../widgets/crm/activity-timeline-menu.md) — an item in the context menu of an activity in the detail form

- [`CRM_SMART_INVOICE_ROBOT_DESIGNER_TOOLBAR`](../../widgets/crm/robot-designer-toolbar.md) — an item in the dropdown menu of the top button of the robot designer

{% note tip "Typical use-cases and scenarios" %}

- [Widget Embedding Mechanism](../../widgets/index.md)
- [Embed a Widget in the CRM Detail Form](../../../tutorials/crm/crm-widgets/widget-as-detail-tab.md)

{% endnote %}

## Overview of Methods and Events {#all-methods}

> Scope: [`crm`](../../scopes/permissions.md), [`salescenter`](../../scopes/permissions.md)
>
> Who can execute the method: depending on the method

### Main

CRM Object Identifier **entityTypeId** — `31`

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [crm.item.add](./crm-item-add.md) | Creates a new CRM object ||
    || [crm.item.update](./crm-item-update.md) | Updates an entity ||
    || [crm.item.get](./crm-item-get.md) | Returns an entity by Id ||
    || [crm.item.list](./crm-item-list.md) | Returns a list of entities by filter ||
    || [crm.item.delete](./crm-item-delete.md) | Deletes an entity ||
    || [crm.item.fields](./crm-item-fields.md) | Returns the fields of an entity ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [onCrmDynamicItemAdd](./events/on-crm-dynamic-item-add.md) | When an invoice is created manually or via the [crm.item.add](./crm-item-add.md) method ||
    || [onCrmDynamicItemUpdate](./events/on-crm-dynamic-item-update.md) | When an invoice is modified manually or via the [crm.item.update](./crm-item-update.md) method ||
    || [onCrmDynamicItemDelete](./events/on-crm-dynamic-item-delete.md) | When an invoice is deleted manually or via the [crm.item.delete](./crm-item-delete.md) method ||
    |#

    These events are delivered for items of all smart processes and invoices. To select invoice events, check `data.FIELDS.ENTITY_TYPE_ID = 31` in the handler. For details, see the [Smart Process Element Events](./events/index.md) section.

{% endlist %}

### Custom Fields

CRM Object Identifier **entityId** — `CRM_SMART_INVOICE`

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [userfieldconfig.add](./userfieldconfig/userfieldconfig-add.md) | Creates a custom field ||
    || [userfieldconfig.update](./userfieldconfig/userfieldconfig-update.md) | Modifies field settings ||
    || [userfieldconfig.get](./userfieldconfig/userfieldconfig-get.md) | Returns custom field settings by identifier ||
    || [userfieldconfig.getTypes](./userfieldconfig/userfieldconfig-get-types.md) | Returns the set of available custom field types for the module ||
    || [userfieldconfig.list](./userfieldconfig/userfieldconfig-list.md) | Returns a list of custom field settings ||
    || [userfieldconfig.delete](./userfieldconfig/userfieldconfig-delete.md) | Deletes a custom field ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [onCrmTypeUserFieldAdd](./userfieldconfig/events/on-crm-type-user-field-add.md) | When a custom field of an invoice is added ||
    || [onCrmTypeUserFieldUpdate](./userfieldconfig/events/on-crm-type-user-field-update.md) | When the settings of a custom field of an invoice are changed ||
    || [onCrmTypeUserFieldDelete](./userfieldconfig/events/on-crm-type-user-field-delete.md) | When a custom field of an invoice is deleted ||
    || [onCrmTypeUserFieldSetEnumValues](./userfieldconfig/events/on-crm-type-user-field-set-enum-values.md) | When the set of values of a list-type custom field is changed ||
    |#

{% endlist %}

### Product Items

CRM Object Identifier **ownerType** — `SI`

#|
|| **Method** | **Description** ||
|| [crm.item.productrow.add](./product-rows/crm-item-productrow-add.md) | Adds a product item ||
|| [crm.item.productrow.update](./product-rows/crm-item-productrow-update.md) | Updates a product item ||
|| [crm.item.productrow.get](./product-rows/crm-item-productrow-get.md) | Retrieves information about a product item by id ||
|| [crm.item.productrow.set](./product-rows/crm-item-productrow-set.md) | Saves the set of product items of a CRM object ||
|| [crm.item.productrow.list](./product-rows/crm-item-productrow-list.md) | Retrieves a list of product items ||
|| [crm.item.productrow.getAvailableForPayment](./product-rows/crm-item-productrow-get-available-for-payment.md) | Retrieves product items with no payment issued ||
|| [crm.item.productrow.delete](./product-rows/crm-item-productrow-delete.md) | Deletes a product item ||
|| [crm.item.productrow.fields](./product-rows/crm-item-productrow-fields.md) | Retrieves a list of product item fields ||
|#

### Payments

CRM Object Identifier **entityTypeId** — `31`

#|
|| **Method** | **Description** ||
|| [crm.item.payment.add](./payment/crm-item-payment-add.md) | Creates a payment for a CRM object ||
|| [crm.item.payment.update](./payment/crm-item-payment-update.md) | Modifies the set of payment fields ||
|| [crm.item.payment.get](./payment/crm-item-payment-get.md) | Retrieves brief information about a payment ||
|| [crm.item.payment.list](./payment/crm-item-payment-list.md) | Retrieves a list of payments for a specific CRM object ||
|| [crm.item.payment.delete](./payment/crm-item-payment-delete.md) | Deletes a payment ||
|| [crm.item.payment.pay](./payment/crm-item-payment-pay.md) | Changes the payment status to "Paid" ||
|| [crm.item.payment.unpay](./payment/crm-item-payment-unpay.md) | Changes the payment status to "Unpaid" ||
|| [salescenter.payment.getPublicUrl](./payment/salescenter-payment-get-public-url.md) | Generates a public payment link ||
|#

#### Product Items in Payment

#|
|| **Method** | **Description** ||
|| [crm.item.payment.product.add](./payment/products-in-payment/crm-item-payment-product-add.md) | Adds a product item to the payment ||
|| [crm.item.payment.product.list](./payment/products-in-payment/crm-item-payment-product-list.md) | Retrieves a list of product items in the payment ||
|| [crm.item.payment.product.delete](./payment/products-in-payment/crm-item-payment-product-delete.md) | Deletes a product item from the payment ||
|| [crm.item.payment.product.setQuantity](./payment/products-in-payment/crm-item-payment-product-set-quantity.md) | Changes the quantity of a product in the payment item ||
|#

#### Delivery in Payment

#|
|| **Method** | **Description** ||
|| [crm.item.payment.delivery.add](./payment/delivery-in-payment/crm-item-payment-delivery-add.md) | Adds a delivery item to the payment ||
|| [crm.item.payment.delivery.list](./payment/delivery-in-payment/crm-item-payment-delivery-list.md) | Retrieves a list of delivery items for a specific payment ||
|| [crm.item.payment.delivery.delete](./payment/delivery-in-payment/crm-item-payment-delivery-delete.md) | Deletes a delivery item from the payment ||
|| [crm.item.payment.delivery.setDelivery](./payment/delivery-in-payment/crm-item-payment-delivery-set-delivery.md) | Reassociates the delivery item with another delivery document ||
|#

### Managing Invoice Detail Form Settings

CRM Object Identifier **entityTypeId** — `31`

#|
|| **Method** | **Description** ||
|| [crm.item.details.configuration.get](./item-details-configuration/crm-item-details-configuration-get.md) | Retrieves the parameters of the detail form for entities ||
|| [crm.item.details.configuration.set](./item-details-configuration/crm-item-details-configuration-set.md) | Sets the parameters of the detail form for entities ||
|| [crm.item.details.configuration.reset](./item-details-configuration/crm-item-details-configuration-reset.md) | Resets the parameters of the detail form for entities ||
|| [crm.item.details.configuration.forceCommonScopeForAll](./item-details-configuration/crm-item-details-configuration-forceCommonScopeForAll.md) | Sets a common detail form for all users ||
|#

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./payment/index.md)
- [{#T}](./product-rows/index.md)