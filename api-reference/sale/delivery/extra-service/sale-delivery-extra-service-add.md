# Add Delivery Service sale.delivery.extra.service.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`delivery`](../../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.delivery.extra.service.add` adds a delivery service.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **DELIVERY_ID***
[`sale_delivery_service.ID`](../../data-types.md) | Identifier of the delivery service to which the created service will be linked.

You can obtain the identifiers of delivery services using the [sale.delivery.getlist](../delivery/sale-delivery-get-list.md) method.
||
|| **TYPE***
[`string`](../../../data-types.md) | Type of service. Possible values:
- `enum` — list (selecting an option from a pre-defined list)
- `checkbox` — single service (e.g., door delivery)
- `quantity` — quantitative service (e.g., required number of movers)
||
|| **NAME***
[`string`](../../../data-types.md) | Name of the service ||
|| **ACTIVE**
[`string`](../../../data-types.md) | Indicator of service activity. Possible values:
- `Y` — yes
- `N` — no

If the value is not provided, `N` is used by default.
||
|| **CODE**
[`string`](../../../data-types.md) | Symbolic code of the service ||
|| **SORT**
[`integer`](../../../data-types.md) | Sorting ||
|| **DESCRIPTION**
[`string`](../../../data-types.md) | Description of the service ||
|| **PRICE**
[`double`](../../../data-types.md) | Cost of the service in the currency of the delivery service.

