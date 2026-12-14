# Property Groups in the Online Store: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A property group is a block of fields in the checkout form, for example "Personal Information", "Delivery Details", "Company Information", or "Contact Information". A group contains order properties and shipment properties that the buyer fills in at checkout.

Each group belongs to one payer type, for example an individual or a legal entity. A group is defined by a set of fields, and their types are described in the [sale_order_property_group](../data-types.md#sale_order_property_group) object:

- `id` — group identifier, assigned automatically
- `personTypeId` — payer type identifier, set on creation
- `name` — group name that the buyer sees
- `sort` — display order of the group among the payer type's groups, `100` by default

> Quick Navigation: [all methods](#all-methods)
>
> User documentation: [Place an Order on the Website](https://helpdesk.bitrix24.com/open/17300484/)

## How to Get Started

1. Retrieve the payer type `id` using the [sale.persontype.list](../person-type/sale-person-type-list.md) method.
2. Check which groups this payer type already has using the [sale.propertygroup.list](./sale-property-group-list.md) method with a filter by `personTypeId`.
3. If the group you need does not exist, create it using the [sale.propertygroup.add](./sale-property-group-add.md) method and retain the `id` from the response.
4. Create order properties using the [sale.property.add](../property/sale-property-add.md) method or shipment properties using the [sale.shipmentproperty.add](../shipment-property/sale-shipment-property-add.md) method and pass the group `id` in the `propsGroupId` field.
5. To rename a group or change its position in the form, call [sale.propertygroup.update](./sale-property-group-update.md).

## Linking to Other Objects

Property groups are linked to payer types, order properties, and shipment properties.

**Payer type.** A group belongs to a payer type through the `personTypeId` field. The value is set in [sale.propertygroup.add](./sale-property-group-add.md), and you can retrieve it using the [sale.persontype.list](../person-type/sale-person-type-list.md) method. The payer type of a group cannot be changed: create a new group for a different payer type.

**Order properties.** A property is added to a group through the `propsGroupId` field when it is created with the [sale.property.add](../property/sale-property-add.md) method. The payer type of the property and the group must match. You cannot reassign a property to another group with the [sale.property.update](../property/sale-property-update.md) method. To find the properties of a group, use the [sale.property.list](../property/sale-property-list.md) method with a filter by `propsGroupId`.

**Shipment properties.** Shipment properties use the same groups through the `propsGroupId` field and are created with the [sale.shipmentproperty.add](../shipment-property/sale-shipment-property-add.md) method. To find the shipment properties of a group, use the [sale.shipmentproperty.list](../shipment-property/sale-shipment-property-list.md) method with a filter by `propsGroupId`. For example, an order contains three books that need to be sent to different addresses: the address for each shipment is stored in a shipment property.

## Limitations and Specifics

- Pass field names in camelCase: `personTypeId`, `name`, `sort`. Uppercase fields are not recognized
- Deleting a group affects its properties: see the [sale.propertygroup.delete](./sale-property-group-delete.md) page for details
- The [sale.propertygroup.update](./sale-property-group-update.md) method requires `personTypeId` and `name` in every call, even if only `sort` changes
- The [sale.propertygroup.list](./sale-property-group-list.md) method returns 50 records per page, and the `start` parameter sets the next page

## Overview of Methods {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the methods: retrieve groups and the field description — a user with access to the Online Store, create, update, and delete groups — a user with permission to modify data in the Online Store

#| 
|| **Method** | **Description** ||
|| [sale.propertygroup.add](./sale-property-group-add.md) | Creates a property group ||
|| [sale.propertygroup.update](./sale-property-group-update.md) | Updates the fields of a property group ||
|| [sale.propertygroup.get](./sale-property-group-get.md) | Returns the values of all fields in the property group ||
|| [sale.propertygroup.list](./sale-property-group-list.md) | Returns a list of property groups ||
|| [sale.propertygroup.delete](./sale-property-group-delete.md) | Deletes a property group ||
|| [sale.propertygroup.getFields](./sale-property-group-get-fields.md) | Returns the available fields of property groups ||
|#