# Get a List of Cart Items sale.basketitem.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: store manager

The method `sale.basketitem.list` retrieves a list of cart items that match the filter.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) |
An array of fields to be selected (see fields of the [sale_basket_item](../data-types.md#sale_basket_item) object). Pass field names in camelCase, as in the response: `orderId`, not `ORDER_ID`.

If the array is not provided, is empty, or contains no known fields, all fields of the cart item are selected. The method skips unknown fields without an error.

The method does not return the cart item properties and reservations (`properties`, `reservations`). You can retrieve them using the [sale.basketitem.get](./sale-basket-item-get.md) method
||
|| **filter**
[`object`](../../data-types.md) | An object for filtering the selected records in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

Possible values for `field` correspond to the fields of the [sale_basket_item](../data-types.md#sale_basket_item) object. The method skips a condition with an unknown field without an error, so a typo in a field name returns cart items without filtering.

The selection also includes cart items that do not belong to any order: their `orderId` is `null`. To retrieve the items of a single order, pass `{"orderId": 5147}`.

An additional prefix can be specified for the key to clarify the filter's behavior. Possible prefix values:
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `@` — IN, an array is passed as the value
- `!@` — NOT IN, an array is passed as the value
- `%` — LIKE, substring search. The `%` character does not need to be passed in the filter value. The substring is searched for in any position of the string.
- `=%` — LIKE, substring search. The `%` character must be passed in the value. Examples:
    - `"mol%"` — searches for values starting with "mol"
    - `"%mol"` — searches for values ending with "mol"
    - `"%mol%"` — searches for values where "mol" can be in any position
- `%=` — LIKE (similar to `=%`)
- `!%` — NOT LIKE, substring search. The `%` character does not need to be passed in the filter value. The substring is searched for in any position of the string.
- `!=%` — NOT LIKE, substring search. The `%` character must be passed in the value. Examples:
    - `"mol%"` — searches for values not starting with "mol"
    - `"%mol"` — searches for values not ending with "mol"
    - `"%mol%"` — searches for values that do not contain the substring "mol"
- `!%=` — NOT LIKE (similar to `!=%`)
- `=` — equal, exact match (used by default)
- `!=` — not equal
- `!` — not equal
||
|| **order**
[`object`](../../data-types.md) |
An object for sorting the selected records in the format `{"field_1": "order_1", ... "field_N": "order_N"}`.

Possible values for `field` correspond to the fields of the [sale_basket_item](../data-types.md#sale_basket_item) object. The method skips unknown fields without an error.

Possible values for `order`:
- `asc` — in ascending order
- `desc` — in descending order

By default, cart items are sorted by `id` in ascending order
||
|| **start**
[`integer`](../../data-types.md) | This parameter is used to manage pagination.

The page size of results is always static — 50 records.

To select the second page of results, pass the value `50`. To select the third page of results — the value `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N-1) * 50`, where `N` is the desired page number. The method returns the value for the next page in the `next` field of the response
||
|#

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","orderId","productId","name","price","currency"],"filter":{"@orderId":[5147,5146]},"order":{"id":"desc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.basketitem.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","orderId","productId","name","price","currency"],"filter":{"@orderId":[5147,5146]},"order":{"id":"desc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.basketitem.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BasketItemListResult = {
      basketItems: {
        id: number
        orderId: number
        productId: number
        name: string
        price: number
        currency: string
      }[]
    }

    try {
      // sale.basketitem.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<BasketItemListResult>({
        method: 'sale.basketitem.list',
        params: {
          select: [
            'id',
            'orderId',
            'productId',
            'name',
            'price',
            'currency',
          ],
          filter: {
            '@orderId': [5147, 5146],
          },
          order: {
            id: 'desc',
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
        console.info('Basket items:', result.basketItems, 'Count:', result.basketItems.length)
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
      async function listBasketItems() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.basketitem.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.basketitem.list',
            params: {
              select: [
                'id',
                'orderId',
                'productId',
                'name',
                'price',
                'currency',
              ],
              filter: {
                '@orderId': [5147, 5146],
              },
              order: {
                id: 'desc',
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
          console.info('Basket items:', result.basketItems, 'Count:', result.basketItems.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listBasketItems)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.basketitem.list(
            select=[
                "id",
                "orderId",
                "productId",
                "name",
                "price",
                "currency",
            ],
            filter={
                "@orderId": [
                    5147,
                    5146,
                ],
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

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'sale.basketitem.list',
                [
                    'select' => [
                        'id',
                        'orderId',
                        'productId',
                        'name',
                        'price',
                        'currency',
                    ],
                    'filter' => [
                        '@orderId' => [5147, 5146],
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
        // Your data processing logic
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.basketitem.list",
        {
            select: [
                'id',
                'orderId',
                'productId',
                'name',
                'price',
                'currency',
            ],
            filter: {
                '@orderId': [5147, 5146],
            },
            order: {
                id: 'desc',
            },
            start: 0,
        },
    )
        .then(
            function(result)
            {
                if (result.error())
                {
                    console.error(result.error());
                }
                else
                {
                    console.log(result.data);

                    if (result.more())
                    {
                        result.next();
                    }
                }
            },
            function(error)
            {
                console.info(error);
            }
        );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.basketitem.list',
        [
            'select' => [
                'id',
                'orderId',
                'productId',
                'name',
                'price',
                'currency',
            ],
            'filter' => [
                '@orderId' => [5147, 5146],
            ],
            'order' => [
                'id' => 'desc',
            ],
            'start' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.basketitem.list", b24.Params{
    	"select": []string{"id", "orderId", "productId", "name", "price", "currency"},
    	"filter": b24.Params{
    		"@orderId": []int{5147, 5146},
    	},
    	"order": b24.Params{
    		"id": "desc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.basketitem.list: %w", err)
    }

    // The method wraps the response in an object with the "basketItems" key.
    raw, ok := b24.Unwrap(res.Result, "basketItems")
    if !ok {
    	return fmt.Errorf("no basketItems key in the response")
    }

    var items []struct {
    	Currency  string  `json:"currency"`
    	ID        b24.ID  `json:"id"`
    	Name      string  `json:"name"`
    	OrderID   b24.ID  `json:"orderId"`
    	Price     float64 `json:"price"`
    	ProductID b24.ID  `json:"productId"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Currency)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["id", "orderId", "productId", "name", "price", "currency"],
        "filter": {"@orderId": [5147, 5146]},
        "order": {"id": "desc"},
        "start": 0
    });
    let page = client.call("sale.basketitem.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "basketItems": [
            {
                "currency": "USD",
                "id": 6802,
                "name": "Office Chair",
                "orderId": 5147,
                "price": 1100,
                "productId": 4343
            },
            {
                "currency": "USD",
                "id": 6791,
                "name": "Gift Wrapping",
                "orderId": 5146,
                "price": 900,
                "productId": 0
            },
            {
                "currency": "USD",
                "id": 6770,
                "name": "Assembly",
                "orderId": 5146,
                "price": 1110,
                "productId": 4342
            }
        ]
    },
    "total": 3,
    "time": {
        "start": 1713958546.058793,
        "finish": 1713958548.507179,
        "duration": 2.4483859539031982,
        "processing": 0.2580289840698242,
        "date_start": "2024-04-24T13:35:46+02:00",
        "date_finish": "2024-04-24T13:35:48+02:00",
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **basketItems**
[`sale_basket_item[]`](../data-types.md#sale_basket_item) | An array of objects containing information about the selected cart items. The set of fields in each object is defined by the `select` parameter. If no cart items are found, the array is empty ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next page. Returned if more records are found than fit on the current page ||
|| **total**
[`integer`](../../data-types.md) | Total number of records found ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "100",
    "error_description": "Invalid value {x} to match with parameter {filter}. Should be value of type array."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Code** | **Description** ||
|| `200040300010` | Insufficient permissions to read
||
|| `100` | `Invalid value {x} to match with parameter {select}. Should be value of type array.`

A value that is not an array or object is passed in `select`, `filter`, or `order`. The error text contains the passed value and the parameter name
||
|| `100` | `Invalid order "BAD"`

The sort direction in `order` is other than `asc` or `desc`
||
|| `0` | Other errors (e.g., fatal errors)
||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-basket-item-add.md)
- [{#T}](./sale-basket-item-update.md)
- [{#T}](./sale-basket-item-get.md)
- [{#T}](./sale-basket-item-delete.md)
- [{#T}](./sale-basket-item-add-catalog-product.md)
- [{#T}](./sale-basket-item-update-catalog-product.md)
- [{#T}](./sale-basket-item-get-fields.md)
- [{#T}](./sale-basket-item-get-catalog-product-fields.md)
