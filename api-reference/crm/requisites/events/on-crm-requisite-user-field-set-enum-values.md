# Event on Changing the Set of Values for a Custom List-type Field onCrmRequisiteUserFieldSetEnumValues

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can subscribe: any user

The event `onCrmRequisiteUserFieldSetEnumValues` is triggered when the set of values of a list-type custom field of a requisite changes: an option is added, renamed, or deleted. This happens manually or when the `LIST` parameter is passed to the [crm.requisite.userfield.update](../user-fields/crm-requisite-userfield-update.md) method. The new set of values is returned by the [crm.requisite.userfield.get](../user-fields/crm-requisite-userfield-get.md) method in the `LIST` field.

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONCRMREQUISITEUSERFIELDSETENUMVALUES",
    "event_handler_id": "691",
    "data": {
        "FIELDS": {
            "ID": 5157,
            "ENTITY_ID": "CRM_REQUISITE",
            "FIELD_NAME": "UF_CRM_1698325419"
        }
    },
    "ts": "1466439714",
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

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **parameter**
`type` | **Description** ||
|| **event***
[`string`](../../../data-types.md) | Symbolic code of the event.

In this case — `ONCRMREQUISITEUSERFIELDSETENUMVALUES`. The event name arrives in uppercase, even if it was passed as `onCrmRequisiteUserFieldSetEnumValues` when subscribing ||
|| **event_handler_id***
[`integer`](../../../data-types.md) | Identifier of the event handler ||
|| **data***
[`object`](../../../data-types.md) | An object containing the data of the custom field of the payment detail for which the set of values was changed.

Contains a single key `FIELDS` ||
|| **data.FIELDS***
[`object`](../../../data-types.md) | An object containing the fields of the custom field of the payment detail for which the set of values was changed.

The structure is described [below](#fields) ||
|| **ts***
[`timestamp`](../../../data-types.md) | Date and time of the event sent from the [event queue](../../../events/index.md) ||
|| **auth***
[`object`](../../../data-types.md) | Object containing authorization parameters and information about the account where the event occurred.

The structure is described [below](#auth) ||
|#

### Parameter FIELDS {#fields}

#|
|| **parameter**
`type` | **Description** ||
|| **ID***
[`integer`](../../../data-types.md) | Identifier of the field whose set of values was changed, for example `5157`. Pass it in the `id` parameter of the [crm.requisite.userfield.get](../user-fields/crm-requisite-userfield-get.md) method to retrieve the new set of values ||
|| **ENTITY_ID***
[`string`](../../../data-types.md) | Symbolic identifier of the object the field belongs to. For requisites, it is always `CRM_REQUISITE` ||
|| **FIELD_NAME***
[`string`](../../../data-types.md) | Code of the field whose set of values was changed, for example `UF_CRM_1698325419` ||
|#

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./on-crm-address-register.md)
- [{#T}](./on-crm-address-unregister.md)
- [{#T}](./on-crm-requisite-add.md)
- [{#T}](./on-crm-requisite-update.md)
- [{#T}](./on-crm-requisite-delete.md)
- [{#T}](./on-crm-requisite-user-field-add.md)
- [{#T}](./on-crm-requisite-user-field-update.md)
- [{#T}](./on-crm-requisite-user-field-delete.md)
- [{#T}](./on-crm-bank-detail-add.md)
- [{#T}](./on-crm-bank-detail-update.md)
- [{#T}](./on-crm-bank-detail-delete.md)