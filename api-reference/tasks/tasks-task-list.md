# Get Task List tasks.task.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

The method has a REST 3.0 version with the same name — [tasks.task.list](./tasks-task-list-rest-v3.md). It is called at an address with `/rest/api/`. It returns tasks in `result.items` instead of `result.tasks` and selects pages with the `pagination` parameter instead of `start`.

{% endnote %}

The method `tasks.task.list` retrieves a list of tasks with pagination. It replaces the deprecated method [task.items.getlist](./deprecated/task-items-get-list.md).

Which tasks are included in the list depends on the user's permissions:
- administrator — all tasks
- manager — tasks of their employees
- others — only tasks available to them

An external participant from a collab does not see tasks of a project they are not a member of, unless they participate in the task.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

All parameters are optional.

#|
|| **Name**
`type` | **Description** ||
|| **order**
[`object`](../data-types.md) | An object for sorting the task list in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

The sorting direction can take the following values:

- `asc` — ascending
- `desc` — descending

By default, it sorts in descending order by `ID`.

The field for sorting can take the following values:
- `ID` — task identifier
- `TITLE` — task title
- `TIME_SPENT_IN_LOGS` — time spent recorded in the change history
- `DATE_START` — task start date
- `CREATED_DATE` — task creation date
- `CHANGED_DATE` — last task modification date
- `CLOSED_DATE` — task completion date
- `ACTIVITY_DATE` — date of last activity
- `START_DATE_PLAN` — planned start date for task execution
- `END_DATE_PLAN` — planned completion date for task execution
- `DEADLINE` — task deadline
- `REAL_STATUS` — task status
- `STATUS_COMPLETE` — task completion flag
- `PRIORITY` — task priority
- `MARK` — task performance rating
- `CREATED_BY_LAST_NAME` — last name of the Creator
- `RESPONSIBLE_LAST_NAME` — last name of the Participant
- `GROUP_ID` — identifier of the working group
- `TIME_ESTIMATE` — time allocated for the task
- `ALLOW_CHANGE_DEADLINE` — flag allowing the Participant to change the deadline
- `ALLOW_TIME_TRACKING` — flag enabling time tracking for the task
- `MATCH_WORK_TIME` — flag indicating the need to skip weekends
- `FAVORITE` — flag indicating that the task has been added to favorites
- `SORTING` — sorting index
- `IS_PINNED` — pinned status
- `IS_PINNED_IN_GROUP` — pinned in group status

||
|| **filter**
[`object`](../data-types.md) | An object for filtering the task list in the format `{"field_1": "value_1", ... "field_N": "value_N"}`. The filterable fields can take the following values:

- `ID` — task identifier
- `PARENT_ID` — parent task identifier
- `GROUP_ID` — working group identifier
- `CREATED_BY` — Creator
- `STATUS_CHANGED_BY` — user who last changed the task status
- `PRIORITY` — priority
- `FORUM_TOPIC_ID` — forum topic identifier
- `RESPONSIBLE_ID` — Participant
- `TITLE` — task title. A value without the `%` and `_` characters is searched as a substring: `"report"` finds the task "Quarterly report". A value with `%` or `_` works as a mask for the whole title: `%` matches any number of characters, `_` matches a single character. For example, `"Report%"` finds tasks whose title starts with "Report". With the `=` prefix — `"=TITLE"` — the method searches for an exact match, and `%` and `_` are treated as regular characters
- `TAG` — task tag
- `REAL_STATUS` — task status. Corresponds to the `status` field in the response.
    - `2` — waiting for execution
    - `3` — in progress
    - `4` — awaiting control
    - `5` — completed
    - `6` — deferred
- `STATUS` — status for sorting. Corresponds to the `subStatus` field in the response. Similar to `REAL_STATUS`, but has three additional meta-statuses:
    - `-3` — task is almost overdue
    - `-2` — unviewed task
    - `-1` — overdue task
