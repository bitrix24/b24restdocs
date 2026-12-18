# Client on the Waitlist: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Clients of a waitlist entry are CRM contacts and companies. The manager uses them to contact the client when a time slot becomes available, and when a booking is created from the entry, the clients are carried over to the booking.

> Quick navigation: [all methods](#all-methods), [REST 3.0 methods](#rest-v3)
>
> User documentation: [Bitrix24 Booking: put a client on the waiting list](https://helpdesk.bitrix24.com/open/24948238/)

## How to Start

1. Create a waitlist entry using the [booking.v1.waitlist.add](../booking-v1-waitlist-add.md) method or find an existing one using the [booking.v1.waitlist.list](../booking-v1-waitlist-list.md) method, in REST 3.0 — [booking.waitlist.add](../booking-waitlist-add-rest-v3.md) v 3.0 or [booking.waitlist.list](../booking-waitlist-list-rest-v3.md) v 3.0
2. Find the clients in the CRM using the [crm.item.list](../../../crm/universal/crm-item-list.md) method. If the client is new, create it using the [crm.item.add](../../../crm/universal/crm-item-add.md) method
3. Pass `waitListId` and the `clients` array to the [booking.v1.waitlist.client.set](./booking-v1-waitlist-client-set.md) or [booking.waitlist.client.set](./booking-waitlist-client-set-rest-v3.md) v 3.0 method
4. Check the links using the [booking.v1.waitlist.client.list](./booking-v1-waitlist-client-list.md) or [booking.waitlist.client.list](./booking-waitlist-client-list-rest-v3.md) v 3.0 method

## Relationships with Other Objects

**Waitlist.** The entry identifier is passed in the `waitListId` parameter of all methods in this group. You can retrieve it using the [booking.v1.waitlist.add](../booking-v1-waitlist-add.md) and [booking.v1.waitlist.list](../booking-v1-waitlist-list.md) methods.

**Contact and company.** Each client in the `clients` array is an object with an `id` and a `type`. For a contact, pass `type: {"module": "crm", "code": "CONTACT"}`; for a company, pass `type: {"module": "crm", "code": "COMPANY"}`. The identifiers are returned by the [crm.item.list](../../../crm/universal/crm-item-list.md) method with `entityTypeId = 3` for contacts and `entityTypeId = 4` for companies.

**Deal.** If a [deal](../external-data/index.md) is linked to the entry and the client list is empty, the [booking.v1.waitlist.client.unset](./booking-v1-waitlist-client-unset.md) and [booking.v1.waitlist.client.set](./booking-v1-waitlist-client-set.md#empty-clients) methods with `clients: []` link the contact and company of that deal to the entry.

**Booking.** When a booking is moved to the waitlist using the [booking.v1.waitlist.createfrombooking](../booking-v1-waitlist-createfrombooking.md) method, its clients are carried over to the new entry.

## Limitations and Specifics

- The [booking.v1.waitlist.client.set](./booking-v1-waitlist-client-set.md) method replaces the entire client list. To add a client and keep the current ones, retrieve the list using the [booking.v1.waitlist.client.list](./booking-v1-waitlist-client-list.md) method and pass it together with the new client
- The `CONTACT` and `COMPANY` codes are passed in uppercase; for `contact`, the method returns error `1025`
- Removing the links does not delete the contacts and companies from the CRM

## Overview of Methods {#all-methods}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can execute the methods: any user

#|
|| **Method** | **Description** ||
|| [booking.v1.waitlist.client.set](./booking-v1-waitlist-client-set.md) | Replaces the list of clients for a waitlist entry ||
|| [booking.v1.waitlist.client.list](./booking-v1-waitlist-client-list.md) | Retrieves the clients of a waitlist entry ||
|| [booking.v1.waitlist.client.unset](./booking-v1-waitlist-client-unset.md) | Removes all client links from a waitlist entry ||
|#

## Methods in REST 3.0 {#rest-v3}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can execute the methods: any user

The methods are called at an address with `/rest/api/`. The call specifics and response format are described in the [REST 3.0 overview](../../../rest-v3.md).

#|
|| **Method** | **Description** ||
|| [booking.waitlist.client.set](./booking-waitlist-client-set-rest-v3.md) | Replaces the entry clients ||
|| [booking.waitlist.client.list](./booking-waitlist-client-list-rest-v3.md) | Returns the entry clients ||
|| [booking.waitlist.client.unset](./booking-waitlist-client-unset-rest-v3.md) | Unlinks all entry clients ||
|| [booking.waitlist.client.field.list](./booking-waitlist-client-field-list-rest-v3.md) | Returns the list of waitlist entry client fields ||
|| [booking.waitlist.client.field.get](./booking-waitlist-client-field-get-rest-v3.md) | Returns the description of a waitlist entry client field by its name ||
|#
