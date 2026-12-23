# Event on Updating a Record in the Waitlist onBookingWaitListItemUpdate

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can subscribe: any user. Administrator permissions are required for offline events

The `ONBOOKINGWAITLISTITEMUPDATE` event will trigger when a record in the waitlist is updated manually, via the [booking.v1.waitlist.update](../booking-v1-waitlist-update.md) method, or via the REST 3.0 method [booking.waitlist.update](../booking-waitlist-update-rest-v3.md).

The event is also sent when the clients or links of the record change, for example, its link to a deal:

- links are changed by the [booking.v1.waitlist.externalData.set](../external-data/booking-v1-waitlist-externaldata-set.md) and [booking.v1.waitlist.externalData.unset](../external-data/booking-v1-waitlist-externaldata-unset.md) methods, and in REST 3.0 by [booking.waitlist.externaldata.set](../external-data/booking-waitlist-externaldata-set-rest-v3.md) and [booking.waitlist.externaldata.unset](../external-data/booking-waitlist-externaldata-unset-rest-v3.md)
- clients are changed by the [booking.v1.waitlist.client.set](../client/booking-v1-waitlist-client-set.md) and [booking.v1.waitlist.client.unset](../client/booking-v1-waitlist-client-unset.md) methods, and in REST 3.0 by [booking.waitlist.client.set](../client/booking-waitlist-client-set-rest-v3.md) and [booking.waitlist.client.unset](../client/booking-waitlist-client-unset-rest-v3.md)

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONBOOKINGWAITLISTITEMUPDATE",
    "event_handler_id": "11",
    "data": {
        "ID": "1"
    },
    "ts": "1751285442",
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

In this case — `ONBOOKINGWAITLISTITEMUPDATE` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Identifier of the event handler ||
|| **data**
[`object`](../../../data-types.md) | Object containing information about the updated record in the waitlist.

Contains a single key `ID` ||
|| **data.ID**
[`integer`](../../../data-types.md) | Identifier of the updated record in the waitlist. In the POST request example, it is passed as a string ||
|| **ts**
[`timestamp`](../../../data-types.md) | Date and time of the event sent from the [event queue](../../../events/index.md) ||
|| **auth**
[`object`](../../../data-types.md) | Object containing authorization parameters and information about the Bitrix24 account where the event occurred [(detailed description)](#auth) ||
|#

The event passes only the record `ID`, with no field values and no list of changes. To find out what changed, retrieve the current data and compare it with your own copy:

- retrieve the record using the [booking.v1.waitlist.get](../booking-v1-waitlist-get.md) method: pass the `ID` in the `id` parameter
- retrieve its links using the [booking.v1.waitlist.externalData.list](../external-data/booking-v1-waitlist-externaldata-list.md) method: pass the `ID` in the `waitListId` parameter
- retrieve its clients using the [booking.v1.waitlist.client.list](../client/booking-v1-waitlist-client-list.md) method: pass the `ID` in the `waitListId` parameter

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-booking-waitlistitem-add.md)
- [{#T}](./on-booking-waitlistitem-delete.md)
- [{#T}](../booking-v1-waitlist-get.md)
