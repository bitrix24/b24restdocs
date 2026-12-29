# Types of Payers in an Online Store: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Customers are divided into individual and legal entities based on payer types. Each payer type has its own properties for placing an order. Depending on the selection, the user sees the corresponding fields, available payment systems, and delivery services.

A payer type stores the name `name`, the character code `code`, the sorting `sort`, the activity flag `active` with the values `Y` or `N`, and the external identifier `xmlId`. The identifier `id` is assigned by Bitrix24; in related objects, it is passed as `personTypeId`. The full description of the fields is in the [sale_person_type](../data-types.md#sale_person_type) object.

Bitrix24 has two system payer types: "Individual" with the code `CRM_CONTACT` and "Legal entity" with the code `CRM_COMPANY`. They cannot be deleted, and their codes cannot be assigned to another type. A payer type that is used in an order, including an archived one, cannot be deleted either.

The `sale.persontype.*` methods work with payer types for online store orders. For old CRM invoices, payer types are returned by the [crm.persontype.list](../../crm/outdated/invoice/crm-person-type-list.md) method.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Place an Order on the Website](https://helpdesk.bitrix24.com/open/17300484/)

## How to Get Started

1. Check existing payer types using [sale.persontype.list](./sale-person-type-list.md). The system types with the codes `CRM_CONTACT` and `CRM_COMPANY` are already in the list.
2. Create a payer type using [sale.persontype.add](./sale-person-type-add.md) if the default types are not enough. Only the `name` field is required.
3. Link the payer type to the individual or legal entity status using the methods [sale.businessValuePersonDomain.*](../business-value-person-domain/index.md). The `sale.persontype.add` method does not create this link.
4. Configure order or shipment properties for this payer type using [sale.property.*](../property/index.md) or [sale.shipmentproperty.*](../shipment-property/index.md).
5. Use the payer type ID when creating an order using [sale.order.add](../order/sale-order-add.md).

## Connection of Payer Types with Other Objects

All online store objects linked to a payer type use its identifier `personTypeId`.

**Correspondence to Individual and Legal Entities.** When creating a payer type, you can specify any name, but you need to assign the type to an individual `I` or a legal entity `E`. To do this, use the methods [sale.businessValuePersonDomain.*](../business-value-person-domain/index.md). System types are already linked: `CRM_CONTACT` to `I`, `CRM_COMPANY` to `E`. Deleting a payer type does not delete this link; delete it with the [sale.businessValuePersonDomain.deleteByFilter](../business-value-person-domain/sale-business-value-person-domain-delete-by-filter.md) method.

**Order.** The payer type of an order is set in the `personTypeId` field. Create or modify an order using the methods [sale.order.*](../order/index.md).

**Order Properties.** Create fields that the buyer must fill out when placing an order, such as "Apartment Number" or "Delivery Date and Time." To create order properties, use the methods [sale.property.*](../property/index.md). When a payer type is deleted, its order properties and property groups are deleted.

**Shipment Properties.** If there are multiple shipments in one order, create shipment properties using the methods [sale.shipmentproperty.*](../shipment-property/index.md). For example, if there are three books in an order that need to be sent to different addresses, create shipment properties to specify the address for each shipment.

**Property Groups.** Link the order or shipment property to the appropriate group: personal data, delivery information, company data, contact information. You can create or modify property groups using the methods [sale.propertygroup.*](../property-group/index.md).

**Payment Systems.** Create or modify a payment system using the methods [sale.paysystem.*](../../pay-system/index.md).

## Overview of Methods {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can perform the methods: administrator

#| 
|| **Method** | **Description** ||
|| [sale.persontype.add](./sale-person-type-add.md) | Adds a payer type ||
|| [sale.persontype.update](./sale-person-type-update.md) | Modifies a payer type ||
|| [sale.persontype.get](./sale-person-type-get.md) | Returns a payer type by identifier ||
|| [sale.persontype.list](./sale-person-type-list.md) | Returns a list of payer types ||
|| [sale.persontype.delete](./sale-person-type-delete.md) | Deletes a payer type ||
|| [sale.persontype.getFields](./sale-person-type-get-fields.md) | Returns the description of payer type fields ||
|#