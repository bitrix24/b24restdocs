# Show a System Message Window showAlert

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

```js
BX24.placement.call('showAlert', params: object, callback: callable): void;
```

The `showAlert` command displays a Bitrix24 system window with a title, a text, and an OK button.

Bitrix24 itself renders the window on top of the page rather than inside the application frame, so it looks the same as the standard Bitrix24 windows. Use it to inform the user about the result of an action or about an error when no confirmation is needed.

The command can be called only from an application embedded in the Bitrix24 frame, with the [BX24.js library](../index.md) included. Call the command via [BX24.placement.call](../../../api-reference/widgets/ui-interaction/bx24-placement-call.md) inside the [BX24.init](../system-functions/bx24-init.md) handler. The library has no separate `BX24.showAlert` function. The command works both on the main page of the application and in widgets, although it is missing from the list of commands returned by [BX24.placement.getInterface](../../../api-reference/widgets/ui-interaction/bx24-placement-get-interface.md).

The command requires no scope of its own: it opens the Bitrix24 interface instead of calling the REST API.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **params***
[`object`](../../../api-reference/data-types.md) | Window content [(detailed description)](#params) ||
|| **callback**
[`callable`](../../../api-reference/data-types.md) | Callback function. It is invoked twice: when the window is shown and when the user closes it [(detailed description)](#callback) ||
|#

### Parameter params {#params}

#|
|| **Name**
`type` | **Description** ||
|| **message***
[`string`](../../../api-reference/data-types.md) | Message text. An empty string and a string of spaces only are not accepted. Line breaks `\n` are preserved. A text longer than 2000 characters is truncated without an ellipsis, a long text scrolls inside the window. A string without spaces does not wrap and scrolls horizontally ||
|| **title**
[`string`](../../../api-reference/data-types.md) | Window title. If it is not passed, the window is shown without a title. A value longer than 255 characters is truncated. A title that does not fit into the line is shortened by the window with an ellipsis ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

```js
BX24.init(() => {
    BX24.placement.call(
        'showAlert',
        {
            title: 'Deal saved',
            message: 'Deal #1075 has been taken into work.\nThe manager will receive a notification.'
        },
        (answer) => {
            if (answer.result === 'error')
            {
                console.log('The window was not shown:', answer.errorCode);
                return;
            }

            if (answer.result === 'ok' || answer.result === 'close')
            {
                console.log('The user closed the window');
            }
        }
    );
});
```

Show an error if a REST method returned one, and continue after the user closes the window:

```js
BX24.init(() => {
    BX24.callMethod('user.current', {}, (result) => {
        if (!result.error())
        {
            return;
        }

        BX24.placement.call(
            'showAlert',
            {
                title: 'Failed to retrieve data',
                message: String(result.error())
            },
            (answer) => {
                if (answer.result === 'ok' || answer.result === 'close')
                {
                    BX24.closeApplication();
                }
            }
        );
    });
});
```

## Response Handling {#callback}

The `callback` function receives an object with the `result` field. After a successful display, it is invoked twice:

1. Right after the window is shown:

    ```json
    {
        "result": "show"
    }
    ```

2. When the user closes the window with the OK button:

    ```json
    {
        "result": "ok"
    }
    ```

    Or with the cross or the Esc key:

    ```json
    {
        "result": "close"
    }
    ```

To perform an action after the user has read the message, check `result` for `ok` or `close` rather than react to the first invocation.

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`string`](../../../api-reference/data-types.md) | Window state. Possible values:
- `show` — the window is shown
- `ok` — the user clicked OK
- `close` — the user closed the window with the cross or the Esc key
- `error` — the window was not shown, the reason is in `errorCode` ||
|| **errorCode**
[`string`](../../../api-reference/data-types.md) | Error code. It arrives only when `result` = `error` ||
|#

## Error Handling

If the parameters do not fit, the window is not shown, and `callback` is invoked once:

```json
{
    "result": "error",
    "errorCode": "INVALID_PARAMS"
}
```

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `INVALID_PARAMS` | Invalid parameters | `params` is not passed, `message` is not passed, empty, or consists of spaces, `title` is passed not as a string ||
|#

One more error appears before the command is called. The library takes the address of Bitrix24 and the identifier of the application session from `window.name`, which Bitrix24 sets. If the page is opened outside the frame of a Bitrix24 application, the exception with the text `Unable to initialize Bitrix24 JS library!` is thrown when the library script is loaded, and the `BX24` object is nulled. Catch the exception at the point of inclusion: the library cannot be used after that.

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./bx24-show-notification.md)
- [{#T}](../../../api-reference/widgets/ui-interaction/bx24-placement-call.md)
- [{#T}](../system-functions/bx24-init.md)
