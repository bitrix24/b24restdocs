# Update Shipment Property Values sale.shipmentpropertyvalue.modify

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify data in the Online Store

The method `sale.shipmentpropertyvalue.modify` updates the property values of one shipment and returns all property values of this shipment.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | The root element of the request. Contains a single key `shipment` [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **shipment***
[`object`](../../data-types.md) | The shipment and its property values [(detailed description)](#shipment) ||
|#

### Parameter shipment {#shipment}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`sale_order_shipment.id`](../data-types.md#sale_order_shipment) | Shipment ID, an integer.

You can retrieve the ID using the [sale.shipment.list](../shipment/sale-shipment-list.md) method with a filter by `orderId` ||
|| **propertyValues**
[`object[]`](../../data-types.md) | An array of property values [(detailed description)](#propertyvalues).

If the array is not passed or is empty, the method changes nothing and returns the current property values of the shipment ||
|#

### Parameter propertyValues {#propertyvalues}

#|
|| **Name**
`type` | **Description** ||
|| **shipmentPropsId***
[`sale_shipment_property.id`](../data-types.md#sale_shipment_property) | Shipment property ID, an integer.

You can retrieve the ID using the [sale.shipmentproperty.list](../shipment-property/sale-shipment-property-list.md) method or from the `shipmentPropsId` field in the [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md) response.

If the shipment does not have this property, the item is silently skipped ||
|| **value***
[`string`](../../data-types.md) or [`array`](../../data-types.md) | The new property value. The format depends on the property type [(detailed description)](#value).

An empty string `""` clears the value: the response returns `null` ||
|#

### Value Format {#value}

The property type is returned by the [sale.shipmentproperty.get](../shipment-property/sale-shipment-property-get.md) and [sale.shipmentproperty.list](../shipment-property/sale-shipment-property-list.md) methods in the `type` field, and whether the property is multiple, in the `multiple` field.

#|
|| **Property type** | **What to pass in value** ||
|| `STRING` | A string, for example `"Call an hour before delivery"` ||
|| `NUMBER` | A number as a string, for example `"12.5"` ||
|| `Y/N` | `"Y"` for yes, `"N"` for no ||
|| `ENUM` | The variant code, the `value` field of the variant from [sale.propertyvariant.list](../property-variant/sale-property-variant-list.md), for example `"LIFT"` ||
|| `DATE` | A date as a string, for example `"2026-12-15"` ||
|| `LOCATION` | A location code from the Bitrix24 location directory ||
|| `ADDRESS` | An address as a single string, for example `"Tiergartenstraße 17, 10785 Berlin, Germany"`. Do not pass an object in `value`: the value is cleared to `null` ||
|| `FILE` | You cannot upload a file using this method: the `{"fileData": [...]}` object is not saved, and the value remains `null`. Work with the property file in the Bitrix24 interface ||
|| Multiple property, `multiple: "Y"` | An array of values, for example `["Entrance 2", "Intercom code 15"]` ||
|#

The method does not check whether the value matches the type: the string `"abc"` is saved both to a `NUMBER` and to a `DATE` property, and a nonexistent code is saved to `ENUM` and `LOCATION`. Validate values before the call.

{% note tip "" %}

- values of properties not passed in `propertyValues` do not change
- the method ignores the `name` and `code` keys in `propertyValues` items: the name and the symbolic code are taken from the shipment property
- if a property value was deleted using [sale.shipmentpropertyvalue.delete](./sale-shipment-propertyvalue-delete.md), `modify` creates it again with a new `id`
- the method saves the order the shipment belongs to

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"shipment":{"id":4120,"propertyValues":[{"shipmentPropsId":105,"value":"Call an hour before delivery"},{"shipmentPropsId":106,"value":"5"}]}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipmentpropertyvalue.modify
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"shipment":{"id":4120,"propertyValues":[{"shipmentPropsId":105,"value":"Call an hour before delivery"},{"shipmentPropsId":106,"value":"5"}]}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipmentpropertyvalue.modify
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ModifyResult = {
      propertyValues: {
        code?: string | null
        id: number
        name: string
        value: string | string[] | Record<string, unknown> | null
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<ModifyResult>({
        method: 'sale.shipmentpropertyvalue.modify',
        params: {
          fields: {
            shipment: {
              id: 4120,
              propertyValues: [
                {
                  shipmentPropsId: 105,
                  value: 'Call an hour before delivery',
                },
                {
                  shipmentPropsId: 106,
                  value: '5',
                },
              ],
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.propertyValues)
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
      async function modifyShipmentPropertyValues() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipmentpropertyvalue.modify',
            params: {
              fields: {
                shipment: {
                  id: 4120,
                  propertyValues: [
                    {
                      shipmentPropsId: 105,
                      value: 'Call an hour before delivery',
                    },
                    {
                      shipmentPropsId: 106,
                      value: '5',
                    },
                  ],
                },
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
          console.info(result.propertyValues)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', modifyShipmentPropertyValues)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "shipment": {
            "id": 4120,
            "propertyValues": [
                {
                    "shipmentPropsId": 105,
                    "value": "Call an hour before delivery",
                },
                {
                    "shipmentPropsId": 106,
                    "value": "5",
                },
            ],
        },
    }

    try:
        bitrix_response = client.sale.shipmentpropertyvalue.modify(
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
                'sale.shipmentpropertyvalue.modify',
                [
                    'fields' => [
                        'shipment' => [
                            'id'            => 4120,
                            'propertyValues' => [
                                [
                                    'shipmentPropsId' => 105,
                                    'value'           => 'Call an hour before delivery'
                                ],
                                [
                                    'shipmentPropsId' => 106,
                                    'value'           => '5'
                                ],
                            ],
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error modifying shipment property value: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.shipmentpropertyvalue.modify', {
            fields: {
                shipment: {
                    id: 4120,
                    propertyValues: [{
                            shipmentPropsId: 105,
                            value: 'Call an hour before delivery'
                        },
                        {
                            shipmentPropsId: 106,
                            value: '5'
                        },
                    ],
                },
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
        'sale.shipmentpropertyvalue.modify',
        [
            'fields' => [
                'shipment' => [
                    'id' => 4120,
                    'propertyValues' => [
                        [
                            'shipmentPropsId' => 105,
                            'value' => 'Call an hour before delivery'
                        ],
                        [
                            'shipmentPropsId' => 106,
                            'value' => '5'
                        ],
                    ],
                ],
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
    res, err := client.Core().Call(ctx, "sale.shipmentpropertyvalue.modify", b24.Params{
    	"fields": b24.Params{
    		"shipment": b24.Params{
    			"id": 4120,
    			"propertyValues": []b24.Params{
    				{
    					"shipmentPropsId": 105,
    					"value":           "Call an hour before delivery",
    				},
    				{
    					"shipmentPropsId": 106,
    					"value":           "5",
    				},
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.shipmentpropertyvalue.modify: %w", err)
    }

    // The method wraps the response in an object with the "propertyValues" key.
    raw, ok := b24.Unwrap(res.Result, "propertyValues")
    if !ok {
    	return fmt.Errorf("no propertyValues key in the response")
    }

    var items []struct {
    	ID    b24.ID `json:"id"`
    	Name  string `json:"name"`
    	Value json.RawMessage `json:"value"` // string, array, or object, depending on the property type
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
        "fields": {
            "shipment": {
                "id": 4120,
                "propertyValues": [
                    {
                        "shipmentPropsId": 105,
                        "value": "Call an hour before delivery"
                    },
                    {"shipmentPropsId": 106, "value": "5"}
                ]
            }
        }
    });
    let result: Value = client.call_json("sale.shipmentpropertyvalue.modify", &params).await?;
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
                "value": "Call an hour before delivery"
            },
            {
                "code": null,
                "id": 38165,
                "name": "Floor",
                "value": "5"
            }
        ]
    },
    "time": {
        "start": 1796891376,
        "finish": 1796891376.701013,
        "duration": 0.7010130882263184,
        "processing": 0,
        "date_start": "2026-12-10T09:29:36+01:00",
        "date_finish": "2026-12-10T09:29:36+01:00",
        "operating_reset_at": 1796891940,
        "operating": 0.1289510726928711
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | The root element of the response ||
|| **propertyValues**
[`sale_shipment_property_value[]`](../data-types.md#sale_shipment_property_value) | All property values of the shipment after saving, including those not passed. Specifics of the method response:
- the `code`, `id`, `name`, and `value` keys are returned
- a value that the method has just recreated has no `code` key
- for an `ADDRESS` property, the address string passed in the request is returned in `fieldcollection`
- the property ID `shipmentPropsId` is not returned. To match values with properties, call [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md) with a filter by `shipmentId`

All fields are described in the [sale_shipment_property_value](../data-types.md#sale_shipment_property_value) type ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "201040400007",
    "error_description": "Shipment has not been found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter was not passed ||
|| `400` | `100` | Invalid value {4120} to match with parameter {fields}. Should be value of type array. | A value other than an object was passed in `fields`, for example `"4120"` instead of `{"shipment": {"id": 4120}}` ||
|| `400` | `200040300020` | Access Denied | No permission to modify data in the Online Store module ||
|| `400` | `201040400006` | Shipment identifier is not specified | `shipment` or `shipment.id` was not passed, or `0` or a non-numeric value was passed in `id` ||
|| `400` | `201040400007` | Shipment has not been found | The shipment with this `id` was not found ||
|| `400` | `201040400008` | Order save error | Failed to save the order the shipment belongs to ||
|| `400` | `0` | Required fields: [propertyValues][0] - value. | `value` was not passed in a `propertyValues` item. The text includes the item number and the missing field ||
|| `400` | `0` | Required fields: [propertyValues][0] - shipmentPropsId. | `shipmentPropsId` was not passed in a `propertyValues` item ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-shipment-property-value-get.md)
- [{#T}](./sale-shipment-property-value-list.md)
- [{#T}](./sale-shipment-propertyvalue-delete.md)
- [{#T}](./sale-shipment-property-value-get-fields.md)
