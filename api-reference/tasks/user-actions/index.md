# User Actions on Task: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The methods in this section manage the current user's personal task flags: watching, Favorites, pinning in the list, and "Mute" mode.

{% note warning "" %}

The [tasks.task.favorite.add](./tasks-task-favorite-add.md) and [tasks.task.favorite.remove](./tasks-task-favorite-remove.md) methods toggle the Favorites flag: calling one again returns the task to its previous state. Check the task's `favorite` field before the call.

{% endnote %}

> Quick links: [all methods](#all-methods)
> 
> User documentation: [Searching for favorite tasks](https://helpdesk.bitrix24.com/open/25886923/#4)

## Getting Started

1. Get the task identifier using [tasks.task.list](../tasks-task-list.md) or [tasks.task.get](../tasks-task-get.md)
2. Check the current flag value in the task field listed in the [Task Flags for the Current User](#flags) table
3. Call the method that turns the flag on or off
4. Check the result: the watching, pinning, and "Mute" mode methods return the task in `result.task`, and the Favorites methods return `true`

## Task Flags for the Current User {#flags}

Each action is turned on by one method and turned off by its paired method. The current state is returned in the task fields of the [tasks.task.get](../tasks-task-get.md) and [tasks.task.list](../tasks-task-list.md) methods.

#|
|| **Action** | **Turn on** | **Turn off** | **Task field** ||
|| Watching | [tasks.task.startwatch](./tasks-task-start-watch.md) | [tasks.task.stopwatch](./tasks-task-stop-watch.md) | `auditors` — the current user is in the auditors array ||
|| Favorites | [tasks.task.favorite.add](./tasks-task-favorite-add.md) | [tasks.task.favorite.remove](./tasks-task-favorite-remove.md) | `favorite` — `Y` or `N` ||
|| Pinning in the task list | [tasks.task.pin](./tasks-task-pin.md) | [tasks.task.unpin](./tasks-task-unpin.md) | `isPinned` — `Y` or `N` ||
|| "Mute" mode | [tasks.task.mute](./tasks-task-mute.md) | [tasks.task.unmute](./tasks-task-unmute.md) | `isMuted` — `Y` or `N` ||
|#

For field descriptions, see [{#T}](../fields.md).

## Relation to Other Objects

**Task.** All methods work with an existing task by its identifier, passed in the `taskId` or `id` parameter depending on the method.

**User.** The methods perform the action on behalf of the current user; you cannot specify another user. Favorites, pinning, and "Mute" mode are visible only to this user. Watching changes the task's `auditors` field, so other participants see the new auditor. You can check access to the task using [tasks.task.getaccess](../tasks-task-get-access.md).

**Task List.** To select tasks by the current user's flags, use the filter of the [tasks.task.list](../tasks-task-list.md) method: `"FAVORITE": "Y"` — tasks in Favorites, `"IS_PINNED": "Y"` — pinned tasks, `"IS_MUTED": "Y"` — tasks in "Mute" mode, `"AUDITOR": <user ID>` — tasks where the user is an auditor. The [tasks.task.pin](./tasks-task-pin.md) method pins a task in the general task list. Pinning in a group's task list is a separate flag, `isPinnedInGroup`, which the methods in this section do not change.

## Overview of Methods {#all-methods}

> Scope: [`task`](../../scopes/permissions.md)
>
> Who can execute the method: user with access to the task

#|
|| **Method** | **Description** ||
|| [tasks.task.startwatch](./tasks-task-start-watch.md) | Adds the current user to the task auditors ||
|| [tasks.task.stopwatch](./tasks-task-stop-watch.md) | Removes the current user from the task auditors ||
|| [tasks.task.favorite.add](./tasks-task-favorite-add.md) | Adds a task to Favorites ||
|| [tasks.task.favorite.remove](./tasks-task-favorite-remove.md) | Removes a task from Favorites ||
|| [tasks.task.pin](./tasks-task-pin.md) | Pins a task in the task list ||
|| [tasks.task.unpin](./tasks-task-unpin.md) | Unpins a task in the task list ||
|| [tasks.task.mute](./tasks-task-mute.md) | Enables "Mute" mode ||
|| [tasks.task.unmute](./tasks-task-unmute.md) | Disables "Mute" mode ||
|#
