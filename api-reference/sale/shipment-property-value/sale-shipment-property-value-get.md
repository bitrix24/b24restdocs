# Get Shipment Property Value by ID sale.shipmentpropertyvalue.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access to the Online Store

The method `sale.shipmentpropertyvalue.get` returns a shipment property value by its identifier.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`sale_shipment_property_value.id`](../data-types.md#sale_shipment_property_value) | Identifier of the shipment property value, an integer.

You can retrieve the identifiers using the [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md) method with the filter `{"@shipmentId": [4120]}`, where `4120` is the shipment ID, or from the [sale.shipmentpropertyvalue.modify](./sale-shipment-property-value-modify.md) method response.

The method does not accept the identifier of an order property value and returns the error `201040400001` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":38164}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipmentpropertyvalue.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":38164,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipmentpropertyvalue.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentPropertyValueGetResult = {
      propertyValue: {
        code: string | null
        id: number
        name: string
        shipmentPropsId: number
        value: string | string[] | Record<string, unknown> | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ShipmentPropertyValueGetResult>({
        method: 'sale.shipmentpropertyvalue.get',
        params: {
          id: 38164,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.propertyValue.id, result.propertyValue.name, result.propertyValue.value)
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
      async function getShipmentPropertyValue() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipmentpropertyvalue.get',
            params: {
              id: 38164,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.propertyValue.id, result.propertyValue.name, result.propertyValue.value)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getShipmentPropertyValue)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.shipmentpropertyvalue.get(
            bitrix_id=38164,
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
                'sale.shipmentpropertyvalue.get',
                [
                    'id' => 38164,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting shipment property value: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.shipmentpropertyvalue.get", {
            "id": 38164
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
        'sale.shipmentpropertyvalue.get',
        [
            'id' => 38164
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.shipmentpropertyvalue.get", b24.Params{
    	"id": 38164,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.shipmentpropertyvalue.get: %w", err)
    }

    // The method wraps the response in an object with the "propertyValue" key.
    raw, ok := b24.Unwrap(res.Result, "propertyValue")
    if !ok {
    	return fmt.Errorf("no propertyValue key in the response")
    }

    var item struct {
    	ID              b24.ID `json:"id"`
    	Name            string `json:"name"`
    	ShipmentPropsID b24.ID `json:"shipmentPropsId"`
    	Value           json.RawMessage `json:"value"` // string, array, or object, depending on the property type
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 38164});
    let result: Value = client.call_json("sale.shipmentpropertyvalue.get", &params).await?;
    ```

{% endlist %}

## Successful Response

HTTP status: **200**

```json
{
    "result": {
        "propertyValue": {
            "code": "COURIER_COMMENT",
            "id": 38164,
            "name": "Courier comment",
            "shipmentPropsId": 105,
            "value": "Call an hour before delivery"
        }
    },
    "time": {
        "start": 1796892557,
        "finish": 1796892557.845233,
        "duration": 0.8452329635620117,
        "processing": 0,
        "date_start": "2026-12-10T09:49:17+01:00",
        "date_finish": "2026-12-10T09:49:17+01:00",
        "operating_reset_at": 1796893140,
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
|| **propertyValue**
[`sale_shipment_property_value`](../data-types.md#sale_shipment_property_value) | Object with the shipment property value data. Specifics of the method response:
- the `code`, `id`, `name`, `shipmentPropsId`, and `value` keys are returned
- the method does not return the shipment ID `shipmentId` and the external property code `shipmentPropsXmlId`. To retrieve them, call [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md) with the filter `{"id": 38164}`

All fields are described in the [sale_shipment_property_value](../data-types.md#sale_shipment_property_value) type ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "201040400001",
    "error_description": "Property value has not been found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {id} | The `id` parameter was not passed ||
|| `400` | `100` | Invalid value {abc} to match with parameter {id}. Should be value of type int. | A value other than an integer was passed in `id` ||
|| `400` | `200040300010` | Access Denied | No read permission in the Online Store module ||
|| `400` | `201040400001` | Property value has not been found | The shipment property value with this `id` was not found. The error is also returned for an `id` equal to `0` and for the identifier of an order property value ||
|| `400` | `20104040002` | Shipment has not been found | The shipment the value belongs to was not found. The code consists of 11 digits: this is exactly how the method returns it ||
|| `400` | `201040400003` | Property value has not been found | The value exists in the database but is not among the properties of the loaded shipment ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-shipment-property-value-modify.md)
- [{#T}](./sale-shipment-property-value-list.md)
- [{#T}](./sale-shipment-propertyvalue-delete.md)
- [{#T}](./sale-shipment-property-value-get-fields.md)
