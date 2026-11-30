# Event Overview

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md) 
>
> Who can subscribe: any user

#|
|| **Event** | **Triggered** ||
|| [onCrmMeasureAdd](./on-crm-measure-add.md) | After a new unit of measurement is added to the account ||
|| [onCrmMeasureUpdate](./on-crm-measure-update.md) | After a unit of measurement is updated in the account ||
|| [onCrmMeasureDelete](./on-crm-measure-delete.md) | After a unit of measurement is deleted from the account ||
|#