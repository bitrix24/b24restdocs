# Start the Call Timer from the Application CallCardStartTimer

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement`](../../../scopes/permissions.md) — registration of the placement, [`telephony`](../../../scopes/permissions.md) — registration of the call that raises the card
>
> Who can execute the command: an employee to whom Bitrix24 showed the call card, if they have access to the application

The `CallCardStartTimer` command shows the timer in the call card and starts counting the conversation time. It is needed when the application itself decides when to start counting the time. By default, the timer starts automatically as soon as the card switches to the `connected` state.

The command works only with the call card of an external call, which the [telephony.externalCall.register](../../../telephony/telephony-external-call-register.md) method shows. Call the command after the [BackgroundCallCard::initialized](./events/initialized.md) event, when the card has already been created.

{% note info "" %}

The command operates within the application context in the `PAGE_BACKGROUND_WORKER` placement. This is a JS interface command, not a REST method: it cannot be invoked with a request to `/rest/`.

{% endnote %}

## How the Timer Works

- The timer is already running — the command changes nothing
- The timer was stopped with the [CallCardStopTimer](./call-card-stop-timer.md) command — the command starts it again and shows the entire time since the first start, including the pause
- You need to count from zero — stop the timer and switch the card to any state other than `connected`. The timer is hidden and reset, and on the next switch to `connected`, it starts counting from zero again

To start the timer manually, disable the automatic start with the `disableAutoStartTimer` parameter of the [CallCardSetUiState](./call-card-set-ui-state.md) command:

```js
BX24.placement.call('CallCardSetUiState', {uiState: 'connected', disableAutoStartTimer: true}, function () {
    BX24.placement.call('CallCardStartTimer', {}, function (result) {
        console.log(result);
    });
});
```

## How to Call the Command

The command is invoked from the widget with the [BX24.placement.call](../bx24-placement-call.md) method. The third argument is the callback function. In the browser, it receives only an error: on success, the function is not invoked.

```js
BX24.placement.call('CallCardStartTimer', {}, function (result) {
    console.log(result);
});
```

## Command Parameters

The command takes no parameters. Pass an empty object `{}` as the second argument. It can be omitted — in BX24.js, the callback function is then passed as the second argument.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The examples show the command call itself. In an application, run it when the WebRTC client has connected the parties. By this time, the [BackgroundCallCard::initialized](./events/initialized.md) event must have already arrived.

{% endnote %}

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.call('CallCardStartTimer', {}, function (result) {
                console.log(result);
            });
        });
    });
    ```

- JS (TS)

    ```ts
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide)
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // in the browser, on success, the command sends no response — do not wait for it
    $b24.placement.call('CallCardStartTimer')
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        // in the browser, on success, the command sends no response — do not wait for it
        $b24.placement.call('CallCardStartTimer')
      })
    </script>
    ```

{% endlist %}

## Command Result

In the browser, there is no response on success, and the timer appears in the card. In b24jssdk, the promise resolves after 900 milliseconds with the value `{ isSafely: true }`. On an error, the promise resolves with the array from the [Errors](#errors) section.

In the Bitrix24 desktop application, an empty array arrives after a successful call.

```json
[]
```

## Errors {#errors}

The command error arrives in the same callback function: instead of the usual result, it receives an array with an object whose `result` equals `error`.

```json
[
    {
        "result": "error",
        "errorCode": "Call card is undefined"
    }
]
```

### errorCode Values

#|
|| **Code** | **Description** | **Value** ||
|| `Call card is undefined` | The call card is unavailable | There is no external call card. In the browser, this code arrives if the command was called:

- before the `BackgroundCallCard::initialized` event
- after the card was closed
- during a call that was not registered with the [telephony.externalCall.register](../../../telephony/telephony-external-call-register.md) method, for example, a call made by Bitrix24 itself ||
|#

If the command is invoked in another placement, the callback function will not be invoked at all: the placement interface ignores an unknown command. To check that the `CallCardStartTimer` command is available, use the [BX24.placement.getInterface](../bx24-placement-get-interface.md) method.

## Continue Learning

- [{#T}](./call-card-stop-timer.md)
- [{#T}](./call-card-set-ui-state.md)
- [{#T}](./card.md)
- [{#T}](./events/index.md)
- [{#T}](./index.md)
