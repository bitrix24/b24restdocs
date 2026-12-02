# Time Tracking Records in REST 3.0: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Time tracking records help monitor when an employee starts and ends their workday, how long breaks take, and how many hours were worked during a selected period. This data is used to analyze workload, track unclosed or unconfirmed days, and reconcile actual working hours.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Worktime](https://helpdesk.bitrix24.com/open/24856218/)

{% note info "" %}

The methods in this section belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

## Getting Started

1. Identify the employee ID `userId` for whom you need to retrieve time tracking records.
2. Formulate a request to [timeman.record.list](./timeman-record-list.md): pass the employee ID in `filter.userId`, and if necessary, add a condition for `startTime` to get records for the desired period.
3. In the same request, specify `select` if you need to return only certain fields.
4. In the same request, use `order` and `pagination` if you need to sort records by the start time of the workday and limit the sample size.
5. Retrieve workday comments: add the `comments` field to `select` in [timeman.record.list](./timeman-record-list.md), or pass record IDs to [timeman.record.comment.list](./timeman-record-comment-list.md).
6. Clarify available fields through [timeman.record.field.list](./timeman-record-field-list.md) if you need to check which fields are available in the response, filter, and sorting.
7. Obtain the description of a specific field through [timeman.record.field.get](./timeman-record-field-get.md) if you need to understand the data type and metadata of one field before processing the response.


## Section Limitations

- The method [timeman.record.list](./timeman-record-list.md) requires a mandatory filter by `userId`.
- Only one employee ID can be passed in a single request to [timeman.record.list](./timeman-record-list.md).
- Access to time tracking records depends on read permissions and subordination settings.
- The [timeman.record.list](./timeman-record-list.md) and [timeman.record.comment.list](./timeman-record-comment-list.md) methods are available only to company employees. An extranet user receives the `allowed_only_intranet_user` error.
- You can pass up to 1000 records to [timeman.record.comment.list](./timeman-record-comment-list.md). If at least one record does not exist or is inaccessible, the method returns an access error for the entire request.


## Relation to Other Objects

**User.** In [timeman.record.list](./timeman-record-list.md), the employee ID is passed in `filter.userId`. It can be obtained using the [user.get](../../user/user-get.md) method.

**Work Reports.** In addition to workday records, an employee submits daily, weekly, or monthly work reports to their supervisor. You can retrieve them with the methods of the [Work Reports](../fullreport/index.md) section.

**Working Time Period.** To filter records for a specific day, week, or other period, the `startTime` field is used. This allows you to build a selection based on a date range and retrieve only those records that pertain to the desired reporting period.


## Overview of Methods {#all-methods}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the methods: depends on the method

#| 
|| **Method** | **Description** ||
|| [timeman.record.list](./timeman-record-list.md) | Returns a list of time tracking records for an employee ||
|| [timeman.record.comment.list](./timeman-record-comment-list.md) | Returns workday comments ||
|| [timeman.record.field.list](./timeman-record-field-list.md) | Returns a list of fields for a time tracking record ||
|| [timeman.record.field.get](./timeman-record-field-get.md) | Returns the description of a time tracking record field ||
|| [timeman.record.comment.field.list](./timeman-record-comment-field-list.md) | Returns a list of workday comment fields ||
|| [timeman.record.comment.field.get](./timeman-record-comment-field-get.md) | Returns the description of a workday comment field ||
|#


## Continue Your Exploration

- [{#T}](../../rest-v3.md)
