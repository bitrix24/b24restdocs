# Deprecated CRM Enumerations

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

Development of the methods in this section has been halted. The activity enumeration values are listed in the [CRM data types](../../../data-types.md#activity-enums) reference, and working with activities is covered in the [Activities in CRM](../../../timeline/activities/index.md) section.

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can execute the methods: a user with read access to leads, deals, or other CRM objects, including those in digital workspaces

#|
|| **Method** | **Description** ||
|| [crm.enum.activitytype](./crm-enum-activity-type.md) | Returns enumeration items for activity types ||
|| [crm.enum.activitydirection](./crm-enum-activity-direction.md) | Returns enumeration items for activity directions ||
|| [crm.enum.activitypriority](./crm-enum-activity-priority.md) | Returns enumeration items for activity priorities ||
|| [crm.enum.activitynotifytype](./crm-enum-activity-notify-type.md) | Returns enumeration items for activity start notification types ||
|| [crm.enum.contenttype](./crm-enum-content-type.md) | Returns enumeration items for description types ||
|| [crm.enum.activitystatus](./crm-enum-activity-status.md) | Returns enumeration items for statuses ||
|#
