# Shipping Property Values in the Online Store: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A shipment property value is the data of a specific shipment for one [shipment property](../shipment-property/index.md), for example, a comment for the courier or the delivery floor. A property defines a field for all shipments, and a value stores what is filled in for one shipment. The `sale.shipmentpropertyvalue.*` methods retrieve, set, clear, and delete such values. A value can be created or overwritten only with the [sale.shipmentpropertyvalue.modify](./sale-shipment-property-value-modify.md) method: there are no separate `add` and `update` methods.

> Quick navigation: [all methods](#all-methods)

## Relationship with Other Objects

A value links a shipment and a shipment property. The value fields are described in the [sale_shipment_property_value](../data-types.md#sale_shipment_property_value) reference.

**Shipment.** A value belongs to one shipment, the `shipmentId` field. In the [sale.shipmentpropertyvalue.modify](./sale-shipment-property-value-modify.md) method, the shipment ID is passed in `fields.shipment.id`. You can retrieve it using the [sale.shipment.list](../shipment/sale-shipment-list.md) method with a filter by `orderId`.

**Shipment property.** A value relates to one property, the `shipmentPropsId` field. Properties are created and configured using the [sale.shipmentproperty.*](../shipment-property/index.md) methods, and [sale.shipmentproperty.list](../shipment-property/sale-shipment-property-list.md) returns the list with identifiers.

**Order.** A shipment belongs to an order. Property values of the order itself are a different object, handled by the [sale.propertyvalue.*](../property-value/index.md) methods.

## How to Get Started

1. Retrieve the shipment ID using [sale.shipment.list](../shipment/sale-shipment-list.md)
2. Retrieve the current shipment property values using [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md) with the filter `{"@shipmentId": [4120]}`, where `4120` is the shipment ID. The response contains the `shipmentPropsId` of each property
3. Set new values using [sale.shipmentpropertyvalue.modify](./sale-shipment-property-value-modify.md): pass the shipment ID and `shipmentPropsId` + `value` pairs
4. Check a single value by its `id` using [sale.shipmentpropertyvalue.get](./sale-shipment-property-value-get.md)

## Value Format

The `value` format depends on the shipment property type, the `type` and `multiple` fields in the [sale.shipmentproperty.get](../shipment-property/sale-shipment-property-get.md) response. What to pass for each type is described in the [Value Format](./sale-shipment-property-value-modify.md#value) table.

## Limitations and Specifics

Values are created automatically when a shipment is created, one for each property applicable to the shipment. The specifics of updating, deleting, and paginating are described on the [sale.shipmentpropertyvalue.modify](./sale-shipment-property-value-modify.md), [sale.shipmentpropertyvalue.delete](./sale-shipment-propertyvalue-delete.md), and [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md) pages.

## Overview of Methods {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the methods: retrieve values and the field description — a user with access to the Online Store, update and delete values — a user with permission to modify data in the Online Store

#| 
|| **Method** | **Description** ||
|| [sale.shipmentpropertyvalue.modify](./sale-shipment-property-value-modify.md) | Updates shipment property values ||
|| [sale.shipmentpropertyvalue.get](./sale-shipment-property-value-get.md) | Returns a shipment property value by ID ||
|| [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md) | Returns a list of shipment property values ||
|| [sale.shipmentpropertyvalue.delete](./sale-shipment-propertyvalue-delete.md) | Deletes a shipment property value ||
|| [sale.shipmentpropertyvalue.getFields](./sale-shipment-property-value-get-fields.md) | Returns the description of shipment property value fields ||
|#