- `MARK` — rating
- `SITE_ID` — site identifier
- `ADD_IN_REPORT` — task in report
- `DATE_START` — start date
- `DEADLINE` — deadline
- `CREATED_DATE` — creation date
- `CLOSED_DATE` — completion date
- `CHANGED_DATE` — last modification date
- `ACCOMPLICE` — identifier of the Participant
- `AUDITOR` — identifier of the observer
- `DEPENDS_ON` — identifier of the previous task
- `ONLY_ROOT_TASKS` — only root tasks and subtasks without access to the parent
- `STAGE_ID` — stage
- `SPRINT_ID` — sprint identifier
- `BACKLOG_ID` — backlog identifier
- `UF_CRM_TASK` — binding to CRM entities
- `FAVORITE` — the task is in the current user's Favorites, `Y` or `N`
- `IS_PINNED` — the task is pinned by the current user in the task list, `Y` or `N`
- `IS_PINNED_IN_GROUP` — the task is pinned by the current user in the group's task list, `Y` or `N`
- `IS_MUTED` — "Mute" mode is enabled for the task for the current user, `Y` or `N`

To get tasks from Favorites, pass `"FAVORITE": "Y"` in the filter. `"::SUBFILTER-PARAMS": {"FAVORITE": "Y"}` returns the same list. The Favorites, pinned, and "Mute" mode flags are changed by the methods in the [User Actions on Task](./user-actions/index.md) section.

You can specify the type of filtering before the name of the filterable field:
- `!` — not equal
- `<` — less than
- `<=` — less than or equal to
- `>` — greater than
- `>=` — greater than or equal to

By default, records are not filtered ||
|| **select**
[`array`](../data-types.md) | An array containing a [list of fields](./fields.md) to select.

By default, the system returns only those fields stored in the record — without additional data calculated on the fly.

{% note warning %}

Always specify fields in `select`. The default set of fields may change.

