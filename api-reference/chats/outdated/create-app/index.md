# About Creating an Application

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "DEPRECATED" %}

Development of the `imbot.app.*` methods has been halted. The methods only work in the old version of the messenger. Integrate applications through [Chat Widgets](../../../widgets/im/index.md).

{% endnote %}

Applications are divided into two types: [JS Command](../chat-apps.md#js-command) and [IFRAME Application](../chat-apps.md#iframe-app).

This section describes the API methods for working with them.