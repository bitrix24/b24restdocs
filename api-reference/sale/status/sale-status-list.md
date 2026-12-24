# Get the list of statuses sale.status.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.status.list` retrieves a list of statuses.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | An array of fields to select (see fields of the [sale_status](../data-types.md#sale_status) object).

If the array is not provided or an empty array is passed, all available status fields will be selected.

The method silently ignores an unknown field in `select` and returns all fields without an error
||
|| **filter**
[`object`](../../data-types.md) | An object for filtering statuses in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

Possible values for `field` correspond to the fields of the [sale_status](../data-types.md#sale_status) object. The method silently ignores an unknown field in `filter` and returns all statuses without an error.

An additional prefix can be assigned to the key to specify the filter behavior. Possible prefix values:
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `%` — LIKE, substring search. The `%` symbol in the filter value does not need to be passed. The search looks for the substring in any position of the string, for example, `{"%id": "D"}` returns the statuses `D`, `DD`, `DF`, `DN`
- `=%` — LIKE, substring search. The `%` symbol needs to be passed in the value. Examples:
    - `"mol%"` — searches for values starting with "mol"
    - `"%mol"` — searches for values ending with "mol"
    - `"%mol%"` — searches for values where "mol" can be in any position
- `%=` — LIKE (similar to `=%`)
- `!%` — NOT LIKE, substring search. The `%` symbol in the filter value does not need to be passed. The search goes from both sides.
- `!=%` — NOT LIKE, substring search. The `%` symbol needs to be passed in the value. Examples:
    - `"mol%"` — searches for values not starting with "mol"
    - `"%mol"` — searches for values not ending with "mol"
    - `"%mol%"` — searches for values where the substring "mol" is not present in any position
- `!%=` — NOT LIKE (similar to `!=%`)
- `=` — equal, exact match (used by default)
- `!=` — not equal
- `!` — not equal
 ||
|| **order**
[`object`](../../data-types.md) | An object for sorting selected statuses in the format `{"field_1": "order_1", ... "field_N": "order_N"}`.

Possible values for `field` correspond to the fields of the [sale_status](../data-types.md#sale_status) object.

Possible values for `order`:
- `asc` — in ascending order
- `desc` — in descending order

By default, statuses are sorted by `id` in ascending order
 ||
|| **start**
[`integer`](../../data-types.md) | This parameter is used to manage pagination.

The page size of results is always static — 50 records.

To select the second page of results, pass the value `50`. To select the third page of results — the value `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N-1) * 50`, where `N` is the desired page number
||
|#

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","type","notify","color","sort","xmlId"],"filter":{"id":"N"},"order":{"type":"asc"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.status.list
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","type","notify","color","sort","xmlId"],"filter":{"id":"N"},"order":{"type":"asc"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.status.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type SaleStatusListResult = {
      statuses: {
        id: string
        type: string
        notify: string
        color: string | null
        sort: number | null
        xmlId: string | null
      }[]
    }

    try {
      // sale.status.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<SaleStatusListResult>({
        method: 'sale.status.list',
        params: {
          select: [
            'id',
            'type',
            'notify',
            'color',
            'sort',
            'xmlId',
          ],
          filter: {
            id: 'N',
          },
          order: {
            type: 'asc',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Statuses:', result.statuses, 'Count:', result.statuses.length)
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
      async function fetchStatusList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.status.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.status.list',
            params: {
              select: [
                'id',
                'type',
                'notify',
                'color',
                'sort',
                'xmlId',
              ],
              filter: {
                id: 'N',
              },
              order: {
                type: 'asc',
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Statuses:', result.statuses, 'Count:', result.statuses.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchStatusList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.status.list(
            select=[
                "id",
                "type",
                "notify",
                "color",
                "sort",
                "xmlId",
            ],
            filter={
                "id": "N",
            },
            order={
                "type": "asc",
            },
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
                'sale.status.list',
                [
                    'select' => [
                        'id',
                        'type',
                        'notify',
                        'color',
                        'sort',
                        'xmlId',
                    ],
                    'filter' => [
                        'id' => 'N',
                    ],
                    'order' => [
                        'type' => 'asc',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching sale status list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.status.list", {
            "select": [
                "id",
                "type",
                "notify",
                "color",
                "sort",
                "xmlId",
            ],
            "filter": {
                "id": "N",
            },
            "order": {
                "type": "asc",
            }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call('sale.status.list', [
        'select' => [
            'id',
            'type',
            'notify',
            'color',
            'sort',
            'xmlId',
        ],
        'filter' => [
            'id' => 'N',
        ],
        'order' => [
            'type' => 'asc',
        ]
    ]);

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.status.list", b24.Params{
    	"select": []string{"id", "type", "notify", "color", "sort", "xmlId"},
    	"filter": b24.Params{
    		"id": "N",
    	},
    	"order": b24.Params{
    		"type": "asc",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.status.list: %w", err)
    }

    // The method wraps the response in an object with the "statuses" key.
    raw, ok := b24.Unwrap(res.Result, "statuses")
    if !ok {
    	return fmt.Errorf("no statuses key in the response")
    }

    var items []struct {
    	Color  string `json:"color"`
    	ID     string `json:"id"`
    	Notify string `json:"notify"`
    	Sort   int    `json:"sort"`
    	Type   string `json:"type"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Color)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["id", "type", "notify", "color", "sort", "xmlId"],
        "filter": {"id": "N"},
        "order": {"type": "asc"}
    });
    let page = client.call("sale.status.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "statuses": [
            {
                "color": "#BEEDF1",
                "id": "N",
                "notify": "Y",
                "sort": 10,
                "type": "O",
                "xmlId": null
            }
        ]
    },
    "total": 1,
    "time": {
        "start": 1712655587.593758,
        "finish": 1712655587.816158,
        "duration": 0.22239995002746582,
        "processing": 0.016273975372314453,
        "date_start": "2024-04-09T12:39:47+02:00",
        "date_finish": "2024-04-09T12:39:47+02:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | The root element of the response ||
|| **statuses**
[`sale_status[]`](../data-types.md#sale_status) | An array of objects with information about the selected statuses. Nested in `result` ||
|| **total**
[`integer`](../../data-types.md) | The total number of records found. Returned at the top level of the response, next to `result` ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next page. Returned if more than 50 records are found. The response example has no such key: an account usually has fewer than 50 statuses ||
|| **time**
[`time`](../../data-types.md) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error":200040300010,
    "error_description":"Access Denied"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `200040300010` | Access Denied | No read permission for the Online Store module ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-status-add.md)
- [{#T}](./sale-status-update.md)
- [{#T}](./sale-status-get.md)
- [{#T}](./sale-status-delete.md)
- [{#T}](./sale-status-get-fields.md)