{% endnote %}
||
|| **params**
[`object`](../data-types.md) | Field groups the method adds to each task: result, time spent, description for the mobile app [(detailed description)](#params).

By default, these fields are not returned ||
|| **start**
[`integer`](../data-types.md) | How many records to skip from the beginning of the list. A page contains no more than 50 records.

To retrieve the second page, pass `50`; for the third page, pass `100`. For page `N`, calculate the value with the formula `start = (N - 1) * 50`.

Default is `0`, the first page ||
|#

### Parameter params {#params}

Each key adds its own group of fields to the response. The fields are returned for any key value, even `false` or `"N"`. To omit them, do not pass the key.

#|
|| **Name**
`type` | **Description** ||
|| **WITH_RESULT_INFO**
[`boolean`](../data-types.md) | Adds fields about the task result: `taskRequireResult`, `taskHasOpenResult`, `taskHasResult` ||
|| **WITH_TIMER_INFO**
[`boolean`](../data-types.md) | Adds fields about time spent: `timeElapsed`, `timerIsRunningForCurrentUser` ||
|| **WITH_PARSED_DESCRIPTION**
[`boolean`](../data-types.md) | Adds the `parsedDescription` field — the task description prepared for the mobile app ||
|#

The fields are described in detail in the [Additional Task Fields](#extra-fields) section.

## Code Examples

{% include [Examples Note](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"DEADLINE":"asc","PRIORITY":"desc"},"filter":{"!STATUS":6,">=DEADLINE":"'"$(date +%Y-%m-%d)"'","RESPONSIBLE_ID":547,"::SUBFILTER-PARAMS":{"FAVORITE":"Y"}},"select":["ID","TITLE","DESCRIPTION","STATUS","subStatus","DEADLINE","CREATED_DATE","RESPONSIBLE_ID","ACCOMPLICES","AUDITORS","TAGS","COUNTERS","PRIORITY","MARK"],"params":{"WITH_TIMER_INFO":true,"WITH_RESULT_INFO":true,"WITH_PARSED_DESCRIPTION":true}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"DEADLINE":"asc","PRIORITY":"desc"},"filter":{"!STATUS":6,">=DEADLINE":"'"$(date +%Y-%m-%d)"'","RESPONSIBLE_ID":547,"::SUBFILTER-PARAMS":{"FAVORITE":"Y"}},"select":["ID","TITLE","DESCRIPTION","STATUS","subStatus","DEADLINE","CREATED_DATE","RESPONSIBLE_ID","ACCOMPLICES","AUDITORS","TAGS","COUNTERS","PRIORITY","MARK"],"params":{"WITH_TIMER_INFO":true,"WITH_RESULT_INFO":true,"WITH_PARSED_DESCRIPTION":true},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/tasks.task.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of a single task in result.tasks. Only the fields read below are typed here;
    // the request selects more — add them to this type as you start using them.
    type TaskListItem = {
      id: string
      title: string
      status: string
      deadline: ISODate | null
      responsibleId: string
    }

    try {
      // tasks.task.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<{ tasks: TaskListItem[] }>({
        method: 'tasks.task.list',
        params: {
          // Sorting: nearest deadline first, then higher priority
          order: { DEADLINE: 'asc', PRIORITY: 'desc' },
          filter: {
            '!STATUS': 6, // exclude deferred tasks
            '>=DEADLINE': new Date().toISOString().split('T')[0], // not overdue (UTC date; adjust to the account time zone if needed)
            RESPONSIBLE_ID: 547, // tasks of a specific responsible person
            '::SUBFILTER-PARAMS': { FAVORITE: 'Y' } // favorites only
          },
          // Request only the fields you need
          select: [
            'ID', 'TITLE', 'DESCRIPTION', 'STATUS', 'subStatus',
            'DEADLINE', 'CREATED_DATE', 'RESPONSIBLE_ID',
            'ACCOMPLICES', 'AUDITORS', 'TAGS', 'COUNTERS',
            'PRIORITY', 'MARK'
          ],
          // Extra computed data
          params: {
            WITH_TIMER_INFO: true,
            WITH_RESULT_INFO: true,
            WITH_PARSED_DESCRIPTION: true
          },
          // Page offset (not the page number): the page size is fixed at 50, so the
          // Nth page is start = (N - 1) * 50.
          start: 0
        },
        requestId: Text.getUuidRfc4122() // optional unique tracking id for this request
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const tasks = response.getData()!.result.tasks
        // getTotal() is deprecated (removed in SDK 2.0); for the full match count fetch
        // everything via a list helper (see above) and read its length.
        console.info(`Loaded ${tasks.length} tasks (one page)`)
        for (const task of tasks) {
          console.info(`#${task.id}: ${task.title}`)
        }
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function listTasks() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // tasks.task.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'tasks.task.list',
            params: {
              // Sorting: nearest deadline first, then higher priority
              order: { DEADLINE: 'asc', PRIORITY: 'desc' },
              filter: {
                '!STATUS': 6, // exclude deferred tasks
                '>=DEADLINE': new Date().toISOString().split('T')[0], // not overdue (UTC date; adjust to the account time zone if needed)
                RESPONSIBLE_ID: 547, // tasks of a specific responsible person
                '::SUBFILTER-PARAMS': { FAVORITE: 'Y' } // favorites only
              },
              // Request only the fields you need
              select: [
                'ID', 'TITLE', 'DESCRIPTION', 'STATUS', 'subStatus',
                'DEADLINE', 'CREATED_DATE', 'RESPONSIBLE_ID',
                'ACCOMPLICES', 'AUDITORS', 'TAGS', 'COUNTERS',
                'PRIORITY', 'MARK'
              ],
              // Extra computed data
              params: {
                WITH_TIMER_INFO: true,
                WITH_RESULT_INFO: true,
                WITH_PARSED_DESCRIPTION: true
              },
              // Page offset (not the page number): the page size is fixed at 50, so the
              // Nth page is start = (N - 1) * 50.
              start: 0
            },
            requestId: B24Js.Text.getUuidRfc4122() // optional unique tracking id for this request
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const tasks = response.getData().result.tasks
          // getTotal() is deprecated (removed in SDK 2.0); for the full match count fetch
          // everything via a list helper (see above) and read its length.
          console.info(`Loaded ${tasks.length} tasks (one page)`)
          for (const task of tasks) {
            console.info(`#${task.id}: ${task.title}`)
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listTasks)
    </script>
    ```

- Python

    ```python
    from datetime import date

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    order = {
        "DEADLINE": "asc",
        "PRIORITY": "desc",
    }
    filter = {
        "!STATUS": 6,
        ">=DEADLINE": date.today().isoformat(),
        "RESPONSIBLE_ID": 547,
        "::SUBFILTER-PARAMS": {
            "FAVORITE": "Y",
        },
    }
    select = [
        "ID",
        "TITLE",
        "DESCRIPTION",
        "STATUS",
        "subStatus",
        "DEADLINE",
        "CREATED_DATE",
        "RESPONSIBLE_ID",
        "ACCOMPLICES",
        "AUDITORS",
        "TAGS",
        "COUNTERS",
        "PRIORITY",
        "MARK",
    ]
    params = {
        "WITH_TIMER_INFO": True,
        "WITH_RESULT_INFO": True,
        "WITH_PARSED_DESCRIPTION": True,
    }

    try:
        bitrix_response = client.tasks.task.list(
            order=order,
            filter=filter,
            select=select,
            params=params,
            start=0,
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'tasks.task.list',
                [
                    'order' => [
                        'DEADLINE' => 'asc',
                        'PRIORITY' => 'desc'
                    ],
                    'filter' => [
                        '!STATUS' => 6,
                        '>=DEADLINE' => date('Y-m-d'),
                        'RESPONSIBLE_ID' => 547,
                        '::SUBFILTER-PARAMS' => ['FAVORITE' => 'Y']
                    ],
                    'select' => [
                        'ID', 'TITLE', 'DESCRIPTION', 'STATUS', 'subStatus',
                        'DEADLINE', 'CREATED_DATE', 'RESPONSIBLE_ID',
                        'ACCOMPLICES', 'AUDITORS', 'TAGS', 'COUNTERS',
                        'PRIORITY', 'MARK'
                    ],
                    'params' => [
                        'WITH_TIMER_INFO' => true,
                        'WITH_RESULT_INFO' => true,
                        'WITH_PARSED_DESCRIPTION' => true,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching tasks: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.task.list',
        {
            // Sorting
            order: {
                'DEADLINE': 'asc',
                'PRIORITY': 'desc'
            },
            // Filtering
            filter: {
                '!STATUS': 6, // Exclude deferred tasks
                '>=DEADLINE': new Date().toISOString().split('T')[0], // Not overdue
                'RESPONSIBLE_ID': 547, // Tasks of a specific responsible person
                '::SUBFILTER-PARAMS': { 'FAVORITE': 'Y' } // Favorite tasks only
            },
            // Fields to select
            select: [
                'ID',
                'TITLE',
                'DESCRIPTION',
                'STATUS',
                'subStatus',
                'DEADLINE',
                'CREATED_DATE',
                'RESPONSIBLE_ID',
                'ACCOMPLICES',
                'AUDITORS',
                'TAGS',
                'COUNTERS',
                'PRIORITY',
                'MARK'
            ],
            // Additional parameters
            params: {
                'WITH_TIMER_INFO': true,
                'WITH_RESULT_INFO': true,
                'WITH_PARSED_DESCRIPTION': true,
            },
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.task.list',
        [
            'order' => [
                'DEADLINE' => 'asc',
                'PRIORITY' => 'desc'
            ],
            'filter' => [
                '!STATUS' => 6,
                '>=DEADLINE' => date('Y-m-d'),
                'RESPONSIBLE_ID' => 547,
                '::SUBFILTER-PARAMS' => ['FAVORITE' => 'Y']
            ],
            'select' => [
                'ID', 'TITLE', 'DESCRIPTION', 'STATUS', 'subStatus',
                'DEADLINE', 'CREATED_DATE', 'RESPONSIBLE_ID',
                'ACCOMPLICES', 'AUDITORS', 'TAGS', 'COUNTERS',
                'PRIORITY', 'MARK'
            ],
            'params' => [
                'WITH_TIMER_INFO' => true,
                'WITH_RESULT_INFO' => true,
                'WITH_PARSED_DESCRIPTION' => true,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "tasks.task.list", b24.Params{
    	"order": b24.Params{
    		"DEADLINE": "asc",
    		"PRIORITY": "desc",
    	},
    	"filter": b24.Params{
    		"!STATUS":        6,
    		">=DEADLINE":     time.Now().Format("2006-01-02"),
    		"RESPONSIBLE_ID": 547,
    		"::SUBFILTER-PARAMS": b24.Params{
    			"FAVORITE": "Y",
    		},
    	},
    	"select": []string{"ID", "TITLE", "DESCRIPTION", "STATUS", "subStatus", "DEADLINE", "CREATED_DATE", "RESPONSIBLE_ID", "ACCOMPLICES", "AUDITORS", "TAGS", "COUNTERS", "PRIORITY", "MARK"},
    	"params": b24.Params{
    		"WITH_TIMER_INFO":         true,
    		"WITH_RESULT_INFO":        true,
    		"WITH_PARSED_DESCRIPTION": true,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("tasks.task.list: %w", err)
    }

    // The method wraps the response in an object with the "tasks" key.
    raw, ok := b24.Unwrap(res.Result, "tasks")
    if !ok {
    	return fmt.Errorf("no tasks key in the response")
    }

    var items []struct {
    	ID            b24.ID `json:"id"`
    	Title         string `json:"title"`
    	Description   string `json:"description"`
    	Deadline      string `json:"deadline"`
    	CreatedDate   string `json:"createdDate"`
    	ResponsibleID b24.ID `json:"responsibleId"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "order": {"DEADLINE": "asc", "PRIORITY": "desc"},
        "filter": {
            "!STATUS": 6,
            ">=DEADLINE": "2030-03-01",
            "RESPONSIBLE_ID": 547,
            "::SUBFILTER-PARAMS": {"FAVORITE": "Y"}
        },
        "select": [
            "ID",
            "TITLE",
            "DESCRIPTION",
            "STATUS",
            "subStatus",
            "DEADLINE",
            "CREATED_DATE",
            "RESPONSIBLE_ID",
            "ACCOMPLICES",
            "AUDITORS",
            "TAGS",
            "COUNTERS",
            "PRIORITY",
            "MARK"
        ],
        "params": {
            "WITH_TIMER_INFO": true,
            "WITH_RESULT_INFO": true,
            "WITH_PARSED_DESCRIPTION": true
        }
    });
    let page = client.call("tasks.task.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "tasks": [
            {
                "id": "8017",
                "title": "Task Example",
                "description": "Task description with [B]formatting[/B]",
                "deadline": "2025-10-24T19:00:00+02:00",
                "createdDate": "2025-06-04T16:15:55+02:00",
                "responsibleId": "547",
                "priority": "2",
                "mark": null,
                "descriptionInBbcode": "Y",
                "lengthDeadline": "1",
                "status": "2",
                "auditors": [
                    "13",
                    "103"
                ],
                "accomplices": [],
                "group": [],
                "responsible": {
                    "id": "547",
                    "name": "Maria",
                    "link": "/company/personal/user/547/",
                    "icon": "/bitrix/images/tasks/default_avatar.png",
                    "workPosition": "Tester"
                },
                "accomplicesData": [],
                "auditorsData": {
                    "13": {
                        "id": "13",
                        "name": "John Smith",
                        "link": "/company/personal/user/13/",
                        "icon": "https://mysite.com/b17053/resize_cache/209/c0120a8d7c10d63c83e32398d1ec4d9e/main/c8dd225a1c6ea0a25722d01644b90fe4/8b.jpg",
                        "workPosition": "System Administrator"
                    },
                    "103": {
                        "id": "103",
                        "name": "Samantha Johnson",
                        "link": "/company/personal/user/103/",
                        "icon": "https://mysite.com/b17053/resize_cache/8644/c0120a8d7c10d63c83e32398d1ec4d9e/main/45f/45fff10d17d398a5583184c8350cd197/buh.jpg",
                        "workPosition": "Accountant"
                    }
                },
                "taskRequireResult": "Y",
                "taskHasOpenResult": "N",
                "taskHasResult": "Y",
                "timeElapsed": null,
                "timerIsRunningForCurrentUser": "N",
                "parsedDescription": "Task description with [B]formatting[/B]",
                "counter": {
                    "counters": {
                        "expired": 0,
                        "newComments": 0,
                        "projectExpired": 0,
                        "projectNewComments": 0,
                        "mutedExpired": 0,
                        "mutedNewComments": 0
                    },
                    "color": "gray",
                    "value": 0
                },
                "tags": {
                    "35": {
                        "id": 35,
                        "title": "arpar"
                    }
                },
                "subStatus": "2"
            }
        ]
    },
    "total": 1,
    "time": {
        "start": 1761054322,
        "finish": 1761054322.348041,
        "duration": 0.3480410575866699,
        "processing": 0,
        "date_start": "2025-10-21T16:45:22+02:00",
        "date_finish": "2025-10-21T16:45:22+02:00",
        "operating_reset_at": 1761054922,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | An object containing the response data ||
|| **result.tasks**
[`object[]`](../data-types.md) | An array of tasks. Each element is an object with [task fields](./fields.md) and [additional fields](#extra-fields).

Which fields are returned depends on `select`, `params`, and the `order` sorting ||
|| **total**
[`integer`](../data-types.md) | Total number of records found ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Additional Task Fields {#extra-fields}

Each field has its own condition, specified in its description: the required field in `select`, a key in `params`, or sorting by `DEADLINE`.

#|
|| **Name**
`type` | **Description** ||
|| **group**
[`object`](../data-types.md) | The task's group: `id`, `name`, `opened` — whether the group is open, `membersCount` — number of members, `image` — image URL, `additionalData`.

Returned as an empty array `[]` if the task is not in a group or `select` does not contain `GROUP_ID` ||
|| **creator**
[`object`](../data-types.md) | [Creator data](./fields.md#user). Returned if `select` contains `CREATED_BY` ||
|| **responsible**
[`object`](../data-types.md) | [Responsible person data](./fields.md#user). Returned if `select` contains `RESPONSIBLE_ID` ||
|| **accomplicesData**
[`object`](../data-types.md) | Participant data. The key is the user ID, the value is [user data](./fields.md#user). If there are no participants, an empty array `[]` is returned. Returned if `select` contains `ACCOMPLICES` ||
|| **auditorsData**
[`object`](../data-types.md) | Observer data in the same format as `accomplicesData`. Returned if `select` contains `AUDITORS` ||
|| **subStatus**
[`string`](../data-types.md) | Status that accounts for overdue and viewed state, for example `-1` — the task is overdue. Values are the same as for the `STATUS` filter. Returned if `select` contains `STATUS`. The regular status is returned in the `status` field ||
|| **lengthDeadline**
[`string`](../data-types.md) | `1` — the task has a deadline, `0` — it does not. Returned if the list is sorted by `DEADLINE` in ascending order ||
|| **counter**
[`object`](../data-types.md) | Task counters for the current user:
- `counters` — overdue and new comment counters: `expired` and `newComments`; for group tasks — `projectExpired` and `projectNewComments`; for tasks with muted notifications — `mutedExpired` and `mutedNewComments`
- `value` — sum of all counters
- `color` — counter color: `danger` — the task is overdue, `success` — there are new comments, `gray` — all other cases

Returned if `select` contains `COUNTERS` ||
|| **tags**
[`object`](../data-types.md) | Task tags. The key is the tag ID, the value is an object with the `id` and `title` fields. Returned if `select` contains `TAGS` ||
|| **taskRequireResult**
[`string`](../data-types.md) | `Y` — the creator requires a result report, `N` — does not. Returned with the `WITH_RESULT_INFO` key ||
|| **taskHasResult**
[`string`](../data-types.md) | `Y` — the task has a result, `N` — it does not. Returned with the `WITH_RESULT_INFO` key ||
|| **taskHasOpenResult**
[`string`](../data-types.md) | `Y` — the latest task result is open, `N` — it is not. Returned with the `WITH_RESULT_INFO` key ||
|| **timeElapsed**
[`string`](../data-types.md) | Time spent in seconds. If the current user has a timer running for the task, the timer time is added to the time from the history. Returned with the `WITH_TIMER_INFO` key. To retrieve a value rather than `null`, add the `TIME_SPENT_IN_LOGS` field to `select` ||
|| **timerIsRunningForCurrentUser**
[`string`](../data-types.md) | `Y` — the current user has a timer running for the task, `N` — does not. Returned with the `WITH_TIMER_INFO` key ||
|| **parsedDescription**
[`string`](../data-types.md) | Task description in BB code, prepared for the mobile app: tables, videos, and files are replaced with links; list and alignment markup is removed. Returned with the `WITH_PARSED_DESCRIPTION` key if the mobile tasks module is installed in Bitrix24. To retrieve text rather than an empty string, add the `DESCRIPTION` field to `select` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "Incorrect sort field"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Incorrect sort field | The `order` parameter contains a task field that cannot be sorted or a non-existent field ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./tasks-task-add.md)
- [{#T}](./tasks-task-update.md)
- [{#T}](./tasks-task-get.md)
- [{#T}](./tasks-task-delete.md)
- [{#T}](./tasks-task-get-fields.md)
- [{#T}](./tasks-task-list-rest-v3.md)
- [{#T}](../../tutorials/tasks/how-to-create-comment-with-file.md)
- [{#T}](../../tutorials/tasks/how-to-upload-file-to-task.md)
- [{#T}](../../tutorials/tasks/how-to-create-task-with-file.md)