# Backlog in Scrum: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The backlog is a list of all the team's tasks. Tasks, requests, ideas, and feedback are recorded and prioritized. Team members review the backlog and decide which tasks to take on in a [sprint](../sprint/index.md).

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Team collaboration with Scrum](https://helpdesk.bitrix24.com/open/21300770/)

## Connection of the Backlog with Other Objects

**Workgroup.** The backlog is linked to a workgroup (Scrum) by the group identifier `groupId`. You can obtain the identifier using the [create new group](../../sonet-group-create.md) method or the [get list of groups](../../socialnetwork-api-workgroup-list.md) method. A group is considered a Scrum if the `SCRUM_MASTER_ID` field is filled.

**User.** The backlog is associated with users by their numerical identifier in the `createdBy` and `modifiedBy` parameters. You can obtain the user identifier using the [user.get](../../../user/user-get.md) method.

## How to Get Started

1. Create a Scrum using the [sonet_group.create](../../sonet-group-create.md) method and fill in the `SCRUM_MASTER_ID` field.
2. Retrieve the group identifier using the [socialnetwork.api.workgroup.list](../../socialnetwork-api-workgroup-list.md) method.
3. Retrieve the backlog data using the [tasks.api.scrum.backlog.get](./tasks-api-scrum-backlog-get.md) method.
4. Add tasks to the Scrum using the [tasks.api.scrum.task.update](../task/tasks-api-scrum-task-update.md) method.
5. If you need to import data after creating a Scrum, use the [tasks.api.scrum.backlog.add](./tasks-api-scrum-backlog-add.md) method.

{% note tip "User Documentation" %}

- [How to create a group and project](https://helpdesk.bitrix24.com/open/22796428/)

{% endnote %}

## Features of the add and delete Methods

There can only be one backlog in Scrum; Bitrix24 creates it automatically.

The [add backlog to Scrum](./tasks-api-scrum-backlog-add.md) method is useful only when importing data from another system, when you need to create a backlog after creating the Scrum.

If the group already has a backlog, another call to `tasks.api.scrum.backlog.add` returns the `Backlog already added` error.

Use the [delete backlog](./tasks-api-scrum-backlog-delete.md) method if you mistakenly added a backlog to a group or project that is not a scrum. If you delete the backlog in Scrum, Bitrix24 will automatically recreate it when opening the planning page.

To retrieve a backlog, pass the Scrum ID to `tasks.api.scrum.backlog.get`. To update or delete it, use the backlog ID returned by that method.

For request authorization, see [REST Authorization](../../../../settings/how-to-call-rest-api/authorization.md). For request rate limits, see [REST API Limits](../../../../settings/performance/limits.md).

## Overview of Methods {#all-methods}

> Scope: [`task`](../../../scopes/permissions.md)
>
> Who can execute the methods: any user

#|
|| **Method** | **Description** ||
|| [tasks.api.scrum.backlog.add](./tasks-api-scrum-backlog-add.md) | Adds a backlog to Scrum ||
|| [tasks.api.scrum.backlog.update](./tasks-api-scrum-backlog-update.md) | Updates the backlog ||
|| [tasks.api.scrum.backlog.get](./tasks-api-scrum-backlog-get.md) | Retrieves field values of the backlog by the Scrum identifier ||
|| [tasks.api.scrum.backlog.delete](./tasks-api-scrum-backlog-delete.md) | Deletes the backlog ||
|| [tasks.api.scrum.backlog.getFields](./tasks-api-scrum-backlog-get-fields.md) | Retrieves available fields of the backlog ||
|#
