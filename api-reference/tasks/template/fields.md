# Task Template Fields

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

This page describes the fields of a task template object. For an overview of template methods, see [Task Templates](./index.md).

The fields in the table are used in requests to [tasks.template.add](./tasks-template-add.md) and [tasks.template.update](./tasks-template-update.md), and are returned in responses from template methods. To retrieve the current field metadata for a specific account, use [tasks.template.fields](./tasks-template-fields.md).

Choose the source according to your task:

- [Task Template Fields](./fields.md) — to understand field purposes and allowed values
- [tasks.template.fields](./tasks-template-fields.md) — to retrieve field metadata for a specific account
- [tasks.template.get](./tasks-template-get.md) — to retrieve saved template values by identifier
- [tasks.template.add](./tasks-template-add.md) and [tasks.template.update](./tasks-template-update.md) — to pass fields when creating or updating a template

The field type in the table describes the REST API data format. The set and types of `UF_*` custom fields depend on the settings of a specific account.

Access to tasks is required to work with templates. Available actions and some field values depend on the user's permissions and account settings.

#|
|| **Name**
`type` | **Description** ||
|| **ID**
 [`integer`](../../data-types.md) | Template identifier. In [tasks.template.add](./tasks-template-add.md), the input field `ID` is ignored and removed before saving ||
|| **PARENT_ID**
[`integer`](../../data-types.md) | Parent task identifier. If no task with this identifier exists, `0` is saved. Default is `null` ||
|| **TITLE**
[`string`](../../data-types.md) | Template title ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Template description ||
|| **PRIORITY**
[`enum`](../../data-types.md) | Priority. Possible values:
- `2` — high
- `1` — medium
- `0` — low

Default is `1`. The method saves a value outside the list as `1` ||
|| **GROUP_ID**
[`integer`](../../data-types.md) | Project identifier. Default is `null` ||
|| **STAGE_ID**
[`integer`](../../data-types.md) | Stage identifier. Always `0`: the passed value is ignored ||
|| **CREATED_BY**
[`integer`](../../data-types.md) | Creator identifier. When a user without administrator permissions creates a template, the calling user becomes the creator, and the passed value is ignored. An administrator can specify a different creator. On template update, the creator does not change, and the passed value is ignored. Templates for new employees are an exception to these rules ||
|| **RESPONSIBLE_ID**
[`integer`](../../data-types.md) | Responsible person identifier ||
|| **DEPENDS_ON**
 [`array`](../../data-types.md) | Array of template identifiers that the current template depends on. In the response from [tasks.template.fields](./tasks-template-fields.md), this field is described as `integer`, but in examples and when passed to [tasks.template.add](./tasks-template-add.md) and [tasks.template.update](./tasks-template-update.md), an array is used ||
|| **RESPONSIBLES**
[`array`](../../data-types.md) | List of responsible persons ||
|| **ACCOMPLICES**
[`array`](../../data-types.md) | List of participants ||
|| **AUDITORS**
[`array`](../../data-types.md) | List of auditors ||
|| **STATUS**
[`enum`](../../data-types.md) | Template status. Always `1`: a value passed to [tasks.template.add](./tasks-template-add.md) and [tasks.template.update](./tasks-template-update.md) is ignored ||
|| **MULTITASK**
[`enum`](../../data-types.md) | Multitasking indicator. Possible values:
- `Y` — yes
- `N` — no

Default is `N` ||
|| **REPLICATE**
[`enum`](../../data-types.md) | Recurring task indicator. Possible values:
- `Y` — yes
- `N` — no

Default is `N` ||
|| **SITE_ID**
[`string`](../../data-types.md) | Site identifier ||
|| **TASK_CONTROL**
[`enum`](../../data-types.md) | Accept work. Possible values:
- `Y` — yes
- `N` — no

Default is `N` ||
|| **ADD_IN_REPORT**
[`enum`](../../data-types.md) | Add to report. Possible values:
- `Y` — yes
- `N` — no

Always `N`: the passed value is ignored ||
|| **XML_ID**
[`string`](../../data-types.md) | External identifier. Always `null`: the passed value is ignored ||
|| **DEADLINE_AFTER**
[`integer`](../../data-types.md) | Task deadline in seconds from the moment the task is created from the template, for example, `86400` — one day later.

