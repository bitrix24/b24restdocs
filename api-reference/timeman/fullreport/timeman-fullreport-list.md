# Get a List of Work Reports timeman.fullreport.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method: a company employee with the "Subordination Controlled Read" or "Read All Records" access permission, [more about access](./index.md#access)

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `timeman.fullreport.list` returns a list of an employee's submitted daily, weekly, or monthly work reports.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter***
[`array`](../../data-types.md) | Conditions for filtering work reports in the format:
- `["field", "operator", value]`
- `["field", value]`, default operator is `=`

A condition on `userId` is required, for example, `["userId", 1]`. Only the `=` operator and a single employee ID work for `userId`. You can retrieve the ID with the [user.get](../../user/user-get.md) method.

Available fields:
- `userId` — identifier of the employee who wrote the work report
- `dateFrom` — start of the work report period
- `dateTo` — end of the work report period

For `dateFrom` and `dateTo`, the following operators are supported: `=`, `>`, `>=`, `<`, `<=`, `between`. Pass the value in ISO 8601 format, for example, `2026-11-01T00:00:00+01:00`.

In a work report, `dateFrom` is 00:00 on the first day of the period, and `dateTo` is 00:00 on the last day of the period, not the end of that day. Conditions compare these values as is. To retrieve work reports that overlap an interval, set two conditions: `dateTo` at or after the start of the interval and `dateFrom` before its end.

Conditions are combined only with `AND`. The method does not accept condition groups with `logic`, negations, or expressions.

