# Add Shipment sale.shipment.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: user with permission to modify Online Store data

The method `sale.shipment.add` adds a shipment to an order.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values for creating a shipment [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **orderId***
[`sale_order.id`](../data-types.md#sale_order) | Order identifier. You can get order identifiers using the method [sale.order.list](../order/sale-order-list.md) ||
|| **allowDelivery***
[`string`](../../data-types.md) | Delivery permission flag. Possible values:
- `Y` — delivery is allowed
- `N` — delivery is not allowed

A new shipment is created with the value `N`, so with `Y` the value changes and Bitrix24 fills in `dateAllowDelivery` and `empAllowDeliveryId`. With `N`, these fields remain `null`. Any other value is saved as `N` ||
|| **deducted***
[`string`](../../data-types.md) | Shipped flag. Possible values:
- `Y` — shipped
- `N` — not shipped

A new shipment is created with the value `N`, so with `Y` the value changes and Bitrix24 fills in `dateDeducted` and `empDeductedId`. With `N`, these fields remain `null` ||
|| **deliveryId***
[`sale_delivery_service.id`](../data-types.md#sale_delivery_service) | Delivery service identifier. You can get delivery service identifiers using the method [sale.delivery.getlist](../delivery/delivery/sale-delivery-get-list.md) ||
|| **statusId**
[`sale_status.id`](../data-types.md#sale_status) | Delivery status identifier. You can get delivery statuses using the method [sale.status.list](../status/sale-status-list.md) with the filter `{"type": "D"}`. The method does not check whether the status exists.

Default is `DN` ||
|| **deliveryDocDate**
[`datetime`](../../data-types.md) | Shipment document date in ISO 8601 format, for example `2026-12-10T12:05:48+01:00`. A value that cannot be recognized as a date is silently skipped ||
|| **deliveryDocNum**
[`string`](../../data-types.md) | Shipment document number ||
|| **trackingNumber**
[`string`](../../data-types.md) | Shipment identifier ||
|| **basePriceDelivery**
[`double`](../../data-types.md) | Base delivery cost without discounts and markups.

If provided with `customPriceDelivery` = `N`, the same value is written to `priceDelivery`. If not provided, both prices are calculated based on the delivery service.

With `customPriceDelivery` = `Y`, the field is ignored: `priceDelivery` is written to both prices ||
|| **customPriceDelivery**
[`string`](../../data-types.md) | Manually set delivery cost flag. Possible values:
- `Y` — the delivery cost is taken from `priceDelivery`
- `N` — the cost is taken from `basePriceDelivery` or calculated based on the delivery service

Default is `N` ||
|| **priceDelivery**
[`double`](../../data-types.md) | Delivery cost. Required with `customPriceDelivery` = `Y`: pass a number. The value is written to both `priceDelivery` and `basePriceDelivery`.

With `customPriceDelivery` = `N`, the field is ignored ||
|| **comments**
[`string`](../../data-types.md) | Manager's comment ||
|| **companyId**
[`integer`](../../data-types.md) | Company identifier from the Online Store module. The value is saved without checking whether the company exists.

If not provided, the order's company is used. If the order has no company, `null` is saved in the shipment ||
|| **responsibleId**
[`user`](../../data-types.md#standart-objects) | Identifier of the user responsible for the shipment. You can get user identifiers using the method [user.get](../../user/user-get.md). The method does not check whether the user exists.

Default is the person responsible for the order ||
|| **xmlId**
[`string`](../../data-types.md) | External shipment identifier for synchronization with an external system.

By default, Bitrix24 generates a value like `bx_6617e02cae2a1` ||
|#

{% note tip "" %}

The method silently skips fields not listed in the table. Add products to the shipment after creating it using the method [sale.shipmentitem.add](../shipment-item/sale-shipment-item-add.md). If the order already has a payment, link the new shipment to it manually using the method [sale.paymentitemshipment.add](../payment-item-shipment/sale-payment-item-shipment-add.md).

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":1163,"allowDelivery":"Y","deducted":"Y","deliveryId":1,"statusId":"DN","deliveryDocDate":"2026-12-10T12:05:48+01:00","deliveryDocNum":"DOC-000125","trackingNumber":"TRK-4815162342","basePriceDelivery":999.99,"comments":"Deliver after 18:00","responsibleId":25,"xmlId":"shipment-ext-1001"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipment.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":1163,"allowDelivery":"Y","deducted":"Y","deliveryId":1,"statusId":"DN","deliveryDocDate":"2026-12-10T12:05:48+01:00","deliveryDocNum":"DOC-000125","trackingNumber":"TRK-4815162342","basePriceDelivery":999.99,"comments":"Deliver after 18:00","responsibleId":25,"xmlId":"shipment-ext-1001"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipment.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentAddResult = {
      shipment: {
        accountNumber: string
        allowDelivery: string
        basePriceDelivery: number
        canceled: string
        comments: string
        companyId?: number
        currency: string
        customPriceDelivery: string
        dateAllowDelivery?: ISODate
        dateDeducted?: ISODate
        dateInsert: ISODate | null
        dateResponsibleId: ISODate | null
        deducted: string
        deliveryDocDate?: ISODate
        deliveryDocNum: string
        deliveryId: number
        deliveryName: string
        deliveryXmlId: string
        empAllowDeliveryId?: number
        empDeductedId?: number
        empResponsibleId: number
        id: number
        marked: string
        orderId: number
        priceDelivery: number
        responsibleId: number
        shipmentItems: unknown[]
        statusId: string
        statusXmlId: string
        system: string
        trackingNumber: string
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ShipmentAddResult>({
        method: 'sale.shipment.add',
        params: {
          fields: {
            orderId: 1163,
            allowDelivery: 'Y',
            deducted: 'Y',
            deliveryId: 1,
            statusId: 'DN',
            deliveryDocDate: '2026-12-10T12:05:48+01:00',
            deliveryDocNum: 'DOC-000125',
            trackingNumber: 'TRK-4815162342',
            basePriceDelivery: 999.99,
            comments: 'Deliver after 18:00',
            responsibleId: 25,
            xmlId: 'shipment-ext-1001',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added shipment id:', result.shipment.id, result.shipment)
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
      async function addShipment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipment.add',
            params: {
              fields: {
                orderId: 1163,
                allowDelivery: 'Y',
                deducted: 'Y',
                deliveryId: 1,
                statusId: 'DN',
                deliveryDocDate: '2026-12-10T12:05:48+01:00',
                deliveryDocNum: 'DOC-000125',
                trackingNumber: 'TRK-4815162342',
                basePriceDelivery: 999.99,
                comments: 'Deliver after 18:00',
                responsibleId: 25,
                xmlId: 'shipment-ext-1001',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Added shipment id:', result.shipment.id, result.shipment)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addShipment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "orderId": 1163,
        "allowDelivery": "Y",
        "deducted": "Y",
        "deliveryId": 1,
        "statusId": "DN",
        "deliveryDocDate": "2026-12-10T12:05:48+01:00",
        "deliveryDocNum": "DOC-000125",
        "trackingNumber": "TRK-4815162342",
        "basePriceDelivery": 999.99,
        "comments": "Deliver after 18:00",
        "responsibleId": 25,
        "xmlId": "shipment-ext-1001",
    }

    try:
        bitrix_response = client.sale.shipment.add(
            fields=fields,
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
                'sale.shipment.add',
                [
                    'fields' => [
                        'orderId'           => 1163,
                        'allowDelivery'     => 'Y',
                        'deducted'          => 'Y',
                        'deliveryId'        => 1,
                        'statusId'          => 'DN',
                        'deliveryDocDate'   => '2026-12-10T12:05:48+01:00',
                        'deliveryDocNum'    => 'DOC-000125',
                        'trackingNumber'    => 'TRK-4815162342',
                        'basePriceDelivery' => 999.99,
                        'comments'          => 'Deliver after 18:00',
                        'responsibleId'     => 25,
                        'xmlId'             => 'shipment-ext-1001',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding shipment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.shipment.add', {
            fields: {
                orderId: 1163,
                allowDelivery: 'Y',
                deducted: 'Y',
                deliveryId: 1,
                statusId: 'DN',
                deliveryDocDate: '2026-12-10T12:05:48+01:00',
                deliveryDocNum: 'DOC-000125',
                trackingNumber: 'TRK-4815162342',
                basePriceDelivery: 999.99,
                comments: 'Deliver after 18:00',
                responsibleId: 25,
                xmlId: 'shipment-ext-1001',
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
        'sale.shipment.add',
        [
            'fields' => [
                'orderId' => 1163,
                'allowDelivery' => 'Y',
                'deducted' => 'Y',
                'deliveryId' => 1,
                'statusId' => 'DN',
                'deliveryDocDate' => '2026-12-10T12:05:48+01:00',
                'deliveryDocNum' => 'DOC-000125',
                'trackingNumber' => 'TRK-4815162342',
                'basePriceDelivery' => 999.99,
                'comments' => 'Deliver after 18:00',
                'responsibleId' => 25,
                'xmlId' => 'shipment-ext-1001',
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
    res, err := client.Core().Call(ctx, "sale.shipment.add", b24.Params{
    	"fields": b24.Params{
    		"orderId":           1163,
    		"allowDelivery":     "Y",
    		"deducted":          "Y",
    		"deliveryId":        1,
    		"statusId":          "DN",
    		"deliveryDocDate":   "2026-12-10T12:05:48+01:00",
    		"deliveryDocNum":    "DOC-000125",
    		"trackingNumber":    "TRK-4815162342",
    		"basePriceDelivery": 999.99,
    		"comments":          "Deliver after 18:00",
    		"responsibleId":     25,
    		"xmlId":             "shipment-ext-1001",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.shipment.add: %w", err)
    }

    // The method wraps the response in an object with the "shipment" key.
    raw, ok := b24.Unwrap(res.Result, "shipment")
    if !ok {
    	return fmt.Errorf("no shipment key in the response")
    }

    var item struct {
    	ID            b24.ID  `json:"id"`
    	OrderID       b24.ID  `json:"orderId"`
    	AccountNumber string  `json:"accountNumber"`
    	StatusID      string  `json:"statusId"`
    	PriceDelivery float64 `json:"priceDelivery"`
    	Currency      string  `json:"currency"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.AccountNumber, item.PriceDelivery)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "orderId": 1163,
            "allowDelivery": "Y",
            "deducted": "Y",
            "deliveryId": 1,
            "statusId": "DN",
            "deliveryDocDate": "2026-12-10T12:05:48+01:00",
            "deliveryDocNum": "DOC-000125",
            "trackingNumber": "TRK-4815162342",
            "basePriceDelivery": 999.99,
            "comments": "Deliver after 18:00",
            "responsibleId": 25,
            "xmlId": "shipment-ext-1001"
        }
    });
    let result: Value = client.call_json("sale.shipment.add", &params).await?;
    ```

{% endlist %}

## Successful Response

HTTP status: **200**

```json
{
    "result": {
        "shipment": {
            "accountNumber": "1163/5",
            "allowDelivery": "Y",
            "basePriceDelivery": 999.99,
            "canceled": "N",
            "comments": "Deliver after 18:00",
            "companyId": 1,
            "currency": "EUR",
            "customPriceDelivery": "N",
            "dateAllowDelivery": "2026-12-10T20:27:11+01:00",
            "dateDeducted": "2026-12-10T20:27:11+01:00",
            "dateInsert": "2026-12-10T20:27:11+01:00",
            "dateResponsibleId": "2026-12-10T20:27:11+01:00",
            "deducted": "Y",
            "deliveryDocDate": "2026-12-10T12:05:48+01:00",
            "deliveryDocNum": "DOC-000125",
            "deliveryId": 1,
            "deliveryName": "Courier Delivery",
            "deliveryXmlId": "",
            "empAllowDeliveryId": 1,
            "empDeductedId": 1,
            "empResponsibleId": 1,
            "id": 1333,
            "marked": "N",
            "orderId": 1163,
            "priceDelivery": 999.99,
            "responsibleId": 25,
            "shipmentItems": [],
            "statusId": "DN",
            "statusXmlId": "",
            "system": "N",
            "trackingNumber": "TRK-4815162342",
            "xmlId": "shipment-ext-1001"
        }
    },
    "time": {
        "start": 1796930831,
        "finish": 1796930831.658797,
        "duration": 0.658797025680542,
        "processing": 0,
        "date_start": "2026-12-10T20:27:11+01:00",
        "date_finish": "2026-12-10T20:27:11+01:00",
        "operating_reset_at": 1796931360,
        "operating": 1.4294729232788086
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **shipment**
[`sale_order_shipment`](../data-types.md#sale_order_shipment) | Object with data of the created shipment. Response specifics:
- the object contains only fields that received a value on creation. Fields without a value, such as `dateCanceled`, `discountPrice`, or `companyId` for an order without a company, are not included in the response. The method [sale.shipment.get](./sale-shipment-get.md) returns the full set of fields
- `dateAllowDelivery`, `empAllowDeliveryId` — present in the response if `allowDelivery` = `Y`
- `dateDeducted`, `empDeductedId` — present in the response if `deducted` = `Y`
- `deliveryDocDate` — present in the response if provided
- `deliveryXmlId`, `statusXmlId` — always returned; if there is no value, an empty string
- `canceled`, `marked` — `N` for a new shipment
- `shipmentItems` — always an empty array for a new shipment

All fields are described in the [sale_order_shipment](../data-types.md#sale_order_shipment) type ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: allowDelivery, deducted"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter is not passed ||
|| `400` | `0` | Required fields: allowDelivery, deducted | Required fields are not passed. The message lists the missing fields from `orderId`, `allowDelivery`, `deducted`, `deliveryId` ||
|| `400` | `0` | priceDelivery must be a finite number when customPriceDelivery is Y. | With `customPriceDelivery` = `Y`, the `priceDelivery` field is not provided or is not a number ||
|| `400` | `0` | Cannot load order | The order with the specified `orderId` is not found ||
|| `400` | `SALE_SHIPMENT_WRONG_DELIVERY_SERVICE` | Incorrect delivery service specified | The delivery service with the specified `deliveryId` is not found ||
|| `400` | `OB_DELIVERY_NOT_FOUND` | Delivery service was not found | `0` is passed in `deliveryId` ||
|| `400` | `200040300020` | Access Denied | No permission to modify Online Store data ||
|#

Three errors have the code `0`. Distinguish them by the text in `error_description`.

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-shipment-update.md)
- [{#T}](./sale-shipment-get.md)
- [{#T}](./sale-shipment-list.md)
- [{#T}](./sale-shipment-delete.md)
- [{#T}](./sale-shipment-get-fields.md)
