# Event for Updating a Custom Type CRM Object onCrmDynamicItemUpdate

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can subscribe: any user

The `onCrmDynamicItemUpdate` event is triggered when an item of any [custom object type](../user-defined-object-types/index.md) in the CRM is changed. When you subscribe through `event.bind`, the event name is converted to uppercase, so the `event` field in the notification contains `ONCRMDYNAMICITEMUPDATE`.

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

Event for changing an item with `id = 24` that belongs to a smart process with `entityTypeId = 1220`:

```json
{
    "event": "ONCRMDYNAMICITEMUPDATE",
    "event_handler_id": "5",
    "data": {
        "FIELDS": {
            "ID": "24",
            "ENTITY_TYPE_ID": "1220"
        }
    },
    "ts": "1723538517",
    "auth": {
        "access_token": "s6p6eclrvim6da22ft9ch94ekreb52lv",
        "expires_in": "3600",
        "scope": "crm",
        "domain": "some-domain.bitrix24.com",
        "server_endpoint": "https://oauth.bitrix.info/rest/",
        "status": "F",
        "client_endpoint": "https://some-domain.bitrix24.com/rest/",
        "member_id": "a223c6b3710f85df22e9377d6c4f7553",
        "refresh_token": "4s386p3q0tr8dy89xvmt96234v3dljg8",
        "application_token": "51856fefc120afa4b628cc82d3935cce"
    }
}
```

#|
|| **parameter**
`type` | **Description** ||
|| **event**
[`string`](../../../data-types.md) | Symbolic code of the event.

In this case — `ONCRMDYNAMICITEMUPDATE` ||
|| **event_handler_id**
[`integer`](../../../data-types.md) | Identifier of the event handler ||
|| **data**
[`object`](../../../data-types.md) | Object containing information about the modified custom type CRM object.

Contains a single key `FIELDS` ||
|| **data.FIELDS**
[`object`](../../../data-types.md) | An object containing information about the fields of a modified CRM custom type object.

The structure is described [below](#fields) ||
|| **ts**
[`timestamp`](../../../data-types.md) | Date and time of the event sent from the [event queue](../../../events/index.md) ||
|| **auth**
[`object`](../../../data-types.md) | Object containing authorization parameters and information about the account where the event occurred.

The structure is described [below](#auth) ||
|#

### Parameter FIELDS {#fields}

#|
|| **parameter**
`type` | **Description** ||
|| **ID**
[`integer`](../../../data-types.md) | Identifier of the modified custom type CRM object ||
|| **ENTITY_TYPE_ID**
[`integer`](../../../data-types.md) | Identifier of the custom CRM type ||
|#

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../../_includes/auth-params-in-events.md) %}

{% note warning "System Object Type Events" %}

Although [universal CRM methods](../index.md) allow adding and modifying objects of standard types such as deals, leads, contacts, companies, and estimates, the event `onCrmDynamicItemUpdate` will not trigger when modifying the listed objects.

To track changes to deals, leads, and so on, use specific events:

- [{#T}](../../deals/events/on-crm-deal-update.md)
- [{#T}](../../leads/events/on-crm-lead-update.md)
- [{#T}](../../contacts/events/on-crm-contact-update.md)
- [{#T}](../../companies/events/on-crm-company-update.md)
- [{#T}](../../quote/events/on-crm-quote-update.md)

The event is also triggered when [new invoices](../invoice.md) are modified.

{% endnote %}

## Continue Learning

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](index.md)
- [{#T}](on-crm-dynamic-item-add.md)
- [{#T}](on-crm-dynamic-item-delete.md)
