# When Clicking the "Next" Button BackgroundCallCard::nextButtonClick

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement`](../../../../scopes/permissions.md) — registration of the placement, [`telephony`](../../../../scopes/permissions.md) — registration of the call that raises the card
>
> Who can subscribe: any user

The `BackgroundCallCard::nextButtonClick` event is intended for the "Next" button in the CRM call campaign card: the operator clicks it to move on to the next client in the list.

{% note warning "Event Not Delivered to the Application" %}

The event exists in the placement interface, but in the current version it does not reach the application. The "Next" button is available only in the CRM call campaign card, while the `BackgroundCallCard::*` events arrive only from the external call card shown by the [telephony.externalCall.register](../../../../telephony/telephony-external-call-register.md) method. There is no replacement.

{% endnote %}

{% note info "" %}

This is a JS interface event of the `PAGE_BACKGROUND_WORKER` placement, not a REST event: you cannot subscribe to it with a request to `/rest/`.

{% endnote %}

## What the Handler Receives

No data is passed to the event handler.

## Event Subscription Parameters

The handler is registered from the widget with the [BX24.placement.bindEvent](../../bx24-placement-bind-event.md) method.

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **event***
[`string`](../../../../data-types.md) | The name of the interface event.

For this event — `BackgroundCallCard::nextButtonClick` ||
|| **callback***
[`callable`](../../../../data-types.md) | The function Bitrix24 invokes when the event occurs. No arguments are passed to the handler ||
|#

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.bindEvent('BackgroundCallCard::nextButtonClick', function () {
                // handler code
            });
        });
    });
    ```

- JS (TS)

    ```ts
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide)
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    await $b24.placement.bindEvent('BackgroundCallCard::nextButtonClick', () => {
      // handler code
    })
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        await $b24.placement.bindEvent('BackgroundCallCard::nextButtonClick', () => {
          // handler code
        })
      })
    </script>
    ```

{% endlist %}

## Errors

If the handler is not invoked, there is no error in the code: in the current version, the event arrives neither in a call campaign nor during an external call. The event name is still included in the list returned by [BX24.placement.getInterface](../../bx24-placement-get-interface.md).

## Continue Learning

- [{#T}](../../bx24-placement-bind-event.md)
- [{#T}](./index.md)
- [{#T}](./skip-button-click.md)
- [{#T}](../card.md)
- [{#T}](../index.md)
