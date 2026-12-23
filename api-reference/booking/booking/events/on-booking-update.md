# Event on Booking Update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can subscribe: any user. Administrator permissions are required for offline events

The `ONBOOKINGUPDATE` event will trigger when a booking is updated manually, via the [booking.v1.booking.update](../booking-v1-booking-update.md) method, or via the REST 3.0 method [booking.booking.update](../booking-booking-update-rest-v3.md). One method call sends one event, even if it changes both the confirmation and other fields.

The event is also sent when the booking confirmation changes:

- the client confirmed the booking via a link
- a manager confirmed the booking or removed the confirmation in the interface
- a workflow or an AI agent changed the confirmation
- Bitrix24 removed the confirmation because the client is late

The event is also sent when the clients or links of the booking change, for example, its link to a deal:

- links are changed by the [booking.v1.booking.externalData.set](../external-data/booking-v1-booking-externaldata-set.md) and [booking.v1.booking.externalData.unset](../external-data/booking-v1-booking-externaldata-unset.md) methods, and in REST 3.0 by [booking.booking.externaldata.set](../external-data/booking-booking-externaldata-set-rest-v3.md) and [booking.booking.externaldata.unset](../external-data/booking-booking-externaldata-unset-rest-v3.md)
- clients are changed by the [booking.v1.booking.client.set](../client/booking-v1-booking-client-set.md) and [booking.v1.booking.client.unset](../client/booking-v1-booking-client-unset.md) methods, and in REST 3.0 by [booking.booking.client.set](../client/booking-booking-client-set-rest-v3.md) and [booking.booking.client.unset](../client/booking-booking-client-unset-rest-v3.md)
- a deal is created and linked by the [booking.v1.booking.createDeal](../booking-v1-booking-createdeal.md) method, and in REST 3.0 by [booking.booking.createdeal](../booking-booking-createdeal-rest-v3.md)

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONBOOKINGUPDATE",
    "event_handler_id": "8",
    "data": {
        "ID": "66"
    },
    "ts": "1751285644",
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

In this case — `ONBOOKINGUPDATE` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Identifier of the event handler ||
|| **data**
[`object`](../../../data-types.md) | Object containing information about the updated booking.

Contains a single key `ID` ||
|| **data.ID**
[`integer`](../../../data-types.md) | Identifier of the updated booking. In the POST request example, it is passed as a string ||
|| **ts**
[`timestamp`](../../../data-types.md) | Date and time of the event sent from the [event queue](../../../events/index.md) ||
|| **auth**
[`object`](../../../data-types.md) | Object containing authorization parameters and information about the Bitrix24 account where the event occurred [(detailed description)](#auth) ||
|#

The event passes only the booking `ID`, with no field values and no list of changes. To find out what changed, retrieve the current data and compare it with your own copy:

- retrieve the booking data, such as the new `isConfirmed` value, using the [booking.v1.booking.get](../booking-v1-booking-get.md) method: pass the `ID` in the `id` parameter
- retrieve its links using the [booking.v1.booking.externalData.list](../external-data/booking-v1-booking-externaldata-list.md) method: pass the `ID` in the `bookingId` parameter
- retrieve its clients using the [booking.v1.booking.client.list](../client/booking-v1-booking-client-list.md) method: pass the `ID` in the `bookingId` parameter

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-booking-add.md)
- [{#T}](./on-booking-delete.md)
- [{#T}](../booking-v1-booking-get.md)
