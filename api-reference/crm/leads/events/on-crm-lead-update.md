# Event onCrmLeadUpdate

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can subscribe: any user. Administrator permissions are required for offline events

The `ONCRMLEADUPDATE` event will trigger when a lead is updated manually, via the [crm.lead.update](../crm-lead-update.md) and [crm.item.update](../../universal/crm-item-update.md) methods with `entityTypeId: 1`, or via the REST 3.0 method [crm.lead.update](../../rest-v3/items/crm-entity-update-rest-v3.md). A stage change, a change to custom field values, and a lead conversion that moves the lead to a successful stage also trigger `ONCRMLEADUPDATE`.

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../../settings/app-installation/installation-finish.md).

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONCRMLEADUPDATE",
    "event_handler_id": "709",
    "data": {
        "FIELDS": {
            "ID": "1000983"
        }
    },
    "ts": "1742807189",
    "auth": {
        "access_token": "s6p6eclrvim6da22ft9ch94ekreb52lv",
        "expires_in": "3600",
        "scope": "crm",
        "domain": "some-domain.bitrix24.com",
        "server_endpoint": "https://oauth.bitrix.info/rest/",
        "status": "L",
        "client_endpoint": "https://some-domain.bitrix24.com/rest/",
        "member_id": "a223c6b3710f85df22e9377d6c4f7553",
        "application_token": "51856fefc120afa4b628cc82d3935cce"
    }
}
```

#|
|| **parameter**
`type` | **Description** ||
|| **event**
[`string`](../../../data-types.md) | Symbolic code of the event.

In this case — `ONCRMLEADUPDATE` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Identifier of the event handler ||
|| **data**
[`object`](../../../data-types.md) | Object containing information about the updated lead.

Contains a single key `FIELDS` ||
|| **data.FIELDS**
[`object`](../../../data-types.md) | Object containing the identifier of the updated lead.

The structure is described [below](#fields) ||
|| **ts**
[`timestamp`](../../../data-types.md) | Date and time of the event sent from the [event queue](../../../events/index.md) ||
|| **auth**
[`object`](../../../data-types.md) | Object containing authorization parameters and information about the Bitrix24 account where the event occurred.

The structure is described [below](#auth) ||
|#

### Parameter FIELDS {#fields}

#|
|| **parameter**
`type` | **Description** ||
|| **ID**
[`integer`](../../../data-types.md) | Identifier of the updated lead. In the POST request example, it is passed as a string ||
|#

The event passes only the lead `ID`, with no field values and no list of changes. To find out what changed, retrieve the lead with the [crm.lead.get](../crm-lead-get.md) or [crm.item.get](../../universal/crm-item-get.md) method with `entityTypeId: 1` and compare the data with your own copy.

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-crm-lead-add.md)
- [{#T}](./on-crm-lead-delete.md)
- [{#T}](../crm-lead-get.md)
- [{#T}](../../universal/crm-item-get.md)