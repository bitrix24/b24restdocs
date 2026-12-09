# Get a List of Repeat Sales Segments v 3.0 crm.repeatsale.segment.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user. The method returns segments if repeat sales are available to the user and the user has permission to read scripts

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 Overview](../../../rest-v3.md).

{% endnote %}

The `crm.repeatsale.segment.list` method returns the segments of CRM repeat sales scripts.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../../data-types.md) | List of fields to return for each segment, for example, `["id","title"]`.

Available fields:

- `id` — segment ID
- `title` — segment name

A single field can be passed as a string: `"select": "title"`.

If the parameter is not passed, the method returns all fields ||
|| **pagination**
[`object`](../../../data-types.md) | Pagination parameters. [Parameter description](#pagination)

If the parameter is not passed, the method returns the first 50 segments ||
|#

The method returns all segments sorted by the `title` name in ascending order. There is no filtering or sorting: for the `filter` and `order` parameters and any other key except `select` and `pagination`, the method returns the [unknown field](#unknown-field) error. To find a segment by name, retrieve the list and select the one you need on your side.

The segment ID is returned in the `repeatSaleSegmentId` field of a deal created by a repeat sale. You can filter deals by this field in the [crm.deal.list](../items/crm-entity-list-rest-v3.md) method, for example, `["repeatSaleSegmentId", "in", [5, 9]]`. The field is described on the [Deal Fields](../items/fields-deal.md#item) page.

If repeat sales are not available in Bitrix24, or the user has no permission for them or no permission to read scripts, the method returns an empty list without an error.

### The pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../../data-types.md) | Number of segments per page. For a value greater than `1000`, the method returns no more than 1000 segments. Zero and negative values cause an error.

Default: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Page number, starting from `1`. The offset is calculated as `(page - 1) × limit`.

If `page` is passed, the `offset` parameter is ignored ||
|| **offset**
[`integer`](../../../data-types.md) | Number of segments to skip from the beginning of the list. A negative value causes an error.

Default: `0` ||
|#

The response does not contain the total number of segments. If a page returns fewer segments than specified in `limit`, it is the last page.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.repeatsale.segment.list`

{% endnote %}

The examples retrieve the IDs and names of the first 10 segments.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","title"],"pagination":{"limit":10}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.repeatsale.segment.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","title"],"pagination":{"limit":10},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.repeatsale.segment.list
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SegmentListResult = {
      items: {
        id: number
        title: string
      }[]
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SegmentListResult>(
        'crm.repeatsale.segment.list',
        {
          select: ['id', 'title'],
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
        items.forEach(item => console.info(item.id, item.title))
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
      async function listSegments() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.repeatsale.segment.list',
            {
              select: ['id', 'title'],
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
          items.forEach(item => console.info(item.id, item.title))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listSegments)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.repeatsale.segment.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["id", "title"],
                "pagination": {
                    "limit": 10,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["title"])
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.repeatsale.segment.list',
                [
                    'select' => ['id', 'title'],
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```js
    BX24.callMethod(
        'crm.repeatsale.segment.list',
        {
            select: ['id', 'title'],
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.repeatsale.segment.list',
        [
            'select' => ['id', 'title'],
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
    // client and ctx have already been created — see the "SDK for Go" section
    res, err := client.Core().Call(ctx, "crm.repeatsale.segment.list", b24.Params{
    	"select": []string{"id", "title"},
    	"pagination": b24.Params{
    		"limit": 10,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.repeatsale.segment.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID    int    `json:"id"`
    	Title string `json:"title"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Title)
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
                "id": 5,
                "title": "Annual customer"
            },
            {
                "id": 11,
                "title": "Holiday shopping"
            },
            {
                "id": 9,
                "title": "Monthly customer"
            },
            {
                "id": 7,
                "title": "Semi-annual customer"
            }
        ]
    },
    "time": {
        "start": 1796815436,
        "finish": 1796815436.211845,
        "duration": 0.21184492111206055,
        "processing": 0,
        "date_start": "2026-12-09T12:23:56+01:00",
        "date_finish": "2026-12-09T12:23:56+01:00",
        "operating_reset_at": 1796816036,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Response data object ||
|| **result.items**
[`array`](../../../data-types.md) | Array of segments on the current page. If there are no segments, repeat sales are not available to the user, or the page is beyond the end of the list, the array is empty ||
|| **result.items[]**
[`object`](../../../data-types.md) | Repeat sales segment. The set of fields is defined by the `select` parameter. [Object description](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

#### Segment Object {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Segment ID. This value is returned in the `repeatSaleSegmentId` field of a deal ||
|| **title**
[`string`](../../../data-types.md) | Segment name ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Unknown field \"filter\" found in entity \"SegmentDto\"."
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Unknown Field Error {#unknown-field}

Error code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `filter` found in entity `SegmentDto` | Remove `filter`: the method returns all segments. Select the ones you need on your side ||
|| `-` | Unknown field `order` found in entity `SegmentDto` | Remove `order`: the method always sorts segments by name in ascending order ||
|| `-` | Unknown field `foo` found in entity `SegmentDto` | Pass only `id` and `title` in `select`, and only `select` and `pagination` at the root of the request ||
|#

#### Pagination Error

Error code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Incorrect `pagination` parameter value: `{"limit":0}` | Pass a positive number in `limit` ||
|| `-` | Incorrect `pagination` parameter value: `{"offset":-1}` | Pass a non-negative number in `offset` ||
|#

#### Method Not Found {#method-not-found}

Error code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.repeatSale.segment.list` was not found | Write the method name in lowercase: `crm.repeatsale.segment.list` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Exploring

- [{#T}](./index.md)
- [{#T}](./crm-repeat-sale-segment-field-list-rest-v3.md)
- [{#T}](./crm-repeat-sale-segment-field-get-rest-v3.md)
- [{#T}](../items/fields-deal.md)
- [{#T}](../items/crm-entity-list-rest-v3.md)
