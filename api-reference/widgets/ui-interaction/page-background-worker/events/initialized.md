# After the Call Card Is Created BackgroundCallCard::initialized

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement`](../../../../scopes/permissions.md) — registration of the placement, [`telephony`](../../../../scopes/permissions.md) — registration of the call that raises the card
>
> Who can subscribe: any user

The `BackgroundCallCard::initialized` event occurs after the call card is created and the initial data is passed.

After this event, the application can manage the card with commands, for example, switch its state with the [CallCardSetUiState](../call-card-set-ui-state.md) command. If the card loads CRM data, the [BackgroundCallCard::entityChanged](./entity-changed.md) event with the CRM client arrives before `initialized`. The `PHONE_NUMBER`, `CRM_ENTITY_TYPE`, and `CRM_ENTITY_ID` fields from `entityChanged` also arrive in `initialized`.

{% note info "" %}

The event operates within the application context in the `PAGE_BACKGROUND_WORKER` placement. This is a JS interface event, not a REST event: you cannot subscribe to it with a request to `/rest/`.

{% endnote %}

## What the Handler Receives

Data is passed to the callback function passed to [BX24.placement.bindEvent](../../bx24-placement-bind-event.md) {.b24-info}

```js
callback({
    "CALL_ID": "externalCall.a33fa16db5c695dbda7d8dadb66696a2.1795102259",
    "PHONE_NUMBER": "+19001234567",
    "LINE_NUMBER": "sip-line-1",
    "LINE_NAME": "Support line",
    "CRM_ENTITY_TYPE": "CONTACT",
    "CRM_ENTITY_ID": 123,
    "CRM_BINDINGS": [{"ENTITY_TYPE": "DEAL", "ENTITY_ID": 789}],
    "CALL_DIRECTION": "outgoing",
    "CALL_STATE": "idle",
    "CALL_LIST_MODE": false
});
```

## Event Handler Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Parameter**
`type` | **Description** ||
|| **CALL_ID**
[`string`](../../../../data-types.md) | The identifier of the call ||
|| **PHONE_NUMBER**
[`string`](../../../../data-types.md) | The client's number.

The key does not arrive at all if the number is not identified ||
|| **LINE_NUMBER**
[`string`](../../../../data-types.md) | The line number.

An empty string if the line number was not passed when the call was registered ||
|| **LINE_NAME**
[`string`](../../../../data-types.md) | The name of the company's phone line.

If the line has no name, its number arrives. If the line number was not passed when the call was registered, an empty string arrives ||
|| **CRM_ENTITY_TYPE**
[`string`](../../../../data-types.md) | The type of the current CRM object: `LEAD`, `CONTACT`, `COMPANY`, or `DEAL`.

An empty string if the call is not bound to the CRM ||
|| **CRM_ENTITY_ID**
[`integer`](../../../../data-types.md) | The identifier of the CRM object the call is bound to.

`0` if the call is not bound to the CRM ||
|| **CRM_ACTIVITY_ID**
[`integer`](../../../../data-types.md) | The identifier of the CRM activity created for the call.

In this event, the key does not arrive: the `BackgroundCallCard::*` events arrive only from the external call card ||
|| **CRM_BINDINGS**
[`object[]`](../../../../data-types.md) | The bindings of the call to CRM objects [(detailed description)](#crm_bindings).

An empty array if the call is not bound to the CRM ||
|| **CALL_DIRECTION**
[`string`](../../../../data-types.md) | The direction of the call.

Possible values:

- `incoming` — incoming call
- `outgoing` — outgoing call
- `callback` — callback ||
|| **CALL_STATE**
[`string`](../../../../data-types.md) | The state of the call.

Possible values:

- `idle` — no connection
- `connecting` — establishing connection
- `connected` — connection established

In this event, it is always `idle`: the state of the card interface is set by the application with the [CallCardSetUiState](../call-card-set-ui-state.md) command ||
|| **CALL_LIST_MODE**
[`boolean`](../../../../data-types.md) | Indicator of the call campaign mode.

In this event, it is always `false`. The call campaign card is not an external one: the `BackgroundCallCard::*` events do not arrive from it ||
|#

### CRM_BINDINGS Parameter {#crm_bindings}

#|
|| **Name**
`type` | **Description** ||
|| **ENTITY_TYPE**
[`string`](../../../../data-types.md) | The type of the CRM object ||
|| **ENTITY_ID**
[`integer`](../../../../data-types.md) | The identifier of the CRM object ||
|#

## Event Subscription Parameters

The handler is registered from the widget with the [BX24.placement.bindEvent](../../bx24-placement-bind-event.md) method.

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **event***
[`string`](../../../../data-types.md) | The name of the interface event.

For this event — `BackgroundCallCard::initialized` ||
|| **callback***
[`callable`](../../../../data-types.md) | The function Bitrix24 invokes when the event occurs. The handler arguments are described above ||
|#

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.bindEvent('BackgroundCallCard::initialized', function (eventData) {
                console.log(eventData);
            });
        });
    });
    ```

- JS (TS)

    ```ts
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide)
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type CallCardData = {
      CALL_ID: string
      PHONE_NUMBER?: string
      LINE_NUMBER: string
      LINE_NAME: string
      CRM_ENTITY_TYPE: string
      CRM_ENTITY_ID: number
      CRM_BINDINGS: Array<{ ENTITY_TYPE: string; ENTITY_ID: number }>
      CALL_DIRECTION: string
      CALL_STATE: string
      CALL_LIST_MODE: boolean
    }

    await $b24.placement.bindEvent('BackgroundCallCard::initialized', (eventData: CallCardData) => {
      console.log(eventData.CALL_ID)
    })
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        await $b24.placement.bindEvent('BackgroundCallCard::initialized', (eventData) => {
          console.log(eventData)
        })
      })
    </script>
    ```

{% endlist %}

## Errors

Check the following conditions.

- The widget is open in the `PAGE_BACKGROUND_WORKER` placement. In other placements, the `BackgroundCallCard::*` events are not registered, and the subscription silently fails
- The event name is passed without typos and with the correct capitalization. The list of events available in the current placement is returned by [BX24.placement.getInterface](../../bx24-placement-get-interface.md)
- The call was raised by the application with the [telephony.externalCall.register](../../../../telephony/telephony-external-call-register.md) method. For calls made by Bitrix24 itself, the `BackgroundCallCard::*` events are not emitted at all

## Continue Learning

- [{#T}](../../bx24-placement-bind-event.md)
- [{#T}](./entity-changed.md)
- [{#T}](../call-card-set-ui-state.md)
- [{#T}](./index.md)
- [{#T}](../card.md)
- [{#T}](../index.md)
