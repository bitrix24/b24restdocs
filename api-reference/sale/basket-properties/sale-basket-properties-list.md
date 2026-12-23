# Get a List of Basket Item Properties sale.basketproperties.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access to the Online Store

The method `sale.basketproperties.list` retrieves a list of basket item properties by filter.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | An array of fields to return: `id`, `basketId`, `name`, `value`, `code`, `sort`, `xmlId`.

If the array is not passed or is empty, the method returns all fields ||
|| **filter**
[`object`](../../data-types.md) | An object for filtering properties in the format `{"field_1": "value_1", ... "field_N": "value_N"}`. If it is not passed, the method returns the properties of all basket items.

Possible values for `field`: `id`, `basketId`, `name`, `value`, `code`, `sort`, `xmlId`. To retrieve the properties of a single item, pass `{"basketId": 6806}`.

You can add a prefix to the key to change the filter condition:
- `=` — equal, used by default
- `!=` or `!` — not equal
- `>`, `>=`, `<`, `<=` — greater than, greater than or equal to, less than, less than or equal to
- `@` — in the list, the value is passed as an array, for example `{"@id": [17, 18]}`
- `!@` — not in the list, the value is passed as an array
- `%` — contains a substring, the `%` symbol is not needed in the value, for example `{"%code": "XML"}`
- `!%` — does not contain a substring
- `=%` or `%=` — matches a pattern, the `%` symbol is passed in the value, for example `{"=%code": "MYAPP_%"}`
- `!=%` or `!%=` — does not match a pattern
||
|| **order**
[`object`](../../data-types.md) | An object for sorting the selected properties in the format `{"field_1": "order_1", ... "field_N": "order_N"}`.
Possible values for `field`: `id`, `basketId`, `name`, `value`, `code`, `sort`, `xmlId`.

Possible values for `order`:
- `asc` — in ascending order
- `desc` — in descending order

If `order` is not passed, the properties are returned in ascending order of `id`, not by the `sort` field. To retrieve the properties in `sort` order, pass `{"sort": "asc", "id": "asc"}`
||
|| **start**
[`integer`](../../data-types.md) | Offset for pagination. The page size is 50 records and cannot be changed.

The value is calculated by the formula `start = (N - 1) * 50`, where `N` is the desired page number: pass `50` for the second page and `100` for the third. If the response contains the `next` field, pass its value in `start` of the next call.

If it is not passed, the method returns the first page ||
|#

{% note warning "" %}

The method skips unknown fields in `select`, `filter`, and `order` without an error. If you misspell a filter field name, for example, write `basketid` instead of `basketId`, the method returns the properties of all basket items.

