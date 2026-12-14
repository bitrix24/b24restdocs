# Time Tracking Records: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Time tracking records help monitor when an employee starts and ends their workday, how long breaks take, and how many hours were worked during a selected period. This data is used to analyze workload, track unclosed or unconfirmed days, and reconcile actual working hours.

Two API versions work with time tracking records. The previous-version `timeman.worktimerecord.*` methods are called at `/rest/`, and the REST 3.0 `timeman.record.*` methods at `/rest/api/`. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

#|
|| **Task** | **Previous version** | **REST 3.0** ||
|| Employees per request | All employees accessible to the user, the `USER_ID` filter is optional | One employee, the `userId` filter is required ||
|| Field set | All record fields, including IP addresses, coordinates, schedule, and shift | `id`, `userId`, `startTime`, `endTime`, `duration`, `breakLength`, `state`, `isApproved`, `comments`, [field descriptions](./timeman-record-field-list.md) ||
|| Field codes in the request | Uppercase, for example `USER_ID` | camelCase, for example `userId` ||
|| Filtering by period | The `RECORDED_START_TIMESTAMP` field in Unix format | The `startTime` field in ISO 8601 format ||
|| Pagination | `start`, 50 records per page | `pagination`, up to 1000 records ||
|| Record by ID | [timeman.worktimerecord.get](./timeman-worktimerecord-get.md) | No separate method ||
|| Workday comments | No | The `comments` field and the [timeman.record.comment.list](./timeman-record-comment-list.md) method ||
|| No access to records | Empty array `[]` without an error | The `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION` error ||
|#

> Quick navigation: [previous-version methods](#all-methods) | [REST 3.0 methods](#rest-v3)
>
> User documentation: [Worktime](https://helpdesk.bitrix24.com/open/24856218/)

## Getting Started

1. Retrieve the employee ID with the [user.get](../../user/user-get.md) method
2. Retrieve records for the required period:
    - in the previous version — with the [timeman.worktimerecord.list](./timeman-worktimerecord-list.md) method, with conditions on `USER_ID` and `RECORDED_START_TIMESTAMP` in `filter`. Request the next page with `start` set to the `next` field of the response
    - in REST 3.0 — with the [timeman.record.list](./timeman-record-list.md) v 3.0 method, with conditions on `userId` and `startTime` in `filter`
3. In the previous version, retrieve a single record by ID with the [timeman.worktimerecord.get](./timeman-worktimerecord-get.md) method. The ID of the current day's record is returned by [timeman.status](../base/timeman-status.md)
4. In REST 3.0, retrieve workday comments: add the `comments` field to `select` in [timeman.record.list](./timeman-record-list.md), or pass record IDs to [timeman.record.comment.list](./timeman-record-comment-list.md)
5. In REST 3.0, check record fields with the [timeman.record.field.list](./timeman-record-field-list.md) and [timeman.record.field.get](./timeman-record-field-get.md) methods if you need to see which fields are available in the response, filter, and sorting

## Section Limitations

### Previous Version

- The [timeman.worktimerecord.list](./timeman-worktimerecord-list.md) and [timeman.worktimerecord.get](./timeman-worktimerecord-get.md) methods do not return an access error: without record read permission, the list comes back as an empty array `[]`, and a record of an inaccessible employee comes back as an empty array instead of an object. Permissions are described in [Access Permissions](../index.md#access)
- Date fields in the [timeman.worktimerecord.list](./timeman-worktimerecord-list.md) filter are accepted only in the date format from the Bitrix24 settings, see the `filter` parameter description for details

### REST 3.0

- Only one employee ID can be passed in a single request to [timeman.record.list](./timeman-record-list.md).
- Access to time tracking records depends on read permissions and subordination settings, see [Access Permissions](../index.md#access) for details.
- The [timeman.record.list](./timeman-record-list.md) and [timeman.record.comment.list](./timeman-record-comment-list.md) methods are available only to company employees. An extranet user receives the `allowed_only_intranet_user` error.
- You can pass up to 1000 records to [timeman.record.comment.list](./timeman-record-comment-list.md). If at least one record does not exist or is inaccessible, the method returns an access error for the entire request.


## Relation to Other Objects

**User.** In [timeman.worktimerecord.list](./timeman-worktimerecord-list.md), the employee ID is passed in `filter.USER_ID`, and in [timeman.record.list](./timeman-record-list.md) v 3.0, in `filter.userId`. It can be obtained using the [user.get](../../user/user-get.md) method.

**Work Reports.** In addition to workday records, an employee submits daily, weekly, or monthly work reports to their supervisor. A report does not reference a record by ID: match them by employee and period. You can retrieve reports with the methods of the [Work Reports](../fullreport/index.md) section.

**Current Workday.** The [timeman.status](../base/timeman-status.md) method returns the ID of the current workday's record in the `ID` field. You can use it to retrieve the record with the [timeman.worktimerecord.get](./timeman-worktimerecord-get.md) method.

**Work Schedule.** In a previous-version record, the `scheduleId` field contains the work schedule ID. You can retrieve the schedule with the [timeman.schedule.get](../schedule/timeman-schedule-get.md) method.


## Previous-Version Methods {#all-methods}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the methods: depends on the method, see [Access Permissions](../index.md#access) for details

#|
|| **Method** | **Description** ||
|| [timeman.worktimerecord.get](./timeman-worktimerecord-get.md) | Returns a work time record by ID ||
|| [timeman.worktimerecord.list](./timeman-worktimerecord-list.md) | Returns a list of employee work time records ||
|#

## REST 3.0 Methods {#rest-v3}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the methods: depends on the method, see [Access Permissions](../index.md#access) for details

Methods are called at an address with `/rest/api/`. The call specifics and response format are described in the [REST 3.0 overview](../../rest-v3.md).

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

- [{#T}](./timeman-worktimerecord-list.md)
- [{#T}](./timeman-worktimerecord-get.md)
- [{#T}](./timeman-record-list.md)
- [{#T}](./timeman-record-comment-list.md)
- [{#T}](../index.md)
- [{#T}](../../rest-v3.md)
