# Event on Deleting a Recurring Deal Template onCrmDealRecurringDelete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can subscribe: any user

The event `ONCRMDEALRECURRINGDELETE` will trigger when the recurrence settings of a recurring deal are deleted.

The settings are deleted together with the template deal when it is deleted manually, via the method [crm.deal.delete](../../crm-deal-delete.md) or [crm.item.delete](../../../universal/crm-item-delete.md). The [onCrmDealDelete](../../events/on-crm-deal-delete.md) event arrives right after `onCrmDealRecurringDelete`.

The [crm.deal.recurring.delete](../crm-deal-recurring-delete.md) method deletes the settings only if the template deal no longer exists. In this case, the event arrives as well.

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../../../settings/app-installation/installation-finish.md)

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONCRMDEALRECURRINGDELETE",
    "event_handler_id": "681",
    "data": {
        "FIELDS": {
            "ID": "11"
        }
    },
    "ts": "1741092153",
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
[`string`](../../../../data-types.md) | Symbolic code of the event.

In this case — `ONCRMDEALRECURRINGDELETE` ||
|| **event_handler_id**
[`integer`](../../../../data-types.md) | Identifier of the event handler ||
|| **data**
[`object`](../../../../data-types.md) | Object containing information about the deleted recurrence settings.

Contains a single key `FIELDS` ||
|| **data.FIELDS**
[`object`](../../../../data-types.md) | Object with the identifier of the deleted recurrence settings.

The structure is described [below](#fields) ||
|| **ts**
[`timestamp`](../../../../data-types.md) | Date and time of the event sent from the [event queue](../../../../events/index.md) ||
|| **auth**
[`object`](../../../../data-types.md) | Object containing authorization parameters and information about the account where the event occurred.

The structure is described [below](#auth) ||
|#

### Parameter FIELDS {#fields}

#|
|| **parameter**
`type` | **Description** ||
|| **ID**
[`integer`](../../../../data-types.md) | Identifier of the deleted recurrence settings. This is the same `ID` that arrived in the [onCrmDealRecurringAdd](./on-crm-deal-recurring-add.md), [onCrmDealRecurringUpdate](./on-crm-deal-recurring-update.md), and [onCrmDealRecurringExpose](./on-crm-deal-recurring-expose.md) events.

The settings no longer exist, so [crm.deal.recurring.get](../crm-deal-recurring-get.md) with this `ID` returns the `Recurring deal is not found` error ||
|#

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../../../events/index.md)
- [{#T}](../../../../events/event-bind.md)
- [{#T}](./on-crm-deal-recurring-add.md)
- [{#T}](./on-crm-deal-recurring-update.md)
- [{#T}](./on-crm-deal-recurring-expose.md)
