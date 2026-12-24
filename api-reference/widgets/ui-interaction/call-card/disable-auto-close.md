# Disable Auto-Close disableAutoClose

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement`](../../../scopes/permissions.md) — registration of the placement, [`telephony`](../../../scopes/permissions.md) — access to the call card placement
>
> Who can execute the command: any user

The `disableAutoClose` command prevents the call card from closing right after the conversation.

You can use the command to:

- give the operator time after the conversation, for example to finish filling in the widget form with the call results
- extend this time if it is not enough

Without the command, the card closes right after the call ends, and the widget closes with it. Therefore, invoke the command before the conversation ends, for example when the widget opens.

With the block in place, the card stays on screen for 65 seconds after the call ends and then closes by itself. Invoking the command again restarts this countdown. Once the widget has saved the data, restore auto-closing with the [enableAutoClose](./enable-auto-close.md) command.

{% note info "" %}

The command operates within the application context in the `CALL_CARD` placement. This is a JS interface command, not a REST method: it cannot be invoked with a request to `/rest/`.

{% endnote %}

## How to Call the Command

The command is invoked from the widget with the [BX24.placement.call](../bx24-placement-call.md) method. The third argument is the callback function, which receives the result of the command.

```js
BX24.placement.call('disableAutoClose', {}, function (result) {
    console.log(result);
});
```

## Command Parameters

The command takes no parameters. Pass an empty object `{}` as the second argument. It can be omitted — in BX24.js, the callback function is then passed as the second argument.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.call('disableAutoClose', {}, function (result) {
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

    await $b24.placement.call('disableAutoClose')
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        const result = await $b24.placement.call('disableAutoClose')

        console.log(result)
      })
    </script>
    ```

{% endlist %}

When the form is saved, lift the block — if the call has already ended, the card closes:

```js
BX24.placement.call('enableAutoClose', {}, function (result) {
    console.log(result);
});
```

## Command Result

An empty array arrives on a successful call:

```json
[]
```

## Errors

The `disableAutoClose` command has no error codes of its own: it either runs or is not invoked at all.

- If the widget is open outside the `CALL_CARD` placement, the placement interface ignores the unknown command and the callback function is not invoked
- Check the command name with the correct capitalization: the list of commands available in the current placement is returned by [BX24.placement.getInterface](../bx24-placement-get-interface.md)

## Continue Learning

- [{#T}](./get-status.md)
- [{#T}](./enable-auto-close.md)
- [{#T}](./call-card-entity-changed.md)
- [{#T}](./call-card-before-close.md)
- [{#T}](./call-card-call-state-changed.md)
- [{#T}](./index.md)
- [{#T}](../../telephony/call-card.md)
