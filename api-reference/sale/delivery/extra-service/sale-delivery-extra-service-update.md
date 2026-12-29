# Update Delivery Service sale.delivery.extra.service.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`delivery`](../../../scopes/permissions.md)
>
> Who can execute the method: CRM administrator

The method `sale.delivery.extra.service.update` updates the delivery service.

{% note info "" %}

The method works only with services of delivery services and profiles created from REST handlers. For services of other delivery services, the method returns the `ACCESS_DENIED` error.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ID***
[`sale_delivery_extra_service.ID`](../../data-types.md#sale_delivery_extra_service) | Identifier of the service.

You can retrieve the identifier using the [sale.delivery.extra.service.get](./sale-delivery-extra-service-get.md) method or from the [sale.delivery.extra.service.add](./sale-delivery-extra-service-add.md) response
||
|| **NAME**
[`string`](../../../data-types.md) | Name of the service. Cannot be empty ||
|| **ACTIVE**
[`string`](../../../data-types.md) | Service activity flag. Possible values:
- `Y` — active
- `N` — inactive

Any value other than `Y` is saved as `N`
||
|| **CODE**
[`string`](../../../data-types.md) | Symbolic code of the service. Must be unique within the delivery service ||
|| **SORT**
[`integer`](../../../data-types.md) | Sorting ||
|| **DESCRIPTION**
[`string`](../../../data-types.md) | Description of the service ||
|| **PRICE**
[`double`](../../../data-types.md) | Cost of the service in the delivery service's currency.

Used for the `checkbox` and `quantity` types. Not applicable to the `enum` type. Passing `null` resets the cost to `null`; an empty string is saved as `0`. After the reset, the [sale.delivery.extra.service.get](./sale-delivery-extra-service-get.md) method works without an error and returns `PRICE: null`
||
|| **ITEMS**
[`sale_delivery_extra_service_enum_item[]`](../../data-types.md#sale_delivery_extra_service_enum_item) | List of options to choose from [(detailed description)](#items).

Used for the `enum` type and replaces the entire list of options: options that are not passed are deleted. An empty list deletes all options. Not applicable to the `checkbox` and `quantity` types
||
|#

The method changes only the fields that are passed. The method does not accept the `TYPE` and `DELIVERY_ID` parameters: the service type and the delivery service cannot be changed after creation.

### ITEMS Parameter {#items}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **TITLE***
[`string`](../../../data-types.md) | Name of the option ||
|| **CODE***
[`string`](../../../data-types.md) | Symbolic code of the option ||
|| **PRICE**
[`double`](../../../data-types.md) | Cost of the service when this option is selected, in the delivery service's currency. If not passed, `null` is saved ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

Updating a single service `checkbox`:

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":128,"ACTIVE":"N","CODE":"door_delivery","NAME":"Door Delivery New Name","DESCRIPTION":"Door Delivery New Description","SORT":200,"PRICE":399.99}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.delivery.extra.service.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":128,"ACTIVE":"N","CODE":"door_delivery","NAME":"Door Delivery New Name","DESCRIPTION":"Door Delivery New Description","SORT":200,"PRICE":399.99,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.delivery.extra.service.update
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
        method: 'sale.delivery.extra.service.update',
        params: {
          ID: 128,
          ACTIVE: 'N',
          CODE: 'door_delivery',
          NAME: 'Door Delivery New Name',
          DESCRIPTION: 'Door Delivery New Description',
          SORT: 200,
          PRICE: 399.99,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated:', result)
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
      async function updateExtraService() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.delivery.extra.service.update',
            params: {
              ID: 128,
              ACTIVE: 'N',
              CODE: 'door_delivery',
              NAME: 'Door Delivery New Name',
              DESCRIPTION: 'Door Delivery New Description',
              SORT: 200,
              PRICE: 399.99,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateExtraService)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.delivery.extra.service.update(
            bitrix_id=128,
            name='Door Delivery New Name',
            active=False,
            code='door_delivery',
            sort=200,
            description='Door Delivery New Description',
            price=399.99,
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
                'sale.delivery.extra.service.update',
                [
                    'ID'          => 128,
                    'ACTIVE'      => "N",
                    'CODE'        => "door_delivery",
                    'NAME'        => "Door Delivery New Name",
                    'DESCRIPTION' => "Door Delivery New Description",
                    'SORT'        => 200,
                    'PRICE'       => 399.99,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating delivery service: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.delivery.extra.service.update', {
            ID: 128,
            ACTIVE: "N",
            CODE: "door_delivery",
            NAME: "Door Delivery New Name",
            DESCRIPTION: "Door Delivery New Description",
            SORT: 200,
            PRICE: 399.99,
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
        'sale.delivery.extra.service.update',
        [
            'ID' => 128,
            'ACTIVE' => "N",
            'CODE' => "door_delivery",
            'NAME' => "Door Delivery New Name",
            'DESCRIPTION' => "Door Delivery New Description",
            'SORT' => 200,
            'PRICE' => 399.99,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.delivery.extra.service.update", b24.Params{
    	"ID":          128,
    	"ACTIVE":      "N",
    	"CODE":        "door_delivery",
    	"NAME":        "Door Delivery New Name",
    	"DESCRIPTION": "Door Delivery New Description",
    	"SORT":        200,
    	"PRICE":       399.99,
    })
    if err != nil {
    	return fmt.Errorf("sale.delivery.extra.service.update: %w", err)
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
        "ID": 128,
        "ACTIVE": "N",
        "CODE": "door_delivery",
        "NAME": "Door Delivery New Name",
        "DESCRIPTION": "Door Delivery New Description",
        "SORT": 200,
        "PRICE": 399.99
    });
    let result: Value = client.call_json("sale.delivery.extra.service.update", &params).await?;
    ```

{% endlist %}

Updating a list service `enum`:

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":129,"ACTIVE":"N","CODE":"cargo_type","NAME":"Cargo Type New Name","DESCRIPTION":"Cargo Type New Description","SORT":500,"ITEMS":[{"TITLE":"Small Package(s)","CODE":"small_package","PRICE":129.99},{"TITLE":"Documents","CODE":"documents","PRICE":69.99},{"TITLE":"Large Package(s)","CODE":"large_package","PRICE":1290.99}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.delivery.extra.service.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":129,"ACTIVE":"N","CODE":"cargo_type","NAME":"Cargo Type New Name","DESCRIPTION":"Cargo Type New Description","SORT":500,"ITEMS":[{"TITLE":"Small Package(s)","CODE":"small_package","PRICE":129.99},{"TITLE":"Documents","CODE":"documents","PRICE":69.99},{"TITLE":"Large Package(s)","CODE":"large_package","PRICE":1290.99}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.delivery.extra.service.update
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
        method: 'sale.delivery.extra.service.update',
        params: {
          ID: 129,
          ACTIVE: 'N',
          CODE: 'cargo_type',
          NAME: 'Cargo Type New Name',
          DESCRIPTION: 'Cargo Type New Description',
          SORT: 500,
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
            {
              TITLE: 'Large Package(s)',
              CODE: 'large_package',
              PRICE: 1290.99,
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
        console.info('Updated:', result)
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
      async function updateEnumExtraService() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.delivery.extra.service.update',
            params: {
              ID: 129,
              ACTIVE: 'N',
              CODE: 'cargo_type',
              NAME: 'Cargo Type New Name',
              DESCRIPTION: 'Cargo Type New Description',
              SORT: 500,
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
                {
                  TITLE: 'Large Package(s)',
                  CODE: 'large_package',
                  PRICE: 1290.99,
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
          console.info('Updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateEnumExtraService)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.delivery.extra.service.update(
            bitrix_id=129,
            name="Cargo Type New Name",
            active=False,
            code="cargo_type",
            sort=500,
            description="Cargo Type New Description",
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
                {
                    "TITLE": "Large Package(s)",
                    "CODE": "large_package",
                    "PRICE": 1290.99,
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
                'sale.delivery.extra.service.update',
                [
                    'ID'          => 129,
                    'ACTIVE'      => "N",
                    'CODE'        => "cargo_type",
                    'NAME'        => "Cargo Type New Name",
                    'DESCRIPTION' => "Cargo Type New Description",
                    'SORT'        => 500,
                    'ITEMS'       => [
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
                        [
                            'TITLE' => "Large Package(s)",
                            'CODE'  => "large_package",
                            'PRICE' => 1290.99,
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
        echo 'Error updating delivery extra service: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.delivery.extra.service.update', {
            ID: 129,
            ACTIVE: "N",
            CODE: "cargo_type",
            NAME: "Cargo Type New Name",
            DESCRIPTION: "Cargo Type New Description",
            SORT: 500,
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
                {
                    TITLE: "Large Package(s)",
                    CODE: "large_package",
                    PRICE: 1290.99,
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
        'sale.delivery.extra.service.update',
        [
            'ID' => 129,
            'ACTIVE' => "N",
            'CODE' => "cargo_type",
            'NAME' => "Cargo Type New Name",
            'DESCRIPTION' => "Cargo Type New Description",
            'SORT' => 500,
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
                [
                    'TITLE' => "Large Package(s)",
                    'CODE' => "large_package",
                    'PRICE' => 1290.99,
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
    res, err := client.Core().Call(ctx, "sale.delivery.extra.service.update", b24.Params{
    	"ID":          129,
    	"ACTIVE":      "N",
    	"CODE":        "cargo_type",
    	"NAME":        "Cargo Type New Name",
    	"DESCRIPTION": "Cargo Type New Description",
    	"SORT":        500,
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
    		{
    			"TITLE": "Large Package(s)",
    			"CODE":  "large_package",
    			"PRICE": 1290.99,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.delivery.extra.service.update: %w", err)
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
        "ID": 129,
        "ACTIVE": "N",
        "CODE": "cargo_type",
        "NAME": "Cargo Type New Name",
        "DESCRIPTION": "Cargo Type New Description",
        "SORT": 500,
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
            },
            {
                "TITLE": "Large Package(s)",
                "CODE": "large_package",
                "PRICE": 1290.99
            }
        ]
    });
    let result: Value = client.call_json("sale.delivery.extra.service.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
   "result":true,
   "time":{
      "start":1714549724.272976,
      "finish":1714549724.479944,
      "duration":0.20696806907653809,
      "processing":0.02615499496459961,
      "date_start":"2024-05-01T10:48:44+02:00",
      "date_finish":"2024-05-01T10:48:44+02:00"
   }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | Result of the service update. Returns `true` on success ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**, **403**

```json
{
    "error": "ERROR_EXTRA_SERVICE_NOT_FOUND",
    "error_description": "Extra service not found"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter ID is not defined | The `ID` parameter is not passed ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter NAME should not be empty | An empty string is passed in `NAME` ||
|| `400` | `ERROR_CHECK_FAILURE` | FIELDS[CODE] "door_delivery" already exists for this delivery | The delivery service already has another service with this `CODE` ||
|| `400` | `ERROR_CHECK_FAILURE` | Item title must be defined for enum item | An option in `ITEMS` has no `TITLE` ||
|| `400` | `ERROR_CHECK_FAILURE` | Item code must be defined for enum item | An option in `ITEMS` has no `CODE` ||
|| `400` | `ERROR_CHECK_FAILURE` | Unknown type | The service type is not supported by REST methods. Supported types are `enum`, `checkbox`, `quantity` ||
|| `400` | `ERROR_EXTRA_SERVICE_NOT_FOUND` | Extra service not found | The service with the specified `ID` was not found ||
|| `400` | `ERROR_EXTRA_SERVICE_UPDATE` | Core error text returned on save; multiple messages are separated by a line break | The service changes could not be saved to the database ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user does not have CRM administrator permissions, the delivery service is not based on a REST handler, or the handler was created by another application ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-delivery-extra-service-add.md)
- [{#T}](./sale-delivery-extra-service-get.md)
- [{#T}](./sale-delivery-extra-service-delete.md)
- [{#T}](../../../../tutorials/sale/delivery-in-crm.md)
