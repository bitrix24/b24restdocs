# Get a list of shipment property values sale.shipmentpropertyvalue.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access to the Online Store

The method `sale.shipmentpropertyvalue.list` returns a list of shipment property values with filtering, sorting, and pagination.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | An array of fields to return. Available fields:
- `id` — shipment property value identifier
- `shipmentId` — shipment identifier
- `shipmentPropsId` — shipment property identifier
- `shipmentPropsXmlId` — external code of the shipment property
- `name` — property name
- `code` — symbolic code of the property
- `value` — property value

Unknown fields are silently skipped. If the parameter is not provided or an empty array is passed, all fields are returned ||
|| **filter**
[`object`](../../data-types.md) | An object for filtering property values in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

Available fields: `id`, `shipmentId`, `shipmentPropsId`, `name`, `code`, `value`. Unknown fields are silently skipped, and the method returns values without this condition. A filter by `shipmentPropsXmlId` returns the error `100`.

To retrieve the property values of a shipment, pass `{"@shipmentId": [4120]}`. You can specify several shipments in the array.

An additional prefix can be assigned to the key to specify the filter behavior. Possible prefix values:
- `@` — IN, the value is in the list. Pass the value as an array, for example `{"@shipmentId": [4120, 4121]}`
- `!@` — NOT IN, the value is not in the list. Pass the value as an array
- `><` — BETWEEN, the value is in the range. Pass the value as an array of two elements, for example `{"><id": [38100, 38200]}`
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `%` — LIKE, substring search. The `%` symbol in the filter value does not need to be passed. The search looks for a substring at any position in the string.
- `=%` — LIKE, substring search. The `%` symbol needs to be passed in the value. Examples:
    - `"mol%"` — searches for values starting with "mol"
    - `"%mol"` — searches for values ending with "mol"
    - `"%mol%"` — searches for values where "mol" can be at any position
- `%=` — LIKE (similar to `=%`)
- `!%` — NOT LIKE, substring search. The `%` symbol in the filter value does not need to be passed. The search looks for a substring at any position in the string
- `!=%` — NOT LIKE, substring search. The `%` symbol needs to be passed in the value. Examples:
    - `"mol%"` — searches for values not starting with "mol"
    - `"%mol"` — searches for values not ending with "mol"
    - `"%mol%"` — searches for values where the substring "mol" is not present at any position
- `!%=` — NOT LIKE (similar to `!=%`)
- `=` — equal, exact match (used by default)
- `!=` — not equal
- `!` — not equal
||
|| **order**
[`object`](../../data-types.md) | An object for sorting property values in the format `{"field_1": "order_1", ... "field_N": "order_N"}`.

The available fields are the same as in `select`. By default, values are sorted by `id` in ascending order.

Possible values for `order`:
- `asc` — in ascending order
- `desc` — in descending order

Any other direction value returns the error `100` ||
|| **start**
[`integer`](../../data-types.md) | This parameter is used to manage pagination.

The page size of results is always static: 50 records.

To select the second page of results, pass the value `50`. To select the third page of results, pass the value `100`, and so on. A value that is not a multiple of 50 is rounded down to the start of the page: `start` from `0` to `49` returns the first page.

The formula for calculating the `start` parameter value:

`start = (N-1) * 50`, where `N` is the desired page number ||
|#

{% note tip "" %}

The `total` field counts not only shipment property values but also order property values that match the filter. Therefore, `total` can be greater than the number of values the method returns. For example, a request without a filter can return 16 values and a `total` of `3153`, and the filter `{"shipmentId": 1151}` can return an empty `propertyValues` and a `total` of `14`: these are the property values of the order with the same ID.

