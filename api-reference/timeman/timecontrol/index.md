# Time Tracking: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Time control records when an employee was offline or idle during working hours. The manager views the monthly absence report, and the employee can specify the reason for each absence.

You can use the methods in this section to:

- enable time control and choose which statuses to record
- choose whom to ask for the reason for an absence and who can access reports
- retrieve an employee's absence report for a month
- submit the reason for an absence

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Working Time Control](https://helpdesk.bitrix24.com/open/24640398/)

## How to Get Started

1. Check the current time control settings using [timeman.timecontrol.settings.get](./timeman-timecontrol-settings-get.md)
2. If time control is disabled or not configured for the required scenario, update the settings using [timeman.timecontrol.settings.set](./timeman-timecontrol-settings-set.md)
3. Check which reports and departments are available to the current user using [timeman.timecontrol.reports.settings.get](./timeman-timecontrol-reports-settings-get.md)
4. Retrieve department employees using [timeman.timecontrol.reports.users.get](./timeman-timecontrol-reports-users-get.md)
5. Retrieve the absence report using [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md). The method accepts one employee, so to build a report for a department, call it for each employee
6. If an employee explains an absence, submit the reason for the absence using [timeman.timecontrol.report.add](./timeman-timecontrol-report-add.md)

## Section Limitations

- Bitrix24 records absences only while time control is enabled, and only for the statuses selected in the settings: going offline, idle, and closing the desktop app. Absences from before time control was enabled do not appear in the report
- The `days` array of the [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md) method contains days with absences and workday events, such as the start or end of the workday. If `days` is empty, there were no such days in the month. Any user can check whether time control is enabled in the `active` field of the [timeman.timecontrol.reports.settings.get](./timeman-timecontrol-reports-settings-get.md) method. An administrator can also use the [timeman.timecontrol.settings.get](./timeman-timecontrol-settings-get.md) method
- The `REPORT_REQUEST_USERS`, `REPORT_SIMPLE_USERS`, and `REPORT_FULL_USERS` lists of the [timeman.timecontrol.settings.set](./timeman-timecontrol-settings-set.md) method apply only if the matching `REPORT_*_TYPE` parameter is set to `user`. With `all`, the setting applies to all employees

## Relation to Other Objects

Time control is related to employees, departments, and the office network.

**User.** To retrieve an employee's report, pass their ID in the `USER_ID` parameter of the [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md) method. The [user.get](../../user/user-get.md) method returns the ID. The [timeman.timecontrol.settings.set](./timeman-timecontrol-settings-set.md) method defines whom to ask for the reason for an absence and who can access reports.

**Department.** The [timeman.timecontrol.reports.settings.get](./timeman-timecontrol-reports-settings-get.md) method returns the departments available to the current user in the `departments` field. The [timeman.timecontrol.reports.users.get](./timeman-timecontrol-reports-users-get.md) method returns a department's employees by the `DEPARTMENT_ID` parameter. If `departments` is empty, the [user.get](../../user/user-get.md) method returns employee IDs.

**Office network.** In the report, the manager sees from the IP addresses whether an employee was in the office network at the start and end of each report record, which is either an absence or a workday event. The office network ranges are set by the methods in the [Office Networks](../networkrange/index.md) section.

## Overview of Methods {#all-methods}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the methods: depends on the method, see [Access Permissions](../index.md#access) for details

#|
|| **Method** | **Description** ||
|| [timeman.timecontrol.report.add](./timeman-timecontrol-report-add.md) | Submits the reason for an identified absence ||
|| [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md) | Retrieves a report on identified absences ||
|| [timeman.timecontrol.settings.get](./timeman-timecontrol-settings-get.md) | Retrieves the settings of the time tracking tool ||
|| [timeman.timecontrol.settings.set](./timeman-timecontrol-settings-set.md) | Sets the settings of the time tracking tool ||
|| [timeman.timecontrol.reports.settings.get](./timeman-timecontrol-reports-settings-get.md) | Retrieves the time control report settings for the current user ||
|| [timeman.timecontrol.reports.users.get](./timeman-timecontrol-reports-users-get.md) | Retrieves a list of users in the specified department ||
|#

## Continue Learning

- [{#T}](../networkrange/index.md)
- [{#T}](../index.md)
