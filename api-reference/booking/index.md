# Online Booking: Overview of Methods and Events

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Online booking is a tool for automating the reservation of resources: rooms, equipment, specialist services, and more. You can move clients between the waitlist and bookings, manage occupancy, and synchronize resources with external systems.

You can also manage resources, bookings, and the waitlist with [REST 3.0 methods](#rest-v3). Use them for a new integration: the `booking.v1.*` methods continue to work. REST 3.0 methods create resources and their schedules, search for available time, make bookings, maintain the waitlist, and link bookings and waitlist entries to CRM clients and deals.

> Quick navigation: [all methods and events](#all-methods), [REST 3.0 methods](#rest-v3)
> 
> User documentation: [Booking: Getting Started](https://helpdesk.bitrix24.com/open/23873394/)

Online booking has three groups of methods: resources, waitlist, and booking. The methods are interconnected:

- resources define what can be booked
- the waitlist handles overload
- booking methods record occupancy

{% note info "" %}

In the on-premise Bitrix24, methods can be used starting from the [module version](../../settings/cloud-and-on-premise/on-premise/versions.md) `booking 25.300.0`.

{% endnote %}

## Getting Started

1. Create a resource type with the [booking.v1.resourceType.add](./resource/resource-type/booking-v1-resourcetype-add.md) or [booking.resourcetype.add](./resource/resource-type/booking-resourcetype-add-rest-v3.md) v 3.0 method. A resource cannot be created without a type because the `typeId` parameter is required when creating a resource. In REST 3.0, you can choose an existing type with the [booking.resourcetype.list](./resource/resource-type/booking-resourcetype-list-rest-v3.md) v 3.0 method
2. Create a resource with the [booking.v1.resource.add](./resource/booking-v1-resource-add.md) or [booking.resource.add](./resource/booking-resource-add-rest-v3.md) v 3.0 method. A new resource gets the company's work schedule
3. Configure the resource's working hours — the weekly slot template — with the [booking.v1.resource.slots.set](./resource/slots/booking-v1-resource-slots-set.md) or [booking.resource.slots.set](./resource/slots/booking-resource-slots-set-rest-v3.md) v 3.0 method if they differ from the company schedule: a new resource already follows it. Set shortened days and days off with a date-specific schedule using the [booking.v1.resource.dateslots.set](./resource/slots/booking-v1-resource-dateslots-set.md) or [booking.resource.dateslots.set](./resource/slots/booking-resource-dateslots-set-rest-v3.md) v 3.0 method
4. Find available time with the [booking.v1.availability.slots](./booking-v1-availability-slots.md) or [booking.availability.slots](./booking-availability-slots-rest-v3.md) v 3.0 method and create a booking with the [booking.v1.booking.add](./booking/booking-v1-booking-add.md) or [booking.booking.add](./booking/booking-booking-add-rest-v3.md) v 3.0 method. In REST 3.0, you can pass clients and a CRM deal in the same call
5. If no suitable time is available, add an entry to the waitlist with the [booking.v1.waitlist.add](./waitlist/booking-v1-waitlist-add.md) or [booking.waitlist.add](./waitlist/booking-waitlist-add-rest-v3.md) v 3.0 method, then move it to a booking later with the [booking.v1.booking.createfromwaitlist](./booking/booking-v1-booking-createfromwaitlist.md) or [booking.booking.createfromwaitlist](./booking/booking-booking-createfromwaitlist-rest-v3.md) v 3.0 method
6. Link a client to the booking with the [booking.v1.booking.client.set](./booking/client/booking-v1-booking-client-set.md) or [booking.booking.client.set](./booking/client/booking-booking-client-set-rest-v3.md) v 3.0 method. To handle the sale in CRM, create a deal for the booking with the [booking.v1.booking.createDeal](./booking/booking-v1-booking-createdeal.md) or [booking.booking.createdeal](./booking/booking-booking-createdeal-rest-v3.md) v 3.0 method, or link an existing one with the [booking.v1.booking.externalData.set](./booking/external-data/booking-v1-booking-externaldata-set.md) or [booking.booking.externaldata.set](./booking/external-data/booking-booking-externaldata-set-rest-v3.md) v 3.0 method
7. Subscribe to [the section events](#all-methods) so that the application is notified when objects are created, updated, or deleted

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

## Relationship with Other Objects

Online Booking is linked to CRM and the catalog: clients and deals are CRM objects, and services are catalog products.

**CRM clients.** Clients are passed in the `clients` parameter — CRM contacts and companies. The identifiers are returned by the [crm.contact.list](../crm/contacts/crm-contact-list.md) and [crm.company.list](../crm/companies/crm-company-list.md) methods, and the client types by the [booking.clienttype.list](./booking-clienttype-list-rest-v3.md) method.

**CRM deals.** If deal creation is enabled for the resource, Bitrix24 creates a deal for a new booking. You can pass a deal in [booking.booking.add](./booking/booking-booking-add-rest-v3.md), create it with the [booking.booking.createdeal](./booking/booking-booking-createdeal-rest-v3.md) method, or link it with the [booking.booking.externaldata.set](./booking/external-data/booking-booking-externaldata-set-rest-v3.md) method. Deals are described in the [CRM](../crm/index.md) section.

**Catalog services.** You can specify services for a resource and a booking in the `skuIds` field. The list of services is returned by the [catalog.product.service.list](../catalog/product/service/catalog-product-service-list.md) method. To pass services, you need permission to read the catalog.

## Field Descriptions

The list of fields of each object with their attributes — whether a field can be passed on creation and update, and whether you can filter and sort by it — is returned by the `booking.<object>.field.list` and `booking.<object>.field.get` methods. The method name depends on the object — choose it from the table.

#|
|| **Object** | **Methods** ||
|| Booking | [booking.booking.field.list](./booking/booking-booking-field-list-rest-v3.md), [booking.booking.field.get](./booking/booking-booking-field-get-rest-v3.md) ||
|| Booking client | [booking.booking.client.field.list](./booking/client/booking-booking-client-field-list-rest-v3.md), [booking.booking.client.field.get](./booking/client/booking-booking-client-field-get-rest-v3.md) ||
|| Booking related object | [booking.booking.externaldata.field.list](./booking/external-data/booking-booking-externaldata-field-list-rest-v3.md), [booking.booking.externaldata.field.get](./booking/external-data/booking-booking-externaldata-field-get-rest-v3.md) ||
|| Resource | [booking.resource.field.list](./resource/booking-resource-field-list-rest-v3.md), [booking.resource.field.get](./resource/booking-resource-field-get-rest-v3.md) ||
|| Resource schedule interval | [booking.resource.slots.field.list](./resource/slots/booking-resource-slots-field-list-rest-v3.md), [booking.resource.slots.field.get](./resource/slots/booking-resource-slots-field-get-rest-v3.md) ||
|| Resource schedule exception | [booking.resource.dateslots.field.list](./resource/slots/booking-resource-dateslots-field-list-rest-v3.md), [booking.resource.dateslots.field.get](./resource/slots/booking-resource-dateslots-field-get-rest-v3.md) ||
|| Resource type | [booking.resourcetype.field.list](./resource/resource-type/booking-resourcetype-field-list-rest-v3.md), [booking.resourcetype.field.get](./resource/resource-type/booking-resourcetype-field-get-rest-v3.md) ||
|| Waitlist entry | [booking.waitlist.field.list](./waitlist/booking-waitlist-field-list-rest-v3.md), [booking.waitlist.field.get](./waitlist/booking-waitlist-field-get-rest-v3.md) ||
|| Waitlist entry client | [booking.waitlist.client.field.list](./waitlist/client/booking-waitlist-client-field-list-rest-v3.md), [booking.waitlist.client.field.get](./waitlist/client/booking-waitlist-client-field-get-rest-v3.md) ||
|| Waitlist entry related object | [booking.waitlist.externaldata.field.list](./waitlist/external-data/booking-waitlist-externaldata-field-list-rest-v3.md), [booking.waitlist.externaldata.field.get](./waitlist/external-data/booking-waitlist-externaldata-field-get-rest-v3.md) ||
|| Client type | [booking.clienttype.field.list](./booking-clienttype-field-list-rest-v3.md), [booking.clienttype.field.get](./booking-clienttype-field-get-rest-v3.md) ||
|| Available interval | [booking.availability.field.list](./booking-availability-field-list-rest-v3.md), [booking.availability.field.get](./booking-availability-field-get-rest-v3.md) ||
|#

## Method Specifics

### Previous Version

The `booking.v1.*` methods continue to work. For new integrations, use the REST 3.0 methods.

### REST 3.0

- The method name is written in lowercase: `booking.resourcetype.add`, not `booking.resourceType.add`. If the name is written in a different case, the method returns the "Method Not Found" error
- Boolean fields accept `true` and `false`, not `Y` and `N`. For a string, the method returns a validation error
- The booking time is passed in the ISO 8601 format with an offset and an IANA time zone, for example, `2027-01-13T10:00:00+01:00` and `Europe/Berlin`. The method does not accept time without an offset
- Create and update methods return the entire object or the fields from `select`
- New in REST 3.0: available time search [booking.availability.*](#rest-v3), schedule exceptions [booking.resource.dateslots.*](./resource/slots/index.md#rest-v3), and deal creation [booking.booking.createdeal](./booking/booking-booking-createdeal-rest-v3.md). In [booking.booking.add](./booking/booking-booking-add-rest-v3.md), you can pass clients and a deal in the same call

## Section Limitations

### Previous Version

The `booking.*` methods can return REST system errors and Online Booking logic errors. When processing a response, consider these common situations:

- authorization and access errors occur if the token is invalid, the application or webhook does not have the `booking` scope, or the user does not have access to the application
- the `Booking tool is disabled. Please contact your administrator.` error means that an administrator has disabled Online Booking
- code `1018` when creating a booking means that an empty array of resources was passed or resources with these IDs do not exist. When updating a booking, these cases return the `Empty resource collection` error and code `1019`
- code `1060` means that an empty weekly resource template was passed to the method: a resource without a template is closed for booking, and the template can only be replaced
- code `1026` means that the time of the new or modified booking overlaps existing bookings and the resource rules do not allow such an overlap

System authorization, access, and limit errors are described in [Error Codes](../../error-codes.md). Other codes and causes are provided on the corresponding method pages.

### REST 3.0

- The list methods [booking.booking.list](./booking/booking-booking-list-rest-v3.md), [booking.resource.list](./resource/booking-resource-list-rest-v3.md), [booking.resourcetype.list](./resource/resource-type/booking-resourcetype-list-rest-v3.md), and [booking.waitlist.list](./waitlist/booking-waitlist-list-rest-v3.md) return 50 items and the total count in `total` by default. To skip counting `total`, pass `count: false`
- The list methods for clients, related objects, schedules, and exceptions return the entire list and accept only `select`
- There is no `like` operator in the filter. Resources and resource types are searched by name with the `searchQuery` parameter
- Update and delete methods work with a single object by `id` and do not accept the `filter` parameter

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

## Methods in REST 3.0 {#rest-v3}

> Scope: [`booking`](../scopes/permissions.md)
>
> Who can execute the methods: any user

The methods are called at an address with `/rest/api/`. The call specifics and response format are described in the [REST 3.0 overview](../rest-v3.md). The methods for resources, bookings, and the waitlist are listed in the "Methods in REST 3.0" sections of the overview pages:

- [Resources](./resource/index.md#rest-v3)
- [Resource Types](./resource/resource-type/index.md#rest-v3)
- [Slots](./resource/slots/index.md#rest-v3)
- [Booking](./booking/index.md#rest-v3)
- [Client in Booking](./booking/client/index.md#rest-v3)
- [Linking Objects to Booking](./booking/external-data/index.md#rest-v3)
- [Waitlist](./waitlist/index.md#rest-v3)
- [Client on the Waitlist](./waitlist/client/index.md#rest-v3)
- [Linking Objects to a Waitlist Entry](./waitlist/external-data/index.md#rest-v3)

### Available Time

#|
|| **Method** | **Description** ||
|| [booking.availability.slots](./booking-availability-slots-rest-v3.md) | Searches for available time over a period of up to 7 days ||
|| [booking.availability.dates](./booking-availability-dates-rest-v3.md) | Searches for dates with available time over a period of up to 62 days ||
|| [booking.availability.field.list](./booking-availability-field-list-rest-v3.md) | Returns the list of available interval fields ||
|| [booking.availability.field.get](./booking-availability-field-get-rest-v3.md) | Returns the description of an available interval field by its name ||
|#

### Auxiliary Methods

#|
|| **Method** | **Description** ||
|| [booking.clienttype.list](./booking-clienttype-list-rest-v3.md) | Returns the directory of client types ||
|| [booking.clienttype.field.list](./booking-clienttype-field-list-rest-v3.md) | Returns the list of client type fields ||
|| [booking.clienttype.field.get](./booking-clienttype-field-get-rest-v3.md) | Returns the description of a client type field by its name ||
|#
