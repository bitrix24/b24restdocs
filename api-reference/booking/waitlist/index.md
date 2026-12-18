# Waitlist: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The waitlist stores clients who could not be booked because all suitable slots are taken. When a time slot becomes available, you can book the client from the waitlist without collecting their details again. A waitlist entry consists of a note, CRM clients, and a linked deal.

Clients for whom there is no suitable time yet are added to the waitlist. An entry has a comment, clients, and related objects. You can move an entry to a booking, and a booking back to the waitlist. The comment, clients, and related objects are kept during the move.

> Quick navigation: [all methods and events](#all-methods), [REST 3.0 methods](#rest-v3)
>
> User documentation: [Bitrix24 Booking: put a client on the waiting list](https://helpdesk.bitrix24.com/open/24948238/)

## How to Start

1. Create an entry using the [booking.v1.waitlist.add](./booking-v1-waitlist-add.md) or [booking.waitlist.add](./booking-waitlist-add-rest-v3.md) v 3.0 method, or move an existing booking to the waitlist using the [booking.v1.waitlist.createfrombooking](./booking-v1-waitlist-createfrombooking.md) or [booking.waitlist.createfrombooking](./booking-waitlist-createfrombooking-rest-v3.md) v 3.0 method. Both methods return the entry identifier
2. Link clients using the [booking.v1.waitlist.client.set](./client/booking-v1-waitlist-client-set.md) or [booking.waitlist.client.set](./client/booking-waitlist-client-set-rest-v3.md) v 3.0 method and a deal using the [booking.v1.waitlist.externalData.set](./external-data/booking-v1-waitlist-externaldata-set.md) or [booking.waitlist.externaldata.set](./external-data/booking-waitlist-externaldata-set-rest-v3.md) v 3.0 method. When a booking is moved, its clients and deal are carried over to the entry automatically
3. Check the entries using the [booking.v1.waitlist.list](./booking-v1-waitlist-list.md) and [booking.v1.waitlist.get](./booking-v1-waitlist-get.md) or [booking.waitlist.list](./booking-waitlist-list-rest-v3.md) and [booking.waitlist.get](./booking-waitlist-get-rest-v3.md) v 3.0 methods
4. When a time slot becomes available, create a booking from the entry using the [booking.v1.booking.createfromwaitlist](../booking/booking-v1-booking-createfromwaitlist.md) or [booking.booking.createfromwaitlist](../booking/booking-booking-createfromwaitlist-rest-v3.md) v 3.0 method. The entry is then removed from the waitlist
5. To track waitlist changes without polling, subscribe to [waitlist events](./events/index.md)

## Relationship with Other Objects

A waitlist entry is linked to bookings, CRM clients, and deals.

**Booking.** The [booking.v1.waitlist.createfrombooking](./booking-v1-waitlist-createfrombooking.md) method moves a booking to the waitlist: pass its `id` in the `bookingId` parameter. You can retrieve it using the [booking.v1.booking.list](../booking/booking-v1-booking-list.md) method. The booking is deleted after the move. The [booking.v1.booking.createfromwaitlist](../booking/booking-v1-booking-createfromwaitlist.md) method performs the reverse move.

**Client.** You can link CRM [contacts](../../crm/contacts/index.md) and [companies](../../crm/companies/index.md) to an entry. The entry identifier is passed in the `waitListId` parameter of the [booking.v1.waitlist.client.*](./client/index.md) methods.

**Deal.** You can link a CRM [deal](../../crm/deals/index.md) to an entry. The entry identifier is passed in the `waitListId` parameter of the [booking.v1.waitlist.externalData.*](./external-data/index.md) methods. If the entry has no clients, the contact and company can be taken from the linked deal. For details, see [booking.v1.waitlist.client.set](./client/booking-v1-waitlist-client-set.md#empty-clients).

## Limitations and Specifics

- The `get` and `list` methods return only the `id` and `note` fields. The entry's clients are returned by [booking.v1.waitlist.client.list](./client/booking-v1-waitlist-client-list.md), and the deal by [booking.v1.waitlist.externalData.list](./external-data/booking-v1-waitlist-externaldata-list.md)
- The `add` and `update` methods change only the `note` field; other fields in `fields` are skipped without an error
- The `list` method returns up to 50 entries per call, and the `total` field in the response is always `0`. The `createdWithin` creation date filter currently does not work
- If the Booking tool is disabled, the methods return the error `Booking tool is disabled. Please contact your administrator.`

## Overview of Methods and Events {#all-methods}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the methods: any user

### Waitlist Entries

#|
|| **Method** | **Description** ||
|| [booking.v1.waitlist.add](./booking-v1-waitlist-add.md) | Adds an entry to the waitlist ||
|| [booking.v1.waitlist.update](./booking-v1-waitlist-update.md) | Changes the note of an entry ||
|| [booking.v1.waitlist.get](./booking-v1-waitlist-get.md) | Retrieves an entry by its identifier ||
|| [booking.v1.waitlist.list](./booking-v1-waitlist-list.md) | Retrieves a list of entries ||
|| [booking.v1.waitlist.delete](./booking-v1-waitlist-delete.md) | Deletes an entry from the waitlist ||
|| [booking.v1.waitlist.createfrombooking](./booking-v1-waitlist-createfrombooking.md) | Moves a booking to the waitlist ||
|#

### Entry Clients

#|
|| **Method** | **Description** ||
|| [booking.v1.waitlist.client.set](./client/booking-v1-waitlist-client-set.md) | Replaces the list of clients for an entry ||
|| [booking.v1.waitlist.client.list](./client/booking-v1-waitlist-client-list.md) | Retrieves the clients of an entry ||
|| [booking.v1.waitlist.client.unset](./client/booking-v1-waitlist-client-unset.md) | Removes all client links from an entry ||
|#

### Deal Links

#|
|| **Method** | **Description** ||
|| [booking.v1.waitlist.externalData.set](./external-data/booking-v1-waitlist-externaldata-set.md) | Links a deal to an entry ||
|| [booking.v1.waitlist.externalData.list](./external-data/booking-v1-waitlist-externaldata-list.md) | Retrieves the links of an entry ||
|| [booking.v1.waitlist.externalData.unset](./external-data/booking-v1-waitlist-externaldata-unset.md) | Removes the links of an entry ||
|#

### Events

#|
|| **Event** | **Triggered** ||
|| [onBookingWaitListItemAdd](./events/on-booking-waitlistitem-add.md) | When a waitlist entry is created ||
|| [onBookingWaitListItemUpdate](./events/on-booking-waitlistitem-update.md) | When a waitlist entry is changed ||
|| [onBookingWaitListItemDelete](./events/on-booking-waitlistitem-delete.md) | When an entry is deleted from the waitlist ||
|#

## Methods in REST 3.0 {#rest-v3}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the methods: any user

The methods are called at an address with `/rest/api/`. The call specifics and response format are described in the [REST 3.0 overview](../../rest-v3.md).

#|
|| **Method** | **Description** ||
|| [booking.waitlist.add](./booking-waitlist-add-rest-v3.md) | Adds an entry to the waitlist ||
|| [booking.waitlist.update](./booking-waitlist-update-rest-v3.md) | Updates the entry comment ||
|| [booking.waitlist.get](./booking-waitlist-get-rest-v3.md) | Returns an entry by its identifier ||
|| [booking.waitlist.list](./booking-waitlist-list-rest-v3.md) | Returns a list of entries ||
|| [booking.waitlist.delete](./booking-waitlist-delete-rest-v3.md) | Deletes an entry ||
|| [booking.waitlist.createfrombooking](./booking-waitlist-createfrombooking-rest-v3.md) | Moves a booking to the waitlist ||
|| [booking.waitlist.field.list](./booking-waitlist-field-list-rest-v3.md) | Returns the list of waitlist entry fields ||
|| [booking.waitlist.field.get](./booking-waitlist-field-get-rest-v3.md) | Returns the description of a waitlist entry field by its name ||
|#
