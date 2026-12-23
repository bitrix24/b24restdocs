# Update Shipment sale.shipment.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: user with permission to modify Online Store data

The method `sale.shipment.update` modifies shipment fields.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`sale_order_shipment.id`](../data-types.md#sale_order_shipment) | Shipment identifier. You can get shipment identifiers using the method [sale.shipment.list](./sale-shipment-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Shipment field values [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **allowDelivery***
[`string`](../../data-types.md) | Delivery permission flag. Possible values:
- `Y` — delivery is allowed
- `N` — delivery is not allowed

Any other value is saved as `N`. When the value changes, Bitrix24 updates `dateAllowDelivery` and `empAllowDeliveryId` ||
|| **deducted***
[`string`](../../data-types.md) | Shipped flag. Possible values:
- `Y` — shipped
- `N` — not shipped

When the value changes, Bitrix24 updates `dateDeducted` and `empDeductedId` ||
|| **deliveryId***
[`sale_delivery_service.id`](../data-types.md#sale_delivery_service) | Delivery service identifier. You can get delivery service identifiers using the method [sale.delivery.getlist](../delivery/delivery/sale-delivery-get-list.md) ||
|| **statusId**
[`sale_status.id`](../data-types.md#sale_status) | Delivery status identifier. You can get delivery statuses using the method [sale.status.list](../status/sale-status-list.md) with the filter `{"type": "D"}`. The method does not check whether the status exists.

If not provided, the current status is kept ||
|| **deliveryDocDate**
[`datetime`](../../data-types.md) | Shipment document date in ISO 8601 format, for example `2024-02-13T13:05:49+01:00`. A value that cannot be recognized as a date is silently skipped.

If not provided, the current value is kept ||
|| **deliveryDocNum**
[`string`](../../data-types.md) | Shipment document number.

If not provided, the value is cleared ||
|| **trackingNumber**
[`string`](../../data-types.md) | Shipment identifier.

If not provided, the value is cleared ||
|| **customPriceDelivery**
[`string`](../../data-types.md) | Manually set delivery cost flag. Possible values:
- `Y` — the cost is set manually, `priceDelivery` takes priority: `basePriceDelivery` is used only if `priceDelivery` is not provided
- `N` — `basePriceDelivery` takes priority: `priceDelivery` is used only if `basePriceDelivery` is not provided

In both modes, the value of the priority field is written to both `basePriceDelivery` and `priceDelivery`.

The logic differs from [sale.shipment.add](./sale-shipment-add.md): there, with `Y`, the `basePriceDelivery` field is ignored, while in `update` it serves as a fallback value.

If not provided, the value is reset to `N` ||
|| **basePriceDelivery**
[`double`](../../data-types.md) | Base delivery cost without discounts and markups.

With `customPriceDelivery` = `N`, the value is written to both `basePriceDelivery` and `priceDelivery`. If both fields are provided, `basePriceDelivery` is used.

With `customPriceDelivery` = `Y`, the field is used only if `priceDelivery` is not provided ||
|| **priceDelivery**
[`double`](../../data-types.md) | Delivery cost.

With `customPriceDelivery` = `N`, the value is written to both prices only if `basePriceDelivery` is not provided.

With `customPriceDelivery` = `Y`, the value is written to both prices. In this mode, pass a number in `priceDelivery` or `basePriceDelivery`.

If neither `basePriceDelivery` nor `priceDelivery` is provided, both prices become `0` ||
|| **comments**
[`string`](../../data-types.md) | Manager's comment.

If not provided, the value is cleared ||
|| **companyId**
[`integer`](../../data-types.md) | Company identifier from the Online Store module. The value is saved without checking whether the company exists.

If not provided or `0` is passed, the order's company is used. If the order has no company, `null` ||
|| **responsibleId**
[`user`](../../data-types.md#standart-objects) | Identifier of the user responsible for the shipment. You can get user identifiers using the method [user.get](../../user/user-get.md). The method does not check whether the user exists.

If not provided, the person responsible for the order is used ||
|| **xmlId**
[`string`](../../data-types.md) | External shipment identifier.

If not provided, the current value is kept ||
|#

{% note warning "" %}

The method does not update fields partially. In each call, pass `allowDelivery`, `deducted`, `deliveryId`, and all fields whose values you want to keep: `deliveryDocNum`, `trackingNumber`, `comments`, `responsibleId`, `companyId`, `customPriceDelivery`, and the delivery cost. You can get the current values using the method [sale.shipment.get](./sale-shipment-get.md).

{% endnote %}

{% note tip "" %}

The shipment's order cannot be changed: the method silently skips the `orderId` field. Fields not listed in the table are also silently skipped. The method does not change shipment products — use the [sale.shipmentitem.*](../shipment-item/index.md) methods.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":2452,"fields":{"allowDelivery":"N","deducted":"N","deliveryId":3,"statusId":"DD","deliveryDocDate":"2024-02-13T15:05:49","deliveryDocNum":"MyDocumentNumber","trackingNumber":"MyTrackingNumber","basePriceDelivery":1999.99,"comments":"My new comment for manager","responsibleId":1,"xmlId":"myNewXmlId"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipment.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":2452,"fields":{"allowDelivery":"N","deducted":"N","deliveryId":3,"statusId":"DD","deliveryDocDate":"2024-02-13T15:05:49","deliveryDocNum":"MyDocumentNumber","trackingNumber":"MyTrackingNumber","basePriceDelivery":1999.99,"comments":"My new comment for manager","responsibleId":1,"xmlId":"myNewXmlId"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipment.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentUpdateResult = {
      shipment: {
        id: number
        orderId: number
        accountNumber: string
        deliveryId: number
        deliveryName: string
        statusId: string
        allowDelivery: string
        deducted: string
        canceled: string
        marked: string
        priceDelivery: number
        basePriceDelivery: number
        discountPrice: number
        currency: string
        comments: string
        trackingNumber: string
        deliveryDocNum: string
        deliveryDocDate: ISODate | null
        xmlId: string
        companyId: number | null
        responsibleId: number | null
        dateInsert: ISODate | null
        dateAllowDelivery: ISODate | null
        dateDeducted: ISODate | null
        shipmentItems: unknown[]
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ShipmentUpdateResult>({
        method: 'sale.shipment.update',
        params: {
          id: 2452,
          fields: {
            allowDelivery: 'N',
            deducted: 'N',
            deliveryId: 3,
            statusId: 'DD',
            deliveryDocDate: '2024-02-13T15:05:49',
            deliveryDocNum: 'MyDocumentNumber',
            trackingNumber: 'MyTrackingNumber',
            basePriceDelivery: 1999.99,
            comments: 'My new comment for manager',
            responsibleId: 1,
            xmlId: 'myNewXmlId',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated shipment id:', result.shipment.id, 'status:', result.shipment.statusId)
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
      async function updateShipment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipment.update',
            params: {
              id: 2452,
              fields: {
                allowDelivery: 'N',
                deducted: 'N',
                deliveryId: 3,
                statusId: 'DD',
                deliveryDocDate: '2024-02-13T15:05:49',
                deliveryDocNum: 'MyDocumentNumber',
                trackingNumber: 'MyTrackingNumber',
                basePriceDelivery: 1999.99,
                comments: 'My new comment for manager',
                responsibleId: 1,
                xmlId: 'myNewXmlId',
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
          console.info('Updated shipment id:', result.shipment.id, 'status:', result.shipment.statusId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateShipment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "allowDelivery": "N",
        "deducted": "N",
        "deliveryId": 3,
        "statusId": "DD",
        "deliveryDocDate": "2024-02-13T15:05:49",
        "deliveryDocNum": "MyDocumentNumber",
        "trackingNumber": "MyTrackingNumber",
        "basePriceDelivery": 1999.99,
        "comments": "My new comment for manager",
        "responsibleId": 1,
        "xmlId": "myNewXmlId",
    }

    try:
        bitrix_response = client.sale.shipment.update(
            bitrix_id=2452,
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
                'sale.shipment.update',
                [
                    'id' => 2452,
                    'fields' => [
                        'allowDelivery'      => 'N',
                        'deducted'           => 'N',
                        'deliveryId'         => 3,
                        'statusId'           => 'DD',
                        'deliveryDocDate'    => '2024-02-13T15:05:49',
                        'deliveryDocNum'     => 'MyDocumentNumber',
                        'trackingNumber'     => 'MyTrackingNumber',
                        'basePriceDelivery'  => 1999.99,
                        'comments'           => 'My new comment for manager',
                        'responsibleId'      => 1,
                        'xmlId'              => 'myNewXmlId',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating shipment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.shipment.update', {
            id: 2452,
            fields: {
                allowDelivery: 'N',
                deducted: 'N',
                deliveryId: 3,
                statusId: 'DD',
                deliveryDocDate: '2024-02-13T15:05:49',
                deliveryDocNum: 'MyDocumentNumber',
                trackingNumber: 'MyTrackingNumber',
                basePriceDelivery: 1999.99,
                comments: 'My new comment for manager',
                responsibleId: 1,
                xmlId: 'myNewXmlId',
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
        'sale.shipment.update',
        [
            'id' => 2452,
            'fields' => [
                'allowDelivery' => 'N',
                'deducted' => 'N',
                'deliveryId' => 3,
                'statusId' => 'DD',
                'deliveryDocDate' => '2024-02-13T15:05:49',
                'deliveryDocNum' => 'MyDocumentNumber',
                'trackingNumber' => 'MyTrackingNumber',
                'basePriceDelivery' => 1999.99,
                'comments' => 'My new comment for manager',
                'responsibleId' => 1,
                'xmlId' => 'myNewXmlId',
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
    res, err := client.Core().Call(ctx, "sale.shipment.update", b24.Params{
    	"id": 2452,
    	"fields": b24.Params{
    		"allowDelivery":     "N",
    		"deducted":          "N",
    		"deliveryId":        3,
    		"statusId":          "DD",
    		"deliveryDocDate":   "2024-02-13T15:05:49",
    		"deliveryDocNum":    "MyDocumentNumber",
    		"trackingNumber":    "MyTrackingNumber",
    		"basePriceDelivery": 1999.99,
    		"comments":          "My new comment for manager",
    		"responsibleId":     1,
    		"xmlId":             "myNewXmlId",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.shipment.update: %w", err)
    }

    // The method wraps the response in an object with the "shipment" key.
    raw, ok := b24.Unwrap(res.Result, "shipment")
    if !ok {
    	return fmt.Errorf("no shipment key in the response")
    }

    var item struct {
    	ID            b24.ID  `json:"id"`
    	AccountNumber string  `json:"accountNumber"`
    	StatusID      string  `json:"statusId"`
    	Deducted      string  `json:"deducted"`
    	PriceDelivery float64 `json:"priceDelivery"`
    	Comments      string  `json:"comments"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.StatusID, item.PriceDelivery)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 2452,
        "fields": {
            "allowDelivery": "N",
            "deducted": "N",
            "deliveryId": 3,
            "statusId": "DD",
            "deliveryDocDate": "2024-02-13T15:05:49",
            "deliveryDocNum": "MyDocumentNumber",
            "trackingNumber": "MyTrackingNumber",
            "basePriceDelivery": 1999.99,
            "comments": "My new comment for manager",
            "responsibleId": 1,
            "xmlId": "myNewXmlId"
        }
    });
    let result: Value = client.call_json("sale.shipment.update", &params).await?;
    ```

{% endlist %}

## Successful Response

HTTP status: **200**

```json
{
    "result": {
        "shipment": {
            "accountNumber": "2068/1",
            "allowDelivery": "N",
            "basePriceDelivery": 1999.99,
            "canceled": "N",
            "comments": "My new comment for manager",
            "companyId": null,
            "currency": "EUR",
            "customPriceDelivery": "N",
            "dateAllowDelivery": "2026-12-16T13:32:23+01:00",
            "dateCanceled": null,
            "dateDeducted": null,
            "dateInsert": "2026-12-16T13:32:15+01:00",
            "dateMarked": null,
            "dateResponsibleId": "2026-12-16T13:32:23+01:00",
            "deducted": "N",
            "deliveryDocDate": "2024-02-13T13:05:49+01:00",
            "deliveryDocNum": "MyDocumentNumber",
            "deliveryId": 3,
            "deliveryName": "Pickup",
            "deliveryXmlId": "",
            "discountPrice": 0,
            "empAllowDeliveryId": 1,
            "empCanceledId": null,
            "empDeductedId": null,
            "empMarkedId": null,
            "empResponsibleId": 1,
            "externalDelivery": "N",
            "id": 2452,
            "id1c": "",
            "marked": "N",
            "orderId": 2068,
            "priceDelivery": 1999.99,
            "reasonMarked": "",
            "reasonUndoDeducted": "",
            "responsibleId": 1,
            "shipmentItems": [],
            "statusId": "DD",
            "statusXmlId": "",
            "system": "N",
            "trackingDescription": "",
            "trackingLastCheck": "",
            "trackingNumber": "MyTrackingNumber",
            "trackingStatus": "",
            "updated1c": "N",
            "version1c": "",
            "xmlId": "myNewXmlId"
        }
    },
    "time": {
        "start": 1797424343,
        "finish": 1797424343.712408,
        "duration": 0.7124080657958984,
        "processing": 0,
        "date_start": "2026-12-16T13:32:23+01:00",
        "date_finish": "2026-12-16T13:32:23+01:00",
        "operating_reset_at": 1797424943,
        "operating": 0.41377806663513184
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
[`sale_order_shipment`](../data-types.md#sale_order_shipment) | Object with shipment data after the change. Response specifics:
- the object contains all shipment fields, including fields without a value
- `shipmentItems` — an array of [shipment items](../data-types.md#sale_order_shipment_item). If there are no items, an empty array is returned

All fields are described in the [sale_order_shipment](../data-types.md#sale_order_shipment) type ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

In the example, the request changes `allowDelivery` from `Y` to `N`, so `dateAllowDelivery` and `empAllowDeliveryId` are filled in: Bitrix24 writes the date and author of every change of the value to them, both to `Y` and to `N`. Likewise, a change of `deducted` updates `dateDeducted` and `empDeductedId`. A new shipment is created with the value `N`, so these fields are also filled in when a shipment is created with `Y`. If the shipment was created with `N` and the value has not changed, the fields return `null`, as `dateDeducted` and `empDeductedId` do in the example.

## Error Handling

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: allowDelivery, deducted, deliveryId"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {id} | The `id` parameter is not passed ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter is not passed ||
|| `400` | `201140400001` | shipment is not exists | The shipment with the specified `id` is not found or is a system shipment ||
|| `400` | `0` | Required fields: allowDelivery, deducted, deliveryId | Required fields are not passed. The message lists the missing fields ||
|| `400` | `0` | priceDelivery must be a finite number when customPriceDelivery is Y. | With `customPriceDelivery` = `Y`, a non-numeric value is passed in `priceDelivery` ||
|| `400` | `0` | priceDelivery or basePriceDelivery must be a finite number when customPriceDelivery is Y. | With `customPriceDelivery` = `Y`, neither `priceDelivery` nor `basePriceDelivery` is provided ||
|| `400` | `SALE_SHIPMENT_WRONG_DELIVERY_SERVICE` | Incorrect delivery service specified | The delivery service with the specified `deliveryId` is not found ||
|| `400` | `OB_DELIVERY_NOT_FOUND` | Delivery service was not found | `0` is passed in `deliveryId` ||
|| `400` | `200040300020` | Access Denied | No permission to modify Online Store data ||
|#

Three errors have the code `0`. Distinguish them by the text in `error_description`.

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-shipment-add.md)
- [{#T}](./sale-shipment-get.md)
- [{#T}](./sale-shipment-list.md)
- [{#T}](./sale-shipment-delete.md)
- [{#T}](./sale-shipment-get-fields.md)
