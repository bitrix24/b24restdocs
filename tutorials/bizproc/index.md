# Workflows and Automation rules: typical scenarios

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A scenario is a sequence of requests for a single task. Scenarios help extend Bitrix24 automation via the REST API: adding an application workflow action or Automation rule, embedding your own interface into the Automation rule settings, finding active processes, and terminating outdated processes.

A workflow is an automation launched based on a template. An Automation rule or a workflow action is a step within the automation that calls an application handler, accepts parameters, and can return a result to the process.

> Quick links: [all scenarios](#choose-tutorial)
>
> User documentation: [Workflows: new interface and features](https://helpdesk.bitrix24.com/open/21600812/)

## Connection with Other Objects

Scenarios are linked to Automation rules, workflow actions, tasks, running processes, users, and the application interface.

- **Application Automation rules.** An application Automation rule adds a step to CRM automation, workflows, or Smart scripts. For new development, it is recommended to choose Automation rules: they work in CRM automation and workflows. You can register an Automation rule using the [bizproc.robot.add](../../api-reference/bizproc/bizproc-robot/bizproc-robot-add.md) method. Bitrix24 will call the application handler every time the automation reaches the step with this Automation rule.
- **Application workflow actions.** An application workflow action adds a step to the workflow designer. It is suitable for existing integrations or scenarios that work through workflow templates. You can register a workflow action using the [bizproc.activity.add](../../api-reference/bizproc/bizproc-activity/bizproc-activity-add.md) method. Bitrix24 will call the application handler when the workflow executes this step.
- **Application handler.** A handler is a public URL on the application side. Bitrix24 sends data to it when executing an Automation rule, a workflow action, or opening an embedded settings interface.
- **Automation rule or workflow action parameters.** An embedded application interface opens in the Automation rule or workflow action settings if you pass `USE_PLACEMENT` and `PLACEMENT_HANDLER` during registration or update: [bizproc.robot.add](../../api-reference/bizproc/bizproc-robot/bizproc-robot-add.md), [bizproc.robot.update](../../api-reference/bizproc/bizproc-robot/bizproc-robot-update.md), [bizproc.activity.add](../../api-reference/bizproc/bizproc-activity/bizproc-activity-add.md), [bizproc.activity.update](../../api-reference/bizproc/bizproc-activity/bizproc-activity-update.md). Parameter values are retained by calling [BX24.placement.call](../../api-reference/widgets/ui-interaction/bx24-placement-call.md).
- **Tasks and running processes.** A workflow task stores `WORKFLOW_ID` — the identifier of the process that created the task. User tasks can be retrieved using the [bizproc.task.list](../../api-reference/bizproc/bizproc-task/bizproc-task-list.md) method, and active processes using the [bizproc.workflow.instances](../../api-reference/bizproc/bizproc-workflow-instances.md) method. To stop a process and retain the data, use [bizproc.workflow.terminate](../../api-reference/bizproc/bizproc-workflow-terminate.md). To delete a process along with all process data, use [bizproc.workflow.kill](../../api-reference/bizproc/bizproc-workflow-kill.md).
- **Users.** In a scenario involving a terminated employee, the [user.get](../../api-reference/user/user-get.md) method helps find the employee's `ID`. This identifier is passed to the `USER_ID` filter of the [bizproc.task.list](../../api-reference/bizproc/bizproc-task/bizproc-task-list.md) method to retrieve their uncompleted tasks.

## Getting Started

1. Define the task: add automation, configure the Automation rule interface, or complete workflows
2. Select a scenario from the [How to choose a scenario](#choose-tutorial) table
3. Check which permissions and scopes are specified in the selected scenario
4. Prepare the input data for the scenario: a public application handler, Automation rule or workflow action code, a filter date, or a user identifier
5. Execute the methods in the order described in the scenario
6. Verify the result: a list of Automation rules can be retrieved using the [bizproc.robot.list](../../api-reference/bizproc/bizproc-robot/bizproc-robot-list.md) method, a list of actions using the [bizproc.activity.list](../../api-reference/bizproc/bizproc-activity/bizproc-activity-list.md) method, and a list of active workflows using the [bizproc.workflow.instances](../../api-reference/bizproc/bizproc-workflow-instances.md) method

## How to choose a scenario {#choose-tutorial}

#|
|| **Scenario** | **Main Methods** | **Result** ||
|| [Create your own workflow action](./how-to-create-custom-activity.md) | [bizproc.activity.add](../../api-reference/bizproc/bizproc-activity/bizproc-activity-add.md), [bizproc.event.send](../../api-reference/bizproc/bizproc-robot/bizproc-event-send.md) | An application action that returns a result to the workflow ||
|| [Create a smart invoice based on a lead or deal](./activity.md) | [bizproc.activity.add](../../api-reference/bizproc/bizproc-activity/bizproc-activity-add.md), [crm.item.get](../../api-reference/crm/universal/crm-item-get.md), [crm.item.productrow.list](../../api-reference/crm/universal/product-rows/crm-item-productrow-list.md), [crm.item.add](../../api-reference/crm/universal/crm-item-add.md), [crm.item.productrow.set](../../api-reference/crm/universal/product-rows/crm-item-productrow-set.md) | The smart invoice ID with the customer and product rows from the source lead or deal ||
|| [Embed your own UI into Automation rule parameters](./setting-robot.md) | [bizproc.robot.add](../../api-reference/bizproc/bizproc-robot/bizproc-robot-add.md), [BX24.placement.call](../../api-reference/widgets/ui-interaction/bx24-placement-call.md), [bizproc.robot.list](../../api-reference/bizproc/bizproc-robot/bizproc-robot-list.md) | An Automation rule with an application interface for configuring and saving parameters ||
|| [Complete the workflows of a terminated employee](./how-to-kill-workflows.md) | [user.get](../../api-reference/user/user-get.md), [bizproc.task.list](../../api-reference/bizproc/bizproc-task/bizproc-task-list.md), [bizproc.workflow.kill](../../api-reference/bizproc/bizproc-workflow-kill.md) | Deletion of workflows associated with the employee's incomplete tasks ||
|| [Complete workflows in bulk using a date filter](./how-to-filter-and-kill-workflows.md) | [bizproc.workflow.instances](../../api-reference/bizproc/bizproc-workflow-instances.md), [bizproc.workflow.kill](../../api-reference/bizproc/bizproc-workflow-kill.md) | Deletion of selected workflows started before the specified date ||
|| [View the reference guide for workflow and Automation rule methods](../../api-reference/bizproc/index.md) | The `bizproc.activity.*`, `bizproc.robot.*`, `bizproc.task.*`, and `bizproc.workflow.*` method groups | Selection of a method for your automation scenario ||
|#
