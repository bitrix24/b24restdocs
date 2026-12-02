# Get a List of Work Report Comments timeman.fullreport.comment.list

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

The method `timeman.fullreport.comment.list` returns Feed comments on submitted work reports.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter***
[`array`](../../data-types.md) | Condition for selecting work reports in the format `["reportId", "operator", value]`.

The available field is `reportId`, the work report identifier. You can retrieve identifiers with the [timeman.fullreport.list](./timeman-fullreport-list.md) method.

Supported operators:
- `=` — a single work report, for example, `["reportId", 145]`
- `in` — from 1 to 1000 work reports, for example, `["reportId", "in", [143, 145]]`

Pass only one condition on `reportId`. Pass identifiers as numbers.

[More about filtering in REST 3.0](../../rest-v3.md#filter) ||
|| **select**
[`array`](../../data-types.md) | List of fields to return in the response. If the parameter is not passed, the method returns all fields.

Available fields:
- `id` — comment identifier
- `reportId` — work report identifier
- `authorId` — comment author identifier
- `text` — comment text with BB codes
- `textPlain` — comment text without formatting
- `createdAt` — comment publication date and time ||
|| **order**
[`object`](../../data-types.md) | Sorting results in the format `{ "id": "value" }`. Sorting is available only by `id`. Without this parameter, the method returns comments in ascending order of `id`.

Available values:
- `ASC` — ascending
- `DESC` — descending ||
|| **pagination**
[`object`](../../data-types.md) | Pagination parameters:
- `page` — page number
- `limit` — number of comments per page, default is `50`, maximum is `1000`
- `offset` — record offset. If `page` and `limit` are provided, the offset is calculated automatically

Without this parameter, the method returns all comments on the requested work reports ||
|#

If at least one work report from the filter does not exist, has not been submitted, or is inaccessible to the user, the method returns an access error for the entire request.

The method returns only published comments. System messages and messages in the "Discuss report" chat are not included. If a work report has no Feed post, for example, a work report prepared by artificial intelligence, it has no comments.

{% note tip "" %}

You can also retrieve comments together with work reports: specify the `comments` field in `select` of the [timeman.fullreport.list](./timeman-fullreport-list.md) method.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/timeman.fullreport.comment.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["reportId","in",[143,145]]],"select":["id","reportId","authorId","textPlain","createdAt"],"order":{"id":"ASC"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/timeman.fullreport.comment.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["reportId","in",[143,145]]],"select":["id","reportId","authorId","textPlain","createdAt"],"order":{"id":"ASC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/timeman.fullreport.comment.list
    ```

- JS (TS)

    The method is not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make` in `@bitrix24/b24jssdk` 1.x: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FullReportCommentItem = {
      id: number
      reportId: number
      authorId: number
      textPlain: string | null
      createdAt: ISODate | null
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FullReportCommentListResult = {
      items: FullReportCommentItem[]
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<FullReportCommentListResult>(
        'timeman.fullreport.comment.list',
        {
          filter: [
            ['reportId', 'in', [143, 145]],
          ],
          select: [
            'id',
            'reportId',
            'authorId',
            'textPlain',
            'createdAt',
          ],
          order: {
            id: 'ASC',
          },
        },
        Text.getUuidRfc4122()
      )

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Comments fetched:', result.items.length, result.items)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    The method is not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make` in `@bitrix24/b24jssdk` 1.x. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function fetchFullReportComments() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'timeman.fullreport.comment.list',
            {
              filter: [
                ['reportId', 'in', [143, 145]],
              ],
              select: [
                'id',
                'reportId',
                'authorId',
                'textPlain',
                'createdAt',
              ],
              order: {
                id: 'ASC',
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Comments fetched:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchFullReportComments)
    </script>
    ```

- Python

    The method is not yet included in the list of REST 3.0 methods known to `b24pysdk`, and there is no ready-made wrapper for it. Add the method to the `Config().api_v3_methods` list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "timeman.fullreport.comment.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["reportId", "in", [143, 145]],
                ],
                "select": ["id", "reportId", "authorId", "textPlain", "createdAt"],
                "order": {
                    "id": "ASC",
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["reportId"], item["authorId"], item["textPlain"])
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

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'timeman.fullreport.comment.list',
                [
                    'filter' => [
                        ['reportId', 'in', [143, 145]],
                    ],
                    'select' => ['id', 'reportId', 'authorId', 'textPlain', 'createdAt'],
                    'order' => [
                        'id' => 'ASC',
                    ],
                ]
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
        'timeman.fullreport.comment.list',
        {
            filter: [
                ['reportId', 'in', [143, 145]],
            ],
            select: ['id', 'reportId', 'authorId', 'textPlain', 'createdAt'],
            order: {
                id: 'ASC',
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
        'timeman.fullreport.comment.list',
        [
            'filter' => [
                ['reportId', 'in', [143, 145]],
            ],
            'select' => ['id', 'reportId', 'authorId', 'textPlain', 'createdAt'],
            'order' => [
                'id' => 'ASC',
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
    res, err := client.Core().Call(ctx, "timeman.fullreport.comment.list", b24.Params{
    	"filter": []any{
    		[]any{"reportId", "in", []int{143, 145}},
    	},
    	"select": []string{"id", "reportId", "authorId", "textPlain", "createdAt"},
    	"order": b24.Params{
    		"id": "ASC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.fullreport.comment.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID        b24.ID  `json:"id"`
    	ReportID  int     `json:"reportId"`
    	AuthorID  int     `json:"authorId"`
    	TextPlain *string `json:"textPlain"`
    	CreatedAt *string `json:"createdAt"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ReportID, it.AuthorID)
    }
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 2051,
                "reportId": 143,
                "authorId": 5,
                "textPlain": "Please add how many requests came from the website",
                "createdAt": "2026-11-26T16:40:12+01:00"
            },
            {
                "id": 2063,
                "reportId": 145,
                "authorId": 5,
                "textPlain": "Great work, the contract with Becker GmbH is our priority",
                "createdAt": "2026-11-27T17:12:58+01:00"
            }
        ]
    },
    "time": {
        "start": 1796216767,
        "finish": 1796216767.738697,
        "duration": 0.7386970520019531,
        "processing": 0,
        "date_start": "2026-12-02T14:06:07+01:00",
        "date_finish": "2026-12-02T14:06:07+01:00",
        "operating_reset_at": 1796217360,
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
[`array`](../../data-types.md) | Array of [comments](#item). The set of fields depends on `select`. An empty array if the work reports have no comments ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Comment Object {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Comment identifier ||
|| **reportId**
[`integer`](../../data-types.md) | Identifier of the work report the comment belongs to ||
|| **authorId**
[`integer`](../../data-types.md) | Comment author identifier ||
|| **text**
[`string`](../../data-types.md) | Original comment text with BB codes ||
|| **textPlain**
[`string`](../../data-types.md) | Text from the `text` field without BB codes and HTML tags. Names of mentioned users are kept, links to files are removed ||
|| **createdAt**
[`string`](../../data-types.md) | Comment publication date and time in ISO 8601 format ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION",
        "message": "Invalid filter \"filter.reportId accepts a value with the \"=\" operator or a list with the \"in\" operator.\"."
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
|| — | Access denied | At least one work report from the filter does not exist, has not been submitted yet, or the user does not have permission to read its author's time tracking. Check the identifiers with the [timeman.fullreport.list](./timeman-fullreport-list.md) method and check the time tracking permissions ||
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
|| `filter` | Field value must not be empty | Pass the `filter` parameter with a condition on `reportId` ||
|| `reportId` | This request requires data type "int" in field "reportId" | Pass the work report ID as a number, not a string ||
|| `authorId` | DTO "FullReportCommentDto" in field "authorId" requires attribute "Filterable" to perform this request | Filter only by `reportId` ||
|| `createdAt` | DTO "FullReportCommentDto" in field "createdAt" requires attribute "Sortable" to perform this request | Sort only by `id` ||
|#

#### Filter Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Invalid filter "filter.reportId accepts a value with the "=" operator or a list with the "in" operator." | Use the `=` operator for a single work report or `in` for a list ||
|| — | Invalid filter "filter.reportId accepts a single condition." | Combine the identifiers into one condition with the `in` operator ||
|| — | Invalid filter "filter.reportId accepts from 1 to 1000 values." | Pass from 1 to 1000 identifiers in `in` ||
|#

#### Unknown Field

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Unknown field "foo" found in entity "FullReportCommentDto" | Specify in `select` and `filter` only fields from the parameter lists ||
|#

#### Pagination Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `limit`
`offset`
`page` | Incorrect "pagination" parameter value: {"limit":"abc"} | Provide numeric values. `limit` must be greater than `0` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./timeman-fullreport-list.md)
- [{#T}](./timeman-fullreport-comment-field-list.md)
- [{#T}](./timeman-fullreport-comment-field-get.md)
- [{#T}](./index.md)
- [{#T}](../record/timeman-record-comment-list.md)
