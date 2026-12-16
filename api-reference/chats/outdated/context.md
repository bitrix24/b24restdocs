# Contextual Applications

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "DEPRECATED" %}

The development of chat applications has been halted. They only work in the old version of the messenger. Integrate applications through [Chat Widgets](../../widgets/im/index.md).

{% endnote %}

You can read about what contextual applications are [here](./chat-apps.md#context-apps).

To work with the context, follow these steps:

1. [Register an application](./create-app/index.md). You can register a hidden application so that it does not appear on the text input panel.

2. Send (or update) any message [with an attached keyboard](../messages/keyboards.md) or [with a menu](../messages/menu.md).

3. In the button parameters of the keyboard or menu item, you need to pass the application ID.

## Examples

{% include [Explanation about restCommand](../_includes/rest-command.md) %}

{% list tabs %}

- PHP

    ```php
    restCommand(
        'imbot.message.add',
        Array(
            "DIALOG_ID" => 2,
            "BOT_ID" => 17,
            "MESSAGE" => "Hello! My name is EchoBot :)",
            "KEYBOARD" => [
                {
                    "TEXT":"Open App",
                    "APP_ID":11
                }
            ],
            "MENU" => [
                {
                    "TEXT":"Open App",
                    "APP_ID":11
                }
            ]
        ),
        $_REQUEST["auth"]
    );
    ```

{% endlist %}

{% include [Footnote about examples](../../../_includes/examples.md) %}

{% note info %}

In addition to `APP_ID`, you can pass any string in the `APP_PARAMS` parameter. When your IFRAME opens, the data will be passed to the `BUTTON_PARAMS` parameter.

The rules for developing the IFRAME handler and limitations are presented [in the documentation](./iframe.md). When creating a message, you can use one of two options — [keyboard (KEYBOARD)](../messages/keyboards.md) or [context menu (MENU)](../messages/menu.md).

{% endnote %}