# Get Payment System Settings sale.paysystem.settings.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Who can execute the method: CRM administrator (permission "Allow to modify settings")

The method `sale.paysystem.settings.get` returns the settings of a payment system created on a REST handler for the specified payer type.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ID***
[`sale_paysystem.ID`](../sale/data-types.md#sale_paysystem) | Identifier of the payment system for which settings are to be retrieved. You can retrieve the identifier with the [sale.paysystem.list](./sale-pay-system-list.md) method.

The payment system must run on a REST handler added with the [sale.paysystem.handler.add](./sale-pay-system-handler-add.md) method. For payment systems on system handlers, such as `bill` or `cashondeliverycalc`, the method returns the `ACCESS_DENIED` error. If the handler was added by an application, another application cannot retrieve the settings
||
|| **PERSON_TYPE_ID***
[`sale_person_type.id`](../sale/data-types.md#sale_person_type) | Identifier of the payer type for which settings are to be retrieved. You can retrieve the identifier with the [sale.persontype.list](../sale/person-type/sale-person-type-list.md) method.

Pass `0` to retrieve the common settings that apply to all payer types. If no separate settings are defined for the specified payer type, the method returns the common settings
||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":45,"PERSON_TYPE_ID":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.settings.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":45,"PERSON_TYPE_ID":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.settings.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PaySystemSettingsResult = Record<string, { TYPE: string | null, VALUE: string | null }>

    try {
      const response = await $b24.actions.v2.call.make<PaySystemSettingsResult>({
        method: 'sale.paysystem.settings.get',
        params: {
          ID: 45,
          PERSON_TYPE_ID: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Pay system settings retrieved:', result)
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
      async function getPaySystemSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.settings.get',
            params: {
              ID: 45,
              PERSON_TYPE_ID: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Pay system settings retrieved:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getPaySystemSettings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paysystem.settings.get(
            sale_paysystem_id=45,
            person_type_id=1,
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
                'sale.paysystem.settings.get',
                [
                    'ID'            => 45,
                    'PERSON_TYPE_ID' => 1,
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
        echo 'Error getting payment system settings: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sale.paysystem.settings.get', {
        'ID': 45,
        'PERSON_TYPE_ID': 1,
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
        'sale.paysystem.settings.get',
        [
            'ID' => 45,
            'PERSON_TYPE_ID' => 1
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.paysystem.settings.get", b24.Params{
    	"ID":             45,
    	"PERSON_TYPE_ID": 1,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.paysystem.settings.get: %w", err)
    }

    // keys are codes from the handler's CODES, values are the setting source and value
    var settings map[string]struct {
    	Type  *string `json:"TYPE"`
    	Value *string `json:"VALUE"`
    }
    if err := json.Unmarshal(res.Result, &settings); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    if s, ok := settings["REST_SERVICE_ID"]; ok && s.Value != nil {
    	fmt.Println("REST_SERVICE_ID:", *s.Value)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ID": 45, "PERSON_TYPE_ID": 1});
    let result: Value = client.call_json("sale.paysystem.settings.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "REST_SERVICE_ID": {
            "TYPE": "VALUE",
            "VALUE": "shop-001"
        },
        "REST_SERVICE_KEY": {
            "TYPE": "VALUE",
            "VALUE": "sk_live_7f3a"
        },
        "PAYMENT_ID": {
            "TYPE": "PAYMENT",
            "VALUE": "ACCOUNT_NUMBER"
        },
        "PAYMENT_SHOULD_PAY": {
            "TYPE": "PAYMENT",
            "VALUE": "SUM"
        },
        "PS_WORK_MODE": {
            "TYPE": null,
            "VALUE": null
        }
    },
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
[`object`](../data-types.md) | Payment system settings. The keys of the object are the parameter codes from `CODES` specified when adding the handler with the [sale.paysystem.handler.add](./sale-pay-system-handler-add.md) method. The method returns all codes from `CODES`, even if no value is set for them.

The value of each key is an object with two fields:
- `TYPE` — the value source, for example `VALUE` — the value is set as a string, `PAYMENT` — a payment field, `ORDER` — an order field. All sources are listed in the [TYPE values table](./sale-pay-system-add.md#possible-values-of-the-type-key)
- `VALUE` — the value itself for the `VALUE` source, or the field code for other sources, for example `ACCOUNT_NUMBER` for `PAYMENT`. Field codes are listed in the [VALUE values table](./sale-pay-system-add.md#possible-values-of-the-value-key)

If no value is set, both fields are `null`. Values are set manually in the payment system settings, in the `SETTINGS` parameter of the [sale.paysystem.add](./sale-pay-system-add.md) method, with the [sale.paysystem.settings.update](./sale-pay-system-settings-update.md) method, or in `DEFAULT` when adding the handler.

The method returns sources and field codes, not the resulting values. The values substituted for a specific payment are returned by the [sale.paysystem.settings.payment.get](./sale-pay-system-settings-payment-get.md) method ||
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
|| `400` | `ERROR_CHECK_FAILURE` | Parameter PERSON_TYPE_ID is not defined | The `PERSON_TYPE_ID` parameter is not passed ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter ID is not defined | The `ID` parameter is not passed ||
|| `400` | `ERROR_CHECK_FAILURE` | Pay system not found | A payment system with the specified `ID` is not found. The `sale.paysystem.update` and `sale.paysystem.delete` methods return a different code in this case — `ERROR_PAY_SYSTEM_NOT_FOUND` ||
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
- [{#T}](./sale-pay-system-settings-update.md)
- [{#T}](./sale-pay-system-settings-payment-get.md)
- [{#T}](./sale-pay-system-pay-payment.md)
