# Unregister Chat Application imbot.app.unregister

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "DEPRECATED" %}

Development of this method has been halted. The method only works in the old version of the messenger. Integrate applications through [Chat Widgets](../../../widgets/im/index.md).

{% endnote %}

> Scope: [`imbot`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `imbot.app.unregister` removes the application from the chat.

## Method Parameters

#|
|| **Name** | **Example** | **Description** ||
|| **APP_ID** | `13` | Identifier of the application to be removed ||
|#

## Code Example

{% include [Explanation about restCommand](../../_includes/rest-command.md) %}

{% include [Footnote about examples](../../../../_includes/examples.md) %}

{% list tabs %}

- PHP

    ```php
    $result = restCommand(
        'imbot.app.unregister',
        Array(
            'APP_ID' => 13,
        ),
        $_REQUEST["auth"]
    );
    ```

{% endlist %}

## Response on Success

`true`

## Possible Error Codes

#|
|| **Code** | **Description** ||
|| `CHAT_APP_ID_ERROR` | Application not found ||
|| `APP_ID_ERROR` | The chat application does not belong to this rest application. Only chat applications installed within the current rest application can be used ||
|| `WRONG_REQUEST` | Something went wrong ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./imbot-app-register.md)
- [{#T}](./imbot-app-update.md)