This field is relevant only for services of type `single service (checkbox)` and `quantitative service (quantity)`.
||
|| **ITEMS***
[`object[]`](../../../data-types.md) | List of available options for selection (detailed description provided [below](#items-parameter)).

This field is relevant only for services of type `list (enum)`.
||
|#

### ITEMS Parameter

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **TITLE***
[`string`](../../../data-types.md) | Name of the list option ||
|| **CODE***
[`string`](../../../data-types.md) | Symbolic code of the list option ||
|| **PRICE**
[`double`](../../../data-types.md) | Cost of the service when selecting this option in the currency of the delivery service ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

Adding a service with the type `Quantitative Service`:

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":197,"ACTIVE":"Y","CODE":"door_delivery","NAME":"Door Delivery","DESCRIPTION":"Door Delivery Description","TYPE":"checkbox","SORT":100,"PRICE":99.99}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.delivery.extra.service.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":197,"ACTIVE":"Y","CODE":"door_delivery","NAME":"Door Delivery","DESCRIPTION":"Door Delivery Description","TYPE":"checkbox","SORT":100,"PRICE":99.99,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.delivery.extra.service.add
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
        method: 'sale.delivery.extra.service.add',
        params: {
          DELIVERY_ID: 197,
          ACTIVE: 'Y',
          CODE: 'door_delivery',
          NAME: 'Door Delivery',
          DESCRIPTION: 'Door Delivery Description',
          TYPE: 'checkbox',
          SORT: 100,
          PRICE: 99.99,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added extra service ID:', result)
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
      async function addExtraService() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.delivery.extra.service.add',
            params: {
              DELIVERY_ID: 197,
              ACTIVE: 'Y',
              CODE: 'door_delivery',
              NAME: 'Door Delivery',
              DESCRIPTION: 'Door Delivery Description',
              TYPE: 'checkbox',
              SORT: 100,
              PRICE: 99.99,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Added extra service ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addExtraService)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.delivery.extra.service.add(
            delivery_id=197,
            type='checkbox',
            name='Door Delivery',
            active=True,
            code='door_delivery',
            sort=100,
            description='Door Delivery Description',
            price=99.99,
            items='[{',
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
                'sale.delivery.extra.service.add',
                [
                    'DELIVERY_ID'  => 197,
                    'ACTIVE'       => "Y",
                    'CODE'         => "door_delivery",
                    'NAME'         => "Door Delivery",
                    'DESCRIPTION'  => "Door Delivery Description",
                    'TYPE'         => "checkbox",
                    'SORT'         => 100,
                    'PRICE'        => 99.99,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding extra service: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.delivery.extra.service.add', {
            DELIVERY_ID: 197,
            ACTIVE: "Y",
            CODE: "door_delivery",
            NAME: "Door Delivery",
            DESCRIPTION: "Door Delivery Description",
            TYPE: "checkbox",
            SORT: 100,
            PRICE: 99.99,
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

    $params = [
        'DELIVERY_ID' => 197,
        'ACTIVE' => 'Y',
        'CODE' => 'door_delivery',
        'NAME' => 'Door Delivery',
        'DESCRIPTION' => 'Door Delivery Description',
        'TYPE' => 'checkbox',
        'SORT' => 100,
        'PRICE' => 99.99
    ];

    $result = CRest::call(
        'sale.delivery.extra.service.add',
        $params
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.delivery.extra.service.add", b24.Params{
    	"DELIVERY_ID": 197,
    	"ACTIVE":      "Y",
    	"CODE":        "door_delivery",
    	"NAME":        "Door Delivery",
    	"DESCRIPTION": "Door Delivery Description",
    	"TYPE":        "checkbox",
    	"SORT":        100,
    	"PRICE":       99.99,
    })
    if err != nil {
    	return fmt.Errorf("sale.delivery.extra.service.add: %w", err)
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
        "DELIVERY_ID": 197,
        "ACTIVE": "Y",
        "CODE": "door_delivery",
        "NAME": "Door Delivery",
        "DESCRIPTION": "Door Delivery Description",
        "TYPE": "checkbox",
        "SORT": 100,
        "PRICE": 99.99
    });
    let result: Value = client.call_json("sale.delivery.extra.service.add", &params).await?;
    ```

{% endlist %}

Adding a service with the type `List`:

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":198,"ACTIVE":"Y","CODE":"cargo_type","NAME":"Cargo Type","DESCRIPTION":"Cargo Type Description","TYPE":"enum","SORT":100,"ITEMS":[{"TITLE":"Small Package(s)","CODE":"small_package","PRICE":129.99},{"TITLE":"Documents","CODE":"documents","PRICE":69.99}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.delivery.extra.service.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":198,"ACTIVE":"Y","CODE":"cargo_type","NAME":"Cargo Type","DESCRIPTION":"Cargo Type Description","TYPE":"enum","SORT":100,"ITEMS":[{"TITLE":"Small Package(s)","CODE":"small_package","PRICE":129.99},{"TITLE":"Documents","CODE":"documents","PRICE":69.99}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.delivery.extra.service.add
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
        method: 'sale.delivery.extra.service.add',
        params: {
          DELIVERY_ID: 198,
          ACTIVE: 'Y',
          CODE: 'cargo_type',
          NAME: 'Cargo Type',
          DESCRIPTION: 'Cargo Type Description',
          TYPE: 'enum',
          SORT: 100,
          ITEMS: [
            {
              TITLE: 'Small Package(s)',
              CODE: 'small_package',
              PRICE: 129.99,
            },
            {
              TITLE: 'Documents',
              CODE: 'documents',
              PRICE: 69.99,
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
        console.info('Added extra service ID:', result)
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
      async function addExtraService() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.delivery.extra.service.add',
            params: {
              DELIVERY_ID: 198,
              ACTIVE: 'Y',
              CODE: 'cargo_type',
              NAME: 'Cargo Type',
              DESCRIPTION: 'Cargo Type Description',
              TYPE: 'enum',
              SORT: 100,
              ITEMS: [
                {
                  TITLE: 'Small Package(s)',
                  CODE: 'small_package',
                  PRICE: 129.99,
                },
                {
                  TITLE: 'Documents',
                  CODE: 'documents',
                  PRICE: 69.99,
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
          console.info('Added extra service ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addExtraService)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.delivery.extra.service.add(
            delivery_id=198,
            type="enum",
            name="Cargo Type",
            active="Y",
            code="cargo_type",
            sort=100,
            description="Cargo Type Description",
            items=[
                {
                    "TITLE": "Small Package(s)",
                    "CODE": "small_package",
                    "PRICE": 129.99,
                },
                {
                    "TITLE": "Documents",
                    "CODE": "documents",
                    "PRICE": 69.99,
                },
            ],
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
                'sale.delivery.extra.service.add',
                [
                    'DELIVERY_ID'  => 198,
                    'ACTIVE'       => "Y",
                    'CODE'         => "cargo_type",
                    'NAME'         => "Cargo Type",
                    'DESCRIPTION'  => "Cargo Type Description",
                    'TYPE'         => "enum",
                    'SORT'         => 100,
                    'ITEMS'        => [
                        [
                            'TITLE' => "Small Package(s)",
                            'CODE'  => "small_package",
                            'PRICE' => 129.99,
                        ],
                        [
                            'TITLE' => "Documents",
                            'CODE'  => "documents",
                            'PRICE' => 69.99,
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
        echo 'Error adding extra service: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.delivery.extra.service.add', {
            DELIVERY_ID: 198,
            ACTIVE: "Y",
            CODE: "cargo_type",
            NAME: "Cargo Type",
            DESCRIPTION: "Cargo Type Description",
            TYPE: "enum",
            SORT: 100,
            ITEMS: [{
                    TITLE: "Small Package(s)",
                    CODE: "small_package",
                    PRICE: 129.99,
                },
                {
                    TITLE: "Documents",
                    CODE: "documents",
                    PRICE: 69.99,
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
        'sale.delivery.extra.service.add',
        [
            'DELIVERY_ID' => 198,
            'ACTIVE' => "Y",
            'CODE' => "cargo_type",
            'NAME' => "Cargo Type",
            'DESCRIPTION' => "Cargo Type Description",
            'TYPE' => "enum",
            'SORT' => 100,
            'ITEMS' => [
                [
                    'TITLE' => "Small Package(s)",
                    'CODE' => "small_package",
                    'PRICE' => 129.99,
                ],
                [
                    'TITLE' => "Documents",
                    'CODE' => "documents",
                    'PRICE' => 69.99,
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
    res, err := client.Core().Call(ctx, "sale.delivery.extra.service.add", b24.Params{
    	"DELIVERY_ID": 198,
    	"ACTIVE":      "Y",
    	"CODE":        "cargo_type",
    	"NAME":        "Cargo Type",
    	"DESCRIPTION": "Cargo Type Description",
    	"TYPE":        "enum",
    	"SORT":        100,
    	"ITEMS": []b24.Params{
    		{
    			"TITLE": "Small Package(s)",
    			"CODE":  "small_package",
    			"PRICE": 129.99,
    		},
    		{
    			"TITLE": "Documents",
    			"CODE":  "documents",
    			"PRICE": 69.99,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.delivery.extra.service.add: %w", err)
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
        "DELIVERY_ID": 198,
        "ACTIVE": "Y",
        "CODE": "cargo_type",
        "NAME": "Cargo Type",
        "DESCRIPTION": "Cargo Type Description",
        "TYPE": "enum",
        "SORT": 100,
        "ITEMS": [
            {
                "TITLE": "Small Package(s)",
                "CODE": "small_package",
                "PRICE": 129.99
            },
            {
                "TITLE": "Documents",
                "CODE": "documents",
                "PRICE": 69.99
            }
        ]
    });
    let result: Value = client.call_json("sale.delivery.extra.service.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 128,
    "time": {
        "start": 1714204589.717545,
        "finish": 1714204589.95374,
        "duration": 0.23619484901428223,
        "processing": 0.031846046447753906,
        "date_start": "2024-04-27T10:56:29+02:00",
        "date_finish": "2024-04-27T10:56:29+02:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`sale_delivery_extra_service.ID`](../../data-types.md) | Identifier of the added service ||
|| **time**
[`time`](../../../data-types.md) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**, **403**

```json
{
    "error":"ERROR_CHECK_FAILURE",
    "error_description":"Parameter DELIVERY_ID is not defined"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Status** ||
|| `ERROR_CHECK_FAILURE` | Validation error of incoming parameters (details in the error description) | `400` || 
|| `ERROR_EXTRA_SERVICE_ADD` | Error when trying to add a service | `400` || 
|| `ERROR_DELIVERY_NOT_FOUND` | Delivery service with the specified identifier not found | `400` ||
|| `ACCESS_DENIED` | Insufficient rights to add a delivery service | `403` ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-delivery-extra-service-update.md)
- [{#T}](./sale-delivery-extra-service-get.md)
- [{#T}](./sale-delivery-extra-service-delete.md)
- [{#T}](../../../../tutorials/sale/delivery-in-crm.md)
