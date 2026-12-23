# Get the list of shipments sale.shipment.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: user with access to the Online Store and permission to read the order in CRM

The method `sale.shipment.list` retrieves a list of shipments by filter.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | An array of shipment fields to return. Available fields: `id`, `orderId`, `accountNumber`, `allowDelivery`, `dateAllowDelivery`, `empAllowDeliveryId`, `deducted`, `dateDeducted`, `empDeductedId`, `reasonUndoDeducted`, `system`, `deliveryId`, `deliveryName`, `deliveryXmlId`, `statusId`, `statusXmlId`, `canceled`, `dateCanceled`, `empCanceledId`, `marked`, `dateMarked`, `empMarkedId`, `reasonMarked`, `deliveryDocDate`, `deliveryDocNum`, `trackingNumber`, `trackingDescription`, `trackingLastCheck`, `trackingStatus`, `currency`, `customPriceDelivery`, `basePriceDelivery`, `priceDelivery`, `discountPrice`, `comments`, `companyId`, `responsibleId`, `dateResponsibleId`, `empResponsibleId`, `xmlId`, `externalDelivery`, `id1c`, `updated1c`, `version1c`, `dateInsert`. The fields are described in the [sale_order_shipment](../data-types.md#sale_order_shipment) type.

Unknown fields are silently skipped. If the parameter is not passed, an empty array is passed, or the array contains no known fields, all fields are returned.

The method does not return the shipment products `shipmentItems` — use [sale.shipment.get](./sale-shipment-get.md) or [sale.shipmentitem.list](../shipment-item/sale-shipment-item-list.md) ||
|| **filter**
[`object`](../../data-types.md) | An object for filtering shipments in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

The available fields are the same as in `select`. For example, the filter `{"orderId": 2070}` selects all shipments of an order. Unknown fields are silently skipped, and the method returns shipments without this condition.

An additional prefix can be assigned to the key to specify the filter behavior. Possible prefix values:
- `=` — equals, exact match (used by default)
- `!=` or `!` — not equal, the prefixes are equivalent
- `@` — in the list of values. Pass the value as an array, for example `{"@orderId": [2069, 2070]}`
- `!@` — not in the list of values. Pass the value as an array
- `>` — greater than
- `>=` — greater than or equal to
- `<` — less than
- `<=` — less than or equal to
- `%` — LIKE, substring search. The `%` symbol should not be passed in the filter value. The search looks for the substring in any position of the string
- `=%` — LIKE, substring search. The `%` symbol should be passed in the value. Examples:
    - `"mol%"` — searches for values starting with "mol"
    - `"%mol"` — searches for values ending with "mol"
    - `"%mol%"` — searches for values where "mol" can be in any position
- `%=` — LIKE (same as `=%`)
- `!%` — NOT LIKE, substring search. The `%` symbol should not be passed in the filter value. The search goes from both sides
- `!=%` — NOT LIKE, substring search. The `%` symbol should be passed in the value. Examples:
    - `"mol%"` — searches for values not starting with "mol"
    - `"%mol"` — searches for values not ending with "mol"
    - `"%mol%"` — searches for values where the substring "mol" is not present in any position
- `!%=` — NOT LIKE (same as `!=%`)

Pass dates in ISO 8601 format, for example `{">=dateInsert": "2024-04-10T22:00:00+01:00"}`.

The `><` prefix (range) is not supported: a condition with it is silently skipped ||
|| **order**
[`object`](../../data-types.md) | An object for sorting shipments in the format `{"field_1": "order_1", ... "field_N": "order_N"}`.

The available fields are the same as in `select`. Unknown fields are silently skipped. By default, sorting is by `id` in ascending order.

Possible values for `order`:
- `asc` — in ascending order
- `desc` — in descending order

Any other value returns the error `100` ||
|| **start**
[`integer`](../../data-types.md) | This parameter is used to manage pagination.

The page size of results is always static: 50 records.

To select the second page of results, pass the value `50`. To select the third page of results, pass `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N-1) * 50`, where `N` is the desired page number.

The value for the next page is returned in the `next` field of the response. If the response has no `next` field, the current page is the last one. The total number of records is returned in the `total` field ||
|#

{% note tip "" %}

The method returns only shipments of orders that the user can view in CRM. If there is no access, the method does not return an error but returns an empty `shipments` array and `total` = `0`.

{% endnote %}

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","orderId","accountNumber","deliveryId","statusId","deducted","priceDelivery"],"filter":{"@orderId":[2069,2070],">=id":2464},"order":{"id":"desc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipment.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","orderId","accountNumber","deliveryId","statusId","deducted","priceDelivery"],"filter":{"@orderId":[2069,2070],">=id":2464},"order":{"id":"desc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipment.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentListResult = {
      shipments: {
        id: number
        orderId: number
        accountNumber: string
        deliveryId: number
        statusId: string
        deducted: string
        priceDelivery: number
      }[]
    }

    try {
      // sale.shipment.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<ShipmentListResult>({
        method: 'sale.shipment.list',
        params: {
          select: [
            'id',
            'orderId',
            'accountNumber',
            'deliveryId',
            'statusId',
            'deducted',
            'priceDelivery',
          ],
          filter: {
            '>=id': 2464,
            '@orderId': [2069, 2070],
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
        console.info('Shipments fetched:', result.shipments.length, result.shipments)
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
      async function fetchShipmentList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.shipment.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipment.list',
            params: {
              select: [
                'id',
                'orderId',
                'accountNumber',
                'deliveryId',
                'statusId',
                'deducted',
                'priceDelivery',
              ],
              filter: {
                '>=id': 2464,
                '@orderId': [2069, 2070],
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
          console.info('Shipments fetched:', result.shipments.length, result.shipments)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchShipmentList)
    </script>
    ```

- Python

    Example

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.shipment.list(
            select=[
                "id",
                "orderId",
                "accountNumber",
                "deliveryId",
                "statusId",
                "deducted",
                "priceDelivery",
            ],
            filter={
                "@orderId": [
                    2069,
                    2070,
                ],
                ">=id": 2464,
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
        bitrix_response = client.sale.shipment.list(
            select=[
                "id",
                "orderId",
                "accountNumber",
                "deliveryId",
                "statusId",
                "deducted",
                "priceDelivery",
            ],
            filter={
                "@orderId": [
                    2069,
                    2070,
                ],
                ">=id": 2464,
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
        bitrix_response = client.sale.shipment.list(
            select=[
                "id",
                "orderId",
                "accountNumber",
                "deliveryId",
                "statusId",
                "deducted",
                "priceDelivery",
            ],
            filter={
                "@orderId": [
                    2069,
                    2070,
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
                'sale.shipment.list',
                [
                    'select' => [
                        'id',
                        'orderId',
                        'accountNumber',
                        'deliveryId',
                        'statusId',
                        'deducted',
                        'priceDelivery',
                    ],
                    'filter' => [
                        '>=id'     => 2464,
                        '@orderId' => [2069, 2070],
                    ],
                    'order'  => [
                        'id' => 'desc',
                    ],
                    'start'  => 0,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching shipment list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.shipment.list", {
            "select": [
                "id",
                "orderId",
                "accountNumber",
                "deliveryId",
                "statusId",
                "deducted",
                "priceDelivery",
            ],
            "filter": {
                ">=id": 2464,
                "@orderId": [2069, 2070],
            },
            "order": {
                "id": "desc",
            },
            "start": 0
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
        'sale.shipment.list',
        [
            'select' => [
                "id",
                "orderId",
                "accountNumber",
                "deliveryId",
                "statusId",
                "deducted",
                "priceDelivery",
            ],
            'filter' => [
                ">=id" => 2464,
                "@orderId" => [2069, 2070],
            ],
            'order' => [
                "id" => "desc",
            ],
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
    res, err := client.Core().Call(ctx, "sale.shipment.list", b24.Params{
    	"select": []string{"id", "orderId", "accountNumber", "deliveryId", "statusId", "deducted", "priceDelivery"},
    	"filter": b24.Params{
    		"@orderId": []int{2069, 2070},
    		">=id":     2464,
    	},
    	"order": b24.Params{
    		"id": "desc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.shipment.list: %w", err)
    }

    // The method wraps the response in an object with the "shipments" key.
    raw, ok := b24.Unwrap(res.Result, "shipments")
    if !ok {
    	return fmt.Errorf("no shipments key in the response")
    }

    var items []struct {
    	ID            b24.ID  `json:"id"`
    	OrderID       b24.ID  `json:"orderId"`
    	AccountNumber string  `json:"accountNumber"`
    	DeliveryID    b24.ID  `json:"deliveryId"`
    	StatusID      string  `json:"statusId"`
    	Deducted      string  `json:"deducted"`
    	PriceDelivery float64 `json:"priceDelivery"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.AccountNumber, it.StatusID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": [
            "id",
            "orderId",
            "accountNumber",
            "deliveryId",
            "statusId",
            "deducted",
            "priceDelivery"
        ],
        "filter": {"@orderId": [2069, 2070], ">=id": 2464},
        "order": {"id": "desc"},
        "start": 0
    });
    let page = client.call("sale.shipment.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Successful Response

HTTP Status: **200**

```json
{
   "result":{
      "shipments":[
         {
            "accountNumber":"2070\/2",
            "deducted":"N",
            "deliveryId":1,
            "id":2467,
            "orderId":2070,
            "priceDelivery":0,
            "statusId":"DN"
         },
         {
            "accountNumber":"2069\/2",
            "deducted":"N",
            "deliveryId":2,
            "id":2465,
            "orderId":2069,
            "priceDelivery":600,
            "statusId":"DN"
         }
      ]
   },
   "total":2,
   "time":{
      "start":1712847615.641893,
      "finish":1712847615.857499,
      "duration":0.2156059741973877,
      "processing":0.02844095230102539,
      "date_start":"2024-04-11T16:00:15+01:00",
      "date_finish":"2024-04-11T16:00:15+01:00"
   }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | The root element of the response ||
|| **shipments**
[`sale_order_shipment[]`](../data-types.md#sale_order_shipment) | An array of objects with shipment data. Response specifics:
- each object contains the fields from `select`
- the method does not return system shipments
- `discountPrice` — `null` if no discount was saved. The method [sale.shipment.get](./sale-shipment-get.md) returns `0` for the same shipment

All fields are described in the [sale_order_shipment](../data-types.md#sale_order_shipment) type ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next page. Returned if more records are found than fit on the current page ||
|| **total**
[`integer`](../../data-types.md) | The total number of shipments matching the filter, taking user permissions into account ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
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
|| `400` | `200040300010` | Access Denied | No read permission in the Online Store module ||
|| `400` | `100` | Invalid order "WRONG" | A sort direction other than `asc` and `desc` is passed in `order`. The error message shows the direction in uppercase ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-shipment-add.md)
- [{#T}](./sale-shipment-update.md)
- [{#T}](./sale-shipment-get.md)
- [{#T}](./sale-shipment-delete.md)
- [{#T}](./sale-shipment-get-fields.md)

