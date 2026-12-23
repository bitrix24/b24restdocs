# Get a list of property variants sale.propertyvariant.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.propertyvariant.list` retrieves a list of order property value variants. To retrieve the variants of a single property, pass its `orderPropsId` in `filter`.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | Variant fields to return: `id`, `orderPropsId`, `name`, `value`, `sort`, `description`. [Field description](#sale_order_property_variant).

If the parameter is not provided or the array is empty, all fields are returned ||
|| **filter**
[`object`](../../data-types.md) | A filter in the format `{"field": "value"}`. Available fields: `id`, `orderPropsId`, `name`, `value`, `sort`, `description`.

To retrieve the variants of a single property, pass `{"orderPropsId": property ID}`. You can retrieve the property identifier using the [sale.property.list](../property/sale-property-list.md) method.

You can add an operator prefix to the key:
- `+` — equal to or the value is not set (`NULL`)
- `>=`, `>`, `<=`, `<` — greater than or equal to, greater than, less than or equal to, less than
- `%` — contains a substring; do not pass the `%` character in the value
- `!=` or `!` — not equal to

The method ignores a field that the variant does not have, without returning an error ||
|| **order**
[`object`](../../data-types.md) | Sorting in the format `{"field": "direction"}`. The fields are the same as in `filter`. Direction:
- `asc` — ascending
- `desc` — descending

Defaults to `{"id": "asc"}` ||
|| **start**
[`integer`](../../data-types.md) | Offset for pagination. The method returns up to 50 records per call. To retrieve page N, pass `start` = `(N-1) * 50`.

Defaults to `0` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","name","orderPropsId","value"],"filter":{">=id":5},"order":{"orderPropsId":"desc","id":"asc"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.propertyvariant.list
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","name","orderPropsId","value"],"filter":{">=id":5},"order":{"orderPropsId":"desc","id":"asc"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.propertyvariant.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PropertyVariantResult = {
      propertyVariants: {
        id: number
        name: string
        orderPropsId: number
        value: string
      }[]
    }

    try {
      // sale.propertyvariant.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<PropertyVariantResult>({
        method: 'sale.propertyvariant.list',
        params: {
          select: ['id', 'name', 'orderPropsId', 'value'],
          filter: {
            '>=id': 5,
          },
          order: {
            orderPropsId: 'desc',
            id: 'asc',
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
        console.info('Property variants:', result.propertyVariants.length, result.propertyVariants)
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
      async function listPropertyVariants() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.propertyvariant.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.propertyvariant.list',
            params: {
              select: ['id', 'name', 'orderPropsId', 'value'],
              filter: {
                '>=id': 5,
              },
              order: {
                orderPropsId: 'desc',
                id: 'asc',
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
          console.info('Property variants:', result.propertyVariants.length, result.propertyVariants)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listPropertyVariants)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.propertyvariant.list(
            select=[
                "id",
                "name",
                "orderPropsId",
                "value",
            ],
            filter={
                ">=id": 5,
            },
            order={
                "orderPropsId": "desc",
                "id": "asc",
            },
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
                'sale.propertyvariant.list',
                [
                    'select' => ['id', 'name', 'orderPropsId', 'value'],
                    'filter' => [
                        '>=id' => 5,
                    ],
                    'order' => [
                        'orderPropsId' => 'desc',
                        'id' => 'asc',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching property variants: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.propertyvariant.list", {
            "select": ["id", "name", "orderPropsId", "value"],
            "filter": {
                ">=id": 5,
            },
            "order": {
                "orderPropsId": "desc",
                "id": "asc",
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

    $result = CRest::call(
        'sale.propertyvariant.list',
        [
            'select' => ['id', 'name', 'orderPropsId', 'value'],
            'filter' => ['>=id' => 5],
            'order' => [
                'orderPropsId' => 'desc',
                'id' => 'asc',
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.propertyvariant.list", b24.Params{
    	"select": []string{"id", "name", "orderPropsId", "value"},
    	"filter": b24.Params{
    		">=id": 5,
    	},
    	"order": b24.Params{
    		"orderPropsId": "desc",
    		"id":           "asc",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.propertyvariant.list: %w", err)
    }

    // The method wraps the response in an object with the "propertyVariants" key.
    raw, ok := b24.Unwrap(res.Result, "propertyVariants")
    if !ok {
    	return fmt.Errorf("no propertyVariants key in the response")
    }

    var items []struct {
    	ID           b24.ID `json:"id"`
    	Name         string `json:"name"`
    	OrderPropsID b24.ID `json:"orderPropsId"`
    	Value        string `json:"value"`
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
        "select": ["id", "name", "orderPropsId", "value"],
        "filter": {">=id": 5},
        "order": {"orderPropsId": "desc", "id": "asc"}
    });
    let page = client.call("sale.propertyvariant.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "propertyVariants": [
            {
                "id": 8,
                "name": "M",
                "orderPropsId": 50,
                "value": "m"
            },
            {
                "id": 9,
                "name": "L",
                "orderPropsId": 50,
                "value": "l"
            },
            {
                "id": 6,
                "name": "Red",
                "orderPropsId": 49,
                "value": "red"
            },
            {
                "id": 7,
                "name": "Green",
                "orderPropsId": 49,
                "value": "green"
            }
        ]
    },
    "total": 4,
    "time": {
        "start": 1711633054.631642,
        "finish": 1711633054.872368,
        "duration": 0.24072599411010742,
        "processing": 0.011013984680175781,
        "date_start": "2024-03-28T16:37:34+02:00",
        "date_finish": "2024-03-28T16:37:34+02:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **propertyVariants**
[`sale_order_property_variant[]`](#sale_order_property_variant) | Array of variants [(detailed description)](#sale_order_property_variant). Contains up to 50 records ||
|| **total**
[`integer`](../../data-types.md) | Total number of variants matching the filter ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next page. Returned only if there are more records than on the current page ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

#### sale_order_property_variant {#sale_order_property_variant}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Variant identifier ||
|| **orderPropsId**
[`integer`](../../data-types.md) | Identifier of the order property the variant belongs to ||
|| **name**
[`string`](../../data-types.md) | Variant name displayed to the customer ||
|| **value**
[`string`](../../data-types.md) | Symbolic code of the variant. Stored in the order as the property value ||
|| **sort**
[`integer`](../../data-types.md) | Display order of the variant in the list ||
|| **description**
[`string`](../../data-types.md) | Variant description. `null` if no description is set ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "200040300010",
    "error_description": "Access Denied"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `200040300010` | Access Denied | The user does not have permission to read store settings ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-property-variant-add.md)
- [{#T}](./sale-property-variant-update.md)
- [{#T}](./sale-property-variant-get.md)
- [{#T}](./sale-property-variant-delete.md)
- [{#T}](./sale-property-variant-get-fields.md)

