# Get a List of Payment Bindings to Shipments sale.paymentitemshipment.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access to the Online Store

The method `sale.paymentitemshipment.list` returns a list of payment bindings to shipments based on a filter.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | An array of fields to return. Available fields:
- `id` — binding identifier
- `paymentId` — payment identifier
- `shipmentId` — shipment identifier
- `xmlId` — external identifier of the binding
- `dateInsert` — binding creation date

If the parameter is not provided or an empty array is passed, all fields are returned.

Unknown fields are silently skipped. If the array contains no known fields, the method returns all fields except `shipmentId` ||
|| **filter**
[`object`](../../data-types.md) | An object for filtering bindings in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

The available fields are the same as in `select`. Pass field names in camelCase: unknown fields and fields in uppercase, such as `PAYMENT_ID`, are silently skipped, and the method returns bindings without this condition.

To select bindings by several values, pass an array: `{"paymentId": [1025, 1027]}`.

An additional prefix can be assigned to the key to specify the filter behavior. Possible prefix values:
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `%` — LIKE, substring search. The `%` symbol in the filter value does not need to be passed. The search looks for a substring at any position in the string
- `=%` — LIKE, substring search. The `%` symbol needs to be passed in the value. Examples:
    - `"bx_%"` — searches for values starting with `bx_`
    - `"%_erp"` — searches for values ending with `_erp`
    - `"%order%"` — searches for values where `order` can be at any position
- `%=` — LIKE (similar to `=%`)
- `!%` — NOT LIKE, substring search. The `%` symbol in the filter value does not need to be passed. The search goes from both sides
- `!=%` — NOT LIKE, substring search. The `%` symbol needs to be passed in the value. Examples:
    - `"bx_%"` — searches for values not starting with `bx_`
    - `"%_erp"` — searches for values not ending with `_erp`
    - `"%order%"` — searches for values where the substring `order` is not present at any position
- `!%=` — NOT LIKE (similar to `!=%`)
- `=` — equal, exact match (used by default)
- `!=` — not equal
- `!` — not equal

Pass the `dateInsert` value in ISO 8601 format, for example `2026-11-30T22:00:00+01:00` ||
|| **order**
[`object`](../../data-types.md) | An object for sorting bindings in the format `{"field_1": "order_1", ... "field_N": "order_N"}`.

The available fields are the same as in `select`. Unknown fields are silently skipped. By default, bindings are sorted by `id` in ascending order.

Possible values for `order`:
- `asc` — in ascending order
- `desc` — in descending order

The value is case-insensitive. Any other value returns the error `100` ||
|| **start**
[`integer`](../../data-types.md) | This parameter is used to manage pagination.

The page size of results is always static: 50 records.

To select the second page of results, pass the value `50`. To select the third page of results, pass the value `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N-1) * 50`, where `N` is the desired page number.

A value that is not a multiple of 50 is rounded down to the start of the page: `start: 20` returns the first page. A negative or non-numeric value also returns the first page ||
|#

{% note tip "" %}

