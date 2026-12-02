# Show a Bitrix24 Notification showNotification

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

```js
BX24.placement.call('showNotification', params: object, callback: callable): void;
```

The `showNotification` command displays a Bitrix24 pop-up notification that hides itself after a few seconds.

Bitrix24 itself renders the notification on top of the page rather than inside the application frame. Use it for short messages that require no action from the user: "Saved", "Data updated". If the user must read the message, use [showAlert](./bx24-show-alert.md).

The command can be called only from an application embedded in the Bitrix24 frame, with the [BX24.js library](../index.md) included. Call the command via [BX24.placement.call](../../../api-reference/widgets/ui-interaction/bx24-placement-call.md) inside the [BX24.init](../system-functions/bx24-init.md) handler. The library has no separate `BX24.showNotification` function. The command works both on the main page of the application and in widgets, although it is missing from the list of commands returned by [BX24.placement.getInterface](../../../api-reference/widgets/ui-interaction/bx24-placement-get-interface.md).

The command requires no scope of its own: it opens the Bitrix24 interface instead of calling the REST API.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **params***
[`object`](../../../api-reference/data-types.md) | Notification content [(detailed description)](#params) ||
|| **callback**
[`callable`](../../../api-reference/data-types.md) | Callback function. It is invoked once, when the notification is shown or when the parameters do not fit [(detailed description)](#callback) ||
|#

### Parameter params {#params}

#|
|| **Name**
`type` | **Description** ||
|| **message***
[`string`](../../../api-reference/data-types.md) | Notification text. An empty string and a string of spaces only are not accepted. Line breaks `\n` are preserved. A text longer than 2000 characters is truncated without an ellipsis ||
|| **autoHideDelay**
[`number`](../../../api-reference/data-types.md) | In how many seconds to hide the notification. A value less than 1 is treated as 1, a value greater than 20 is treated as 20. If the parameter is not passed or is passed not as a number, for example as the string `"5"`, the notification hides after 8 seconds ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

```js
BX24.init(() => {
    BX24.placement.call(
        'showNotification',
        {
            message: 'Deal saved',
            autoHideDelay: 3
        },
        (answer) => {
            if (answer.result === 'error')
            {
                console.log('The notification was not shown:', answer.errorCode);
            }
        }
    );
});
```

Report the result of saving a user configuration with the [user.option.set](../../../api-reference/common/settings/user-option-set.md) method via [BX24.callMethod](../how-to-call-rest-methods/bx24-call-method.md):

```js
BX24.init(() => {
    BX24.callMethod('user.option.set', { options: { notify: 'Y' } }, (result) => {
        BX24.placement.call('showNotification', {
            message: result.error() ? 'Configuration not saved' : 'Configuration saved',
            autoHideDelay: 3
        });
    });
});
```

## Response Handling {#callback}

The `callback` function receives an object with the `result` field. When the notification is shown:

```json
{
    "result": "show"
}
```

The `callback` does not report that the notification has been hidden.

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`string`](../../../api-reference/data-types.md) | Result. Possible values:
- `show` — the notification is shown
- `error` — the notification was not shown, the reason is in `errorCode` ||
|| **errorCode**
[`string`](../../../api-reference/data-types.md) | Error code. It arrives only when `result` = `error` ||
|#

## Error Handling

If the parameters do not fit, the notification is not shown:

```json
{
    "result": "error",
    "errorCode": "INVALID_PARAMS"
}
```

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `INVALID_PARAMS` | Invalid parameters | `params` is not passed, `message` is not passed, empty, or consists of spaces ||
|#

One more error appears before the command is called. The library takes the address of Bitrix24 and the identifier of the application session from `window.name`, which Bitrix24 sets. If the page is opened outside the frame of a Bitrix24 application, the exception with the text `Unable to initialize Bitrix24 JS library!` is thrown when the library script is loaded, and the `BX24` object is nulled. Catch the exception at the point of inclusion: the library cannot be used after that.

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./bx24-show-alert.md)
- [{#T}](../../../api-reference/widgets/ui-interaction/bx24-placement-call.md)
- [{#T}](../system-functions/bx24-init.md)
