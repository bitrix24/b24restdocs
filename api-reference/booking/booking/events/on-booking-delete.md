# Event onBookingDelete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can subscribe: any user. Administrator permissions are required for offline events

The `ONBOOKINGDELETE` event will trigger when a booking is deleted manually, via the [booking.v1.booking.delete](../booking-v1-booking-delete.md) method, or via the REST 3.0 method [booking.booking.delete](../booking-booking-delete-rest-v3.md).

The event is also sent when a booking is moved to the waitlist via the [booking.v1.waitlist.createfrombooking](../../waitlist/booking-v1-waitlist-createfrombooking.md) method or the REST 3.0 method [booking.waitlist.createfrombooking](../../waitlist/booking-waitlist-createfrombooking-rest-v3.md). The [onBookingWaitListItemAdd](../../waitlist/events/on-booking-waitlistitem-add.md) event arrives first, followed by `onBookingDelete`.

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONBOOKINGDELETE",
    "event_handler_id": "9",
    "data": {
        "ID": "66"
    },
    "ts": "1751285712",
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

In this case — `ONBOOKINGDELETE` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Identifier of the event handler ||
|| **data**
[`object`](../../../data-types.md) | An object containing information about a remote booking.

Contains a single key `ID` ||
|| **data.ID**
[`integer`](../../../data-types.md) | Identifier of the deleted booking. In the POST request example, it is passed as a string ||
|| **ts**
[`timestamp`](../../../data-types.md) | Date and time of the event sent from the [event queue](../../../events/index.md) ||
|| **auth**
[`object`](../../../data-types.md) | Object containing authorization parameters and information about the Bitrix24 account where the event occurred [(detailed description)](#auth) ||
|#

The event passes only the booking `ID`. By the time the event is processed, the booking has already been deleted: the [booking.v1.booking.get](../booking-v1-booking-get.md) method will return error `1021`. Store the booking data you need in advance, for example, when processing [onBookingAdd](./on-booking-add.md) and [onBookingUpdate](./on-booking-update.md).

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-booking-add.md)
- [{#T}](./on-booking-update.md)
- [{#T}](../booking-v1-booking-get.md)
