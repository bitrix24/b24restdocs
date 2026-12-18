# Resources: Overview of Methods and Events

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Resources are objects that can be reserved: rooms, equipment, or services. The methods of this section create, modify, find, and delete resources, while the available time and types are configured in the child sections.

A resource is what a client is booked for: a specialist, a room, equipment. Each resource has a type, for example, "Specialist" or "Room". A resource stores the services it provides, the booking duration, the client notification settings, and the deal creation settings.

You can delete a type only when it has no resources. You can delete a resource only when it has no future bookings.

{% note info "" %}

The methods only work when the Booking tool is enabled in the Bitrix24 settings. Otherwise, any method of this section returns the error `Booking tool is disabled. Please contact your administrator.`

{% endnote %}

> Quick navigation: [all methods and events](#all-methods), [REST 3.0 methods](#rest-v3)
>
> User documentation: [Add a resource to Booking section](https://helpdesk.bitrix24.com/open/23848816/)

## How to Start

1. Create or retrieve a resource type using [booking.v1.resourceType.*](./resource-type/index.md) or [booking.resourcetype.*](./resource-type/index.md#rest-v3) v 3.0
2. Create a resource using [booking.v1.resource.add](./booking-v1-resource-add.md) or [booking.resource.add](./booking-resource-add-rest-v3.md) v 3.0
3. Configure available time using [booking.v1.resource.slots.*](./slots/index.md) or [booking.resource.slots.*](./slots/index.md#rest-v3) v 3.0
4. Pass the resource `id` in the `resourceIds` parameter of the [booking.v1.booking.*](../booking/index.md) or [booking.booking.*](../booking/index.md#rest-v3) v 3.0 methods so that the resource is included in a booking

## Relationship with Other Objects

**Reservation.** Pass the `id` of the resources in the `resourceIds` parameter of the [booking.v1.booking.*](../booking/index.md) methods. A single reservation can include multiple resources.

**Resource Type.** A type has its own notification configurations, but a resource does not inherit them: a resource receives its own default values when created. Set the notification configurations directly in [booking.v1.resource.add](./booking-v1-resource-add.md).

**Slots.** Slots define the times when a resource is available for booking: for example, only on Tuesdays and Thursdays from 11:00 AM to 3:00 PM. A new resource immediately gets slots based on the company schedule. The booking duration is set by the `slotSize` resource field. Slots are retained within the resource itself, so changing them triggers the [onBookingResourceUpdate](./events/on-booking-resource-update.md) event, just as updating the resource does.

**Catalog Services.** The services a resource provides are linked with the `skuIds` field in the [booking.v1.resource.add](./booking-v1-resource-add.md) and [booking.v1.resource.update](./booking-v1-resource-update.md) methods. By services, the [booking.v1.resource.list](./booking-v1-resource-list.md) method finds resources with the `skuId` filter, and the [booking.v1.availability.slots](../booking-v1-availability-slots.md) method finds available time.

**CRM Deal.** A resource defines whether a deal is created for its bookings and in which pipeline. To set this, use the `isDealCreationEnabled` and `dealCategoryId` fields in the [booking.v1.resource.add](./booking-v1-resource-add.md) and [booking.v1.resource.update](./booking-v1-resource-update.md) methods.

## Overview of Methods and Events {#all-methods}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can perform the method: any user

### Resource

#|
|| **Method** | **Description** ||
|| [booking.v1.resource.add](./booking-v1-resource-add.md) | Adds a new resource ||
|| [booking.v1.resource.update](./booking-v1-resource-update.md) | Updates a resource ||
|| [booking.v1.resource.get](./booking-v1-resource-get.md) | Retrieves a resource ||
|| [booking.v1.resource.list](./booking-v1-resource-list.md) | Retrieves a list of resources ||
|| [booking.v1.resource.delete](./booking-v1-resource-delete.md) | Deletes a resource ||
|#

### Resource Type

See the [Resource Types](./resource-type/index.md) section for details.

#|
|| **Method** | **Description** ||
|| [booking.v1.resourceType.add](./resource-type/booking-v1-resourcetype-add.md) | Adds a new resource type ||
|| [booking.v1.resourceType.update](./resource-type/booking-v1-resourcetype-update.md) | Updates a resource type ||
|| [booking.v1.resourceType.get](./resource-type/booking-v1-resourcetype-get.md) | Retrieves a resource type ||
|| [booking.v1.resourceType.list](./resource-type/booking-v1-resourcetype-list.md) | Retrieves a list of resource types ||
|| [booking.v1.resourceType.delete](./resource-type/booking-v1-resourcetype-delete.md) | Deletes a resource type ||
|#

### Slots

See the [Slots](./slots/index.md) section for details.

#|
|| **Method** | **Description** ||
|| [booking.v1.resource.slots.set](./slots/booking-v1-resource-slots-set.md) | Sets slots for the resource ||
|| [booking.v1.resource.slots.list](./slots/booking-v1-resource-slots-list.md) | Retrieves slot settings for the resource ||
|| [booking.v1.resource.slots.unset](./slots/booking-v1-resource-slots-unset.md) | Does not remove slots: returns error `1060` for an existing resource ||
|| [booking.v1.resource.dateslots.set](./slots/booking-v1-resource-dateslots-set.md) | Sets the date-specific schedule of the resource ||
|| [booking.v1.resource.dateslots.list](./slots/booking-v1-resource-dateslots-list.md) | Retrieves the date-specific schedule of the resource ||
|| [booking.v1.resource.dateslots.unset](./slots/booking-v1-resource-dateslots-unset.md) | Removes the date-specific schedule of the resource ||
|#

### Events

How to subscribe to events — see the [Resource Events](./events/index.md) and [Resource Type Events](./resource-type/events/index.md) sections.

#|
|| **Event** | **Triggered** ||
|| [onBookingResourceAdd](./events/on-booking-resource-add.md) | When a resource is created manually or by the [booking.v1.resource.add](./booking-v1-resource-add.md) method ||
|| [onBookingResourceUpdate](./events/on-booking-resource-update.md) | When a resource is updated manually or by the [booking.v1.resource.update](./booking-v1-resource-update.md) and [booking.v1.resource.slots.set](./slots/booking-v1-resource-slots-set.md) methods ||
|| [onBookingResourceDelete](./events/on-booking-resource-delete.md) | When a resource is deleted manually or by the [booking.v1.resource.delete](./booking-v1-resource-delete.md) method ||
|| [onBookingResourceTypeAdd](./resource-type/events/on-booking-resource-type-add.md) | When a resource type is created manually or by the [booking.v1.resourceType.add](./resource-type/booking-v1-resourcetype-add.md) method ||
|| [onBookingResourceTypeUpdate](./resource-type/events/on-booking-resource-type-update.md) | When a resource type is updated manually or by the [booking.v1.resourceType.update](./resource-type/booking-v1-resourcetype-update.md) method ||
|| [onBookingResourceTypeDelete](./resource-type/events/on-booking-resource-type-delete.md) | When a resource type is deleted by the [booking.v1.resourceType.delete](./resource-type/booking-v1-resourcetype-delete.md) method ||
|#

## Methods in REST 3.0 {#rest-v3}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the methods: any user

The methods are called at an address with `/rest/api/`. The call specifics and response format are described in the [REST 3.0 overview](../../rest-v3.md).

#|
|| **Method** | **Description** ||
|| [booking.resource.add](./booking-resource-add-rest-v3.md) | Creates a resource ||
|| [booking.resource.update](./booking-resource-update-rest-v3.md) | Updates a resource ||
|| [booking.resource.get](./booking-resource-get-rest-v3.md) | Returns a resource by its identifier ||
|| [booking.resource.list](./booking-resource-list-rest-v3.md) | Returns a list of resources with filtering and search ||
|| [booking.resource.delete](./booking-resource-delete-rest-v3.md) | Deletes a resource ||
|| [booking.resource.field.list](./booking-resource-field-list-rest-v3.md) | Returns the list of resource fields ||
|| [booking.resource.field.get](./booking-resource-field-get-rest-v3.md) | Returns the description of a resource field by its name ||
|#