To retrieve the bindings of one payment, filter by `paymentId`; to retrieve the bindings of one shipment, filter by `shipmentId`. The [sale.payment.list](../payment/sale-payment-list.md) method returns the identifiers of order payments, and the [sale.shipment.list](../shipment/sale-shipment-list.md) method returns the identifiers of shipments.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","shipmentId","paymentId","xmlId","dateInsert"],"filter":{"paymentId":1025},"order":{"shipmentId":"desc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paymentitemshipment.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","shipmentId","paymentId","xmlId","dateInsert"],"filter":{"paymentId":1025},"order":{"shipmentId":"desc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paymentitemshipment.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PaymentItemShipmentListResult = {
      paymentItemsShipment: {
        id: number
        shipmentId: number
        paymentId: number
        xmlId: string | null
        dateInsert: ISODate | null
      }[]
    }

    // sale.paymentitemshipment.list returns a single page (max 50 records). For the whole result set
    // use a list helper: $b24.actions.v2.callList.make() returns every record as one
    // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
    // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
    // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
    try {
      const response = await $b24.actions.v2.call.make<PaymentItemShipmentListResult>({
        method: 'sale.paymentitemshipment.list',
        params: {
          select: [
            'id',
            'shipmentId',
            'paymentId',
            'xmlId',
            'dateInsert',
          ],
          filter: {
            paymentId: 1025,
          },
          order: {
            shipmentId: 'desc',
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
        console.info('Items:', result.paymentItemsShipment, 'Count:', result.paymentItemsShipment.length)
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
      async function fetchPaymentItemShipments() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.paymentitemshipment.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.paymentitemshipment.list',
            params: {
              select: [
                'id',
                'shipmentId',
                'paymentId',
                'xmlId',
                'dateInsert',
              ],
              filter: {
                paymentId: 1025,
              },
              order: {
                shipmentId: 'desc',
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
          console.info('Items:', result.paymentItemsShipment, 'Count:', result.paymentItemsShipment.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchPaymentItemShipments)
    </script>
    ```

- Python

    Example

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paymentitemshipment.list(
            select=[
                "id",
                "shipmentId",
                "paymentId",
                "xmlId",
                "dateInsert",
            ],
            filter={
                "paymentId": 1025,
            },
            order={
                "shipmentId": "desc",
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
        bitrix_response = client.sale.paymentitemshipment.list(
            select=[
                "id",
                "shipmentId",
                "paymentId",
                "xmlId",
                "dateInsert",
            ],
            filter={
                "paymentId": 1025,
            },
            order={
                "shipmentId": "desc",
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
        bitrix_response = client.sale.paymentitemshipment.list(
            select=[
                "id",
                "shipmentId",
                "paymentId",
                "xmlId",
                "dateInsert",
            ],
            filter={
                "paymentId": 1025,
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
                'sale.paymentitemshipment.list',
                [
                    'select' => [
                        'id',
                        'shipmentId',
                        'paymentId',
                        'xmlId',
                        'dateInsert',
                    ],
                    'filter' => [
                        'paymentId' => 1025,
                    ],
                    'order' => [
                        'shipmentId' => 'desc',
                    ],
                    'start' => 0,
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

    ```js
    BX24.callMethod(
        'sale.paymentitemshipment.list', {
            select: [
                'id',
                'shipmentId',
                'paymentId',
                'xmlId',
                'dateInsert',
            ],
            filter: {
                paymentId: 1025,
            },
            order: {
                shipmentId: 'desc',
            },
            start: 0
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
        'sale.paymentitemshipment.list',
        [
            'select' => [
                'id',
                'shipmentId',
                'paymentId',
                'xmlId',
                'dateInsert',
            ],
            'filter' => [
                'paymentId' => 1025,
            ],
            'order' => [
                'shipmentId' => 'desc',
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
    res, err := client.Core().Call(ctx, "sale.paymentitemshipment.list", b24.Params{
    	"select": []string{"id", "shipmentId", "paymentId", "xmlId", "dateInsert"},
    	"filter": b24.Params{
    		"paymentId": 1025,
    	},
    	"order": b24.Params{
    		"shipmentId": "desc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.paymentitemshipment.list: %w", err)
    }

    // The method wraps the response in an object with the "paymentItemsShipment" key.
    raw, ok := b24.Unwrap(res.Result, "paymentItemsShipment")
    if !ok {
    	return fmt.Errorf("no paymentItemsShipment key in the response")
    }

    var items []struct {
    	DateInsert string `json:"dateInsert"`
    	ID         b24.ID `json:"id"`
    	PaymentID  b24.ID `json:"paymentId"`
    	ShipmentID b24.ID `json:"shipmentId"`
    	XmlID      string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.DateInsert)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["id", "shipmentId", "paymentId", "xmlId", "dateInsert"],
        "filter": {"paymentId": 1025},
        "order": {"shipmentId": "desc"},
        "start": 0
    });
    let page = client.call("sale.paymentitemshipment.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "paymentItemsShipment": [
            {
                "dateInsert": "2026-12-10T09:28:20+01:00",
                "id": 1183,
                "paymentId": 1025,
                "shipmentId": 2472,
                "xmlId": "bx_6b1a62a4c0417"
            },
            {
                "dateInsert": "2026-12-10T09:27:56+01:00",
                "id": 1181,
                "paymentId": 1025,
                "shipmentId": 2471,
                "xmlId": "erp-shipment-2471-v2"
            }
        ]
    },
    "total": 2,
    "time": {
        "start": 1796891340.112145,
        "finish": 1796891340.364073,
        "duration": 0.2519280910491943,
        "processing": 0,
        "date_start": "2026-12-10T09:29:00+01:00",
        "date_finish": "2026-12-10T09:29:00+01:00",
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
[`object`](../../data-types.md) | The root element of the response ||
|| **paymentItemsShipment**
[`sale_payment_item_shipment[]`](../data-types.md#sale_payment_item_shipment) | An array of objects with the data of payment bindings to shipments:
- each object contains the fields from `select`
- if no matching bindings are found, the array is empty ||
|| **total**
[`integer`](../../data-types.md) | The total number of bindings found ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next page. Returned if more records are found than fit on the current page ||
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
|| `400` | `100` | Invalid order "WRONG" | The sort direction passed in `order` is other than `asc` and `desc`. The text includes the passed value in uppercase ||
|| `400` | `100` | Invalid value {abc} to match with parameter {filter}. Should be value of type array. | A value other than an object was passed in `filter`. The text includes the passed value ||
|| `400` | `100` | Invalid value {id} to match with parameter {select}. Should be value of type array. | A value other than an array was passed in `select` ||
|| `400` | `100` | Invalid value {id} to match with parameter {order}. Should be value of type array. | A value other than an object was passed in `order` ||
|| `400` | `200040300010` | Access Denied | No read access to the Online Store ||
|#

A value of an unsuitable type in `filter`, for example `{"paymentId": "abc"}`, does not cause an error: the method returns an empty list.

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-payment-item-shipment-add.md)
- [{#T}](./sale-payment-item-shipment-update.md)
- [{#T}](./sale-payment-item-shipment-get.md)
- [{#T}](./sale-payment-item-shipment-delete.md)
- [{#T}](./sale-payment-item-shipment-get-fields.md)

