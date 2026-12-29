# Get Information About All Services of a Specific Delivery Service sale.delivery.extra.service.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`delivery`](../../../scopes/permissions.md)
>
> Who can execute the method: CRM administrator

The method `sale.delivery.extra.service.get` returns all services of a delivery service or its profile.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **DELIVERY_ID***
[`sale_delivery_service.ID`](../../data-types.md#sale_delivery_service) | Identifier of the delivery service or profile.

You can retrieve the identifier using the [sale.delivery.getlist](../delivery/sale-delivery-get-list.md) method. The method accepts the ID of any delivery service, including one not created via REST
||
|#

For a parent delivery service, the method does not return the services of its profiles. To retrieve the services of a profile, pass the profile ID in `DELIVERY_ID`.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":198}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.delivery.extra.service.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":198,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.delivery.extra.service.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each ExtraService returned in result[]
    type ExtraService = {
      ID: string,
      CODE: string,
      NAME: string,
      DESCRIPTION: string,
      ACTIVE: string,
      SORT: string,
      TYPE: string,
      PRICE?: number | null,
      ITEMS?: Array<{
        TITLE: string,
        CODE: string,
        PRICE: number | null,
      }>,
    }

    try {
      const response = await $b24.actions.v2.call.make<ExtraService[]>({
        method: 'sale.delivery.extra.service.get',
        params: {
          DELIVERY_ID: 198,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Extra services count:', result.length, result)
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
      async function getDeliveryExtraServices() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.delivery.extra.service.get',
            params: {
              DELIVERY_ID: 198,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Extra services count:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDeliveryExtraServices)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.delivery.extra.service.get(
            delivery_id=198,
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
                'sale.delivery.extra.service.get',
                [
                    'DELIVERY_ID' => 198,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting extra service for delivery: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.delivery.extra.service.get', {
            DELIVERY_ID: 198,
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
        'sale.delivery.extra.service.get',
        [
            'DELIVERY_ID' => 198,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.delivery.extra.service.get", b24.Params{
    	"DELIVERY_ID": 198,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.delivery.extra.service.get: %w", err)
    }

    var items []struct {
    	ID          b24.ID `json:"ID"`
    	Code        string `json:"CODE"`
    	Name        string `json:"NAME"`
    	Description string `json:"DESCRIPTION"`
    	Active      string `json:"ACTIVE"`
    	Sort        string `json:"SORT"`
    	Type        string `json:"TYPE"`
    	Price       *float64 `json:"PRICE"`
    	Items       []struct {
    		Title string   `json:"TITLE"`
    		Code  string   `json:"CODE"`
    		Price *float64 `json:"PRICE"`
    	} `json:"ITEMS"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Code, it.Type)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"DELIVERY_ID": 198});
    let result: Value = client.call_json("sale.delivery.extra.service.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ID": "128",
            "CODE": "door_delivery",
            "NAME": "Door Delivery",
            "DESCRIPTION": "Door Delivery Description",
            "ACTIVE": "Y",
            "SORT": "100",
            "TYPE": "checkbox",
            "PRICE": 99.99
        },
        {
            "ID": "129",
            "CODE": "cargo_type",
            "NAME": "Cargo Type",
            "DESCRIPTION": "Cargo Type Description",
            "ACTIVE": "Y",
            "SORT": "100",
            "TYPE": "enum",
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
        }
    ],
    "time": {
        "start": 1714551728.295288,
        "finish": 1714551728.519896,
        "duration": 0.2246079444885254,
        "processing": 0.01918506622314453,
        "date_start": "2024-05-01T09:22:08+01:00",
        "date_finish": "2024-05-01T09:22:08+01:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`sale_delivery_extra_service[]`](../../data-types.md#sale_delivery_extra_service) | List of services of the delivery service, sorted by the `SORT` field. The list also includes inactive services with `ACTIVE` = `N`. The `ID` and `SORT` fields are returned as strings. The `PRICE` field is present only for services of the `checkbox` and `quantity` types, and the `ITEMS` field only for services of the `enum` type.

If the delivery service has no services, an empty array is returned
||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**, **500**

```json
{
    "error": "ERROR_DELIVERY_NOT_FOUND",
    "error_description": "Delivery not found"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter DELIVERY_ID is not defined | The `DELIVERY_ID` parameter is not passed ||
|| `400` | `ERROR_DELIVERY_NOT_FOUND` | Delivery not found | The delivery service with the specified `DELIVERY_ID` was not found ||
|| `400` | `ERROR_CORE` | deliveryId | A non-numeric value is passed in `DELIVERY_ID` ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user does not have CRM administrator permissions ||
|| `500` | `INTERNAL_SERVER_ERROR` | Internal server error | The delivery service has a `quantity` service created without the `PRICE` parameter ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-delivery-extra-service-add.md)
- [{#T}](./sale-delivery-extra-service-update.md)
- [{#T}](./sale-delivery-extra-service-delete.md)
- [{#T}](../../../../tutorials/sale/delivery-in-crm.md)
