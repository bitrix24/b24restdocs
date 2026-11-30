# RPA: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

The development of rpa.* methods has been discontinued.  
Please refer to the [SPA CRM](../../crm/universal/user-defined-object-types/index.md) section.

{% endnote %}

> Scope: [`rpa`](../../scopes/permissions.md)  
> Who can execute the method: any user

Methods for working with Automation rules:

#|  
|| **Section** | **Description** ||  
|| [rpa.type.*](./type/index.md) | Methods for working with processes ||  
|| [rpa.stage.*](./stage/index.md) | Methods for working with stages ||  
|| [rpa.item.*](./item/index.md) | Methods for working with CRM entities ||  
|| [rpa.task.*](./task/index.md) | Methods for working with tasks ||  
|| [rpa.fields.*](./fields/index.md) | Methods for managing field visibility settings ||  
|| [rpa.timeline.*](./timeline/index.md) | Methods for working with timeline records ||  
|| [rpa.comment.*](./comment/index.md) | Methods for managing comments in the timeline of entities ||  
|#

## See Also

- [Custom Field Settings](../../crm/universal/userfieldconfig/index.md)