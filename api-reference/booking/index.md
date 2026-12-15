# Online Booking: Overview of Methods and Events

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Online booking is a tool for automating the reservation of resources: rooms, equipment, specialist services, and more. You can move clients between the waitlist and bookings, manage occupancy, and synchronize resources with external systems.

> Quick navigation: [all methods and events](#all-methods)
> 
> User documentation: [Booking: Getting Started](https://helpdesk.bitrix24.com/open/23873394/)

Online booking has three groups of methods: resources, waitlist, and booking. The methods are interconnected:

- resources define what can be booked
- the waitlist handles overload
- booking methods record occupancy

{% note info "" %}

For a new integration, use the [REST 3.0](./rest-v3/index.md) methods: they work with the same resources, bookings, and waitlist. The `booking.v1.*` methods continue to work.

{% endnote %}

{% note info "" %}

In the on-premise Bitrix24, methods can be used starting from the [module version](../../settings/cloud-and-on-premise/on-premise/versions.md) `booking 25.300.0`.

{% endnote %}

## Getting Started

1. Create a resource type using [booking.v1.resourceType.add](./resource/resource-type/booking-v1-resourcetype-add.md). A resource cannot be created without a type because the `typeId` parameter is required when creating a resource.
2. Create a resource using [booking.v1.resource.add](./resource/booking-v1-resource-add.md).
3. Configure the resource's working hours — the weekly slot template — using [booking.v1.resource.slots.set](./resource/slots/booking-v1-resource-slots-set.md) if they differ from the company schedule: a new resource already follows it. Set shortened days and days off with a date-specific schedule using [booking.v1.resource.dateslots.set](./resource/slots/booking-v1-resource-dateslots-set.md).
4. Find available time using [booking.v1.availability.slots](./booking-v1-availability-slots.md), and create a booking using [booking.v1.booking.add](./booking/booking-v1-booking-add.md). If no suitable time is available, add an entry to the waitlist using [booking.v1.waitlist.add](./waitlist/booking-v1-waitlist-add.md), then move it to a booking later using [booking.v1.booking.createfromwaitlist](./booking/booking-v1-booking-createfromwaitlist.md).
5. Link a client to the booking using [booking.v1.booking.client.set](./booking/client/booking-v1-booking-client-set.md). To handle the sale in CRM, create a deal for the booking using [booking.v1.booking.createDeal](./booking/booking-v1-booking-createdeal.md), or link an existing one using [booking.v1.booking.externalData.set](./booking/external-data/booking-v1-booking-externaldata-set.md).
6. Subscribe to [the section events](#all-methods) so that the application is notified when objects are created, updated, or deleted.

## Setting Up Resources

Resources are objects that can be booked: rooms, equipment, services. Methods in this group allow you to:

- create, modify, and delete resources — [booking.v1.resource.*](./resource/index.md)
- configure resource types, such as "room," "car," "specialist" — [booking.v1.resourceType.*](./resource/resource-type/index.md)
- configure the weekly template and the date-specific schedule of a resource — [booking.v1.resource.slots.*](./resource/slots/index.md)
- find available time by resources and catalog services — [booking.v1.availability.*](#all-methods)

## Working with the Waitlist

Use the waitlist when the desired resource is temporarily unavailable. Methods in this group allow you to:

- add, modify, and delete entries in the waitlist — [booking.v1.waitlist.*](./waitlist/index.md)
- move an entry from booking to the waitlist — [booking.v1.waitlist.createfrombooking](./waitlist/booking-v1-waitlist-createfrombooking.md)
- manage relationships between waitlist entries and CRM clients — [booking.v1.waitlist.client.*](./waitlist/client/index.md) and other objects — [booking.v1.waitlist.externalData.*](./waitlist/external-data/index.md)

## Booking Resources

Booking is a confirmed reservation for a resource. Methods in this group allow you to:

- create, modify, and cancel bookings — [booking.v1.booking.*](./booking/index.md)
- create a booking from an entry in the waitlist — [booking.v1.booking.createfromwaitlist](./booking/booking-v1-booking-createfromwaitlist.md)
- create a CRM deal for a booking — [booking.v1.booking.createDeal](./booking/booking-v1-booking-createdeal.md)
- manage relationships between bookings and CRM clients — [booking.v1.booking.client.*](./booking/client/index.md) and other objects — [booking.v1.booking.externalData.*](./booking/external-data/index.md)

## Errors and Limitations

The `booking.*` methods can return REST system errors and Online Booking logic errors. When processing a response, consider these common situations:

- authorization and access errors occur if the token is invalid, the application or webhook does not have the `booking` scope, or the user does not have access to the application
- the `Booking tool is disabled. Please contact your administrator.` error means that an administrator has disabled Online Booking
- code `1018` when creating a booking means that an empty array of resources was passed or resources with these IDs do not exist. When updating a booking, these cases return the `Empty resource collection` error and code `1019`
- code `1060` means that an empty weekly resource template was passed to the method: a resource without a template is closed for booking, and the template can only be replaced
- code `1026` means that the time of the new or modified booking overlaps existing bookings and the resource rules do not allow such an overlap

System authorization, access, and limit errors are described in [Error Codes](../../error-codes.md). Other codes and causes are provided on the corresponding method pages.

## Overview of Methods and Events {#all-methods}

> Scope: [`booking`](../scopes/permissions.md)
>
> Who can execute the method: any user

### Resource

#|
|| **Method** | **Description** ||
|| [booking.v1.resource.add](./resource/booking-v1-resource-add.md) | Adds a new resource ||
|| [booking.v1.resource.delete](./resource/booking-v1-resource-delete.md) | Deletes a resource ||
|| [booking.v1.resource.get](./resource/booking-v1-resource-get.md) | Retrieves a resource ||
|| [booking.v1.resource.list](./resource/booking-v1-resource-list.md) | Retrieves a list of resources ||
|| [booking.v1.resource.update](./resource/booking-v1-resource-update.md) | Updates a resource ||
|#

#### Resource Type

#|
|| **Method** | **Description** ||
|| [booking.v1.resourceType.add](./resource/resource-type/booking-v1-resourcetype-add.md) | Adds a new resource type ||
|| [booking.v1.resourceType.delete](./resource/resource-type/booking-v1-resourcetype-delete.md) | Deletes a resource type ||
|| [booking.v1.resourceType.get](./resource/resource-type/booking-v1-resourcetype-get.md) | Retrieves a resource type ||
|| [booking.v1.resourceType.list](./resource/resource-type/booking-v1-resourcetype-list.md) | Retrieves a list of resource types ||
|| [booking.v1.resourceType.update](./resource/resource-type/booking-v1-resourcetype-update.md) | Updates a resource type ||
|#

#### Time Slots for Resources

#|
|| **Method** | **Description** ||
|| [booking.v1.resource.slots.list](./resource/slots/booking-v1-resource-slots-list.md) | Retrieves the slot settings for a resource ||
|| [booking.v1.resource.slots.set](./resource/slots/booking-v1-resource-slots-set.md) | Sets slots for a resource ||
|| [booking.v1.resource.slots.unset](./resource/slots/booking-v1-resource-slots-unset.md) | Does not remove slots: returns error `1060` for an existing resource ||
|| [booking.v1.resource.dateslots.list](./resource/slots/booking-v1-resource-dateslots-list.md) | Retrieves the date-specific schedule of a resource ||
|| [booking.v1.resource.dateslots.set](./resource/slots/booking-v1-resource-dateslots-set.md) | Sets the date-specific schedule of a resource ||
|| [booking.v1.resource.dateslots.unset](./resource/slots/booking-v1-resource-dateslots-unset.md) | Removes the date-specific schedule of a resource ||
|#

### Waitlist

#|
|| **Method** | **Description** ||
|| [booking.v1.waitlist.add](./waitlist/booking-v1-waitlist-add.md) | Adds to the waitlist ||
|| [booking.v1.waitlist.createfrombooking](./waitlist/booking-v1-waitlist-createfrombooking.md) | Creates an entry in the waitlist from a booking ||
|| [booking.v1.waitlist.delete](./waitlist/booking-v1-waitlist-delete.md) | Deletes an entry from the waitlist ||
|| [booking.v1.waitlist.get](./waitlist/booking-v1-waitlist-get.md) | Retrieves an entry from the waitlist ||
|| [booking.v1.waitlist.list](./waitlist/booking-v1-waitlist-list.md) | Retrieves a list of entries from the waitlist ||
|| [booking.v1.waitlist.update](./waitlist/booking-v1-waitlist-update.md) | Updates an entry in the waitlist ||
|#

#### Client in the Waitlist

#|
|| **Method** | **Description** ||
|| [booking.v1.waitlist.client.list](./waitlist/client/booking-v1-waitlist-client-list.md) | Retrieves a list of clients in the waitlist entry ||
|| [booking.v1.waitlist.client.set](./waitlist/client/booking-v1-waitlist-client-set.md) | Adds clients to the waitlist entry ||
|| [booking.v1.waitlist.client.unset](./waitlist/client/booking-v1-waitlist-client-unset.md) | Removes clients from the waitlist entry ||
|#

#### Waitlist Relationships with Additional Objects

#|
|| **Method** | **Description** ||
|| [booking.v1.waitlist.externalData.list](./waitlist/external-data/booking-v1-waitlist-externaldata-list.md) | Retrieves relationships for the waitlist entry ||
|| [booking.v1.waitlist.externalData.set](./waitlist/external-data/booking-v1-waitlist-externaldata-set.md) | Sets relationships for the waitlist entry ||
|| [booking.v1.waitlist.externalData.unset](./waitlist/external-data/booking-v1-waitlist-externaldata-unset.md) | Removes relationships for the waitlist entry ||
|#

### Booking

#|
|| **Method** | **Description** ||
|| [booking.v1.booking.add](./booking/booking-v1-booking-add.md) | Adds a booking ||
|| [booking.v1.booking.createDeal](./booking/booking-v1-booking-createdeal.md) | Creates a deal for a booking ||
|| [booking.v1.booking.createfromwaitlist](./booking/booking-v1-booking-createfromwaitlist.md) | Creates a booking from the waitlist ||
|| [booking.v1.booking.delete](./booking/booking-v1-booking-delete.md) | Deletes a booking ||
|| [booking.v1.booking.get](./booking/booking-v1-booking-get.md) | Retrieves booking information ||
|| [booking.v1.booking.list](./booking/booking-v1-booking-list.md) | Retrieves a list of bookings ||
|| [booking.v1.booking.update](./booking/booking-v1-booking-update.md) | Updates a booking ||
|#

#### Client in Booking

#|
|| **Method** | **Description** ||
|| [booking.v1.booking.client.list](./booking/client/booking-v1-booking-client-list.md) | Retrieves a list of clients in the booking ||
|| [booking.v1.booking.client.set](./booking/client/booking-v1-booking-client-set.md) | Adds clients to the booking ||
|| [booking.v1.booking.client.unset](./booking/client/booking-v1-booking-client-unset.md) | Removes clients from the booking ||
|#

#### Booking Relationships with Additional Objects

#|
|| **Method** | **Description** ||
|| [booking.v1.booking.externalData.list](./booking/external-data/booking-v1-booking-externaldata-list.md) | Retrieves relationships for the booking ||
|| [booking.v1.booking.externalData.set](./booking/external-data/booking-v1-booking-externaldata-set.md) | Sets relationships for the booking ||
|| [booking.v1.booking.externalData.unset](./booking/external-data/booking-v1-booking-externaldata-unset.md) | Removes relationships for the booking ||
|#

#### Available Time

#|
|| **Method** | **Description** ||
|| [booking.v1.availability.slots](./booking-v1-availability-slots.md) | Finds available booking time ||
|| [booking.v1.availability.dates](./booking-v1-availability-dates.md) | Finds dates with available time ||
|#

#### Auxiliary Methods

#|
|| **Method** | **Description** ||
|| [booking.v1.clienttype.list](./booking-v1-clienttype-list.md) | Retrieves a list of client types ||
|#

### Events

#|
|| **Event** | **Triggered** ||
|| [onBookingResourceTypeAdd](./resource/resource-type/events/on-booking-resource-type-add.md) | When a resource type is created manually or using [booking.v1.resourceType.add](./resource/resource-type/booking-v1-resourcetype-add.md) ||
|| [onBookingResourceTypeUpdate](./resource/resource-type/events/on-booking-resource-type-update.md) | When a resource type is updated manually or using [booking.v1.resourceType.update](./resource/resource-type/booking-v1-resourcetype-update.md) ||
|| [onBookingResourceTypeDelete](./resource/resource-type/events/on-booking-resource-type-delete.md) | When a resource type is deleted using [booking.v1.resourceType.delete](./resource/resource-type/booking-v1-resourcetype-delete.md) ||
|| [onBookingResourceAdd](./resource/events/on-booking-resource-add.md) | When a resource is created manually or using [booking.v1.resource.add](./resource/booking-v1-resource-add.md) ||
|| [onBookingResourceUpdate](./resource/events/on-booking-resource-update.md) | When a resource is updated manually or using [booking.v1.resource.update](./resource/booking-v1-resource-update.md) and [booking.v1.resource.slots.set](./resource/slots/booking-v1-resource-slots-set.md) ||
|| [onBookingResourceDelete](./resource/events/on-booking-resource-delete.md) | When a resource is deleted manually or using [booking.v1.resource.delete](./resource/booking-v1-resource-delete.md) ||
|| [onBookingWaitListItemAdd](./waitlist/events/on-booking-waitlistitem-add.md) | When a waitlist entry is created manually or using [booking.v1.waitlist.add](./waitlist/booking-v1-waitlist-add.md) ||
|| [onBookingWaitListItemUpdate](./waitlist/events/on-booking-waitlistitem-update.md) | When a waitlist entry is updated manually or using [booking.v1.waitlist.update](./waitlist/booking-v1-waitlist-update.md) ||
|| [onBookingWaitListItemDelete](./waitlist/events/on-booking-waitlistitem-delete.md) | When a waitlist entry is deleted manually or using [booking.v1.waitlist.delete](./waitlist/booking-v1-waitlist-delete.md) ||
|| [onBookingAdd](./booking/events/on-booking-add.md) | When a booking is created manually or using [booking.v1.booking.add](./booking/booking-v1-booking-add.md) or [booking.v1.booking.createfromwaitlist](./booking/booking-v1-booking-createfromwaitlist.md) ||
|| [onBookingUpdate](./booking/events/on-booking-update.md) | When a booking is updated manually or using [booking.v1.booking.update](./booking/booking-v1-booking-update.md) ||
|| [onBookingDelete](./booking/events/on-booking-delete.md) | When a booking is deleted manually or using [booking.v1.booking.delete](./booking/booking-v1-booking-delete.md) ||
|#
