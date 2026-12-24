# Update Payment System Settings sale.paysystem.settings.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Who can execute the method: CRM administrator (permission "Allow to change settings")

The method `sale.paysystem.settings.update` updates the settings of a payment system created on a REST handler.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ID***
[`sale_paysystem.ID`](../sale/data-types.md#sale_paysystem) | Identifier of the payment system whose settings need to be updated. You can retrieve the identifier with the [sale.paysystem.list](./sale-pay-system-list.md) method.

The payment system must run on a REST handler added with the [sale.paysystem.handler.add](./sale-pay-system-handler-add.md) method. For payment systems on system handlers, the method returns the `ACCESS_DENIED` error. If the handler was added by an application, another application cannot modify the settings
||
|| **PERSON_TYPE_ID**
[`sale_person_type.id`](../sale/data-types.md#sale_person_type) | Identifier of the payer type for which settings need to be saved. You can retrieve the identifier with the [sale.persontype.list](../sale/person-type/sale-person-type-list.md) method.

If the parameter is not passed or equals `0`, the method updates the common settings. They apply to all payer types that do not have separate settings. The method does not check whether the payer type exists
||
|| **SETTINGS***
[`object`](../data-types.md) | Settings to be updated, in the format `{"code": {"TYPE": "...", "VALUE": "..."}}`. The keys are the parameter codes from `CODES` specified when adding the handler. The handler codes are returned by the [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) method in the `SETTINGS.CODES` field.

The method changes only the passed codes; the other settings are retained. The value structure is described [below](#settings-parameter)
||
|#

### SETTINGS Parameter

#|
|| **Name**
`type` | **Description** ||
|| **TYPE**
[`string`](../data-types.md) | Source of the parameter value, for example:
- `VALUE` — the value is set as a string in the `VALUE` field
- `PAYMENT` — the value is taken from a payment field
- `ORDER` — the value is taken from an order field

All sources are listed on the [sale.paysystem.handler.add](./sale-pay-system-handler-add.md) page in the description of the `DEFAULT` parameter ||
|| **VALUE**
[`string`](../data-types.md) | Parameter value for `TYPE` = `VALUE`, or the source field code for other sources, for example `ACCOUNT_NUMBER` or `SUM` for `PAYMENT` ||
|#

The method does not check codes and sources: a value with a code that is not in `CODES`, or with a nonexistent `TYPE`, is saved without an error, and the method returns `true`. You can check the result with the [sale.paysystem.settings.get](./sale-pay-system-settings-get.md) method.

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":45,"PERSON_TYPE_ID":1,"SETTINGS":{"REST_SERVICE_KEY":{"TYPE":"VALUE","VALUE":"sk_live_7f3a"}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.settings.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":45,"PERSON_TYPE_ID":1,"SETTINGS":{"REST_SERVICE_KEY":{"TYPE":"VALUE","VALUE":"sk_live_7f3a"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.settings.update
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
        method: 'sale.paysystem.settings.update',
        params: {
          ID: 45,
          PERSON_TYPE_ID: 1,
          SETTINGS: {
            REST_SERVICE_KEY: {
              TYPE: 'VALUE',
              VALUE: 'sk_live_7f3a',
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
        console.info('Settings updated:', result)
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
      async function updatePaySystemSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.settings.update',
            params: {
              ID: 45,
              PERSON_TYPE_ID: 1,
              SETTINGS: {
                REST_SERVICE_KEY: {
                  TYPE: 'VALUE',
                  VALUE: 'sk_live_7f3a',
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
          console.info('Settings updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updatePaySystemSettings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    settings = {
        "REST_SERVICE_KEY": {
            "TYPE": "VALUE",
            "VALUE": "sk_live_7f3a",
        },
    }

    try:
        bitrix_response = client.sale.paysystem.settings.update(
            sale_payment_id=45,
            person_type_id=1,
            settings=settings,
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
                'sale.paysystem.settings.update',
                [
                    'ID'            => 45,
                    'PERSON_TYPE_ID' => 1,
                    'SETTINGS'      => [
                        'REST_SERVICE_KEY' => [
                            'TYPE'  => 'VALUE',
                            'VALUE' => 'sk_live_7f3a',
                        ],
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your logic for processing data
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating payment system settings: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sale.paysystem.settings.update', {
        'ID': 45,
        'PERSON_TYPE_ID': 1,
        'SETTINGS': {
            'REST_SERVICE_KEY': {
                'TYPE': 'VALUE',
                'VALUE': 'sk_live_7f3a',
            }
        }
    }, 
    function(result) 
    { 
        if(result.error()) 
            console.error(result.error()); 
        else 
        { 
            console.dir(result.data()); 
        } 
    } 
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.paysystem.settings.update',
        [
            'ID' => 45,
            'PERSON_TYPE_ID' => 1,
            'SETTINGS' => [
                'REST_SERVICE_KEY' => [
                    'TYPE' => 'VALUE',
                    'VALUE' => 'sk_live_7f3a',
                ]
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
    res, err := client.Core().Call(ctx, "sale.paysystem.settings.update", b24.Params{
    	"ID":             45,
    	"PERSON_TYPE_ID": 1,
    	"SETTINGS": b24.Params{
    		"REST_SERVICE_KEY": b24.Params{
    			"TYPE":  "VALUE",
    			"VALUE": "sk_live_7f3a",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.paysystem.settings.update: %w", err)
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
        "ID": 45,
        "PERSON_TYPE_ID": 1,
        "SETTINGS": {
            "REST_SERVICE_KEY": {"TYPE": "VALUE", "VALUE": "sk_live_7f3a"}
        }
    });
    let result: Value = client.call_json("sale.paysystem.settings.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1712135335.026931,
        "finish": 1712135335.407762,
        "duration": 0.3808310031890869,
        "processing": 0.0336611270904541,
        "date_start": "2024-04-03T11:08:55+02:00",
        "date_finish": "2024-04-03T11:08:55+02:00",
        "operating_reset_at": 1705765533,
        "operating": 3.3076241016387939
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../data-types.md) | Result of updating the settings:
- `true` — the settings are saved
- `false` — one of the settings could not be saved. The settings passed in `SETTINGS` before it are already saved

The saved settings are returned by the [sale.paysystem.settings.get](./sale-pay-system-settings-get.md) method ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_CHECK_FAILURE",
    "error_description": "Pay system not found"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user is not a CRM administrator, the payment system runs on a system handler, or the handler was added by another application ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter ID is not defined | The `ID` parameter is not passed ||
|| `400` | `ERROR_CHECK_FAILURE` | Pay system not found | A payment system with the specified `ID` is not found. The `sale.paysystem.update` and `sale.paysystem.delete` methods return a different code in this case — `ERROR_PAY_SYSTEM_NOT_FOUND` ||
|| `400` | `ERROR_CHECK_FAILURE` | The value of SETTINGS[REST_SERVICE_ID] is not valid | The code value in `SETTINGS` is passed as a string or a number instead of an object with the `TYPE` and `VALUE` fields. The error text contains the setting code ||
|| `400` | `ERROR_HANDLER_NOT_FOUND` | Parameter SETTINGS is not defined or empty | The `SETTINGS` parameter is not passed, or an empty object is passed. Despite its name, the code is not related to the handler: make sure the request passes a non-empty `SETTINGS` ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-pay-system-handler-add.md)
- [{#T}](./sale-pay-system-handler-update.md)
- [{#T}](./sale-pay-system-handler-list.md)
- [{#T}](./sale-pay-system-handler-delete.md)
- [{#T}](./sale-pay-system-add.md)
- [{#T}](./sale-pay-system-update.md)
- [{#T}](./sale-pay-system-list.md)
- [{#T}](./sale-pay-system-delete.md)
- [{#T}](./sale-pay-system-settings-get.md)
- [{#T}](./sale-pay-system-settings-payment-get.md)
- [{#T}](./sale-pay-system-pay-payment.md)