Default is `null` ||
|| **START_DATE_PLAN_AFTER**
[`integer`](../../data-types.md) | Planned task start in seconds from the moment the task is created from the template.

Default is `null` ||
|| **END_DATE_PLAN_AFTER**
[`integer`](../../data-types.md) | Planned task completion in seconds from the moment the task is created from the template.

Default is `null` ||
|| **TPARAM_TYPE**
[`enum`](../../data-types.md) | Template type. Possible values:
- `1` — template for new employees
- `null` — regular template

Default is `null` ||
|| **TPARAM_REPLICATION_COUNT**
[`integer`](../../data-types.md) | Number of created tasks. Default is `0` ||
|| **REPLICATE_TYPE**
[`integer`](../../data-types.md) | Recurrence type. Default is `null` ||
|| **REPLICATE_PARAMS**
[`object`](../../data-types.md) | Template replication parameters [(detailed description)](#replicate_params) ||
|| **BASE_TEMPLATE_ID**
[`integer`](../../data-types.md) | Parent template identifier.

Default is `0` ||
|| **TEMPLATE_CHILDREN_COUNT**
[`integer`](../../data-types.md) | Number of child templates. Read-only, the passed value is ignored.

Default is `0` ||
|| **UF_CRM_TASK**
[`array`](../../data-types.md) | Link to CRM items. IDs are passed with a type prefix, for example, `L_15` for a lead or `D_27` for a deal ||
|| **UF_TASK_WEBDAV_FILES**
[`array`](../../data-types.md) | Drive files ||
|| **UF_* fields**
[`object`](../../data-types.md) | Custom fields of the object ||
|#

{% note info "" %}

To obtain a complete list of custom fields for a specific account, use the [tasks.template.fields](./tasks-template-fields.md) method.

{% endnote %}

## REPLICATE_PARAMS Parameter {#replicate_params}

### General Replication Parameters

#|
|| **Name**
`type` | **Description** ||
|| **PERIOD**
[`string`](../../data-types.md) | Type of repetition.

Possible values: `daily`, `weekly`, `monthly`, `yearly` ||
|| **START_DATE**
[`datetime`](../../data-types.md) | Start date and time of repetition in the date and time format of your Bitrix24, for example `12/31/2026 14:00:00`
||
|| **TIME**
[`string`](../../data-types.md) | Start time in the format `HH:MI`.

Default is `05:00` ||
|| **REPEAT_TILL**
[`string`](../../data-types.md) | Repetition end mode.

Possible values:
- `endless` — repetition without date and count limits
- `times` — repetition limited by the number of runs in `TIMES`
- `date` — repetition until the date specified in `END_DATE` ||
|| **TIMES**
[`integer`](../../data-types.md) | Number of repetitions.

Used when `REPEAT_TILL = times` ||
|| **END_DATE**
[`datetime`](../../data-types.md) | End date of repetition in the date and time format of your Bitrix24, for example `12/31/2026 14:00:00`.

Used when `REPEAT_TILL = date`
||
|| **NEXT_EXECUTION_TIME**
[`datetime`](../../data-types.md) | Date and time of the next execution ||
|| **DEADLINE_TYPE**
[`string`](../../data-types.md) | The `creation_day` value sets the deadline to the day the task is created. A positive `DEADLINE_OFFSET` takes precedence ||
|| **DEADLINE_OFFSET**
[`integer`](../../data-types.md) | Deadline offset relative to the start time. A positive value takes precedence over `DEADLINE_TYPE = creation_day`. If the value is zero or empty and `DEADLINE_TYPE` is not `creation_day`, the task is created without a deadline ||
|#

### Parameters for Daily Repetition `PERIOD = daily`

#|
|| **Name**
`type` | **Description** ||
|| **EVERY_DAY**
[`integer`](../../data-types.md) | Repetition interval in days.

Value from `1` ||
|| **WORKDAY_ONLY**
[`string`](../../data-types.md) | Consider only working days.

Possible values: `Y`, `N` ||
|| **DAILY_MONTH_INTERVAL**
[`integer`](../../data-types.md) | Additional interval for daily repetition.

Value from `0` ||
|#

### Parameters for Weekly Repetition `PERIOD = weekly`

#|
|| **Name**
`type` | **Description** ||
|| **EVERY_WEEK**
[`integer`](../../data-types.md) | Repetition interval in weeks.

Value from `1` ||
|| **WEEK_DAYS**
[`array`](../../data-types.md) | Days of the week for execution.

Possible values for array elements: `1..7`.

`1` — Monday, `2` — Tuesday, `3` — Wednesday, `4` — Thursday, `5` — Friday, `6` — Saturday, `7` — Sunday ||
|#

### Parameters for Monthly Repetition `PERIOD = monthly`

#|
|| **Name**
`type` | **Description** ||
|| **MONTHLY_TYPE**
[`integer`](../../data-types.md) | Type of monthly repetition.

Possible values: 
- `1` — by day of the month
- `2` — by day of the week ||
|| **MONTHLY_DAY_NUM**
[`integer`](../../data-types.md) | Day of the month.

Used when `MONTHLY_TYPE = 1`, value from `1` ||
|| **MONTHLY_MONTH_NUM_1**
[`integer`](../../data-types.md) | Month interval for the "by day of the month" scheme.

Used when `MONTHLY_TYPE = 1`, value from `1` ||
|| **MONTHLY_WEEK_DAY_NUM**
[`integer`](../../data-types.md) | Week number in the month.

Used when `MONTHLY_TYPE = 2`, possible values: `0..4`.

`0` — first week, `1` — second, `2` — third, `3` — fourth, `4` — last ||
|| **MONTHLY_WEEK_DAY**
[`integer`](../../data-types.md) | Day of the week in the "by day of the week" scheme.

Used when `MONTHLY_TYPE = 2`, possible values: `0..6`.

`0` — Monday, `1` — Tuesday, `2` — Wednesday, `3` — Thursday, `4` — Friday, `5` — Saturday, `6` — Sunday ||
|| **MONTHLY_MONTH_NUM_2**
[`integer`](../../data-types.md) | Month interval for the "by day of the week" scheme.

Used when `MONTHLY_TYPE = 2`, value from `1` ||
|#

### Parameters for Yearly Repetition `PERIOD = yearly`

#|
|| **Name**
`type` | **Description** ||
|| **YEARLY_TYPE**
[`integer`](../../data-types.md) | Type of yearly repetition.

Possible values:
- `1` — by day of the month
- `2` — by day of the week ||
|| **YEARLY_DAY_NUM**
[`integer`](../../data-types.md) | Day of the month.

Used when `YEARLY_TYPE = 1`, value from `1` ||
|| **YEARLY_MONTH_1**
[`integer`](../../data-types.md) | Month for the "by day of the month" scheme.

Used when `YEARLY_TYPE = 1`, possible values: `0..11`.

`0` — January, `1` — February, `2` — March, `3` — April, `4` — May, `5` — June, `6` — July, `7` — August, `8` — September, `9` — October, `10` — November, `11` — December ||
|| **YEARLY_WEEK_DAY_NUM**
[`integer`](../../data-types.md) | Week number in the month.

Used when `YEARLY_TYPE = 2`, possible values: `0..4`.

`0` — first week, `1` — second, `2` — third, `3` — fourth, `4` — last ||
|| **YEARLY_WEEK_DAY**
[`integer`](../../data-types.md) | Day of the week in the "by day of the week" scheme.

Used when `YEARLY_TYPE = 2`, possible values: `0..6`.

`0` — Monday, `1` — Tuesday, `2` — Wednesday, `3` — Thursday, `4` — Friday, `5` — Saturday, `6` — Sunday ||
|| **YEARLY_MONTH_2**
[`integer`](../../data-types.md) | Month for the "by day of the week" scheme.

Used when `YEARLY_TYPE = 2`, possible values: `0..11`.

`0` — January, `1` — February, `2` — March, `3` — April, `4` — May, `5` — June, `6` — July, `7` — August, `8` — September, `9` — October, `10` — November, `11` — December ||
|#
