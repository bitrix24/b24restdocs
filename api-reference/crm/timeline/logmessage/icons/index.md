# Log Record Icons: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Log record icons help visually distinguish entries in the CRM timeline.

The `crm.timeline.icon.*` methods let you add a custom icon, retrieve icon data by code, list available icons, and delete an icon.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Timeline in CRM item form](https://helpdesk.bitrix24.com/open/25816403/)

## Considerations Before Calling Methods

- The methods [crm.timeline.icon.add](./crm-timeline-icon-add.md) and [crm.timeline.icon.delete](./crm-timeline-icon-delete.md) can only be managed by an administrator
- The methods [crm.timeline.icon.get](./crm-timeline-icon-get.md) and [crm.timeline.icon.list](./crm-timeline-icon-list.md) are available to any user
- To create an icon, pass `fileContent` in `base64`. PNG files sized `24x24` pixels are supported
- System icons can be retrieved. Only custom icons can be added or deleted

## How to Work with Icons

1. Retrieve the list of available codes using [crm.timeline.icon.list](./crm-timeline-icon-list.md)
2. Add a new icon using the method [crm.timeline.icon.add](./crm-timeline-icon-add.md)
3. Check the icon by code using the method [crm.timeline.icon.get](./crm-timeline-icon-get.md)
4. Delete the custom icon using the method [crm.timeline.icon.delete](./crm-timeline-icon-delete.md) if it is no longer in use

## Relation to Other Objects

**Log Record.** The icon code is passed in the `fields.iconCode` field of the method [crm.timeline.logmessage.add](../crm-timeline-logmessage-add.md).

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can execute the method: depends on the method

#| 
|| **Method** | **Description** ||
|| [crm.timeline.icon.add](./crm-timeline-icon-add.md) | Adds a new icon ||
|| [crm.timeline.icon.get](./crm-timeline-icon-get.md) | Retrieves information about an icon ||
|| [crm.timeline.icon.list](./crm-timeline-icon-list.md) | Retrieves a list of all available icons ||
|| [crm.timeline.icon.delete](./crm-timeline-icon-delete.md) | Deletes an icon ||
|#
