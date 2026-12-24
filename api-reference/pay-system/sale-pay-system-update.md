# Update Payment System sale.paysystem.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Who can execute the method: CRM administrator (permission "Allow to modify settings")

The method `sale.paysystem.update` updates a payment system that works through a REST handler.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **ID*** 
[`sale_paysystem.ID`](../sale/data-types.md#sale_paysystem) | Identifier of the payment system. It is returned by the method [sale.paysystem.add](./sale-pay-system-add.md). Identifiers of existing payment systems can be retrieved using the method [sale.paysystem.list](./sale-pay-system-list.md).

The method updates only payment systems with a REST handler. For system payment systems, for example those with the `bill` or `inner` handler, the method returns the `ACCESS_DENIED` error ||
|| **FIELDS** 
[`object`](../data-types.md) | New field values of the payment system [(detailed description)](#fields-parameter).

Pass only the fields you need to change. If the parameter is not passed, the method changes nothing and returns `true` ||
|#

### FIELDS Parameter

#| 
|| **Name**
`type` | **Description** ||
|| **NAME** 
[`string`](../data-types.md) | Name of the payment system. The `PSA_NAME` title does not change ||
|| **DESCRIPTION** 
[`string`](../data-types.md) | Description of the payment system ||
|| **PERSON_TYPE_ID** 
[`sale_person_type.id`](../sale/data-types.md#sale_person_type) | Identifier of the payer type. Identifiers can be retrieved using the method [sale.persontype.list](../sale/person-type/sale-person-type-list.md).

The payer type must belong to the `ENTITY_REGISTRY_TYPE` binding type of the payment system, otherwise the method returns the `ERROR_PERSON_TYPE_NOT_FOUND` error ||
|| **BX_REST_HANDLER** 
[`sale_paysystem_handler.CODE`](../sale/data-types.md#sale_paysystem_handler) | Code of the REST handler — the `CODE` parameter of the method [sale.paysystem.handler.add](./sale-pay-system-handler-add.md).

Handler codes can be retrieved using the method [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) ||
|| **ACTIVE** 
[`string`](../data-types.md) | Payment system activity. Possible values:
- `Y` — active
- `N` — inactive

With any other value, the method saves nothing and returns `false` without an error description ||
|| **LOGOTYPE** 
[`string`](../data-types.md) | Logo of the payment system — the image content in Base64 without the `data:` prefix. Instead of a string, you can pass an array `["file_name.png", "Base64 content"]` to set the file name ||
|| **NEW_WINDOW** 
[`string`](../data-types.md) | The "Open in new window" setting. Possible values:
- `Y` — yes
- `N` — no

With any other value, the method saves nothing and returns `false` without an error description ||
|| **XML_ID** 
[`string`](../data-types.md) | External identifier of the payment system, for example a code in an accounting system ||
|#

The method does not change the `ENTITY_REGISTRY_TYPE` binding type or the handler settings: these fields in `FIELDS` are ignored. Handler settings are changed by the method [sale.paysystem.settings.update](./sale-pay-system-settings-update.md).

Parameter keys can be passed in any case: the method converts them to uppercase.

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":45,"FIELDS":{"NAME":"Online card payment","DESCRIPTION":"Bank card payment on the website and in the app","PERSON_TYPE_ID":1,"BX_REST_HANDLER":"resthandlerform","ACTIVE":"Y","NEW_WINDOW":"N","LOGOTYPE":"/* base64 image */"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":45,"FIELDS":{"NAME":"Online card payment","DESCRIPTION":"Bank card payment on the website and in the app","PERSON_TYPE_ID":1,"BX_REST_HANDLER":"resthandlerform","ACTIVE":"Y","NEW_WINDOW":"N","LOGOTYPE":"/* base64 image */"},"auth":"**put_access_token_here**"}' \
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
          ID: 45,
          FIELDS: {
            NAME: 'Online card payment',
            DESCRIPTION: 'Bank card payment on the website and in the app',
            PERSON_TYPE_ID: 1,
            BX_REST_HANDLER: 'resthandlerform',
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
              ID: 45,
              FIELDS: {
                NAME: 'Online card payment',
                DESCRIPTION: 'Bank card payment on the website and in the app',
                PERSON_TYPE_ID: 1,
                BX_REST_HANDLER: 'resthandlerform',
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
        "NAME": "Online card payment",
        "DESCRIPTION": "Bank card payment on the website and in the app",
        "PERSON_TYPE_ID": 1,
        "BX_REST_HANDLER": "resthandlerform",
        "ACTIVE": "Y",
        "NEW_WINDOW": "N",
        "LOGOTYPE": "/* base64 image */",
    }

    try:
        bitrix_response = client.sale.paysystem.update(
            bitrix_id=45,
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
                    'ID'          => 45,
                    'FIELDS'      => [
                        'NAME'           => 'Online card payment',
                        'DESCRIPTION'    => 'Bank card payment on the website and in the app',
                        'PERSON_TYPE_ID' => 1,
                        'BX_REST_HANDLER' => 'resthandlerform',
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
        "ID": 45,
        "FIELDS": {
            "NAME": "Online card payment",
            "DESCRIPTION": "Bank card payment on the website and in the app",
            "PERSON_TYPE_ID": 1,
            "BX_REST_HANDLER": 'resthandlerform',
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
            'ID' => 45,
            'FIELDS' => [
                'NAME' => 'Online card payment',
                'DESCRIPTION' => 'Bank card payment on the website and in the app',
                'PERSON_TYPE_ID' => 1,
                'BX_REST_HANDLER' => 'resthandlerform',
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
    	"ID": 45,
    	"FIELDS": b24.Params{
    		"NAME":            "Online card payment",
    		"DESCRIPTION":     "Bank card payment on the website and in the app",
    		"PERSON_TYPE_ID":  1,
    		"BX_REST_HANDLER": "resthandlerform",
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
        "ID": 45,
        "FIELDS": {
            "NAME": "Online card payment",
            "DESCRIPTION": "Bank card payment on the website and in the app",
            "PERSON_TYPE_ID": 1,
            "BX_REST_HANDLER": "resthandlerform",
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
        "start": 1798120596.177908,
        "finish": 1798120596.403364,
        "duration": 0.22545599937438965,
        "processing": 0.1989898681640625,
        "date_start": "2026-12-24T14:56:36+01:00",
        "date_finish": "2026-12-24T14:56:36+01:00",
        "operating_reset_at": 1798120920,
        "operating": 0.4447958469390869
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result** 
[`boolean`](../data-types.md) | Update result:
- `true` — the changes are saved
- `false` — the changes are not saved, for example because of an invalid `ACTIVE` or `NEW_WINDOW` value

You can check the new values using the method [sale.paysystem.list](./sale-pay-system-list.md) ||
|| **time** 
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_PAY_SYSTEM_NOT_FOUND",
    "error_description": "Pay system not found"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_HANDLER_NOT_FOUND` | Handler not found | The handler with the code from `FIELDS.BX_REST_HANDLER` is not found ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter ID is not defined | The `ID` parameter is not passed or its value is not numeric ||
|| `400` | `ERROR_PAY_SYSTEM_NOT_FOUND` | Pay system not found | The payment system with the specified `ID` is not found ||
|| `400` | `ERROR_PERSON_TYPE_NOT_FOUND` | Incorrect person type id! | The payer type from `FIELDS.PERSON_TYPE_ID` is not found or belongs to a different binding type ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user does not have CRM administrator permissions, the payment system is a system one, or its handler was created by another application ||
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
