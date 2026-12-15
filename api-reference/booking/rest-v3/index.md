# Online Booking in REST 3.0: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note info "" %}

The methods belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

Online Booking helps you book clients with specialists, in rooms, and for equipment. REST 3.0 methods create resources and their schedules, search for available time, make bookings, maintain the waitlist, and link bookings and waitlist entries to CRM clients and deals.

The methods of the previous version [booking.v1.*](../index.md#all-methods) continue to work; they are described in the [Online Booking](../index.md) section. For new integrations, use the REST 3.0 methods.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Booking: Getting Started](https://helpdesk.bitrix24.com/open/23873394/)

## How to Get Started

1. Create a resource type with the [booking.resourcetype.add](./booking-resourcetype-add-rest-v3.md) method or choose an existing one with the [booking.resourcetype.list](./booking-resourcetype-list-rest-v3.md) method
2. Create a resource with the [booking.resource.add](./booking-resource-add-rest-v3.md) method. A new resource gets the company's work schedule
3. Set the work schedule with the [booking.resource.slots.set](./booking-resource-slots-set-rest-v3.md) method, and shortened days and days off with the [booking.resource.dateslots.set](./booking-resource-dateslots-set-rest-v3.md) method
4. Find available time with the [booking.availability.slots](./booking-availability-slots-rest-v3.md) method
5. Create a booking with the [booking.booking.add](./booking-booking-add-rest-v3.md) method. In the same call, you can pass clients and a CRM deal
6. If there is no suitable time, add the client to the waitlist with the [booking.waitlist.add](./booking-waitlist-add-rest-v3.md) method
7. When a time becomes available, move the entry to a booking with the [booking.booking.createfromwaitlist](./booking-booking-createfromwaitlist-rest-v3.md) method

## How REST 3.0 Methods Differ from booking.v1.*

- The method name is written in lowercase: `booking.resourcetype.add`, not `booking.resourceType.add`. If the name is written in a different case, the method returns the "Method Not Found" error
- Boolean fields accept `true` and `false`, not `Y` and `N`. For a string, the method returns a validation error
- The booking time is passed in the ISO 8601 format with an offset and an IANA time zone, for example, `2027-01-13T10:00:00+01:00` and `Europe/Berlin`. The method does not accept time without an offset
- Create and update methods return the entire object or the fields from `select`
- New in REST 3.0: available time search [booking.availability.*](#all-methods), schedule exceptions [booking.resource.dateslots.*](#all-methods), and deal creation [booking.booking.createdeal](./booking-booking-createdeal-rest-v3.md). In [booking.booking.add](./booking-booking-add-rest-v3.md), you can pass clients and a deal in the same call

## Resources and Resource Types

A resource is what a client is booked for: a specialist, a room, equipment. Each resource has a type, for example, "Specialist" or "Room". A resource stores the services it provides, the booking duration, the client notification settings, and the deal creation settings.

You can delete a type only when it has no resources. You can delete a resource only when it has no future bookings.

## Work Schedule and Available Time

A resource has a weekly schedule — working intervals by day of the week in minutes from the start of the day. Shortened days and days off are set as date exceptions: they apply on top of the weekly schedule.

Available time is searched by the [booking.availability.*](#all-methods) methods: they take into account the schedule, exceptions, and existing bookings. The [booking.availability.slots](./booking-availability-slots-rest-v3.md) method returns available intervals over a period of up to 7 days, and [booking.availability.dates](./booking-availability-dates-rest-v3.md) returns dates with available time over a period of up to 62 days.

## Bookings

A booking assigns a client to one or more resources at the selected time. If the resource prohibits overlaps or `allowOverbooking: false` is passed, the [booking.booking.add](./booking-booking-add-rest-v3.md) and [booking.booking.update](./booking-booking-update-rest-v3.md) methods do not create a booking for a time that is already booked and return the `BOOKING_1026` error.

Booking clients are CRM contacts and companies. Related objects, for example, a deal, are stored separately from clients.

For bookings and waitlist entries, the `*.client.set` and `*.externaldata.set` methods replace the entire list, and the `*.client.unset` and `*.externaldata.unset` methods clear it.

## Waitlist

Clients for whom there is no suitable time yet are added to the waitlist. An entry has a comment, clients, and related objects. You can move an entry to a booking, and a booking back to the waitlist. The comment, clients, and related objects are kept during the move.

## Relationship with Other Objects

Online Booking is linked to CRM and the catalog: clients and deals are CRM objects, and services are catalog products.

**CRM clients.** Clients are passed in the `clients` parameter — CRM contacts and companies. The identifiers are returned by the [crm.contact.list](../../crm/contacts/crm-contact-list.md) and [crm.company.list](../../crm/companies/crm-company-list.md) methods, and the client types by the [booking.clienttype.list](./booking-clienttype-list-rest-v3.md) method.

**CRM deals.** If deal creation is enabled for the resource, Bitrix24 creates a deal for a new booking. You can pass a deal in [booking.booking.add](./booking-booking-add-rest-v3.md), create it with the [booking.booking.createdeal](./booking-booking-createdeal-rest-v3.md) method, or link it with the [booking.booking.externaldata.set](./booking-booking-externaldata-set-rest-v3.md) method. Deals are described in the [CRM](../../crm/index.md) section.

**Catalog services.** You can specify services for a resource and a booking in the `skuIds` field. The list of services is returned by the [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) method. To pass services, you need permission to read the catalog.

## Field Descriptions

The list of fields of each object with their attributes — whether a field can be passed on creation and update, and whether you can filter and sort by it — is returned by the [booking.&lt;object&gt;.field.list](./booking-entity-field-list-rest-v3.md) and [booking.&lt;object&gt;.field.get](./booking-entity-field-get-rest-v3.md) methods. The objects that have these methods are listed in the [Method Name for the Object](./booking-entity-field-list-rest-v3.md) table.

## Limitations

- The list methods [booking.booking.list](./booking-booking-list-rest-v3.md), [booking.resource.list](./booking-resource-list-rest-v3.md), [booking.resourcetype.list](./booking-resourcetype-list-rest-v3.md), and [booking.waitlist.list](./booking-waitlist-list-rest-v3.md) return 50 items and the total count in `total` by default. To skip counting `total`, pass `count: false`
- The list methods for clients, related objects, schedules, and exceptions return the entire list and accept only `select`
- There is no `like` operator in the filter. Resources and resource types are searched by name with the `searchQuery` parameter
- Update and delete methods work with a single object by `id` and do not accept the `filter` parameter

## Overview of Methods {#all-methods}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the methods: any user

### Bookings

#|
|| **Method** | **Description** ||
|| [booking.booking.add](./booking-booking-add-rest-v3.md) | Creates a booking, including with clients and a deal ||
|| [booking.booking.update](./booking-booking-update-rest-v3.md) | Updates a booking ||
|| [booking.booking.get](./booking-booking-get-rest-v3.md) | Returns a booking by its identifier ||
|| [booking.booking.list](./booking-booking-list-rest-v3.md) | Returns a filtered list of bookings ||
|| [booking.booking.delete](./booking-booking-delete-rest-v3.md) | Deletes a booking ||
|| [booking.booking.createdeal](./booking-booking-createdeal-rest-v3.md) | Creates a CRM deal from a booking ||
|| [booking.booking.createfromwaitlist](./booking-booking-createfromwaitlist-rest-v3.md) | Moves a waitlist entry to a booking ||
|| [booking.booking.client.list](./booking-booking-client-list-rest-v3.md) | Returns the booking clients ||
|| [booking.booking.client.set](./booking-booking-client-set-rest-v3.md) | Replaces the booking clients ||
|| [booking.booking.client.unset](./booking-booking-client-unset-rest-v3.md) | Unlinks all booking clients ||
|| [booking.booking.externaldata.list](./booking-booking-externaldata-list-rest-v3.md) | Returns the booking related objects ||
|| [booking.booking.externaldata.set](./booking-booking-externaldata-set-rest-v3.md) | Replaces the booking related objects ||
|| [booking.booking.externaldata.unset](./booking-booking-externaldata-unset-rest-v3.md) | Unlinks all booking related objects ||
|| [booking.clienttype.list](./booking-clienttype-list-rest-v3.md) | Returns the directory of client types ||
|#

### Resources

#|
|| **Method** | **Description** ||
|| [booking.resource.add](./booking-resource-add-rest-v3.md) | Creates a resource ||
|| [booking.resource.update](./booking-resource-update-rest-v3.md) | Updates a resource ||
|| [booking.resource.get](./booking-resource-get-rest-v3.md) | Returns a resource by its identifier ||
|| [booking.resource.list](./booking-resource-list-rest-v3.md) | Returns a list of resources with filtering and search ||
|| [booking.resource.delete](./booking-resource-delete-rest-v3.md) | Deletes a resource ||
|#

### Resource Types

#|
|| **Method** | **Description** ||
|| [booking.resourcetype.add](./booking-resourcetype-add-rest-v3.md) | Creates a resource type ||
|| [booking.resourcetype.update](./booking-resourcetype-update-rest-v3.md) | Updates a resource type ||
|| [booking.resourcetype.get](./booking-resourcetype-get-rest-v3.md) | Returns a resource type by its identifier ||
|| [booking.resourcetype.list](./booking-resourcetype-list-rest-v3.md) | Returns a list of resource types ||
|| [booking.resourcetype.delete](./booking-resourcetype-delete-rest-v3.md) | Deletes a resource type ||
|#

### Work Schedule and Available Time

#|
|| **Method** | **Description** ||
|| [booking.resource.slots.list](./booking-resource-slots-list-rest-v3.md) | Returns the weekly schedule of a resource ||
|| [booking.resource.slots.set](./booking-resource-slots-set-rest-v3.md) | Replaces the weekly schedule of a resource ||
|| [booking.resource.slots.unset](./booking-resource-slots-unset-rest-v3.md) | Returns the `1060` error: the weekly schedule cannot be deleted ||
|| [booking.resource.dateslots.list](./booking-resource-dateslots-list-rest-v3.md) | Returns schedule exceptions for a period ||
|| [booking.resource.dateslots.set](./booking-resource-dateslots-set-rest-v3.md) | Sets the schedule for individual dates ||
|| [booking.resource.dateslots.unset](./booking-resource-dateslots-unset-rest-v3.md) | Deletes exceptions for the selected dates ||
|| [booking.availability.slots](./booking-availability-slots-rest-v3.md) | Searches for available time over a period of up to 7 days ||
|| [booking.availability.dates](./booking-availability-dates-rest-v3.md) | Searches for dates with available time over a period of up to 62 days ||
|#

### Waitlist

#|
|| **Method** | **Description** ||
|| [booking.waitlist.add](./booking-waitlist-add-rest-v3.md) | Adds an entry to the waitlist ||
|| [booking.waitlist.update](./booking-waitlist-update-rest-v3.md) | Updates the entry comment ||
|| [booking.waitlist.get](./booking-waitlist-get-rest-v3.md) | Returns an entry by its identifier ||
|| [booking.waitlist.list](./booking-waitlist-list-rest-v3.md) | Returns a list of entries ||
|| [booking.waitlist.delete](./booking-waitlist-delete-rest-v3.md) | Deletes an entry ||
|| [booking.waitlist.createfrombooking](./booking-waitlist-createfrombooking-rest-v3.md) | Moves a booking to the waitlist ||
|| [booking.waitlist.client.list](./booking-waitlist-client-list-rest-v3.md) | Returns the entry clients ||
|| [booking.waitlist.client.set](./booking-waitlist-client-set-rest-v3.md) | Replaces the entry clients ||
|| [booking.waitlist.client.unset](./booking-waitlist-client-unset-rest-v3.md) | Unlinks all entry clients ||
|| [booking.waitlist.externaldata.list](./booking-waitlist-externaldata-list-rest-v3.md) | Returns the entry related objects ||
|| [booking.waitlist.externaldata.set](./booking-waitlist-externaldata-set-rest-v3.md) | Replaces the entry related objects ||
|| [booking.waitlist.externaldata.unset](./booking-waitlist-externaldata-unset-rest-v3.md) | Unlinks all entry related objects ||
|#

### Field Descriptions

#|
|| **Method** | **Description** ||
|| [booking.&lt;object&gt;.field.list](./booking-entity-field-list-rest-v3.md) | Returns the list of fields of an Online Booking object ||
|| [booking.&lt;object&gt;.field.get](./booking-entity-field-get-rest-v3.md) | Returns the description of an Online Booking object field by its name ||
|#
