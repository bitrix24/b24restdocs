# Event When Creating a Deal from a Recurring Deal Template onCrmDealRecurringExpose

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can subscribe: any user

The event `ONCRMDEALRECURRINGEXPOSE` will trigger when a deal is created from a recurring deal template, on schedule or via the method [crm.deal.recurring.expose](../crm-deal-recurring-expose.md).

A deal is created from the template as a regular deal. The events arrive in the following order:

1. [onCrmDealAdd](../../events/on-crm-deal-add.md) with the `ID` of the new deal
2. `onCrmDealRecurringExpose`
3. [onCrmDealRecurringUpdate](./on-crm-deal-recurring-update.md) — Bitrix24 writes the repeat counter and the last run date to the settings

To avoid processing a new deal twice, match `DEAL_ID` from this event against `ID` from `onCrmDealAdd`.

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONCRMDEALRECURRINGEXPOSE",
    "event_handler_id": "683",
    "data": {
        "FIELDS": {
            "ID": "9",
            "RECURRING_DEAL_ID": "6791",
            "DEAL_ID": "6799"
        }
    },
    "ts": "1741092489",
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
|| **Parameter**
`type` | **Description** ||
|| **event**
[`string`](../../../../data-types.md) | Symbolic code of the event.

In this case — `ONCRMDEALRECURRINGEXPOSE` ||
|| **event_handler_id**
[`integer`](../../../../data-types.md) | Identifier of the event handler ||
|| **data**
[`object`](../../../../data-types.md) | Object containing information about the deal created from the template and the recurrence settings.

Contains a single key `FIELDS` ||
|| **data.FIELDS**
[`object`](../../../../data-types.md) | Object with the identifiers of the recurrence settings, the template deal, and the created deal.

The structure is described [below](#fields) ||
|| **ts**
[`timestamp`](../../../../data-types.md) | Date and time of the event sent from the [event queue](../../../../events/index.md) ||
|| **auth**
[`object`](../../../../data-types.md) | Object containing authorization parameters and information about the account where the event occurred.

The structure is described [below](#auth) ||
|#

### Parameter FIELDS {#fields}

#|
|| **Parameter**
`type` | **Description** ||
|| **ID**
[`integer`](../../../../data-types.md) | Identifier of the recurrence settings. Pass it to the `id` parameter of [crm.deal.recurring.get](../crm-deal-recurring-get.md) to retrieve the settings ||
|| **RECURRING_DEAL_ID**
[`integer`](../../../../data-types.md) | Identifier of the template deal whose field values are copied. Matches the `DEAL_ID` field in the [crm.deal.recurring.get](../crm-deal-recurring-get.md) response. Fields of the template deal are returned by [crm.deal.get](../../crm-deal-get.md) ||
|| **DEAL_ID**
[`integer`](../../../../data-types.md) | Identifier of the deal created from the template. Fields of the deal are returned by [crm.deal.get](../../crm-deal-get.md) ||
|#

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../../../events/index.md)
- [{#T}](../../../../events/event-bind.md)
- [{#T}](./on-crm-deal-recurring-add.md)
- [{#T}](./on-crm-deal-recurring-update.md)
- [{#T}](./on-crm-deal-recurring-delete.md)
