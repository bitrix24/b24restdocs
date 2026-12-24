# Event onSonetGroupDelete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sonet_group`](../../scopes/permissions.md)
>
> Who can subscribe: any user

The `ONSONETGROUPDELETE` event is triggered when a workgroup or project is deleted in the interface or by the method [sonet_group.delete](../sonet-group-delete.md).

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONSONETGROUPDELETE",
    "event_handler_id": "655",
    "data": {
        "FIELDS": {
            "ID": "6675"
        }
    },
    "ts": "1736424182",
    "auth": {
        "access_token": "s6p6eclrvim6da22ft9ch94ekreb52lv",
        "expires_in": "3600",
        "scope": "sonet_group",
        "domain": "some-domain.bitrix24.com",
        "server_endpoint": "https://oauth.bitrix.info/rest/",
        "status": "L",
        "client_endpoint": "https://some-domain.bitrix24.com/rest/",
        "member_id": "a223c6b3710f85df22e9377d6c4f7553",
        "refresh_token": "4s386p3q0tr8dy89xvmt96234v3dljg8",
        "application_token": "51856fefc120afa4b628cc82d3935cce"
    }
}
```

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **parameter**
`type` | **Description** ||
|| **event***
[`string`](../../data-types.md) | Symbolic code of the event.

In this case — `ONSONETGROUPDELETE` ||
|| **event_handler_id***
[`integer`](../../data-types.md) | Identifier of the event handler ||
|| **data***
[`object`](../../data-types.md) | Object containing information about the deleted workgroup.

Contains a single key `FIELDS` ||
|| **data.FIELDS***
[`object`](../../data-types.md) | Object containing information about the fields of the deleted group.

The structure is described [below](#fields) ||
|| **ts***
[`timestamp`](../../data-types.md) | Date and time of the event sent from the [event queue](../../events/index.md) ||
|| **auth***
[`object`](../../data-types.md) | Object containing authorization parameters and information about the account where the event occurred.

The structure is described [below](#auth) ||
|#

### Parameter FIELDS {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **parameter**
`type` | **Description** ||
|| **ID***
[`integer`](../../data-types.md) | Identifier of the deleted workgroup, for example `6675`. In the POST request, it is passed as a string.

By the time the event is received, the group data is already deleted, and the [socialnetwork.api.workgroup.get](../socialnetwork-api-workgroup-get.md) method does not return it. Retain the data you need in advance, for example on the [onSonetGroupAdd](./on-sonet-group-add.md) and [onSonetGroupUpdate](./on-sonet-group-update.md) events ||
|#

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../events/index.md)
- [{#T}](../../events/event-bind.md)
- [{#T}](./on-sonet-group-add.md)
- [{#T}](./on-sonet-group-update.md)
