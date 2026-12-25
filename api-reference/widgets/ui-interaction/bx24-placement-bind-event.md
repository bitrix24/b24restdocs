# Set Up an Event Handler for the Interface BX24.placement.bindEvent

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `BX24.placement.bindEvent` sets an event handler for the interface. The event must be registered by the current placement, otherwise the subscription will not work.

```js
BX24.placement.bindEvent(event, callback);
```

## When to Use

A subscription is needed when the widget has to respond immediately to what happens in the interface:

- the call state has changed in the call card — the widget refreshes its data
- the operator clicked the "Hang Up" button — the telephony application ends the conversation in its own WebRTC client
- the user switched to another period in the calendar — the widget loads the events for that period

These are interface events, not [REST events](../../events/index.md). The handler runs in the browser and works while the widget is open. If the application has to learn about changes even without an open widget, for example about a new deal, subscribe it to a REST event with the [event.bind](../../events/event-bind.md) method.

## Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **event***
[`string`](../../data-types.md) | The name of the event to which the handler subscribes ||
|| **callback***
[`callable`](../../data-types.md) | Callback function. It receives the event data as the first argument.

The data type depends on the event: object, string, or boolean value. If the event has no data, an empty array arrives in BX24.js ||
|#

Subscribe to each event separately and only once — when the widget loads. You cannot unsubscribe from an event, and calling the method again with the same name adds a second handler. The widget does not receive events that arrived before the subscription.

## Available Events {#events}

The set of events is defined by the placement where the widget is open.

#|
|| **Placement** | **Events** ||
|| [`CALL_CARD`](./call-card/index.md) | `CallCard::EntityChanged`, `CallCard::BeforeClose`, `CallCard::CallStateChanged` ||
|| [`PAGE_BACKGROUND_WORKER`](./page-background-worker/events/index.md) | 16 `BackgroundCallCard::*` events — from `initialized` to the operator's button clicks ||
|| [`CALENDAR_GRIDVIEW`](../../calendar/calendar-grid-view.md) | `Calendar.customView:refreshEntries`, `Calendar.customView:decreaseViewRangeDate`, `Calendar.customView:increaseViewRangeDate`, `Calendar.customView:adjustToDate` ||
|| [`CRM_DETAIL_SEARCH`](../crm/detail-search.md), [`CRM_REQUISITE_AUTOCOMPLETE`](../crm/requisites-autocomplete/requisite-autocomplete.md) | `onCrmEntityIsNeedToCreate` — the user selected an option offered by the application ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

The example subscribes a widget opened in the `CALL_CARD` call card to call state changes.

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.bindEvent('CallCard::CallStateChanged', function (callState) {
                console.log(callState);
            });
        });
    });
    ```

- JS (TS)

    ```ts
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide)
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    await $b24.placement.bindEvent('CallCard::CallStateChanged', (callState: string) => {
      console.log(callState)
    })
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        await $b24.placement.bindEvent('CallCard::CallStateChanged', (callState) => {
          console.log(callState)
        })
      })
    </script>
    ```

{% endlist %}

A background widget in `PAGE_BACKGROUND_WORKER` subscribes in the same way, only to its own `BackgroundCallCard::*` events:

```js
BX24.placement.bindEvent('BackgroundCallCard::initialized', function (eventData) {
    console.log(eventData);
});
```

## Result

In BX24.js, the method returns nothing, and data arrives in `callback` every time the event occurs.

In b24jssdk, the method returns a promise. If an event arrives within the first 900 milliseconds after the subscription, the promise resolves with its data, and subsequent events arrive in `callback`.

The [CallCard::CallStateChanged](./call-card/call-card-call-state-changed.md) event passes a string — the call state:

```json
"connected"
```

The [BackgroundCallCard::initialized](./page-background-worker/events/initialized.md) event passes an object with the call data. A shortened example:

```json
{
    "CALL_ID": "externalCall.a33fa16db5c695dbda7d8dadb66696a2.1795102259",
    "PHONE_NUMBER": "+19001234567",
    "CRM_ENTITY_TYPE": "CONTACT",
    "CRM_ENTITY_ID": 123,
    "CALL_DIRECTION": "outgoing",
    "CALL_STATE": "idle"
}
```

The full contents of the data are described on the page of the specific event.

A handler cannot return a value back to Bitrix24: events are one-way, and the application reacts with a separate command call or REST method call.

## Errors

Bitrix24 silently ignores a subscription to an unregistered event, and no error arrives.

Check two conditions:

- the widget is open in the placement where the event is registered. The current placement is returned by [BX24.placement.info](bx24-placement-info.md)
- the event name is passed without typos and with the correct capitalization. The list of available events is returned by [BX24.placement.getInterface](bx24-placement-get-interface.md)

## Continue Learning

- [{#T}](bx24-placement-info.md)
- [{#T}](bx24-placement-get-interface.md)
- [{#T}](bx24-placement-call.md)
- [{#T}](index.md)
