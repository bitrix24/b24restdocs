# Work Reports in REST 3.0: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A work report is an employee's report to their supervisor on the work done over a day, week, or month. In the report, the employee describes the results and plans for the next period, and the supervisor reviews the report, rates it, and comments on it in the Feed. The methods in this section read submitted reports and their comments, for example, to collect a department's reports for analytics or to pass them to an external system.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Work Reports](https://helpdesk.bitrix24.com/open/24770830/)

{% note info "" %}

The methods in this section belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

## Getting Started

1. Identify the ID `userId` of the employee whose reports you need to retrieve. You can retrieve it with the [user.get](../../user/user-get.md) method
2. Retrieve reports with the [timeman.fullreport.list](./timeman-fullreport-list.md) method: pass `userId` in `filter` and, if necessary, add conditions on `dateFrom` and `dateTo` to get reports for the desired period
3. Check the report review status in the `assessment` field: whether the report is awaiting review, has been accepted, or the supervisor has remarks
4. Retrieve report comments with the [timeman.fullreport.comment.list](./timeman-fullreport-comment-list.md) method: pass the report IDs from the response in step 2 in `filter`. You can also retrieve comments in the same request as the reports, using the `comments` field in `select`

## Section Limitations

- The methods return only submitted reports. Drafts are not returned to anyone, including the author
- Only one employee ID can be passed in a single request to [timeman.fullreport.list](./timeman-fullreport-list.md)
- You can pass up to 1000 reports in a single request to [timeman.fullreport.comment.list](./timeman-fullreport-comment-list.md). If at least one report does not exist, has not been submitted, or is inaccessible, the method returns an access error for the entire request
- Messages in the "Discuss report" chat are not included in the comments. A report prepared by artificial intelligence has no Feed post and no comments

## Relation to Other Objects

Work reports are related to employees, work time records, and the Feed.

**User.** The report author is passed in `filter.userId` of the [timeman.fullreport.list](./timeman-fullreport-list.md) method, the reviewer is returned in the `assessedBy` field, and the comment author in the `authorId` field. You can retrieve user data with the [user.get](../../user/user-get.md) method.

**Work Time Records.** A report describes the work done over a period, while the actual start and end times of workdays are stored in work time records. You can retrieve them for the same period with the [timeman.record.list](../record/timeman-record-list.md) method, and workday comments with the [timeman.record.comment.list](../record/timeman-record-comment-list.md) method.

**Feed.** A submitted report is published in the Feed, where the supervisor comments on it. These comments are returned by the [timeman.fullreport.comment.list](./timeman-fullreport-comment-list.md) method.

## Access Permissions {#access}

The methods in this section are available only to company employees. A Bitrix24 administrator is also considered an employee. An extranet user receives the `allowed_only_intranet_user` error.

An employee retrieves reports and comments if they have permission to view the time tracking of the report author:

- with the "Subordination Controlled Read" permission — their own reports, and for a department head, also the reports of their subordinates
- with the "Read All Records" permission — reports of any employee
- an administrator — reports of any employee

Without the permission, the method returns the `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION` error "Access denied". Permissions are assigned in the time tracking access permission settings.

{% note tip "User Documentation" %}

- [Work Reports](https://helpdesk.bitrix24.com/open/24770830/)
- [Complete and Confirm a Work Report](https://helpdesk.bitrix24.com/open/24726242/)

{% endnote %}

## Overview of Methods {#all-methods}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the methods: a company employee with permission to view the time tracking of the report author, see [Access Permissions](#access) for details

#|
|| **Method** | **Description** ||
|| [timeman.fullreport.list](./timeman-fullreport-list.md) | Returns a list of an employee's submitted work reports ||
|| [timeman.fullreport.comment.list](./timeman-fullreport-comment-list.md) | Returns comments on work reports ||
|| [timeman.fullreport.field.list](./timeman-fullreport-field-list.md) | Returns a list of work report fields ||
|| [timeman.fullreport.field.get](./timeman-fullreport-field-get.md) | Returns the description of a work report field ||
|| [timeman.fullreport.comment.field.list](./timeman-fullreport-comment-field-list.md) | Returns a list of work report comment fields ||
|| [timeman.fullreport.comment.field.get](./timeman-fullreport-comment-field-get.md) | Returns the description of a work report comment field ||
|#

## Continue Learning

- [{#T}](../record/index.md)
- [{#T}](../../rest-v3.md)
