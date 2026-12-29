# Additional Services of Delivery Services: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Additional services expand delivery options for specific carriers. For example, you can add options such as "Floor Lift" or "Cargo Insurance".

The customer selects additional services during checkout. Bitrix24 adds their cost to the delivery cost when calculating the shipment.

> Quick navigation: [all methods](#all-methods)
> 
> User documentation: [Delivery Services](https://helpdesk.bitrix24.com/open/17297482/)

## How to Get Started

1. Retrieve the ID of a delivery service or profile using the [sale.delivery.getlist](../delivery/sale-delivery-get-list.md) method. The delivery service must be created with the [sale.delivery.add](../delivery/sale-delivery-add.md) method.
2. Create a service using the [sale.delivery.extra.service.add](./sale-delivery-extra-service-add.md) method: pass `DELIVERY_ID`, `NAME`, `TYPE`, and the cost — in `PRICE` for `checkbox` and `quantity`, in the `ITEMS` options for `enum`. Parameter names are uppercase. The method returns the service ID. To make the service active, pass `ACTIVE` with the value `Y`; by default, the service is created inactive.
3. Check the services of the delivery service using the [sale.delivery.extra.service.get](./sale-delivery-extra-service-get.md) method. The method returns all services of the delivery service, including inactive ones, sorted by the `SORT` field.
4. Change the name, activity, cost, or options of a service using the [sale.delivery.extra.service.update](./sale-delivery-extra-service-update.md) method.
5. If a service is no longer needed, delete it using the [sale.delivery.extra.service.delete](./sale-delivery-extra-service-delete.md) method.

{% note tip "Typical use-cases and scenarios" %}

- [Set up delivery for use in CRM](../../../../tutorials/sale/delivery-in-crm.md)

{% endnote %}

## Connection of Additional Services with Other Objects

Additional services are linked to delivery services, their profiles, and REST handlers.

**Delivery Service.** A service belongs to a single delivery service, whose ID is passed in the `DELIVERY_ID` parameter on creation. You can retrieve the ID using the [sale.delivery.getlist](../delivery/sale-delivery-get-list.md) method or from the `parent` key of the [sale.delivery.add](../delivery/sale-delivery-add.md) response. The service code `CODE` is unique within a single delivery service. A service cannot be moved to another delivery service: the `update` method does not accept `DELIVERY_ID`. When a delivery service is deleted with the [sale.delivery.delete](../delivery/sale-delivery-delete.md) method, its services are deleted as well, including the services of its profiles.

**Delivery Profiles.** A profile is a child delivery service with its own ID, so a profile has its own set of services. To add a service to a profile, pass the profile ID from the `profiles` key of the [sale.delivery.add](../delivery/sale-delivery-add.md) response in `DELIVERY_ID`. The [sale.delivery.extra.service.get](./sale-delivery-extra-service-get.md) method does not return the services of profiles for the parent delivery service.

**Delivery Service Handlers.** The `add`, `update`, and `delete` methods work only with services of delivery services and profiles created from REST handlers using the [sale.delivery.handler.*](../handler/index.md) methods. For other delivery services, such as "Pickup", the methods return the `ACCESS_DENIED` error. An application can change services only for delivery services based on its own handlers. The `get` method returns services of any delivery service.

## Service Types and Cost

The service type is set by the `TYPE` parameter on creation and defines how the customer selects the service and how its cost is calculated. The type cannot be changed after creation: the `update` method does not accept `TYPE`.

- `checkbox` — a single service, such as "Door-to-door delivery". The customer checks the service, and the cost equals `PRICE`
- `quantity` — a quantity-based service, such as the number of movers. The customer specifies the quantity, and the cost equals `PRICE` multiplied by the quantity
- `enum` — a list of options, such as the cargo type. The customer selects one option, and the cost equals the `PRICE` of the selected option from `ITEMS`

The cost is specified in the currency of the delivery service. For the `enum` type, the `ITEMS` list of options is required on creation; the filling rules are on the [sale.delivery.extra.service.add](./sale-delivery-extra-service-add.md) page. The `update` method with the `ITEMS` parameter replaces the entire list of options. The service fields in the response are described in the [sale_delivery_extra_service](../../data-types.md#sale_delivery_extra_service) type.

## Overview of Methods {#all-methods}

> Scope: [`delivery`](../../../scopes/permissions.md)
>
> Who can execute the methods: CRM administrator

#| 
|| **Method** | **Description** ||
|| [sale.delivery.extra.service.add](./sale-delivery-extra-service-add.md) | Adds a delivery service ||
|| [sale.delivery.extra.service.update](./sale-delivery-extra-service-update.md) | Updates a delivery service ||
|| [sale.delivery.extra.service.get](./sale-delivery-extra-service-get.md) | Returns a list of services for a specific delivery service ||
|| [sale.delivery.extra.service.delete](./sale-delivery-extra-service-delete.md) | Deletes a delivery service ||
|#