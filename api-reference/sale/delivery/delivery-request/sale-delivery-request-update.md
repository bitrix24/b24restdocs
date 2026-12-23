# Update Delivery Request sale.delivery.request.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`delivery`](../../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.delivery.request.update` updates the delivery request.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **DELIVERY_ID***
[`sale_delivery_service.ID`](../../data-types.md) | Identifier of the delivery service to which the delivery request belongs.

You can obtain the identifiers of `sale_delivery_service.ID` for delivery services using the [sale.delivery.getlist](../delivery/sale-delivery-get-list.md) method.
||
|| **REQUEST_ID***
[`string`](../../../data-types.md) | Identifier of the delivery request.

The identifier is assigned by the external system in response to the webhook for creating a delivery order (more details in the webhook description [Creating a Delivery Order](../webhooks/create-delivery-request.md)).
||
|| **FINALIZE**
[`string`](../../../data-types.md) | Indicator of the need to finalize the delivery request.

It is implied that the indicator value should be set to `Y` when the delivery request is completed.

By default, if no value is provided, the request is not finalized.

Possible values:
- `Y` — yes
- `N` — no
||
|| **STATUS**
[`object`](../../../data-types.md) | Status of the delivery request (detailed description provided [below](#parametr-status)) ||
|| **PROPERTIES**
[`object[]`](../../../data-types.md) | Properties of the delivery request (detailed description provided [below](#parametr-properties)) ||
|| **OVERWRITE_PROPERTIES**
[`string`](../../../data-types.md) | Indicator of the need to completely overwrite the property values of the request during the update.

By default, properties are only added during the update (equivalent to passing the value `N`). If the calling party needs to pass the full set of properties and overwrite existing properties, the value of this indicator must be set to `Y`.

Possible values:
- `Y` — yes
- `N` — no
||
|#

### Parameter STATUS {#parametr-status}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **TEXT***
[`string`](../../../data-types.md) | Text name of the delivery request status ||
|| **SEMANTIC***
[`string`](../../../data-types.md) | Semantic value of the status.

Possible values:
- `process` — request in progress
- `success` — request successfully completed
||
|#

### Parameter PROPERTIES {#parametr-properties}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../../../data-types.md) | Name of the property ||
|| **VALUE***
[`string`](../../../data-types.md) | Value of the property ||
|| **TAGS**
[`string[]`](../../../data-types.md) | List of tags.

Possible values:
- `phone` — the provided value will be displayed as a phone number
||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":225,"REQUEST_ID":"4757aca4931a4f029f49c0db4374d13d","STATUS":{"TEXT":"Performer found","SEMANTIC":"process"},"PROPERTIES":[{"NAME":"Car","VALUE":"Gray Skoda Octavia, a777zn"},{"NAME":"Driver","VALUE":"John Smith"},{"NAME":"Phone Number","VALUE":"+11111111111","TAGS":["phone"]},{"NAME":"Something else","VALUE":"Some value"}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.delivery.request.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":225,"REQUEST_ID":"4757aca4931a4f029f49c0db4374d13d","STATUS":{"TEXT":"Performer found","SEMANTIC":"process"},"PROPERTIES":[{"NAME":"Car","VALUE":"Gray Skoda Octavia, a777zn"},{"NAME":"Driver","VALUE":"John Smith"},{"NAME":"Phone Number","VALUE":"+11111111111","TAGS":["phone"]},{"NAME":"Something else","VALUE":"Some value"}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.delivery.request.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'sale.delivery.request.update',
        params: {
          DELIVERY_ID: 225,
          REQUEST_ID: '4757aca4931a4f029f49c0db4374d13d',
          STATUS: {
            TEXT: 'Performer found',
            SEMANTIC: 'process',
          },
          PROPERTIES: [
            {
              NAME: 'Car',
              VALUE: 'Gray Skoda Octavia, a777zn',
            },
            {
              NAME: 'Driver',
              VALUE: 'John Smith',
            },
            {
              NAME: 'Phone Number',
              VALUE: '+11111111111',
              TAGS: ['phone'],
            },
            {
              NAME: 'Something else',
              VALUE: 'Some value',
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Delivery request updated:', result)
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
      async function updateDeliveryRequest() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.delivery.request.update',
            params: {
              DELIVERY_ID: 225,
              REQUEST_ID: '4757aca4931a4f029f49c0db4374d13d',
              STATUS: {
                TEXT: 'Performer found',
                SEMANTIC: 'process',
              },
              PROPERTIES: [
                {
                  NAME: 'Car',
                  VALUE: 'Gray Skoda Octavia, a777zn',
                },
                {
                  NAME: 'Driver',
                  VALUE: 'John Smith',
                },
                {
                  NAME: 'Phone Number',
                  VALUE: '+11111111111',
                  TAGS: ['phone'],
                },
                {
                  NAME: 'Something else',
                  VALUE: 'Some value',
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Delivery request updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateDeliveryRequest)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    status = {
        "TEXT": "Performer found",
        "SEMANTIC": "process",
    }

    properties = [
        {
            "NAME": "Car",
            "VALUE": "Gray Skoda Octavia, a777zn",
        },
        {
            "NAME": "Driver",
            "VALUE": "John Smith",
        },
        {
            "NAME": "Phone Number",
            "VALUE": "+11111111111",
            "TAGS": [
                "phone",
            ],
        },
        {
            "NAME": "Something else",
            "VALUE": "Some value",
        },
    ]

    try:
        bitrix_response = client.sale.delivery.request.update(
            delivery_id=225,
            request_id='4757aca4931a4f029f49c0db4374d13d',
            status=status,
            properties=properties,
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
                'sale.delivery.request.update',
                [
                    'DELIVERY_ID' => 225,
                    'REQUEST_ID' => "4757aca4931a4f029f49c0db4374d13d",
                    'STATUS' => [
                        'TEXT' => "Performer found",
                        'SEMANTIC' => "process",
                    ],
                    'PROPERTIES' => [
                        [
                            'NAME' => "Car",
                            'VALUE' => "Gray Skoda Octavia, a777zn",
                        ],
                        [
                            'NAME' => "Driver",
                            'VALUE' => "John Smith",
                        ],
                        [
                            'NAME' => "Phone Number",
                            'VALUE' => "+11111111111",
                            'TAGS' => [
                                "phone"
                            ],
                        ],
                        [
                            'NAME' => "Something else",
                            'VALUE' => "Some value",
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
        echo 'Error updating delivery request: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.delivery.request.update', {
            DELIVERY_ID: 225,
            REQUEST_ID: "4757aca4931a4f029f49c0db4374d13d",
            STATUS: {
                TEXT: "Performer found",
                SEMANTIC: "process",
            },
            PROPERTIES: [{
                    NAME: "Car",
                    VALUE: "Gray Skoda Octavia, a777zn",
                },
                {
                    NAME: "Driver",
                    VALUE: "John Smith",
                },
                {
                    NAME: "Phone Number",
                    VALUE: "+11111111111",
                    TAGS: [
                        "phone"
                    ],
                },
                {
                    NAME: "Something else",
                    VALUE: "Some value",
                },
            ],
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
        'sale.delivery.request.update',
        [
            'DELIVERY_ID' => 225,
            'REQUEST_ID' => "4757aca4931a4f029f49c0db4374d13d",
            'STATUS' => [
                'TEXT' => "Performer found",
                'SEMANTIC' => "process",
            ],
            'PROPERTIES' => [
                [
                    'NAME' => "Car",
                    'VALUE' => "Gray Skoda Octavia, a777zn",
                ],
                [
                    'NAME' => "Driver",
                    'VALUE' => "John Smith",
                ],
                [
                    'NAME' => "Phone Number",
                    'VALUE' => "+11111111111",
                    'TAGS' => [
                        "phone"
                    ],
                ],
                [
                    'NAME' => "Something else",
                    'VALUE' => "Some value",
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
    res, err := client.Core().Call(ctx, "sale.delivery.request.update", b24.Params{
    	"DELIVERY_ID": 225,
    	"REQUEST_ID":  "4757aca4931a4f029f49c0db4374d13d",
    	"STATUS": b24.Params{
    		"TEXT":     "Performer found",
    		"SEMANTIC": "process",
    	},
    	"PROPERTIES": []b24.Params{
    		{
    			"NAME":  "Car",
    			"VALUE": "Gray Skoda Octavia, a777zn",
    		},
    		{
    			"NAME":  "Driver",
    			"VALUE": "John Smith",
    		},
    		{
    			"NAME":  "Phone Number",
    			"VALUE": "+11111111111",
    			"TAGS":  []string{"phone"},
    		},
    		{
    			"NAME":  "Something else",
    			"VALUE": "Some value",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.delivery.request.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "DELIVERY_ID": 225,
        "REQUEST_ID": "4757aca4931a4f029f49c0db4374d13d",
        "STATUS": {"TEXT": "Performer found", "SEMANTIC": "process"},
        "PROPERTIES": [
            {"NAME": "Car", "VALUE": "Gray Skoda Octavia, a777zn"},
            {"NAME": "Driver", "VALUE": "John Smith"},
            {
                "NAME": "Phone Number",
                "VALUE": "+11111111111",
                "TAGS": ["phone"]
            },
            {"NAME": "Something else", "VALUE": "Some value"}
        ]
    });
    let result: Value = client.call_json("sale.delivery.request.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result":true,
    "time":{
        "start":1714557963.841951,
        "finish":1714557964.052347,
        "duration":0.21039605140686035,
        "processing":0.04059791564941406,
        "date_start":"2024-05-01T13:06:03+02:00",
        "date_finish":"2024-05-01T13:06:04+02:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | Result of the delivery request update ||
|| **time**
[`time`](../../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error":"DELIVERY_NOT_FOUND",
    "error_description":"Delivery service has not been found"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Status** ||
|| `DELIVERY_ID_NOT_SPECIFIED` | Delivery service identifier not specified | `400` || 
|| `DELIVERY_NOT_FOUND` | Delivery service not found | `400` || 
|| `REQUEST_ID_NOT_SPECIFIED` | Delivery request identifier not specified | `400` ||
|| `REQUEST_NOT_FOUND` | Delivery request not found | `400` ||
|| `STATUS_UNEXPECTED_FORMAT` | Incorrect format of the `STATUS` parameter value | `400` ||
|| `STATUS_TEXT_NOT_SPECIFIED` | Status name value not specified | `400` ||
|| `STATUS_SEMANTIC_NOT_SPECIFIED` | Semantic value of the status not specified | `400` ||
|| `PROPERTIES_UNEXPECTED_FORMAT` | Incorrect format of the `PROPERTIES` parameter value | `400` ||
|| `PROPERTY_VALUE_UNEXPECTED_FORMAT` | Incorrect format of one of the provided properties | `400` ||
|| `PROPERTY_VALUE_TAGS_UNEXPECTED_FORMAT` | Incorrect format of the property tag values | `400` ||
|| `PROPERTY_VALUE_TAG_UNEXPECTED_FORMAT` | Incorrect format of the property tag value | `400` ||
|| `UNEXPECTED_REQUEST_FINALIZE_INDICATOR_VALUE` | Incorrect value of the `FINALIZE` parameter.

Allowed values: `Y`, `N`
 | `400` ||
|| `UNEXPECTED_OVERWRITE_PROPERTIES_VALUE` | Incorrect value of the `OVERWRITE_PROPERTIES` parameter.

Allowed values: `Y`, `N`
 | `400` ||
|| `UPDATE_REQUEST_INTERNAL_ERROR` | Error while attempting to update the delivery request
 | `400` ||
 || `EMPTY_UPDATE_PAYLOAD` | Empty set of fields for updating the delivery request
 | `400` ||
|| `ACCESS_DENIED` | Insufficient permissions to update the delivery request | `403` ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-delivery-request-send-message.md)
- [{#T}](./sale-delivery-request-delete.md)