To go through all pages, request the next page as long as the response contains 50 records. A filter by `shipmentPropsId`, for example, gives the exact number of values. In the Python SDK, use `as_list_fast`: it does not rely on `total`. The `as_list` mode builds requests up to `total` and, when the value is inflated, sends extra requests with an empty result.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["code","id","name","shipmentId","shipmentPropsId","shipmentPropsXmlId","value"],"filter":{"@shipmentId":[4120]},"order":{"id":"asc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipmentpropertyvalue.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["code","id","name","shipmentId","shipmentPropsId","shipmentPropsXmlId","value"],"filter":{"@shipmentId":[4120]},"order":{"id":"asc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipmentpropertyvalue.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentPropertyValueResult = {
      propertyValues: {
        code: string | null
        id: number
        name: string
        shipmentId: number
        shipmentPropsId: number
        shipmentPropsXmlId: string
        value: string | string[] | Record<string, unknown> | null
      }[]
    }

    // sale.shipmentpropertyvalue.list returns a single page (max 50 records). For the whole result set
    // use a list helper: $b24.actions.v2.callList.make() returns every record as one
    // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
    // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
    // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
    try {
      const response = await $b24.actions.v2.call.make<ShipmentPropertyValueResult>({
        method: 'sale.shipmentpropertyvalue.list',
        params: {
          select: [
            'code',
            'id',
            'name',
            'shipmentId',
            'shipmentPropsId',
            'shipmentPropsXmlId',
            'value',
          ],
          filter: {
            '@shipmentId': [4120],
          },
          order: {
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
        console.info('Property values:', result.propertyValues, 'Count on page:', result.propertyValues.length)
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
      async function listShipmentPropertyValues() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.shipmentpropertyvalue.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipmentpropertyvalue.list',
            params: {
              select: [
                'code',
                'id',
                'name',
                'shipmentId',
                'shipmentPropsId',
                'shipmentPropsXmlId',
                'value',
              ],
              filter: {
                '@shipmentId': [4120],
              },
              order: {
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
          console.info('Property values:', result.propertyValues, 'Count on page:', result.propertyValues.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listShipmentPropertyValues)
    </script>
    ```

- Python

    Example

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.shipmentpropertyvalue.list(
            select=[
                "code",
                "id",
                "name",
                "shipmentId",
                "shipmentPropsId",
                "shipmentPropsXmlId",
                "value",
            ],
            filter={
                "@shipmentId": [
                    4120,
                ],
            },
            order={
                "id": "asc",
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
        bitrix_response = client.sale.shipmentpropertyvalue.list(
            select=[
                "code",
                "id",
                "name",
                "shipmentId",
                "shipmentPropsId",
                "shipmentPropsXmlId",
                "value",
            ],
            filter={
                "@shipmentId": [
                    4120,
                ],
            },
            order={
                "id": "asc",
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
        bitrix_response = client.sale.shipmentpropertyvalue.list(
            select=[
                "code",
                "id",
                "name",
                "shipmentId",
                "shipmentPropsId",
                "shipmentPropsXmlId",
                "value",
            ],
            filter={
                "@shipmentId": [
                    4120,
                ],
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
                'sale.shipmentpropertyvalue.list',
                [
                    'select' => [
                        'code',
                        'id',
                        'name',
                        'shipmentId',
                        'shipmentPropsId',
                        'shipmentPropsXmlId',
                        'value',
                    ],
                    'filter' => [
                        '@shipmentId' => [4120],
                    ],
                    'order' => [
                        'id' => 'asc',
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
        echo 'Error fetching shipment property values: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.shipmentpropertyvalue.list", {
            "select": [
                "code",
                "id",
                "name",
                "shipmentId",
                "shipmentPropsId",
                "shipmentPropsXmlId",
                "value",
            ],
            "filter": {
                "@shipmentId": [4120],
            },
            "order": {
                "id": "asc",
            },
            "start": 0,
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
        'sale.shipmentpropertyvalue.list',
        [
            'select' => [
                "code",
                "id",
                "name",
                "shipmentId",
                "shipmentPropsId",
                "shipmentPropsXmlId",
                "value",
            ],
            'filter' => [
                "@shipmentId" => [4120],
            ],
            'order' => [
                "id" => "asc",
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
    res, err := client.Core().Call(ctx, "sale.shipmentpropertyvalue.list", b24.Params{
    	"select": []string{"code", "id", "name", "shipmentId", "shipmentPropsId", "shipmentPropsXmlId", "value"},
    	"filter": b24.Params{
    		"@shipmentId": []int{4120},
    	},
    	"order": b24.Params{
    		"id": "asc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.shipmentpropertyvalue.list: %w", err)
    }

    // The method wraps the response in an object with the "propertyValues" key.
    raw, ok := b24.Unwrap(res.Result, "propertyValues")
    if !ok {
    	return fmt.Errorf("no propertyValues key in the response")
    }

    var items []struct {
    	ID                 b24.ID `json:"id"`
    	Name               string `json:"name"`
    	ShipmentID         b24.ID `json:"shipmentId"`
    	ShipmentPropsID    b24.ID `json:"shipmentPropsId"`
    	ShipmentPropsXmlID string `json:"shipmentPropsXmlId"`
    	// value: string, array, or object, depending on the property type
    	Value              json.RawMessage `json:"value"`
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
        "select": [
            "code",
            "id",
            "name",
            "shipmentId",
            "shipmentPropsId",
            "shipmentPropsXmlId",
            "value"
        ],
        "filter": {"@shipmentId": [4120]},
        "order": {"id": "asc"},
        "start": 0
    });
    let page = client.call("sale.shipmentpropertyvalue.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Successful Response

HTTP status: **200**

```json
{
    "result": {
        "propertyValues": [
            {
                "code": "COURIER_COMMENT",
                "id": 38164,
                "name": "Courier comment",
                "shipmentId": 4120,
                "shipmentPropsId": 105,
                "shipmentPropsXmlId": "bx_6661d1b6690d5",
                "value": "Call an hour before delivery"
            },
            {
                "code": null,
                "id": 38165,
                "name": "Floor",
                "shipmentId": 4120,
                "shipmentPropsId": 106,
                "shipmentPropsXmlId": "bx_6666cc212db52",
                "value": "5"
            }
        ]
    },
    "total": 2,
    "time": {
        "start": 1796891378,
        "finish": 1796891378.387753,
        "duration": 0.3877530097961426,
        "processing": 0,
        "date_start": "2026-12-10T09:29:38+01:00",
        "date_finish": "2026-12-10T09:29:38+01:00",
        "operating_reset_at": 1796891940,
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
|| **propertyValues**
[`sale_shipment_property_value[]`](../data-types.md#sale_shipment_property_value) | An array of objects with the data of shipment property values. Each item contains the fields from `select`.

All fields are described in the [sale_shipment_property_value](../data-types.md#sale_shipment_property_value) type ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next request. Returned if `total` is greater than the number of records already retrieved. Because of an inflated `total`, it can also be returned on the last page ||
|| **total**
[`integer`](../../data-types.md) | The number of records found. Can be greater than the actual number of shipment property values. See the note after the parameters table for details ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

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
|| `400` | `100` | Invalid value {id} to match with parameter {select}. Should be value of type array. | `select` was passed as a string, not an array ||
|| `400` | `100` | Invalid value {id} to match with parameter {filter}. Should be value of type array. | `filter` was passed as a string, not an object ||
|| `400` | `100` | Invalid value {id} to match with parameter {order}. Should be value of type array. | `order` was passed as a string, not an object ||
|| `400` | `100` | Invalid order "WRONG" | The sort direction passed in `order` is other than `asc` and `desc` ||
|| `400` | `100` | Unknown field definition `ORDER_PROPS` (ORDER_PROPS.XML_ID) for \Bitrix\Sale\Internals\OrderPropsValue Entity. | The `shipmentPropsXmlId` field was passed in `filter` ||
|| `400` | `200040300010` | Access Denied | No read permission in the Online Store module ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-shipment-property-value-modify.md)
- [{#T}](./sale-shipment-property-value-get.md)
- [{#T}](./sale-shipment-propertyvalue-delete.md)
- [{#T}](./sale-shipment-property-value-get-fields.md)

