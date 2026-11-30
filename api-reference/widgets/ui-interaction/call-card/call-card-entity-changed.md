# Client Change Event CallCard::EntityChanged

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement`](../../../scopes/permissions.md) — registration of the placement, [`telephony`](../../../scopes/permissions.md) — access to the call card placement
>
> Who can subscribe: any user

The `CallCard::EntityChanged` event occurs when the call card starts loading or refreshing the client data from the CRM. This happens in four cases:

- the call card opened
- the card refreshed the client data. The object type and identifier may stay the same
- a CRM item was created or bound from the card — a lead, a contact, or a company
- in call campaign mode, the operator moved on to the next client

{% note info "" %}

The event operates within the application context in the `CALL_CARD` placement. This is a JS interface event, not a REST event: you cannot subscribe to it with a request to `/rest/`.

{% endnote %}

## What the Handler Receives

Data is passed to the callback function passed to [BX24.placement.bindEvent](../bx24-placement-bind-event.md) {.b24-info}

```js
callback({
    "PHONE_NUMBER": "+19001234567",
    "CRM_ENTITY_TYPE": "CONTACT",
    "CRM_ENTITY_ID": 123
});
```

## Event Handler Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Parameter**
`type` | **Description** ||
|| **PHONE_NUMBER***
[`string`](../../../data-types.md) | The client's phone number.

Possible values:

- the client's number — the usual case
- `hidden` — the client's number did not arrive, for example the client hid it
- `unknown` — in call campaign mode, the selected client has no phone number at all ||
|| **CRM_ENTITY_TYPE***
[`string`](../../../data-types.md) | The type of the CRM object linked to the call.

For a regular call, one of the following values arrives:

- `LEAD` — lead
- `CONTACT` — contact
- `COMPANY` — company
- an empty string — the call is not linked to the CRM

In a call campaign based on deals, estimates, or invoices, the type of the call campaign item itself may arrive, for example `DEAL`, if the item has no client ||
|| **CRM_ENTITY_ID***
[`integer`](../../../data-types.md) | The identifier of the CRM object linked to the call.

`0` if the call is not linked to the CRM ||
|#

## Event Subscription Parameters

The handler is registered from the widget with the [BX24.placement.bindEvent](../bx24-placement-bind-event.md) method.

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **event***
[`string`](../../../data-types.md) | The name of the interface event.

For this event — `CallCard::EntityChanged` ||
|| **callback***
[`callable`](../../../data-types.md) | The function Bitrix24 invokes when the event occurs. The handler arguments are described above ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.bindEvent('CallCard::EntityChanged', function (eventData) {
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

    await $b24.placement.bindEvent('CallCard::EntityChanged', (eventData: { PHONE_NUMBER: string; CRM_ENTITY_TYPE: string; CRM_ENTITY_ID: number }) => {
      console.log(eventData.CRM_ENTITY_ID)
    })
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        await $b24.placement.bindEvent('CallCard::EntityChanged', (eventData) => {
          console.log(eventData)
        })
      })
    </script>
    ```

{% endlist %}

## Errors

Check the following conditions.

- The widget is open in the `CALL_CARD` placement. In other placements, the `CallCard::*` events are not registered, and the subscription silently fails
- The event name is passed without typos and with the correct capitalization. The list of events available in the current placement is returned by [BX24.placement.getInterface](../bx24-placement-get-interface.md)

## Continue Learning

- [{#T}](./index.md)
- [{#T}](../bx24-placement-bind-event.md)
- [{#T}](./get-status.md)
- [{#T}](./disable-auto-close.md)
- [{#T}](./enable-auto-close.md)
- [{#T}](./call-card-before-close.md)
- [{#T}](./call-card-call-state-changed.md)
- [{#T}](../../telephony/call-card.md)
