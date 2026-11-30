# Overview of Events When Working with Chats

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

The development of events in the old section has been halted.  
Please use [Events `imbot.v2`](../../../chat-bots-v2/imbot.v2/events/events.md).

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)  
> Who can subscribe: any user

## Events

#|
|| **Event** | **Triggered By** ||
|| [ONIMBOTJOINCHAT](./on-imbot-join-chat.md) | When the bot is manually added to a chat or via API methods ||  
|#