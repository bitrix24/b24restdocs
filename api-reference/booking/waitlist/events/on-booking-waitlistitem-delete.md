# Event onDeletingRecordFromWaitList onBookingWaitListItemDelete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can subscribe: any user. Administrator permissions are required for offline events

The `ONBOOKINGWAITLISTITEMDELETE` event will trigger when a record is deleted from the waitlist manually, via the [booking.v1.waitlist.delete](../booking-v1-waitlist-delete.md) method, or via the REST 3.0 method [booking.waitlist.delete](../booking-waitlist-delete-rest-v3.md).

The event is also sent when a booking is created from the record via the [booking.v1.booking.createfromwaitlist](../../booking/booking-v1-booking-createfromwaitlist.md) method or the REST 3.0 method [booking.booking.createfromwaitlist](../../booking/booking-booking-createfromwaitlist-rest-v3.md). The [onBookingAdd](../../booking/events/on-booking-add.md) event arrives first, followed by `onBookingWaitListItemDelete`.

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONBOOKINGWAITLISTITEMDELETE",
    "event_handler_id": "12",
    "data": {
        "ID": "1"
    },
    "ts": "1751285534",
    "auth": {
        "access_token": "s6p6eclrvim6da22ft9ch94ekreb52lv",
        "expires_in": "3600",
        "scope": "booking",
        "domain": "some-domain.bitrix24.com",
        "server_endpoint": "https://oauth.bitrix.info/rest/",
        "status": "L",
        "client_endpoint": "https://some-domain.bitrix24.com/rest/",
        "member_id": "60133c09d1f5d0fd6d7884a11fad4585",
        "application_token": "tyb8wpqf7lwi471nsiv9yr1eybkafqcq"
    }
}
```

#|
|| **parameter**
`type` | **Description** ||
|| **event**
[`string`](../../../data-types.md) | Symbolic code of the event.

In this case — `ONBOOKINGWAITLISTITEMDELETE` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Identifier of the event handler ||
|| **data**
[`object`](../../../data-types.md) | An object containing information about a removed entry in the waiting list.

Contains a single key `ID` ||
|| **data.ID**
[`integer`](../../../data-types.md) | Identifier of the deleted record in the waitlist. In the POST request example, it is passed as a string ||
|| **ts**
[`timestamp`](../../../data-types.md) | Date and time of the event sent from the [event queue](../../../events/index.md) ||
|| **auth**
[`object`](../../../data-types.md) | Object containing authorization parameters and information about the Bitrix24 account where the event occurred [(detailed description)](#auth) ||
|#

The event passes only the record `ID`. By the time the event is processed, the record has already been deleted: the [booking.v1.waitlist.get](../booking-v1-waitlist-get.md) method will return error `1040`. Store the record data you need in advance, for example, when processing [onBookingWaitListItemAdd](./on-booking-waitlistitem-add.md) and [onBookingWaitListItemUpdate](./on-booking-waitlistitem-update.md).

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-booking-waitlistitem-add.md)
- [{#T}](./on-booking-waitlistitem-update.md)
- [{#T}](../booking-v1-waitlist-get.md)
