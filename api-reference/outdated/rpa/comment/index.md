# Comments: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

The development of methods rpa.comment.* has been halted.  
Please use the section [Smart Processes CRM](../../../crm/universal/user-defined-object-types/index.md).

{% endnote %}

> Scope: [`rpa`](../../../scopes/permissions.md)  
> Who can execute the method: any user

A set of methods for working with comments in the timeline of entities.

In fact, comments are the same as [timeline entries](../timeline/index.md), but with a different display and the ability for users to edit them.

Comment data can be retrieved using the method `rpa.timeline.listForItem` — this method returns all entries, including comments.

#|  
|| **Method** | **Description** ||  
|| [rpa.comment.add](./rpa-comment-add.md) | Creates a new comment in the timeline of the entity with the identifier `itemId` of the process with the identifier `typeId` ||  
|| [rpa.comment.update](./rpa-comment-update.md) | Updates the timeline entry with the identifier `id` ||  
|| [rpa.comment.delete](./rpa-comment-delete.md) | Deletes the comment with the identifier `id` ||  
|#  