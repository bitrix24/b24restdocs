# Task Status Changes: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The methods in this section change the status of an existing task: they start, pause, defer, complete, and renew a task.

> Quick links: [all methods](#all-methods)
>
> User documentation: [List view in tasks](https://helpdesk.bitrix24.com/open/21840936/)

## Getting Started

1. Create a task using [tasks.task.add](../tasks-task-add.md) or get its identifier using [tasks.task.list](../tasks-task-list.md)
2. Get the task using [tasks.task.get](../tasks-task-get.md) and check the `status` field and the `action` object. The `action.start`, `action.pause`, `action.defer`, `action.complete`, and `action.renew` fields show whether the action is available to the current user
3. Call the method that moves the task to the required status, as listed in the table in the [Task Statuses and Allowed Transitions](#statuses) section
4. Check the result: the methods return the task data after the status change, with the new status in the `status` field

## Task Statuses and Allowed Transitions {#statuses}

The status is stored in the task's `status` field and is returned as a string with a code:

- `2` — waiting for execution
- `3` — in progress
- `4` — awaiting control
- `5` — completed
- `6` — deferred

#|
|| **Method** | **From Status** | **Resulting Status** ||
|| [tasks.task.start](./tasks-task-start.md) | `2` | `3` ||
|| [tasks.task.pause](./tasks-task-pause.md) | `3` | `2` ||
|| [tasks.task.defer](./tasks-task-defer.md) | `2` | `6` ||
|| [tasks.task.complete](./tasks-task-complete.md) | Any except `5` | `5`, or `4` if task control `taskControl` is enabled and the method is called by a user other than the creator ||
|| [tasks.task.renew](./tasks-task-renew.md) | `5`, `6`, and also `4` if the method is called by the assignee or a participant | `2` ||
|#

If the task is in a status from which the transition is not possible, including when it is already in the target status, the method does not change the task and returns HTTP status 400 with an error, for example `Action unavailable`. The method returns the same error if the user does not have permission for the action. Error codes and messages are listed on the method pages.

## Relation to Other Objects

**Task.** All methods in this section work with an existing task by its identifier `taskId`.

**Users.** The status can be changed by an administrator or by the task creator, assignee, or participant. Supervisors of task members and users with permission to edit the task or the group's tasks can also change the status — the exact list depends on the method and is given on its page. You can check a user's access to the task using [tasks.task.getaccess](../tasks-task-get-access.md).

**Task History.** Status changes are recorded in the task history. You can get the change history using [tasks.task.history.list](../tasks-task-history-list.md).

**Completion Control.** A task in status `4` — awaiting control — is reviewed by the creator. The creator accepts the result using [tasks.task.approve](../tasks-task-approve.md) or returns the task to work using [tasks.task.disapprove](../tasks-task-disapprove.md).

**Task Result.** If the creator requires a work result, add it using the methods in the [Task Results](../result/index.md) section before completing the task. The `tasks.task.complete` method checks for a result only if the `params.PLATFORM` parameter is passed.

## Overview of Methods {#all-methods}

> Scope: [`task`](../../scopes/permissions.md)
>
> Who can execute the method: depends on the user's role in the task

#|
|| **Method** | **Description** ||
|| [tasks.task.start](./tasks-task-start.md) | Moves a task to In Progress status ||
|| [tasks.task.pause](./tasks-task-pause.md) | Stops task execution and moves it to Waiting status ||
|| [tasks.task.defer](./tasks-task-defer.md) | Moves a task to Deferred status ||
|| [tasks.task.complete](./tasks-task-complete.md) | Moves a task to Completed or Awaiting Control status ||
|| [tasks.task.renew](./tasks-task-renew.md) | Returns a completed or deferred task to Waiting status ||
|#
