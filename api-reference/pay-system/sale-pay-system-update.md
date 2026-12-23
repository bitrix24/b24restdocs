# Update Payment System sale.paysystem.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Who can execute the method: CRM administrator (permission "Allow to modify settings")

This method updates the payment system.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **ID*** 
[`sale_paysystem.ID`](../sale/data-types.md) | Identifier of the payment system ||
|| **FIELDS** 
[`object`](../data-types.md) | Object containing new field values (detailed description provided [below](#fields-parameter)) ||
|#

### FIELDS Parameter

#| 
|| **Name**
`type` | **Description** ||
|| **NAME** 
[`string`](../data-types.md) | Name of the payment system ||
|| **DESCRIPTION** 
[`string`](../data-types.md) | Description of the payment system ||
|| **PERSON_TYPE_ID** 
[`sale_person_type.id`](../sale/data-types.md) | Identifier of the payer type ||
|| **BX_REST_HANDLER** 
[`sale_paysystem_handler.CODE`](../sale/data-types.md#sale_paysystem_handler) | Code of the REST handler specified when adding the handler using the [sale.paysystem.handler.add](./sale-pay-system-handler-add.md) method ||
|| **ACTIVE** 
[`string`](../data-types.md) | Indicator of the payment system's activity. Possible values:
- `Y` — yes
- `N` — no
||
|| **LOGOTYPE** 
[`string`](../data-types.md) | Logo of the payment system (image in Base64 format) ||
|| **NEW_WINDOW** 
[`string`](../data-types.md) | Flag for the "Open in new window" setting. Possible values:
- `Y` — yes
- `N` — no
||
|| **XML_ID** 
[`string`](../data-types.md) | External identifier of the payment system ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":12,"FIELDS":{"NAME":"New Payment System Name","DESCRIPTION":"New Payment System Description","PERSON_TYPE_ID":1,"BX_REST_HANDLER":"resthandlercode","ACTIVE":"Y","NEW_WINDOW":"N","LOGOTYPE":"/* base64 image */"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":12,"FIELDS":{"NAME":"New Payment System Name","DESCRIPTION":"New Payment System Description","PERSON_TYPE_ID":1,"BX_REST_HANDLER":"resthandlercode","ACTIVE":"Y","NEW_WINDOW":"N","LOGOTYPE":"/* base64 image */"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.update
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
        method: 'sale.paysystem.update',
        params: {
          ID: 12,
          FIELDS: {
            NAME: 'New payment system name',
            DESCRIPTION: 'New payment system description',
            PERSON_TYPE_ID: 1,
            BX_REST_HANDLER: 'resthandlercode',
            ACTIVE: 'Y',
            NEW_WINDOW: 'N',
            LOGOTYPE: '/* base64 image */',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Payment system updated:', result)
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
      async function updatePaySystem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.update',
            params: {
              ID: 12,
              FIELDS: {
                NAME: 'New payment system name',
                DESCRIPTION: 'New payment system description',
                PERSON_TYPE_ID: 1,
                BX_REST_HANDLER: 'resthandlercode',
                ACTIVE: 'Y',
                NEW_WINDOW: 'N',
                LOGOTYPE: '/* base64 image */',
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
          console.info('Payment system updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updatePaySystem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "New payment system name",
        "DESCRIPTION": "New payment system description",
        "PERSON_TYPE_ID": 1,
        "BX_REST_HANDLER": "resthandlercode",
        "ACTIVE": "Y",
        "NEW_WINDOW": "N",
        "LOGOTYPE": "/* base64 image */",
    }

    try:
        bitrix_response = client.sale.paysystem.update(
            bitrix_id=12,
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
                'sale.paysystem.update',
                [
                    'ID'          => 12,
                    'FIELDS'      => [
                        'NAME'           => 'New Payment System Name',
                        'DESCRIPTION'    => 'New Payment System Description',
                        'PERSON_TYPE_ID' => 1,
                        'BX_REST_HANDLER' => 'resthandlercode',
                        'ACTIVE'         => 'Y',
                        'NEW_WINDOW'     => 'N',
                        'LOGOTYPE'       => '/* base64 image */',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating payment system: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sale.paysystem.update',
    {
        "ID": 12,
        "FIELDS": {
            "NAME": "New Payment System Name",
            "DESCRIPTION": "New Payment System Description",
            "PERSON_TYPE_ID": 1,
            "BX_REST_HANDLER": 'resthandlercode',
            "ACTIVE": 'Y',
            'NEW_WINDOW': 'N',
            'LOGOTYPE': '/* base64 image */',
        }
    }, 
        function(result) 
        { 
            if(result.error()) 
            { 
                console.error(result.error()); 
            } 
            else 
            { 
                console.info(result.data()); 
            } 
        } 
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.paysystem.update',
        [
            'ID' => 12,
            'FIELDS' => [
                'NAME' => 'New Payment System Name',
                'DESCRIPTION' => 'New Payment System Description',
                'PERSON_TYPE_ID' => 1,
                'BX_REST_HANDLER' => 'resthandlercode',
                'ACTIVE' => 'Y',
                'NEW_WINDOW' => 'N',
                'LOGOTYPE' => '/* base64 image */',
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
    res, err := client.Core().Call(ctx, "sale.paysystem.update", b24.Params{
    	"ID": 12,
    	"FIELDS": b24.Params{
    		"NAME":            "New Payment System Name",
    		"DESCRIPTION":     "New Payment System Description",
    		"PERSON_TYPE_ID":  1,
    		"BX_REST_HANDLER": "resthandlercode",
    		"ACTIVE":          "Y",
    		"NEW_WINDOW":      "N",
    		"LOGOTYPE":        "/* base64 image */",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.paysystem.update: %w", err)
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
        "ID": 12,
        "FIELDS": {
            "NAME": "New Payment System Name",
            "DESCRIPTION": "New Payment System Description",
            "PERSON_TYPE_ID": 1,
            "BX_REST_HANDLER": "resthandlercode",
            "ACTIVE": "Y",
            "NEW_WINDOW": "N",
            "LOGOTYPE": "/* base64 image */"
        }
    });
    let result: Value = client.call_json("sale.paysystem.update", &params).await?;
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
[`boolean`](../data-types.md) | Result of the payment system update ||
|| **time** 
[`time`](../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_HANDLER_NOT_FOUND",
    "error_description": "Handler not found"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Code** | **Description** | **Status** ||
|| `ACCESS_DENIED` | Access denied. The application is trying to modify a payment system added by another application, or insufficient rights to modify the payment system | 403 ||
|| `ERROR_HANDLER_NOT_FOUND` | The handler specified in the `BX_REST_HANDLER` parameter was not found | 400 ||
|| `ERROR_PERSON_TYPE_NOT_FOUND` | The payer type specified in the `PERSON_TYPE_ID` parameter was not found | 400 ||
|| `ERROR_PAY_SYSTEM_NOT_FOUND` | The payment system with the specified `ID` was not found | 400 ||
|| `ERROR_CHECK_FAILURE` | The `ID` parameter is not specified | 400 ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-pay-system-handler-add.md)
- [{#T}](./sale-pay-system-handler-update.md)
- [{#T}](./sale-pay-system-handler-list.md)
- [{#T}](./sale-pay-system-handler-delete.md)
- [{#T}](./sale-pay-system-add.md)
- [{#T}](./sale-pay-system-list.md)
- [{#T}](./sale-pay-system-settings-get.md)
- [{#T}](./sale-pay-system-settings-update.md)
- [{#T}](./sale-pay-system-delete.md)
- [{#T}](./sale-pay-system-pay-payment.md)
- [{#T}](./sale-pay-system-settings-payment-get.md)