[More about filtering in REST 3.0](../../rest-v3.md#filter) ||
|| **select**
[`array`](../../data-types.md) | List of fields to return in the response. If the parameter is not passed, the method returns all fields except `comments`.

Available fields:
- `id` — work report identifier
- `userId` — identifier of the employee who wrote the work report
- `periodType` — work report period type
- `dateFrom` — start of the work report period
- `dateTo` — end of the work report period
- `text` — work report text with BB codes
- `textPlain` — work report text without formatting
- `generatedText` — text prepared by artificial intelligence or an automation rule
- `generatedBy` — who prepared the text in `generatedText`
- `plans` — plans for the next period
- `assessment` — work report review status
- `assessedBy` — identifier of the employee who reviewed the work report
- `assessedAt` — work report review date and time
- `comments` — work report comments. You can specify individual comment fields with a dot, for example, `comments.textPlain`, `comments.authorId`. The set of fields is described in the [timeman.fullreport.comment.list](./timeman-fullreport-comment-list.md#item) method ||
|| **order**
[`object`](../../data-types.md) | Sorting results in the format `{ "field": "value" }`. Without this parameter, the method returns work reports from newest to oldest: by `dateFrom` in descending order, then by `id` in descending order.

Available values:
- `ASC` — ascending
- `DESC` — descending

Available fields for sorting:
- `id` — work report identifier
- `dateFrom` — start of the work report period
- `dateTo` — end of the work report period ||
|| **pagination**
[`object`](../../data-types.md) | Pagination parameters:
- `page` — page number
- `limit` — number of work reports per page, default is `50`, maximum is `1000`
- `offset` — record offset. If `page` and `limit` are provided, the offset is calculated automatically ||
|#

The method returns only submitted work reports. Drafts are not returned to anyone, including the author.

{% note info "" %}

Comments in the `comments` field are returned only if the app or webhook has access to the [timeman.fullreport.comment.list](./timeman-fullreport-comment-list.md) method. Without it, the entire request fails with an access error.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/timeman.fullreport.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["userId",1],["dateFrom","between",["2026-11-01T00:00:00+01:00","2026-11-30T23:59:59+01:00"]]],"select":["id","periodType","dateFrom","dateTo","textPlain","plans","assessment","assessedBy","assessedAt"],"order":{"dateFrom":"DESC"},"pagination":{"page":1,"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/timeman.fullreport.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["userId",1],["dateFrom","between",["2026-11-01T00:00:00+01:00","2026-11-30T23:59:59+01:00"]]],"select":["id","periodType","dateFrom","dateTo","textPlain","plans","assessment","assessedBy","assessedAt"],"order":{"dateFrom":"DESC"},"pagination":{"page":1,"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/timeman.fullreport.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FullReportItem = {
      id: number
      periodType: 'day' | 'week' | 'month' | null
      dateFrom: ISODate | null
      dateTo: ISODate | null
      textPlain: string
      plans: string
      assessment: 'pending' | 'approved' | 'disapproved' | 'notRequired' | 'confirmed'
      assessedBy: number | null
      assessedAt: ISODate | null
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FullReportListResult = {
      items: FullReportItem[]
    }

    try {
      const response = await $b24.actions.v3.call.make<FullReportListResult>({
        method: 'timeman.fullreport.list',
        params: {
          filter: [
            ['userId', 1],
            ['dateFrom', 'between', ['2026-11-01T00:00:00+01:00', '2026-11-30T23:59:59+01:00']],
          ],
          select: [
            'id',
            'periodType',
            'dateFrom',
            'dateTo',
            'textPlain',
            'plans',
            'assessment',
            'assessedBy',
            'assessedAt',
          ],
          order: {
            dateFrom: 'DESC',
          },
          pagination: {
            page: 1,
            limit: 20,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Reports fetched:', result.items.length, result.items)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function fetchFullReportList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'timeman.fullreport.list',
            params: {
              filter: [
                ['userId', 1],
                ['dateFrom', 'between', ['2026-11-01T00:00:00+01:00', '2026-11-30T23:59:59+01:00']],
              ],
              select: [
                'id',
                'periodType',
                'dateFrom',
                'dateTo',
                'textPlain',
                'plans',
                'assessment',
                'assessedBy',
                'assessedAt',
              ],
              order: {
                dateFrom: 'DESC',
              },
              pagination: {
                page: 1,
                limit: 20,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Reports fetched:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchFullReportList)
    </script>
    ```

- Python

    The method is not yet included in the list of REST 3.0 methods known to `b24pysdk`, and there is no ready-made wrapper for it. Add the method to the `Config().api_v3_methods` list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "timeman.fullreport.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["userId", 1],
                    ["dateFrom", "between", ["2026-11-01T00:00:00+01:00", "2026-11-30T23:59:59+01:00"]],
                ],
                "select": [
                    "id",
                    "periodType",
                    "dateFrom",
                    "dateTo",
                    "textPlain",
                    "plans",
                    "assessment",
                    "assessedBy",
                    "assessedAt",
                ],
                "order": {
                    "dateFrom": "DESC",
                },
                "pagination": {
                    "page": 1,
                    "limit": 20,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["dateFrom"], item["assessment"])
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'timeman.fullreport.list',
                [
                    'filter' => [
                        ['userId', 1],
                        ['dateFrom', 'between', ['2026-11-01T00:00:00+01:00', '2026-11-30T23:59:59+01:00']],
                    ],
                    'select' => [
                        'id',
                        'periodType',
                        'dateFrom',
                        'dateTo',
                        'textPlain',
                        'plans',
                        'assessment',
                        'assessedBy',
                        'assessedAt',
                    ],
                    'order' => [
                        'dateFrom' => 'DESC',
                    ],
                    'pagination' => [
                        'page' => 1,
                        'limit' => 20,
                    ],
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'timeman.fullreport.list',
        {
            filter: [
                ['userId', 1],
                ['dateFrom', 'between', ['2026-11-01T00:00:00+01:00', '2026-11-30T23:59:59+01:00']],
            ],
            select: [
                'id',
                'periodType',
                'dateFrom',
                'dateTo',
                'textPlain',
                'plans',
                'assessment',
                'assessedBy',
                'assessedAt',
            ],
            order: {
                dateFrom: 'DESC',
            },
            pagination: {
                page: 1,
                limit: 20,
            },
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'timeman.fullreport.list',
        [
            'filter' => [
                ['userId', 1],
                ['dateFrom', 'between', ['2026-11-01T00:00:00+01:00', '2026-11-30T23:59:59+01:00']],
            ],
            'select' => [
                'id',
                'periodType',
                'dateFrom',
                'dateTo',
                'textPlain',
                'plans',
                'assessment',
                'assessedBy',
                'assessedAt',
            ],
            'order' => [
                'dateFrom' => 'DESC',
            ],
            'pagination' => [
                'page' => 1,
                'limit' => 20,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "timeman.fullreport.list", b24.Params{
    	"filter": []any{
    		[]any{"userId", 1},
    		[]any{
    			"dateFrom",
    			"between",
    			[]string{"2026-11-01T00:00:00+01:00", "2026-11-30T23:59:59+01:00"},
    		},
    	},
    	"select": []string{
    		"id", "periodType", "dateFrom", "dateTo", "textPlain",
    		"plans", "assessment", "assessedBy", "assessedAt",
    	},
    	"order": b24.Params{
    		"dateFrom": "DESC",
    	},
    	"pagination": b24.Params{
    		"page":  1,
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.fullreport.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID         b24.ID  `json:"id"`
    	PeriodType *string `json:"periodType"`
    	DateFrom   string  `json:"dateFrom"`
    	DateTo     string  `json:"dateTo"`
    	TextPlain  string  `json:"textPlain"`
    	Plans      string  `json:"plans"`
    	Assessment string  `json:"assessment"`
    	AssessedBy *int    `json:"assessedBy"`
    	AssessedAt *string `json:"assessedAt"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.DateFrom, it.Assessment)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [
            ["userId", 1],
            [
                "dateFrom",
                "between",
                [
                    "2026-11-01T00:00:00+01:00",
                    "2026-11-30T23:59:59+01:00"
                ]
            ]
        ],
        "select": [
            "id",
            "periodType",
            "dateFrom",
            "dateTo",
            "textPlain",
            "plans",
            "assessment",
            "assessedBy",
            "assessedAt"
        ],
        "order": {"dateFrom": "DESC"},
        "pagination": {"page": 1, "limit": 20}
    });
    let result: Value = client.call_json("timeman.fullreport.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 145,
                "periodType": "day",
                "dateFrom": "2026-11-27T00:00:00+01:00",
                "dateTo": "2026-11-27T00:00:00+01:00",
                "textPlain": "Prepared a commercial proposal for Becker GmbH\nHeld two meetings with clients on contract renewals",
                "plans": "Review the contract with Becker GmbH with the lawyer",
                "assessment": "approved",
                "assessedBy": 5,
                "assessedAt": "2026-11-27T17:12:40+01:00"
            },
            {
                "id": 143,
                "periodType": "day",
                "dateFrom": "2026-11-26T00:00:00+01:00",
                "dateTo": "2026-11-26T00:00:00+01:00",
                "textPlain": "Processed incoming requests from the website\nUpdated the price list for partners",
                "plans": "",
                "assessment": "pending",
                "assessedBy": null,
                "assessedAt": null
            }
        ]
    },
    "time": {
        "start": 1796216736,
        "finish": 1796216736.861749,
        "duration": 0.8617489337921143,
        "processing": 0,
        "date_start": "2026-12-02T14:05:36+01:00",
        "date_finish": "2026-12-02T14:05:36+01:00",
        "operating_reset_at": 1796217300,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with response data ||
|| **items**
[`array`](../../data-types.md) | Array of [work reports](#item). The set of fields depends on `select` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Work Report Object {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Work report identifier ||
|| **userId**
[`integer`](../../data-types.md) | Identifier of the employee who wrote the work report ||
|| **periodType**
[`string`](../../data-types.md) | Type of the period the work report covers. Determined by the report's own period dates, not by the employee's current settings.

Possible values:
- `day` — day
- `week` — week
- `month` — month

`null` if the period dates are not set or the period end is earlier than the period start ||
|| **dateFrom**
[`string`](../../data-types.md) | Start of the work report period — 00:00 on the first day, in ISO 8601 format ||
|| **dateTo**
[`string`](../../data-types.md) | End of the work report period — 00:00 on the last day of the period, in ISO 8601 format ||
|| **text**
[`string`](../../data-types.md) | Text written by the employee, with BB formatting codes. May include inserted workday summaries ||
|| **textPlain**
[`string`](../../data-types.md) | Text from the `text` field without BB codes and HTML tags ||
|| **generatedText**
[`string`](../../data-types.md) | Work report text prepared by artificial intelligence or an automation rule. An empty string if there is no such text ||
|| **generatedBy**
[`string`](../../data-types.md) | Who prepared the text in the `generatedText` field.

Possible values:
- `ai` — artificial intelligence
- `robot` — automation rule

`null` if the employee wrote the work report themselves ||
|| **plans**
[`string`](../../data-types.md) | Employee's plans for the next period, with BB formatting codes ||
|| **assessment**
[`string`](../../data-types.md) | Status of the supervisor's review of the work report.

Possible values:
- `pending` — awaiting review
- `approved` — accepted
- `disapproved` — the reviewer has remarks
- `notRequired` — review is not needed because the work report is addressed to its own author
- `confirmed` — confirmed without a score ||
|| **assessedBy**
[`integer`](../../data-types.md) | Identifier of the employee who reviewed the work report. Filled in for the `approved`, `disapproved`, and `confirmed` statuses; `null` for other statuses ||
|| **assessedAt**
[`string`](../../data-types.md) | Work report review date and time in ISO 8601 format. Filled in for the `approved`, `disapproved`, and `confirmed` statuses; `null` for other statuses ||
|| **comments**
[`array`](../../data-types.md) | Feed comments on the work report in ascending order of `id`. Returned only if the field is specified in `select`. Element format: [comment object](./timeman-fullreport-comment-list.md#item).

If `select` contains `comments`, all comment fields are returned; if it contains `comments.textPlain` and similar, only the specified ones. The work report always includes the `id` field, even if it is not in `select`.

Messages in the "Discuss report" chat are not included. If a work report has no Feed post, for example, a work report prepared by artificial intelligence, the list is empty ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION",
        "message": "Error validating request object filters.",
        "validation": [
            {
                "message": "Filter for required field \"userId\" is required.",
                "field": "filter.userId"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Tool Disabled

Error Code: `TIMEMAN_TOOL_DISABLED`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Time management is disabled. | Enable the time tracking tool in the Bitrix24 settings ||
|#

#### Access Errors

Error Code: `allowed_only_intranet_user`

HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Access denied. | The method was called by a user who is not a company employee, for example, an extranet user. Call the method on behalf of a company employee ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Access denied | The user does not have permission to read this employee's time tracking. Check the time tracking permissions ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`

HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Insufficient access permissions: required scope is missing. | Add the `timeman` scope to the webhook or app ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter` | Field value must not be empty | Pass the `filter` parameter with a condition on `userId` ||
|| `filter.userId` | Required field "filter.userId" is missing | `0` was passed in `userId`. Provide the employee identifier ||
|| `userId` | This request requires data type "int" in field "userId" | Pass the employee ID as a number, not a string ||
|| `dateFrom`
`dateTo` | This request requires data type "DateTime" in field "dateFrom" | Pass the date and time in ISO 8601 format, for example, `2026-11-01T00:00:00+01:00` ||
|| `periodType` | DTO "FullReportDto" in field "periodType" requires attribute "Filterable" to perform this request | Filter only by the `userId`, `dateFrom`, `dateTo` fields ||
|| `text` | DTO "FullReportDto" in field "text" requires attribute "Sortable" to perform this request | Sort only by the `id`, `dateFrom`, `dateTo` fields ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter.userId` | Filter for required field "userId" is required | Add the `["userId", ID]` condition with the `=` operator to `filter`. The error also occurs with the `in` operator ||
|#

#### Filter Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Invalid filter "Multiple different values for filter.userId are not allowed." | Pass one employee identifier in the filter ||
|| — | Invalid filter "Operator "!=" is not supported for filter.dateFrom." | Use the `=`, `>`, `>=`, `<`, `<=`, `between` operators for `dateFrom` and `dateTo` ||
|| — | Invalid filter "Operator "between" requires an array only with 2 items." | Pass an array of two dates for `between` ||
|| — | Invalid filter "{"logic":"or","conditions":[["userId",1]]}" | Do not use condition groups with `logic`, negations, or nested groups. Pass a plain list of conditions ||
|#

#### Unknown Field

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Unknown field "foo" found in entity "FullReportDto" | Specify in `select` only fields from the parameter's list ||
|#

#### Pagination Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `limit`
`offset`
`page` | Incorrect "pagination" parameter value: {"limit":0} | Provide numeric values. `limit` must be greater than `0` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./timeman-fullreport-comment-list.md)
- [{#T}](./timeman-fullreport-field-list.md)
- [{#T}](./timeman-fullreport-field-get.md)
- [{#T}](./index.md)
- [{#T}](../record/timeman-record-list.md)
