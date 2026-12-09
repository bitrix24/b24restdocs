# Get a List of Digital Workspaces v 3.0 crm.automatedsolution.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: any user. The method returns only the workspaces the user has access to

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `crm.automatedsolution.list` method returns digital workspaces with filtering, sorting, and pagination.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | List of fields to return for each workspace, for example, `["id","title"]`.

Available fields:

- `id` — digital workspace ID
- `title` — name
- `description` — description
- `primarySmartProcessTypeIds` — SPAs for which this workspace is primary
- `additionalSmartProcessTypeIds` — SPAs additionally placed in this workspace

The fields are described on the [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md#item) method page. A single field can be passed as a string: `"select": "title"`.

If the parameter is not passed, the method returns all fields ||
|| **filter**
[`array`](../../data-types.md) | Workspace selection conditions in the REST 3.0 format. [Parameter description](#filter)

If the parameter is not passed, the method returns all available workspaces ||
|| **order**
[`object`](../../data-types.md) | Sorting in the format `{"field": "direction"}`. [Parameter description](#order)

By default, ascending by `id` ||
|| **pagination**
[`object`](../../data-types.md) | Pagination parameters. [Parameter description](#pagination)

By default, the method returns the first 50 workspaces ||
|#

A workspace is included in the response if the user is a Bitrix24 administrator, has the "Edit automation solutions" permission for "Automated solutions" in CRM access permissions, or is an administrator of this workspace. The method skips other workspaces without returning an error.

The method returns SPAs as type identifiers `entityTypeId`, not as the type `id` returned in the `typeIds` field by the previous version method [crm.automatedsolution.list](./crm-automated-solution-list.md).

The method name is written in lowercase: `crm.automatedsolution.list`. For the name `crm.automatedSolution.list`, the method returns the ["Method Not Found"](#method-not-found) error.

### The filter Parameter {#filter}

A filter is an array of conditions. The method combines the conditions in the array with AND logic. A condition is written in the format `["field", "operator", value]`, for example, `["title", "in", ["Procurement", "Warehouse"]]`.

You can filter by the `id` and `title` fields. Operators:

- for `id`: `=`, `!=`, `>`, `>=`, `<`, `<=`, `in`, `between`
- for `title`: `=`, `!=`, `in`

Pass the `id` value as a number: the string `"1"` causes a validation error. The `title` value is a string of up to 255 characters. For `in`, pass a list of values, for example, `["id", "in", [1, 3]]`; for `between`, pass a pair of non-zero numbers, for example, `["id", "between", [1, 10]]`. An `in` condition with an empty list matches no workspaces.

The `=`, `!=`, and `in` operators compare the whole `title`, case-insensitive: `["title", "=", "procurement"]` finds "Procurement", but `["title", "=", "Procure"]` does not. Search by part of the name is not supported: the method does not accept the `like` operator and returns the error `Operator "like" is not enabled for dto field "title".` To find a workspace by part of its name, retrieve the list and select the ones you need on your side.

What each operator does is described in the [REST 3.0 overview](../../rest-v3.md#operators).

To combine conditions with OR logic, pass a group — an object with these keys:

- `logic` — `and` or `or`, `and` by default
- `negative` — `true` selects workspaces that do not meet the group condition
- `conditions` — an array of conditions and nested groups

Example: workspace `1` or the workspace named "Warehouse".

```json
{
    "filter": {
        "logic": "or",
        "conditions": [
            ["id", "=", 1],
            ["title", "=", "Warehouse"]
        ]
    }
}
```

### The order Parameter {#order}

An object where the key is a field name and the value is the sort direction:

- `ASC` — ascending
- `DESC` — descending

The direction can also be passed in lowercase: `asc`, `desc`. You can sort by the `id` and `title` fields. If `order` does not contain `id`, the method adds ascending sorting by `id` last.

### The pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../data-types.md) | Number of workspaces per page. For values greater than `1000`, the method returns no more than 1000 workspaces. Zero and negative values cause an error.

Default: `50` ||
|| **page**
[`integer`](../../data-types.md) | Page number, starting from `1`. The offset is calculated as `(page - 1) × limit`.

If `page` is passed, the `offset` parameter is ignored ||
|| **offset**
[`integer`](../../data-types.md) | Number of workspaces to skip from the beginning of the list. A negative value causes an error.

Default: `0` ||
|#

The response does not contain the total number of workspaces. If a page returns fewer workspaces than specified in `limit`, it is the last page.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.automatedsolution.list`

{% endnote %}

The examples retrieve up to 10 workspaces named "Procurement" or "Warehouse", with the ID, name, and primary SPAs, in alphabetical order.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","title","primarySmartProcessTypeIds"],"filter":[["title","in",["Procurement","Warehouse"]]],"order":{"title":"ASC"},"pagination":{"limit":10}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","title","primarySmartProcessTypeIds"],"filter":[["title","in",["Procurement","Warehouse"]]],"order":{"title":"ASC"},"pagination":{"limit":10},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.automatedsolution.list
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AutomatedSolutionListResult = {
      items: {
        id: number
        title: string
        primarySmartProcessTypeIds: number[]
      }[]
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<AutomatedSolutionListResult>(
        'crm.automatedsolution.list',
        {
          select: ['id', 'title', 'primarySmartProcessTypeIds'],
          filter: [
            ['title', 'in', ['Procurement', 'Warehouse']],
          ],
          order: {
            title: 'ASC',
          },
          pagination: {
            limit: 10,
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const items = response.getData()!.result.items
        items.forEach(item => console.info(item.id, item.title, item.primarySmartProcessTypeIds))
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function listAutomatedSolutions() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.automatedsolution.list',
            {
              select: ['id', 'title', 'primarySmartProcessTypeIds'],
              filter: [
                ['title', 'in', ['Procurement', 'Warehouse']],
              ],
              order: {
                title: 'ASC',
              },
              pagination: {
                limit: 10,
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const items = response.getData().result.items
          items.forEach(item => console.info(item.id, item.title, item.primarySmartProcessTypeIds))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listAutomatedSolutions)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.automatedsolution.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["id", "title", "primarySmartProcessTypeIds"],
                "filter": [
                    ["title", "in", ["Procurement", "Warehouse"]],
                ],
                "order": {
                    "title": "ASC",
                },
                "pagination": {
                    "limit": 10,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["title"], item["primarySmartProcessTypeIds"])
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.automatedsolution.list',
                [
                    'select' => ['id', 'title', 'primarySmartProcessTypeIds'],
                    'filter' => [
                        ['title', 'in', ['Procurement', 'Warehouse']],
                    ],
                    'order' => [
                        'title' => 'ASC',
                    ],
                    'pagination' => [
                        'limit' => 10,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'crm.automatedsolution.list',
        {
            select: ['id', 'title', 'primarySmartProcessTypeIds'],
            filter: [
                ['title', 'in', ['Procurement', 'Warehouse']],
            ],
            order: {
                title: 'ASC',
            },
            pagination: {
                limit: 10,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.automatedsolution.list',
        [
            'select' => ['id', 'title', 'primarySmartProcessTypeIds'],
            'filter' => [
                ['title', 'in', ['Procurement', 'Warehouse']],
            ],
            'order' => [
                'title' => 'ASC',
            ],
            'pagination' => [
                'limit' => 10,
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
    res, err := client.Core().Call(ctx, "crm.automatedsolution.list", b24.Params{
    	"select": []string{"id", "title", "primarySmartProcessTypeIds"},
    	"filter": []any{
    		[]any{"title", "in", []string{"Procurement", "Warehouse"}},
    	},
    	"order": b24.Params{
    		"title": "ASC",
    	},
    	"pagination": b24.Params{
    		"limit": 10,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.automatedsolution.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("response has no items key")
    }

    var items []struct {
    	ID                         int    `json:"id"`
    	Title                      string `json:"title"`
    	PrimarySmartProcessTypeIDs []int  `json:"primarySmartProcessTypeIds"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Title, it.PrimarySmartProcessTypeIDs)
    }
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 1,
                "title": "Procurement",
                "primarySmartProcessTypeIds": [
                    174,
                    156,
                    164
                ]
            }
        ]
    },
    "time": {
        "start": 1796210636,
        "finish": 1796210636.174929,
        "duration": 0.17492890357971191,
        "processing": 0,
        "date_start": "2026-12-02T12:23:56+01:00",
        "date_finish": "2026-12-02T12:23:56+01:00",
        "operating_reset_at": 1796211180,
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
|| **result.items**
[`array`](../../data-types.md) | Array of digital workspaces on the current page. If nothing matches the filter, the user has no access to any workspace, or the page is beyond the end of the list, the array is empty ||
|| **result.items[]**
[`object`](../../data-types.md) | Digital workspace. The set of fields is defined by the `select` parameter. [Field description](./crm-automated-solution-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION",
        "message": "Invalid filter \"Operator \"like\" is not enabled for dto field \"title\".\"."
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | This request requires data type `int` in field `id` | Pass the `id` value in the filter as a number, not a string ||
|| `description` | DTO `AutomatedSolutionDto` in field `description` requires attribute `Filterable` to perform this request | The field cannot be used in a filter. Filter by `id` and `title` ||
|| `description` | DTO `AutomatedSolutionDto` in field `description` requires attribute `Sortable` to perform this request | The field cannot be used for sorting. Sort by `id` and `title` ||
|#

#### Filter Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Invalid filter `Unknown filter condition` | Pass `filter` as an array of conditions or a group object, not as a string ||
|| `-` | Invalid filter `Operator ">" cannot be used for dto field "title" with type string.` | For `title`, use `=`, `!=`, or `in` ||
|| `-` | Invalid filter `Operator "like" is not enabled for dto field "title".` | The `like` operator is supported neither for `title` nor for `id`. Use `=`, `!=`, or `in` with the full name ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `AutomatedSolutionDto` | Check the field name in `select`, `filter`, or `order` against the [field descriptions](./crm-automated-solution-get-rest-v3.md#item) ||
|#

#### Sort Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDORDEREXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Invalid sort order `UP` | Pass `order` as an object with the `ASC` or `DESC` direction, for example, `{"title":"DESC"}` ||
|#

#### Pagination Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Incorrect `pagination` parameter value: `{"limit":0}` | Pass a positive number in `limit` and a non-negative number in `offset` ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.automatedSolution.list` was not found | Write the method name in lowercase: `crm.automatedsolution.list` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-get-rest-v3.md)
- [{#T}](./crm-automated-solution-list.md)
- [{#T}](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md)
- [{#T}](./crm-automated-solution-field-list-rest-v3.md)
- [{#T}](./crm-automated-solution-add-rest-v3.md)
