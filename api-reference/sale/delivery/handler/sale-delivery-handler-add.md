# Add Delivery Service Handler sale.delivery.handler.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`delivery`](../../../scopes/permissions.md)
>
> Who can execute the method: CRM administrator

The method `sale.delivery.handler.add` adds a delivery service handler.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../../../data-types.md) | Name of the delivery service handler ||
|| **CODE***
[`string`](../../../data-types.md) | Symbolic code of the delivery service handler ||
|| **SORT**
[`integer`](../../../data-types.md) | Sorting ||
|| **DESCRIPTION**
[`integer`](../../../data-types.md) | Description of the delivery service handler ||
|| **SETTINGS***
[`object`](../../../data-types.md) | Object containing information about the settings of the delivery service handler (detailed description provided [below](#settings-parameter)) ||
|| **PROFILES***
[`object[]`](../../../data-types.md) | Array containing a list of delivery profile objects (detailed description provided [below](#profiles-parameter)).

It is implied that the delivery service handler must have at least 1 profile ||
|#

### SETTINGS Parameter

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **CALCULATE_URL***
[`string`](../../../data-types.md) | URL for calculating delivery cost.

Data about the shipment (what to deliver, where, and how) is sent to this URL, for which the delivery cost needs to be calculated in the response.

The request and response format is detailed in the documentation for the webhook **Calculate Delivery Cost** ||
|| **CREATE_DELIVERY_REQUEST_URL**
[`string`](../../../data-types.md) | URL for creating a delivery order.

Data about the shipment (what to deliver, where, and how) is sent to this URL, for which an order needs to be placed with the delivery service.

The request and response format is detailed in the documentation for the webhook **Create Delivery Order** ||
|| **CANCEL_DELIVERY_REQUEST_URL**
[`string`](../../../data-types.md) | URL for canceling a delivery order.

Data about the shipment (what to deliver, where, and how) is sent to this URL, for which the order needs to be canceled with the delivery service.

The request and response format is detailed in the documentation for the webhook **Cancel Delivery Order** ||
|| **HAS_CALLBACK_TRACKING_SUPPORT**
[`string`](../../../data-types.md) | Indicator of whether the delivery service will send notifications about the status of the delivery order (see method [`sale.delivery.request.sendmessage`](../delivery-request/sale-delivery-request-send-message.md)). 

If event support is indicated, a delivery activity will be created in the manager's interface when ordering delivery, into which changes related to the current delivery status can be transmitted.

Possible values:
- `Y` — support available
- `N` — no support
 ||
 || **CONFIG**
[`object[]`](../../../data-types.md) | Array of objects with available settings for the delivery service created using this handler (detailed description provided [below](#config-parameter)) ||
|#

### CONFIG Parameter

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **TYPE***
[`string`](../../../data-types.md) | Type of the setting field
Possible values:
- `STRING` — string
- `Y/N` — checkbox (yes / no)
- `NUMBER` — number
- `ENUM` — list
- `DATE` — date
- `LOCATION` — location
 ||
|| **CODE***
[`string`](../../../data-types.md) | Symbolic code of the setting ||
|| **NAME***
[`string`](../../../data-types.md) | Name of the setting  ||
|| **OPTIONS**
[`object`](../../../data-types.md) | List of options for selection. Object in the format `key=value`. Where key is the option code, and value is the option.

Example:
```
{
   "Option1Code": "Option1Value",
   "Option2Code": "Option2Value",
   "Option3Code": "Option3Value"
}
```

This parameter is relevant only for settings of type `ENUM`
 ||
|#

### PROFILES Parameter

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../../../data-types.md) | Name of the delivery service handler profile  ||
|| **CODE***
[`string`](../../../data-types.md) | Symbolic code of the delivery service handler profile ||
|| **DESCRIPTION**
[`string`](../../../data-types.md) | Description of the delivery service handler profile  ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CODE":"uber","NAME":"Uber","DESCRIPTION":"Uber Description","SORT":250,"SETTINGS":{"CALCULATE_URL":"http://gateway.bx/calculate.php","CREATE_DELIVERY_REQUEST_URL":"http://gateway.bx/create_delivery_request.php","CANCEL_DELIVERY_REQUEST_URL":"http://gateway.bx/cancel_delivery_request.php","HAS_CALLBACK_TRACKING_SUPPORT":"Y","CONFIG":[{"TYPE":"STRING","CODE":"SETTING_1","NAME":"String Example"},{"TYPE":"Y/N","CODE":"SETTING_2","NAME":"Checkbox Example"},{"TYPE":"NUMBER","CODE":"SETTING_3","NAME":"Number Example"},{"TYPE":"ENUM","CODE":"SETTING_4","NAME":"Enum Example","OPTIONS":{"Option1Code":"Option1Value","Option2Code":"Option2Value","Option3Code":"Option3Value","Option4Code":"Option4Value","Option5Code":"Option5Value"}},{"TYPE":"DATE","CODE":"SETTING_5","NAME":"Date Example"},{"TYPE":"LOCATION","CODE":"SETTING_6","NAME":"Location Example"}]},"PROFILES":[{"NAME":"Taxi","CODE":"TAXI","DESCRIPTION":"Taxi Delivery"},{"NAME":"Cargo","CODE":"CARGO","DESCRIPTION":"Cargo Delivery"}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.delivery.handler.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CODE":"uber","NAME":"Uber","DESCRIPTION":"Uber Description","SORT":250,"SETTINGS":{"CALCULATE_URL":"http://gateway.bx/calculate.php","CREATE_DELIVERY_REQUEST_URL":"http://gateway.bx/create_delivery_request.php","CANCEL_DELIVERY_REQUEST_URL":"http://gateway.bx/cancel_delivery_request.php","HAS_CALLBACK_TRACKING_SUPPORT":"Y","CONFIG":[{"TYPE":"STRING","CODE":"SETTING_1","NAME":"String Example"},{"TYPE":"Y/N","CODE":"SETTING_2","NAME":"Checkbox Example"},{"TYPE":"NUMBER","CODE":"SETTING_3","NAME":"Number Example"},{"TYPE":"ENUM","CODE":"SETTING_4","NAME":"Enum Example","OPTIONS":{"Option1Code":"Option1Value","Option2Code":"Option2Value","Option3Code":"Option3Value","Option4Code":"Option4Value","Option5Code":"Option5Value"}},{"TYPE":"DATE","CODE":"SETTING_5","NAME":"Date Example"},{"TYPE":"LOCATION","CODE":"SETTING_6","NAME":"Location Example"}]},"PROFILES":[{"NAME":"Taxi","CODE":"TAXI","DESCRIPTION":"Taxi Delivery"},{"NAME":"Cargo","CODE":"CARGO","DESCRIPTION":"Cargo Delivery"}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.delivery.handler.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'sale.delivery.handler.add',
        params: {
          CODE: 'uber',
          NAME: 'Uber',
          DESCRIPTION: 'Uber Description',
          SORT: 250,
          SETTINGS: {
            CALCULATE_URL: 'http://gateway.bx/calculate.php',
            CREATE_DELIVERY_REQUEST_URL: 'http://gateway.bx/create_delivery_request.php',
            CANCEL_DELIVERY_REQUEST_URL: 'http://gateway.bx/cancel_delivery_request.php',
            HAS_CALLBACK_TRACKING_SUPPORT: 'Y',
            CONFIG: [
              { TYPE: 'STRING', CODE: 'SETTING_1', NAME: 'String Example' },
              { TYPE: 'Y/N', CODE: 'SETTING_2', NAME: 'Checkbox Example' },
              { TYPE: 'NUMBER', CODE: 'SETTING_3', NAME: 'Number Example' },
              {
                TYPE: 'ENUM',
                CODE: 'SETTING_4',
                NAME: 'Enum Example',
                OPTIONS: {
                  Option1Code: 'Option1Value',
                  Option2Code: 'Option2Value',
                  Option3Code: 'Option3Value',
                  Option4Code: 'Option4Value',
                  Option5Code: 'Option5Value',
                },
              },
              { TYPE: 'DATE', CODE: 'SETTING_5', NAME: 'Date Example' },
              { TYPE: 'LOCATION', CODE: 'SETTING_6', NAME: 'Location Example' },
            ],
          },
          PROFILES: [
            { NAME: 'Taxi', CODE: 'TAXI', DESCRIPTION: 'Taxi Delivery' },
            { NAME: 'Cargo', CODE: 'CARGO', DESCRIPTION: 'Cargo Delivery' },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added delivery handler, ID:', result)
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
      async function addDeliveryHandler() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.delivery.handler.add',
            params: {
              CODE: 'uber',
              NAME: 'Uber',
              DESCRIPTION: 'Uber Description',
              SORT: 250,
              SETTINGS: {
                CALCULATE_URL: 'http://gateway.bx/calculate.php',
                CREATE_DELIVERY_REQUEST_URL: 'http://gateway.bx/create_delivery_request.php',
                CANCEL_DELIVERY_REQUEST_URL: 'http://gateway.bx/cancel_delivery_request.php',
                HAS_CALLBACK_TRACKING_SUPPORT: 'Y',
                CONFIG: [
                  { TYPE: 'STRING', CODE: 'SETTING_1', NAME: 'String Example' },
                  { TYPE: 'Y/N', CODE: 'SETTING_2', NAME: 'Checkbox Example' },
                  { TYPE: 'NUMBER', CODE: 'SETTING_3', NAME: 'Number Example' },
                  {
                    TYPE: 'ENUM',
                    CODE: 'SETTING_4',
                    NAME: 'Enum Example',
                    OPTIONS: {
                      Option1Code: 'Option1Value',
                      Option2Code: 'Option2Value',
                      Option3Code: 'Option3Value',
                      Option4Code: 'Option4Value',
                      Option5Code: 'Option5Value',
                    },
                  },
                  { TYPE: 'DATE', CODE: 'SETTING_5', NAME: 'Date Example' },
                  { TYPE: 'LOCATION', CODE: 'SETTING_6', NAME: 'Location Example' },
                ],
              },
              PROFILES: [
                { NAME: 'Taxi', CODE: 'TAXI', DESCRIPTION: 'Taxi Delivery' },
                { NAME: 'Cargo', CODE: 'CARGO', DESCRIPTION: 'Cargo Delivery' },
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
          console.info('Added delivery handler, ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addDeliveryHandler)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    settings = {
        "CALCULATE_URL": "http://gateway.bx/calculate.php",
        "CREATE_DELIVERY_REQUEST_URL": "http://gateway.bx/create_delivery_request.php",
        "CANCEL_DELIVERY_REQUEST_URL": "http://gateway.bx/cancel_delivery_request.php",
        "HAS_CALLBACK_TRACKING_SUPPORT": "Y",
        "CONFIG": [
            {
                "TYPE": "STRING",
                "CODE": "SETTING_1",
                "NAME": "String Example",
            },
            {
                "TYPE": "Y/N",
                "CODE": "SETTING_2",
                "NAME": "Checkbox Example",
            },
            {
                "TYPE": "NUMBER",
                "CODE": "SETTING_3",
                "NAME": "Number Example",
            },
            {
                "TYPE": "ENUM",
                "CODE": "SETTING_4",
                "NAME": "Enum Example",
                "OPTIONS": {
                    "Option1Code": "Option1Value",
                    "Option2Code": "Option2Value",
                    "Option3Code": "Option3Value",
                    "Option4Code": "Option4Value",
                    "Option5Code": "Option5Value",
                },
            },
            {
                "TYPE": "DATE",
                "CODE": "SETTING_5",
                "NAME": "Date Example",
            },
            {
                "TYPE": "LOCATION",
                "CODE": "SETTING_6",
                "NAME": "Location Example",
            },
        ],
    }

    profiles = [
        {
            "NAME": "Taxi",
            "CODE": "TAXI",
            "DESCRIPTION": "Taxi Delivery",
        },
        {
            "NAME": "Cargo",
            "CODE": "CARGO",
            "DESCRIPTION": "Cargo Delivery",
        },
    ]

    try:
        bitrix_response = client.sale.delivery.handler.add(
            code='uber',
            name='Uber',
            settings=settings,
            profiles=profiles,
            sort=250,
            description='Uber Description',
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
                'sale.delivery.handler.add',
                [
                    'CODE'        => "uber",
                    'NAME'        => "Uber",
                    'DESCRIPTION' => "Uber Description",
                    'SORT'        => 250,
                    'SETTINGS'    => [
                        'CALCULATE_URL'                => "http://gateway.bx/calculate.php",
                        'CREATE_DELIVERY_REQUEST_URL'  => "http://gateway.bx/create_delivery_request.php",
                        'CANCEL_DELIVERY_REQUEST_URL'  => "http://gateway.bx/cancel_delivery_request.php",
                        'HAS_CALLBACK_TRACKING_SUPPORT' => "Y",
                        'CONFIG'                       => [
                            [
                                'TYPE' => "STRING",
                                'CODE' => "SETTING_1",
                                'NAME' => "String Example",
                            ],
                            [
                                'TYPE' => "Y/N",
                                'CODE' => "SETTING_2",
                                'NAME' => "Checkbox Example",
                            ],
                            [
                                'TYPE' => "NUMBER",
                                'CODE' => "SETTING_3",
                                'NAME' => "Number Example",
                            ],
                            [
                                'TYPE'    => "ENUM",
                                'CODE'    => "SETTING_4",
                                'NAME'    => "Enum Example",
                                'OPTIONS' => [
                                    "Option1Code" => "Option1Value",
                                    "Option2Code" => "Option2Value",
                                    "Option3Code" => "Option3Value",
                                    "Option4Code" => "Option4Value",
                                    "Option5Code" => "Option5Value",
                                ],
                            ],
                            [
                                'TYPE' => "DATE",
                                'CODE' => "SETTING_5",
                                'NAME' => "Date Example",
                            ],
                            [
                                'TYPE' => "LOCATION",
                                'CODE' => "SETTING_6",
                                'NAME' => "Location Example",
                            ],
                        ],
                    ],
                    'PROFILES'    => [
                        [
                            'NAME'        => "Taxi",
                            'CODE'        => "TAXI",
                            'DESCRIPTION' => "Taxi Delivery",
                        ],
                        [
                            'NAME'        => "Cargo",
                            'CODE'        => "CARGO",
                            'DESCRIPTION' => "Cargo Delivery",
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
        echo 'Error adding delivery handler: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.delivery.handler.add', {
            CODE: "uber",
            NAME: "Uber",
            DESCRIPTION: "Uber Description",
            SORT: 250,
            SETTINGS: {
                CALCULATE_URL: "http://gateway.bx/calculate.php",
                CREATE_DELIVERY_REQUEST_URL: "http://gateway.bx/create_delivery_request.php",
                CANCEL_DELIVERY_REQUEST_URL: "http://gateway.bx/cancel_delivery_request.php",
                HAS_CALLBACK_TRACKING_SUPPORT: "Y",
                CONFIG: [{
                        TYPE: "STRING",
                        CODE: "SETTING_1",
                        NAME: "String Example",
                    },
                    {
                        TYPE: "Y/N",
                        CODE: "SETTING_2",
                        NAME: "Checkbox Example",
                    },
                    {
                        TYPE: "NUMBER",
                        CODE: "SETTING_3",
                        NAME: "Number Example",
                    },
                    {
                        TYPE: "ENUM",
                        CODE: "SETTING_4",
                        NAME: "Enum Example",
                        OPTIONS: {
                            "Option1Code": "Option1Value",
                            "Option2Code": "Option2Value",
                            "Option3Code": "Option3Value",
                            "Option4Code": "Option4Value",
                            "Option5Code": "Option5Value",
                        },
                    },
                    {
                        TYPE: "DATE",
                        CODE: "SETTING_5",
                        NAME: "Date Example",
                    },
                    {
                        TYPE: "LOCATION",
                        CODE: "SETTING_6",
                        NAME: "Location Example",
                    },
                ],
            },
            PROFILES: [{
                    NAME: "Taxi",
                    CODE: "TAXI",
                    DESCRIPTION: "Taxi Delivery",
                },
                {
                    NAME: "Cargo",
                    CODE: "CARGO",
                    DESCRIPTION: "Cargo Delivery",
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
        'sale.delivery.handler.add',
        [
            'CODE' => "uber",
            'NAME' => "Uber",
            'DESCRIPTION' => "Uber Description",
            'SORT' => 250,
            'SETTINGS' => [
                'CALCULATE_URL' => "http://gateway.bx/calculate.php",
                'CREATE_DELIVERY_REQUEST_URL' => "http://gateway.bx/create_delivery_request.php",
                'CANCEL_DELIVERY_REQUEST_URL' => "http://gateway.bx/cancel_delivery_request.php",
                'HAS_CALLBACK_TRACKING_SUPPORT' => "Y",
                'CONFIG' => [
                    ['TYPE' => "STRING", 'CODE' => "SETTING_1", 'NAME' => "String Example"],
                    ['TYPE' => "Y/N", 'CODE' => "SETTING_2", 'NAME' => "Checkbox Example"],
                    ['TYPE' => "NUMBER", 'CODE' => "SETTING_3", 'NAME' => "Number Example"],
                    [
                        'TYPE' => "ENUM",
                        'CODE' => "SETTING_4",
                        'NAME' => "Enum Example",
                        'OPTIONS' => [
                            "Option1Code" => "Option1Value",
                            "Option2Code" => "Option2Value",
                            "Option3Code" => "Option3Value",
                            "Option4Code" => "Option4Value",
                            "Option5Code" => "Option5Value",
                        ],
                    ],
                    ['TYPE' => "DATE", 'CODE' => "SETTING_5", 'NAME' => "Date Example"],
                    ['TYPE' => "LOCATION", 'CODE' => "SETTING_6", 'NAME' => "Location Example"],
                ],
            ],
            'PROFILES' => [
                ['NAME' => "Taxi", 'CODE' => "TAXI", 'DESCRIPTION' => "Taxi Delivery"],
                ['NAME' => "Cargo", 'CODE' => "CARGO", 'DESCRIPTION' => "Cargo Delivery"],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.delivery.handler.add", b24.Params{
    	"CODE":        "uber",
    	"NAME":        "Uber",
    	"DESCRIPTION": "Uber Description",
    	"SORT":        250,
    	"SETTINGS": b24.Params{
    		"CALCULATE_URL":                 "http://gateway.bx/calculate.php",
    		"CREATE_DELIVERY_REQUEST_URL":   "http://gateway.bx/create_delivery_request.php",
    		"CANCEL_DELIVERY_REQUEST_URL":   "http://gateway.bx/cancel_delivery_request.php",
    		"HAS_CALLBACK_TRACKING_SUPPORT": "Y",
    		"CONFIG": []b24.Params{
    			{
    				"TYPE": "STRING",
    				"CODE": "SETTING_1",
    				"NAME": "String Example",
    			},
    			{
    				"TYPE": "Y/N",
    				"CODE": "SETTING_2",
    				"NAME": "Checkbox Example",
    			},
    			{
    				"TYPE": "NUMBER",
    				"CODE": "SETTING_3",
    				"NAME": "Number Example",
    			},
    			{
    				"TYPE": "ENUM",
    				"CODE": "SETTING_4",
    				"NAME": "Enum Example",
    				"OPTIONS": b24.Params{
    					"Option1Code": "Option1Value",
    					"Option2Code": "Option2Value",
    					"Option3Code": "Option3Value",
    					"Option4Code": "Option4Value",
    					"Option5Code": "Option5Value",
    				},
    			},
    			{
    				"TYPE": "DATE",
    				"CODE": "SETTING_5",
    				"NAME": "Date Example",
    			},
    			{
    				"TYPE": "LOCATION",
    				"CODE": "SETTING_6",
    				"NAME": "Location Example",
    			},
    		},
    	},
    	"PROFILES": []b24.Params{
    		{
    			"NAME":        "Taxi",
    			"CODE":        "TAXI",
    			"DESCRIPTION": "Taxi Delivery",
    		},
    		{
    			"NAME":        "Cargo",
    			"CODE":        "CARGO",
    			"DESCRIPTION": "Cargo Delivery",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.delivery.handler.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "CODE": "uber",
        "NAME": "Uber",
        "DESCRIPTION": "Uber Description",
        "SORT": 250,
        "SETTINGS": {
            "CALCULATE_URL": "https://app.example/calculate.php",
            "CREATE_DELIVERY_REQUEST_URL": "https://app.example/create_delivery_request.php",
            "CANCEL_DELIVERY_REQUEST_URL": "https://app.example/cancel_delivery_request.php",
            "HAS_CALLBACK_TRACKING_SUPPORT": "Y",
            "CONFIG": [
                {
                    "TYPE": "STRING",
                    "CODE": "SETTING_1",
                    "NAME": "String Example"
                },
                {
                    "TYPE": "Y/N",
                    "CODE": "SETTING_2",
                    "NAME": "Checkbox Example"
                },
                {
                    "TYPE": "NUMBER",
                    "CODE": "SETTING_3",
                    "NAME": "Number Example"
                },
                {
                    "TYPE": "ENUM",
                    "CODE": "SETTING_4",
                    "NAME": "Enum Example",
                    "OPTIONS": {
                        "Option1Code": "Option1Value",
                        "Option2Code": "Option2Value",
                        "Option3Code": "Option3Value",
                        "Option4Code": "Option4Value",
                        "Option5Code": "Option5Value"
                    }
                },
                {
                    "TYPE": "DATE",
                    "CODE": "SETTING_5",
                    "NAME": "Date Example"
                },
                {
                    "TYPE": "LOCATION",
                    "CODE": "SETTING_6",
                    "NAME": "Location Example"
                }
            ]
        },
        "PROFILES": [
            {
                "NAME": "Taxi",
                "CODE": "TAXI",
                "DESCRIPTION": "Taxi Delivery"
            },
            {
                "NAME": "Cargo",
                "CODE": "CARGO",
                "DESCRIPTION": "Cargo Delivery"
            }
        ]
    });
    let result: Value = client.call_json("sale.delivery.handler.add", &params).await?;
    ```

{% endlist %}

## Successful Response

HTTP status: **200**

```json
{
   "result":14,
   "time":{
      "start":1713872092.378366,
      "finish":1713872092.691408,
      "duration":0.31304192543029785,
      "processing":0.015096187591552734,
      "date_start":"2024-04-23T14:34:52+02:00",
      "date_finish":"2024-04-23T14:34:52+02:00"
   }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`sale_delivery_handler.ID`](../../data-types.md) | Identifier of the delivery service handler ||
|| **time**
[`time`](../../../data-types.md) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**, **403**

```json
{
   "error":"ERROR_CHECK_FAILURE",
   "error_description":"Parameter CODE is not defined"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Status** ||
|| `ERROR_CHECK_FAILURE` | Validation error of incoming parameters (details in the error description) | 400 ||
|| `ERROR_HANDLER_ADD` | Error when trying to add a delivery service handler | 400 ||
|| `ERROR_HANDLER_ALREADY_EXIST` | A delivery service handler with the specified code `CODE` already exists | 400 ||
|| `ACCESS_DENIED` | Insufficient rights to add a delivery service handler | 403 ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-delivery-handler-update.md)
- [{#T}](./sale-delivery-handler-delete.md)
- [{#T}](./sale-delivery-handler-list.md)
- [{#T}](../../../../tutorials/sale/delivery-in-crm.md)
