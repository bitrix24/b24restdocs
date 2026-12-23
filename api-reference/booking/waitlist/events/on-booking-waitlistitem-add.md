# Event When Creating a Record in the Waitlist onBookingWaitListItemAdd

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can subscribe: any user. Administrator permissions are required for offline events

The `ONBOOKINGWAITLISTITEMADD` event will trigger when a new record is created in the waitlist manually, via the [booking.v1.waitlist.add](../booking-v1-waitlist-add.md) and [booking.v1.waitlist.createfrombooking](../booking-v1-waitlist-createfrombooking.md) methods, or via the REST 3.0 methods [booking.waitlist.add](../booking-waitlist-add-rest-v3.md) and [booking.waitlist.createfrombooking](../booking-waitlist-createfrombooking-rest-v3.md).

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONBOOKINGWAITLISTITEMADD",
    "event_handler_id": "10",
    "data": {
        "ID": "1"
    },
    "ts": "1751285373",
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

In this case — `ONBOOKINGWAITLISTITEMADD` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Identifier of the event handler ||
|| **data**
[`object`](../../../data-types.md) | Object containing information about the created record in the waitlist.

Contains a single key `ID` ||
|| **data.ID**
[`integer`](../../../data-types.md) | Identifier of the created record in the waitlist. In the POST request example, it is passed as a string ||
|| **ts**
[`timestamp`](../../../data-types.md) | Date and time of the event sent from the [event queue](../../../events/index.md) ||
|| **auth**
[`object`](../../../data-types.md) | Object containing authorization parameters and information about the Bitrix24 account where the event occurred [(detailed description)](#auth) ||
|#

The event passes only the record `ID`. You can retrieve the record data with the [booking.v1.waitlist.get](../booking-v1-waitlist-get.md) method.

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-booking-waitlistitem-update.md)
- [{#T}](./on-booking-waitlistitem-delete.md)
- [{#T}](../booking-v1-waitlist-get.md)