{% endnote %}

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","basketId","value","name","code"],"filter":{"basketId":6806},"order":{"id":"desc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.basketproperties.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","basketId","value","name","code"],"filter":{"basketId":6806},"order":{"id":"desc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.basketproperties.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BasketPropertiesListResult = {
      basketProperties: {
        id: number
        basketId: number
        name: string
        code: string
        value: string
      }[]
    }

    // sale.basketproperties.list returns a single page (max 50 records). For the whole result set
    // use a list helper: $b24.actions.v2.callList.make() returns every record as one
    // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
    // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
    // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
    try {
      const response = await $b24.actions.v2.call.make<BasketPropertiesListResult>({
        method: 'sale.basketproperties.list',
        params: {
          select: [
            'id',
            'basketId',
            'value',
            'name',
            'code',
          ],
          filter: { basketId: 6806 },
          order: { id: 'desc' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Basket properties count:', result.basketProperties.length)
        console.info('First basket property:', result.basketProperties[0])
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
      async function getBasketPropertiesList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.basketproperties.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.basketproperties.list',
            params: {
              select: [
                'id',
                'basketId',
                'value',
                'name',
                'code',
              ],
              filter: { basketId: 6806 },
              order: { id: 'desc' },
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
          console.info('Basket properties count:', result.basketProperties.length)
          console.info('First basket property:', result.basketProperties[0])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getBasketPropertiesList)
    </script>
    ```

- Python

    Example

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.basketproperties.list(
            select=[
                "id",
                "basketId",
                "value",
                "name",
                "code",
            ],
            filter={
                "basketId": 6806,
            },
            order={
                "id": "desc",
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

    Example `as_list`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.basketproperties.list(
            select=[
                "id",
                "basketId",
                "value",
                "name",
                "code",
            ],
            filter={
                "basketId": 6806,
            },
            order={
                "id": "desc",
            },
        ).as_list().response
        result = bitrix_response.result
        for item in result:
            print(item)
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

    Example `as_list_fast`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.basketproperties.list(
            select=[
                "id",
                "basketId",
                "value",
                "name",
                "code",
            ],
            filter={
                "basketId": 6806,
            },
        ).as_list_fast(descending=True).response
        result = bitrix_response.result
        for item in result:
            print(item)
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
                'sale.basketproperties.list',
                [
                    'select' => [
                        'id',
                        'basketId',
                        'value',
                        'name',
                        'code',
                    ],
                    'filter' => [
                        'basketId' => 6806,
                    ],
                    'order' => [
                        'id' => 'desc',
                    ],
                    'start' => 0,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.basketproperties.list",
        {
            select: [
                'id',
                'basketId',
                'value',
                'name',
                'code',
            ],
            filter: {
                'basketId': 6806,
            },
            order: {
                id: 'desc',
            },
            start: 0,
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.log(result.data());

                if (result.more())
                {
                    result.next();
                }
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.basketproperties.list',
        [
            'select' => ['id', 'basketId', 'value', 'name', 'code'],
            'filter' => ['basketId' => 6806],
            'order' => ['id' => 'desc'],
            'start' => 0
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.basketproperties.list", b24.Params{
    	"select": []string{"id", "basketId", "value", "name", "code"},
    	"filter": b24.Params{
    		"basketId": 6806,
    	},
    	"order": b24.Params{
    		"id": "desc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.basketproperties.list: %w", err)
    }

    // The method wraps the response in an object with the "basketProperties" key.
    raw, ok := b24.Unwrap(res.Result, "basketProperties")
    if !ok {
    	return fmt.Errorf("no basketProperties key in the response")
    }

    var items []struct {
    	BasketID b24.ID `json:"basketId"`
    	Code     string `json:"code"`
    	ID       b24.ID `json:"id"`
    	Name     string `json:"name"`
    	Value    string `json:"value"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.BasketID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["id", "basketId", "value", "name", "code"],
        "filter": {"basketId": 6806},
        "order": {"id": "desc"},
        "start": 0
    });
    let page = client.call("sale.basketproperties.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

Example response for an item added not from the catalog. For a catalog item, the response also contains the internal properties with the `CATALOG.XML_ID` and `PRODUCT.XML_ID` codes.

```json
{
    "result": {
        "basketProperties": [
            {
                "basketId": 6806,
                "code": "PARTNUM",
                "id": 18,
                "name": "Batch Number",
                "value": "F45TK266"
            },
            {
                "basketId": 6806,
                "code": "ARTICUL",
                "id": 17,
                "name": "Article",
                "value": "123-456-789"
            }
        ]
    },
    "total": 2,
    "time": {
        "start": 1796891671,
        "finish": 1796891671.939133,
        "duration": 0.9391329288482666,
        "processing": 0,
        "date_start": "2026-12-10T09:34:31+01:00",
        "date_finish": "2026-12-10T09:34:31+01:00",
        "operating_reset_at": 1796892240,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | The root element of the response. Contains the `basketProperties` key [(detailed description)](#result) ||
|| **total**
[`integer`](../../data-types.md) | The total number of properties found ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next page. Returned only if more records are found than returned in the response ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **basketProperties**
[`sale_basket_item_property[]`](../data-types.md#sale_basket_item_property) | An array of objects with basket item properties:
- the set of fields in each object is defined by the `select` parameter. If `select` is not passed, all fields are returned
- for catalog items, the array contains the internal properties with the `CATALOG.XML_ID` and `PRODUCT.XML_ID` codes, which Bitrix24 adds automatically
- if no properties are found, the array is empty ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "100",
    "error_description": "Invalid order \"WRONG\""
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Invalid order "WRONG" | The sort direction in `order` is other than `asc` and `desc`. The text contains the passed value in uppercase ||
|| `400` | `100` | Invalid value {id} to match with parameter {select}. Should be value of type array. | `select` is a string, not an array. The text contains the passed `select` value instead of `{id}` ||
|| `400` | `200040300010` | Access Denied | No access to the Online Store ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-basket-properties-add.md)
- [{#T}](./sale-basket-properties-update.md)
- [{#T}](./sale-basket-properties-get.md)
- [{#T}](./sale-basket-properties-delete.md)
- [{#T}](./sale-basket-properties-get-fields.md)
