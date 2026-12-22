# Event onLeadDelete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can subscribe: any user. Administrator permissions are required for offline events

The `ONCRMLEADDELETE` event is triggered when a lead is deleted manually, via the [crm.lead.delete](../crm-lead-delete.md) and [crm.item.delete](../../universal/crm-item-delete.md) methods with `entityTypeId: 1`, or via the REST 3.0 method [crm.lead.delete](../../rest-v3/items/crm-entity-delete-rest-v3.md). Moving a lead to the Recycle Bin also triggers `ONCRMLEADDELETE`; permanently deleting a lead from the Recycle Bin does not trigger the event.

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../../settings/app-installation/installation-finish.md).

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONCRMLEADDELETE",
    "event_handler_id": "711",
    "data": {
        "FIELDS": {
            "ID": "1000983"
        }
    },
    "ts": "1742807199",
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

In this case — `ONCRMLEADDELETE` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Identifier of the event handler ||
|| **data**
[`object`](../../../data-types.md) | Object containing information about the deleted lead.

Contains a single key `FIELDS` ||
|| **data.FIELDS**
[`object`](../../../data-types.md) | Object containing the identifier of the deleted lead.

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
[`integer`](../../../data-types.md) | Identifier of the deleted lead. In the POST request example, it is passed as a string ||
|#

The event passes only the lead `ID`. By the time the event is processed, the lead has already been deleted: the [crm.lead.get](../crm-lead-get.md) method returns the `Not found` error, and the [crm.item.get](../../universal/crm-item-get.md) method with `entityTypeId: 1` returns the `NOT_FOUND` error. Retain the lead data you need in advance, for example when processing [onCrmLeadAdd](./on-crm-lead-add.md) and [onCrmLeadUpdate](./on-crm-lead-update.md).

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./index.md)
- [{#T}](./on-crm-lead-add.md)
- [{#T}](./on-crm-lead-update.md)
- [{#T}](../crm-lead-get.md)
- [{#T}](../../universal/crm-item-get.md)