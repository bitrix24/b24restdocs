# Event onCrmAddressRegister

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can subscribe: any user

The `onCrmAddressRegister` event is triggered when an address is added or updated manually or by the [crm.address.add](../addresses/crm-address-add.md) and [crm.address.update](../addresses/crm-address-update.md) methods. The handler receives the composite address key without the address fields. To retrieve the address, replace the `TYPE_ID` and `ENTITY_TYPE_ID` codes with numbers and pass the key in the filter of the [crm.address.list](../addresses/crm-address-list.md) method. The event does not indicate whether the address was added or updated.

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONCRMADDRESSREGISTER",
    "event_handler_id": "691",
    "data": {
        "FIELDS": {
            "TYPE_ID": "PRIMARY",
            "ENTITY_TYPE_ID": "REQUISITE",
            "ENTITY_ID": 1,
            "ANCHOR_ID": 17192,
            "ANCHOR_TYPE_ID": "CONTACT"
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

In this case — `ONCRMADDRESSREGISTER`. The event name arrives in uppercase, even if it was passed as `onCrmAddressRegister` when subscribing ||
|| **event_handler_id***
[`integer`](../../../data-types.md) | Identifier of the event handler ||
|| **data***
[`object`](../../../data-types.md) | An object containing the registered address data.

Contains a single key `FIELDS` ||
|| **data.FIELDS***
[`object`](../../../data-types.md) | An object containing the registered address fields.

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
|| **TYPE_ID***
[`string`](../../../data-types.md) | Address type as a symbolic code, for example `PRIMARY`.

The [crm.address.*](../addresses/index.md) methods accept the address type as a number. Mapping of codes to numbers:
- `PRIMARY` — `1`
- `SECONDARY` — `2`
- `THIRD` — `3`
- `HOME` — `4`
- `WORK` — `5`
- `REGISTERED` — `6`
- `CUSTOM` — `7`
- `POST` — `8`
- `BENEFICIARY` — `9`
- `BANK` — `10`
- `DELIVERY` — `11`
- `BILLING` — `12`

Type names by numeric identifiers are returned by the [crm.enum.addresstype](../../auxiliary/enum/crm-enum-address-type.md) method
||
|| **ENTITY_TYPE_ID***
[`string`](../../../data-types.md) | Parent object type as a symbolic code, for example `REQUISITE` for a requisite or `LEAD` for a lead.

To get the numeric type identifier required by the [crm.address.*](../addresses/index.md) methods, find the code in the `SYMBOL_CODE` field of the [crm.enum.ownertype](../../auxiliary/enum/crm-enum-owner-type.md) response: `REQUISITE` — `8`, `LEAD` — `1`.

Addresses are linked to requisites or leads, and requisites are linked to companies or contacts. On some older accounts, support enabled the legacy mode where an address is linked directly to a contact or company: there the `CONTACT` and `COMPANY` codes arrive
||
|| **ENTITY_ID***
[`integer`](../../../data-types.md) | Identifier of the parent object ||
|| **ANCHOR_ID***
[`integer`](../../../data-types.md) | Identifier of the main parent object.

This field is for internal use. The value is automatically filled when adding an address.

This field contains the identifier of the parent object of the requisite (company or contact) if the address is linked to the requisite. If the address is linked to a lead, then this value will be the lead identifier
||
|| **ANCHOR_TYPE_ID***
[`string`](../../../data-types.md) | Type of the main parent object as a symbolic code: `CONTACT`, `COMPANY`, or `LEAD`.

This field is for internal use. The value is automatically filled when adding an address.

You can find the numeric type identifier by the code in the `SYMBOL_CODE` field of the [crm.enum.ownertype](../../auxiliary/enum/crm-enum-owner-type.md) response.

For a requisite address, this is the type of the requisite owner — `COMPANY` or `CONTACT`. For a lead address — `LEAD`
||
|#

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../../events/index.md)
- [{#T}](../../../events/event-bind.md)
- [{#T}](./on-crm-address-unregister.md)
- [{#T}](./on-crm-requisite-add.md)
- [{#T}](./on-crm-requisite-update.md)
- [{#T}](./on-crm-requisite-delete.md)
- [{#T}](./on-crm-requisite-user-field-add.md)
- [{#T}](./on-crm-requisite-user-field-set-enum-values.md)
- [{#T}](./on-crm-requisite-user-field-update.md)
- [{#T}](./on-crm-requisite-user-field-delete.md)
- [{#T}](./on-crm-bank-detail-add.md)
- [{#T}](./on-crm-bank-detail-update.md)
- [{#T}](./on-crm-bank-detail-delete.md)
