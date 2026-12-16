# Event for Changing Workgroup Subject onSonetGroupSubjectUpdate

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sonet_group`](../../scopes/permissions.md)
>
> Who can subscribe: any user

{% note warning "DEPRECATED" %}

The development of this event has been halted, but it still works. There is no replacement event in the REST API.

{% endnote %}

The event `onSonetGroupSubjectUpdate` is triggered after the subject of a workgroup/project is changed.

#|
|| **Field** | **Description** ||
|| **ID** | Identifier of the changed subject ||
|#
{% include [Note on required parameters](../../../_includes/required.md) %}