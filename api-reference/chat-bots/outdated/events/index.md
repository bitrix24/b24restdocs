# About Events

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

The development of the old Bot API has been discontinued.  
Please use [Events `imbot.v2`](../../chat-bots-v2/imbot.v2/events/index.md).

{% endnote %}

## Events

#|
|| **Event** | **Triggered By** ||
|| [ONAPPINSTALL](../../../common/events/on-app-install.md) | Event triggered when an application with a chat bot is installed ||
|| [ONAPPUPDATE](../../../common/events/on-app-update.md) | Event triggered when an application is updated ||
|| [ONIMBOTMESSAGEADD](../messages/events/on-imbot-message-add.md) | Event triggered after a message is sent from a user to the chat bot ||
|| [ONIMBOTMESSAGEUPDATE](../messages/events/on-imbot-message-update.md) | Event triggered after a message from the chat bot is updated ||
|| [ONIMBOTMESSAGEDELETE](../messages/events/on-imbot-message-delete.md) | Event triggered after a message from the chat bot is deleted ||
|| [ONIMCOMMANDADD](../commands/events/on-im-command-add.md) | Event triggered after a command is sent from a user to the chat bot ||
|| [ONIMBOTJOINCHAT](../chats/events/on-imbot-join-chat.md) | Event triggered when the chat bot joins a chat or personal dialogue ||
|| [ONIMBOTDELETE](./on-imbot-delete.md) | Event triggered after the application is deleted ||
|#