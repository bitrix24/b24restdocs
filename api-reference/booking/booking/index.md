# Booking: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A booking links a resource, time, and client in a single record. A resource can be a service, employee, room, or another object available for scheduling. You can create a booking for a selected time interval, link it to a contact or company, and additionally associate it with a CRM deal.

A booking assigns a client to one or more resources at the selected time. If the resource prohibits overlaps or `allowOverbooking: false` is passed, the [booking.booking.add](./booking-booking-add-rest-v3.md) and [booking.booking.update](./booking-booking-update-rest-v3.md) methods do not create a booking for a time that is already booked and return the `BOOKING_1026` error.

Booking clients are CRM contacts and companies. Related objects, for example, a deal, are stored separately from clients.

For bookings and waitlist entries, the `*.client.set` and `*.externaldata.set` methods replace the entire list, and the `*.client.unset` and `*.externaldata.unset` methods clear it.

> Quick navigation: [all methods](#all-methods), [REST 3.0 methods](#rest-v3) 
> 
> User documentation: [How to schedule a client for a service](https://helpdesk.bitrix24.com/open/23851534/)

## Getting Started

1. Retrieve or create a resource using the [booking.v1.resource.*](../resource/index.md) or [booking.resource.*](../resource/index.md#rest-v3) v 3.0 methods. You will need its identifier in the `resourceIds` parameter
2. Create a booking using [booking.v1.booking.add](./booking-v1-booking-add.md) or [booking.booking.add](./booking-booking-add-rest-v3.md) v 3.0 and pass the resource identifiers and time interval. If the entry is already on the waiting list, use [booking.v1.booking.createfromwaitlist](./booking-v1-booking-createfromwaitlist.md) or [booking.booking.createfromwaitlist](./booking-booking-createfromwaitlist-rest-v3.md) v 3.0
3. Link a contact or company to the booking using the [booking.v1.booking.client.*](./client/index.md) or [booking.booking.client.*](./client/index.md#rest-v3) v 3.0 methods
4. If necessary, create a CRM deal for the booking using the [booking.v1.booking.createDeal](./booking-v1-booking-createdeal.md) or [booking.booking.createdeal](./booking-booking-createdeal-rest-v3.md) v 3.0 method, or link an existing deal using the [booking.v1.booking.externalData.*](./external-data/index.md) or [booking.booking.externaldata.*](./external-data/index.md#rest-v3) v 3.0 methods
5. Retrieve and update the booking using [booking.v1.booking.get](./booking-v1-booking-get.md), [booking.v1.booking.list](./booking-v1-booking-list.md), and [booking.v1.booking.update](./booking-v1-booking-update.md) or [booking.booking.get](./booking-booking-get-rest-v3.md), [booking.booking.list](./booking-booking-list-rest-v3.md), and [booking.booking.update](./booking-booking-update-rest-v3.md) v 3.0

## Pagination

The [booking.v1.booking.list](./booking-v1-booking-list.md) method returns up to 50 bookings per call. To retrieve the next page, pass `50`, `100`, `150`, and so on in the `start` parameter.

## Connection of Booking with Other Objects

**Waiting List.** Pass the `id` of the entry from the waiting list to the `waitListId` parameter of the [booking.v1.booking.createfromwaitlist](./booking-v1-booking-createfromwaitlist.md) method to transfer the client's entry to a booking at a specific time.

**Resource.** Pass the `id` of [resources](../resource/index.md) you want to book in the `resourceIds` parameter of the [booking.v1.booking.*](#all-methods) methods. A single booking can include multiple resources with overlapping times. For example, you can book a driver service and a car simultaneously.

**Client.** You can attach a [contact](../../crm/contacts/index.md) or [company](../../crm/companies/index.md) from CRM to the booking. Pass the `id` of the contact or company in the [booking.v1.booking.client.*](./client/index.md) methods.

**Deal.** You can attach a [deal](../../crm/deals/index.md) from CRM to the booking. The [booking.v1.booking.createDeal](./booking-v1-booking-createdeal.md) method creates a new deal for the booking, and the [booking.v1.booking.externalData.*](./external-data/index.md) methods link an existing one.

## Events

Events allow the application to respond when a booking is created, updated, or deleted. Learn how to subscribe to them in the [Booking Events](./events/index.md) section.

## Overview of Methods {#all-methods}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

#|
|| **Method** | **Description** ||
|| [booking.v1.booking.add](./booking-v1-booking-add.md) | Adds a booking ||
|| [booking.v1.booking.createDeal](./booking-v1-booking-createdeal.md) | Creates a deal for a booking ||
|| [booking.v1.booking.createfromwaitlist](./booking-v1-booking-createfromwaitlist.md) | Creates a booking from the waiting list ||
|| [booking.v1.booking.delete](./booking-v1-booking-delete.md) | Deletes a booking ||
|| [booking.v1.booking.get](./booking-v1-booking-get.md) | Retrieves information about a booking ||
|| [booking.v1.booking.list](./booking-v1-booking-list.md) | Retrieves a list of bookings ||
|| [booking.v1.booking.update](./booking-v1-booking-update.md) | Updates a booking ||
|#

## Methods in REST 3.0 {#rest-v3}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the methods: any user

The methods are called at an address with `/rest/api/`. The call specifics and response format are described in the [REST 3.0 overview](../../rest-v3.md).

#|
|| **Method** | **Description** ||
|| [booking.booking.add](./booking-booking-add-rest-v3.md) | Creates a booking, including with clients and a deal ||
|| [booking.booking.createdeal](./booking-booking-createdeal-rest-v3.md) | Creates a CRM deal from a booking ||
|| [booking.booking.createfromwaitlist](./booking-booking-createfromwaitlist-rest-v3.md) | Moves a waitlist entry to a booking ||
|| [booking.booking.update](./booking-booking-update-rest-v3.md) | Updates a booking ||
|| [booking.booking.get](./booking-booking-get-rest-v3.md) | Returns a booking by its identifier ||
|| [booking.booking.list](./booking-booking-list-rest-v3.md) | Returns a filtered list of bookings ||
|| [booking.booking.delete](./booking-booking-delete-rest-v3.md) | Deletes a booking ||
|| [booking.booking.field.list](./booking-booking-field-list-rest-v3.md) | Returns the list of booking fields ||
|| [booking.booking.field.get](./booking-booking-field-get-rest-v3.md) | Returns the description of a booking field by its name ||
|#
