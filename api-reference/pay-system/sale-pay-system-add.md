# Add Payment System sale.paysystem.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Who can execute the method: CRM administrator (permission "Allow to modify settings")

The method `sale.paysystem.add` adds a payment system that works through a REST handler.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../data-types.md) | Name of the payment system. The same value is saved to the `PSA_NAME` field — the payment system title ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Description of the payment system.

Empty by default ||
|| **PERSON_TYPE_ID***
[`sale_person_type.id`](../sale/data-types.md#sale_person_type) | Identifier of the payer type. Identifiers can be retrieved using the method [sale.persontype.list](../sale/person-type/sale-person-type-list.md).

The payer type must belong to the binding type from `ENTITY_REGISTRY_TYPE`. If the parameter is not passed or the payer type belongs to a different binding, the method returns the `ERROR_PERSON_TYPE_NOT_FOUND` error ||
|| **BX_REST_HANDLER***
[`sale_paysystem_handler.CODE`](../sale/data-types.md#sale_paysystem_handler) | Code of the REST handler — the `CODE` parameter of the method [sale.paysystem.handler.add](./sale-pay-system-handler-add.md).

Handler codes can be retrieved using the method [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) ||
|| **ACTIVE**
[`string`](../data-types.md) | Payment system activity. Possible values:
- `Y` — active
- `N` — inactive

Any value other than `Y` is saved as `N`. The default value is `N` ||
|| **SETTINGS**
[`object`](../data-types.md) | Handler setting values in the format `{"setting_code": {"TYPE": "source", "VALUE": "value"}}`, for example `{"REST_SERVICE_ID": {"TYPE": "VALUE", "VALUE": "shop-001"}}`. Key values are described in the [TYPE](#possible-values-of-the-type-key) and [VALUE](#possible-values-of-the-value-key) tables below.

Setting codes are defined in the `CODES` key of the `SETTINGS` parameter of the method [sale.paysystem.handler.add](./sale-pay-system-handler-add.md). The method converts all keys to uppercase and does not validate the codes or the `TYPE` values.

By default, the settings are not filled in; you can set them later using the method [sale.paysystem.settings.update](./sale-pay-system-settings-update.md) ||
|| **ENTITY_REGISTRY_TYPE**
[`string`](../data-types.md) | Binding type — where the payment system will be available. Possible values:
- `ORDER` — store orders, deals, smart processes
- `CRM_INVOICE` — CRM invoices
- `CRM_QUOTE` — CRM estimates

The default value is `CRM_INVOICE`. The binding type cannot be changed after creation: the method [sale.paysystem.update](./sale-pay-system-update.md) does not change it ||
|| **LOGOTYPE**
[`string`](../data-types.md) | Logo of the payment system — the image content in Base64 without the `data:` prefix. Instead of a string, you can pass an array `["file_name.png", "Base64 content"]` to set the file name.

The method [sale.paysystem.list](./sale-pay-system-list.md) does not return the logo ||
|| **NEW_WINDOW**
[`string`](../data-types.md) | The "Open in new window" setting. Possible values:
- `Y` — yes
- `N` — no

Any value other than `Y` is saved as `N`. The default value is `N` ||
|| **XML_ID**
[`string`](../data-types.md) | External identifier of the payment system, for example a code in an accounting system. You can use it to find the payment system in the filter of the method [sale.paysystem.list](./sale-pay-system-list.md).

Empty by default ||
|#

Parameter keys can be passed in any case: the method converts them to uppercase.

### Possible Values of the TYPE Key

#|
|| **Name** | **Description** ||
|| **ORDER** | Order field. The field code is passed in `VALUE` ||
|| **PROPERTY** | Order property; for invoices, an invoice property. The property identifier is passed in `VALUE`. For the "Location" property, you can pass `<ID>_COUNTRY`, `<ID>_REGION`, or `<ID>_CITY` ||
|| **PAYMENT** | Payment field. The field code is passed in `VALUE` ||
|| **USER** | Field of the buyer user. The field code is passed in `VALUE` ||
|| **VALUE** | Arbitrary string value from `VALUE`, for example a store identifier or a secret key ||
|| **INPUT** | Value of a setting for which the `INPUT` key is set in the handler's `CODES`: for a `Y/N` checkbox — `Y` or `N`, for an `ENUM` list — a key from `OPTIONS` ||
|#

### Possible Values of the VALUE Key

#|
|| **Name** | **Description** ||
|| **ORDER** | 
- `ID` — identifier
- `ACCOUNT_NUMBER` — order number
- `ORDER_TOPIC` — subject
- `DATE_INSERT` — order date 
- `DATE_INSERT_DATE` — order date without time
- `DATE_BILL` — date and time of billing
- `DATE_BILL_DATE` — billing date
- `DATE_PAY_BEFORE` — payment deadline
- `SHOULD_PAY` — invoice amount
- `CURRENCY` — currency
- `PRICE` — order cost
- `PRICE_DELIVERY` — delivery cost
- `DISCOUNT_VALUE` — discount amount
- `USER_ID` — buyer code
- `PAY_SYSTEM_ID` — payment system code
- `DELIVERY_ID` — delivery service code
- `TAX_VALUE` — tax
- `USER_DESCRIPTION` — comment
||
|| **PAYMENT** | 
- `ID` — identifier
- `ACCOUNT_NUMBER` — payment number
- `DATE_BILL` — date and time of billing
- `DATE_BILL_DATE` — billing date without time
- `SUM` — invoice amount
- `CURRENCY` — currency
- `PAID` — paid
- `DATE_PAID` — payment date
- `PAY_SYSTEM_ID` — payment system code
- `PAY_VOUCHER_NUM` — voucher number
- `PAY_VOUCHER_DATE` — voucher date
- `DATE_PAY_BEFORE` — pay by
- `XML_ID` — external payment identifier
- `PAY_SYSTEM_NAME` — name of the payment system
- `COMPANY_ID` — company code
- `PAY_RETURN_NUM` — return number
- `PAY_RETURN_DATE` — return date
- `PAY_RETURN_COMMENT` — return comment
||
|| **USER** | 
- `ID` — buyer code
- `LOGIN` — login
- `NAME` — first name
- `SECOND_NAME` — middle name
- `LAST_NAME` — last name
- `EMAIL` — email
- `PERSONAL_PROFESSION` — profession
- `PERSONAL_WWW` — personal website
- `PERSONAL_ICQ` — ICQ number
- `PERSONAL_GENDER` — gender
- `PERSONAL_FAX` — fax number
- `PERSONAL_MOBILE` — mobile number
- `PERSONAL_STREET` — address
- `PERSONAL_MAILBOX` — mailbox
- `PERSONAL_CITY` — city
- `PERSONAL_STATE` — state
- `PERSONAL_ZIP` — zip code
- `PERSONAL_COUNTRY` — country
- `WORK_COMPANY` — company
- `WORK_DEPARTMENT` — department
- `WORK_POSITION` — position
- `WORK_WWW` — company website
- `WORK_PHONE` — work phone
- `WORK_FAX` — work fax
- `WORK_STREET` — company address
- `WORK_MAILBOX` — work mailbox
- `WORK_CITY` — company city
- `WORK_STATE` — company state
- `WORK_ZIP` — company zip code
- `WORK_COUNTRY` — company country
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
    -d '{"NAME":"Card payment","DESCRIPTION":"Bank card payment on the website","XML_ID":"my_ps_id","PERSON_TYPE_ID":1,"BX_REST_HANDLER":"resthandlerform","ACTIVE":"Y","ENTITY_REGISTRY_TYPE":"ORDER","LOGOTYPE":"/* base64 image */","NEW_WINDOW":"N","SETTINGS":{"REST_SERVICE_ID":{"TYPE":"VALUE","VALUE":"shop-001"},"REST_SERVICE_KEY":{"TYPE":"VALUE","VALUE":"a1b2c3d4e5"},"PAYMENT_ID":{"TYPE":"PAYMENT","VALUE":"ACCOUNT_NUMBER"}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"NAME":"Card payment","DESCRIPTION":"Bank card payment on the website","XML_ID":"my_ps_id","PERSON_TYPE_ID":1,"BX_REST_HANDLER":"resthandlerform","ACTIVE":"Y","ENTITY_REGISTRY_TYPE":"ORDER","LOGOTYPE":"/* base64 image */","NEW_WINDOW":"N","SETTINGS":{"REST_SERVICE_ID":{"TYPE":"VALUE","VALUE":"shop-001"},"REST_SERVICE_KEY":{"TYPE":"VALUE","VALUE":"a1b2c3d4e5"},"PAYMENT_ID":{"TYPE":"PAYMENT","VALUE":"ACCOUNT_NUMBER"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.add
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
        method: 'sale.paysystem.add',
        params: {
          NAME: 'Card payment',
          DESCRIPTION: 'Bank card payment on the website',
          XML_ID: 'my_ps_id',
          PERSON_TYPE_ID: 1,
          BX_REST_HANDLER: 'resthandlerform',
          ACTIVE: 'Y',
          ENTITY_REGISTRY_TYPE: 'ORDER',
          LOGOTYPE: '/* base64 image */',
          NEW_WINDOW: 'N',
          SETTINGS: {
            REST_SERVICE_ID: {
              TYPE: 'VALUE',
              VALUE: 'shop-001',
            },
            REST_SERVICE_KEY: {
              TYPE: 'VALUE',
              VALUE: 'a1b2c3d4e5',
            },
            PAYMENT_ID: {
              TYPE: 'PAYMENT',
              VALUE: 'ACCOUNT_NUMBER',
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
        console.info('Added payment system ID:', result)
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
      async function addPaySystem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.add',
            params: {
              NAME: 'Card payment',
              DESCRIPTION: 'Bank card payment on the website',
              XML_ID: 'my_ps_id',
              PERSON_TYPE_ID: 1,
              BX_REST_HANDLER: 'resthandlerform',
              ACTIVE: 'Y',
              ENTITY_REGISTRY_TYPE: 'ORDER',
              LOGOTYPE: '/* base64 image */',
              NEW_WINDOW: 'N',
              SETTINGS: {
                REST_SERVICE_ID: {
                  TYPE: 'VALUE',
                  VALUE: 'shop-001',
                },
                REST_SERVICE_KEY: {
                  TYPE: 'VALUE',
                  VALUE: 'a1b2c3d4e5',
                },
                PAYMENT_ID: {
                  TYPE: 'PAYMENT',
                  VALUE: 'ACCOUNT_NUMBER',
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
          console.info('Added payment system ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPaySystem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    settings = {
        "REST_SERVICE_ID": {
            "TYPE": "VALUE",
            "VALUE": "shop-001",
        },
        "REST_SERVICE_KEY": {
            "TYPE": "VALUE",
            "VALUE": "a1b2c3d4e5",
        },
        "PAYMENT_ID": {
            "TYPE": "PAYMENT",
            "VALUE": "ACCOUNT_NUMBER",
        },
    }

    try:
        bitrix_response = client.sale.paysystem.add(
            name="Card payment",
            description="Bank card payment on the website",
            xml_id="my_ps_id",
            person_type_id=1,
            bx_rest_handler="resthandlerform",
            active=True,
            entity_registry_type="ORDER",
            logotype="/* base64 image */",
            new_window=False,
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
                'sale.paysystem.add',
                [
                    'NAME'               => 'Card payment',
                    'DESCRIPTION'        => 'Bank card payment on the website',
                    'XML_ID'             => 'my_ps_id',
                    'PERSON_TYPE_ID'     => 1,
                    'BX_REST_HANDLER'    => 'resthandlerform',
                    'ACTIVE'             => 'Y',
                    'ENTITY_REGISTRY_TYPE' => 'ORDER',
                    'LOGOTYPE'           => '/* base64 image */',
                    'NEW_WINDOW'         => 'N',
                    'SETTINGS'           => [
                        'REST_SERVICE_ID' => [
                            'TYPE'  => 'VALUE',
                            'VALUE' => 'shop-001',
                        ],
                        'REST_SERVICE_KEY' => [
                            'TYPE'  => 'VALUE',
                            'VALUE' => 'a1b2c3d4e5',
                        ],
                        'PAYMENT_ID'      => [
                            'TYPE'  => 'PAYMENT',
                            'VALUE' => 'ACCOUNT_NUMBER',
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
        echo 'Error adding payment system: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.paysystem.add",
        {
            'NAME' : 'Card payment',
            'DESCRIPTION': 'Bank card payment on the website',
            'XML_ID': 'my_ps_id',
            'PERSON_TYPE_ID' : 1,
            'BX_REST_HANDLER' : 'resthandlerform',
            'ACTIVE' : 'Y',
            'ENTITY_REGISTRY_TYPE': 'ORDER',
            'LOGOTYPE': '/* base64 image */',
            'NEW_WINDOW': 'N',
            'SETTINGS' : {
                'REST_SERVICE_ID' : {
                    'TYPE' : 'VALUE',
                    'VALUE' : 'shop-001'
                },
                'REST_SERVICE_KEY' : {
                    'TYPE' : 'VALUE',
                    'VALUE' : 'a1b2c3d4e5'
                },
                'PAYMENT_ID': {
                    'TYPE': 'PAYMENT',
                    'VALUE': 'ACCOUNT_NUMBER',
                }
            }
        },
        function(result)
        {
            if (result.error())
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
        'sale.paysystem.add',
        [
            'NAME' => 'Card payment',
            'DESCRIPTION' => 'Bank card payment on the website',
            'XML_ID' => 'my_ps_id',
            'PERSON_TYPE_ID' => 1,
            'BX_REST_HANDLER' => 'resthandlerform',
            'ACTIVE' => 'Y',
            'ENTITY_REGISTRY_TYPE' => 'ORDER',
            'LOGOTYPE' => '/* base64 image */',
            'NEW_WINDOW' => 'N',
            'SETTINGS' => [
                'REST_SERVICE_ID' => [
                    'TYPE' => 'VALUE',
                    'VALUE' => 'shop-001'
                ],
                'REST_SERVICE_KEY' => [
                    'TYPE' => 'VALUE',
                    'VALUE' => 'a1b2c3d4e5'
                ],
                'PAYMENT_ID' => [
                    'TYPE' => 'PAYMENT',
                    'VALUE' => 'ACCOUNT_NUMBER',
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
    res, err := client.Core().Call(ctx, "sale.paysystem.add", b24.Params{
    	"NAME":                 "Card payment",
    	"DESCRIPTION":          "Bank card payment on the website",
    	"XML_ID":               "my_ps_id",
    	"PERSON_TYPE_ID":       1,
    	"BX_REST_HANDLER":      "resthandlerform",
    	"ACTIVE":               "Y",
    	"ENTITY_REGISTRY_TYPE": "ORDER",
    	"LOGOTYPE":             "/* base64 image */",
    	"NEW_WINDOW":           "N",
    	"SETTINGS": b24.Params{
    		"REST_SERVICE_ID": b24.Params{
    			"TYPE":  "VALUE",
    			"VALUE": "shop-001",
    		},
    		"REST_SERVICE_KEY": b24.Params{
    			"TYPE":  "VALUE",
    			"VALUE": "a1b2c3d4e5",
    		},
    		"PAYMENT_ID": b24.Params{
    			"TYPE":  "PAYMENT",
    			"VALUE": "ACCOUNT_NUMBER",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.paysystem.add: %w", err)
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
        "NAME": "Card payment",
        "DESCRIPTION": "Bank card payment on the website",
        "XML_ID": "my_ps_id",
        "PERSON_TYPE_ID": 1,
        "BX_REST_HANDLER": "resthandlerform",
        "ACTIVE": "Y",
        "ENTITY_REGISTRY_TYPE": "ORDER",
        "LOGOTYPE": "/* base64 image */",
        "NEW_WINDOW": "N",
        "SETTINGS": {
            "REST_SERVICE_ID": {"TYPE": "VALUE", "VALUE": "shop-001"},
            "REST_SERVICE_KEY": {"TYPE": "VALUE", "VALUE": "a1b2c3d4e5"},
            "PAYMENT_ID": {"TYPE": "PAYMENT", "VALUE": "ACCOUNT_NUMBER"}
        }
    });
    let result: Value = client.call_json("sale.paysystem.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 45,
    "time": {
        "start": 1798120320.340386,
        "finish": 1798120320.643134,
        "duration": 0.3027482032775879,
        "processing": 0.277785062789917,
        "date_start": "2026-12-24T14:52:00+01:00",
        "date_finish": "2026-12-24T14:52:00+01:00",
        "operating_reset_at": 1798120920,
        "operating": 0.2775280475616455
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`sale_paysystem.ID`](../sale/data-types.md#sale_paysystem) | Identifier of the added payment system. Pass it to the `ID` parameter of the methods [sale.paysystem.update](./sale-pay-system-update.md), [sale.paysystem.settings.get](./sale-pay-system-settings-get.md), and [sale.paysystem.delete](./sale-pay-system-delete.md) ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_CHECK_FAILURE",
    "error_description": "Parameter NAME is not defined"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter BX_REST_HANDLER is not defined | The `BX_REST_HANDLER` parameter is not passed ||
|| `400` | `ERROR_HANDLER_NOT_FOUND` | Handler not found | The handler with the code from `BX_REST_HANDLER` is not found ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter NAME is not defined | The `NAME` parameter is not passed or is an empty string ||
|| `400` | `ERROR_PERSON_TYPE_NOT_FOUND` | Incorrect person type id! | `PERSON_TYPE_ID` is not passed, the payer type is not found, or it belongs to a different `ENTITY_REGISTRY_TYPE` binding type ||
|| `400` | `ERROR_PAY_SYSTEM_ADD` | Save error text | The payment system could not be saved; the error text is in `error_description` ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user does not have CRM administrator permissions, or the handler was created by another application ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-pay-system-handler-add.md)
- [{#T}](./sale-pay-system-handler-update.md)
- [{#T}](./sale-pay-system-handler-list.md)
- [{#T}](./sale-pay-system-handler-delete.md)
- [{#T}](./sale-pay-system-update.md)
- [{#T}](./sale-pay-system-list.md)
- [{#T}](./sale-pay-system-settings-get.md)
- [{#T}](./sale-pay-system-settings-update.md)
- [{#T}](./sale-pay-system-delete.md)
- [{#T}](./sale-pay-system-pay-payment.md)
- [{#T}](./sale-pay-system-settings-payment-get.md)
