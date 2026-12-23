# Add Cash Register sale.cashbox.add

{% note tip "" %}

Choose a tool for developing with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) to develop a REST API integration in your own project. The agent refers to the official REST documentation

{% endnote %}

> Scope: [`cashbox`](../../scopes/permissions.md)
>
> Who can execute the method: CRM administrator (permission "Allow to change settings")

The method `sale.cashbox.add` adds a cash register.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../../data-types.md) | Name of the cash register ||
|| **REST_CODE***
`sale_cashbox_handler.CODE` | REST handler code for the cash register. Specified when adding the handler in the method [sale.cashbox.handler.add](./sale-cashbox-handler-add.md) in the `CODE` parameter ||
|| **EMAIL***
[`string`](../../data-types.md) | Email address to which notifications will be sent in case of errors during receipt printing ||
|| **OFD**
[`string`](../../data-types.md) | OFD handler code. Available OFD handlers: 
- `bx_firstofd` — First OFD 
- `bx_platformaofd` — OFD Platform 
- `bx_yarusofd` — YARUS OFD
- `bx_taxcomofd` — Taxcom OFD 
- `bx_ofdruofd` — OFD.RU 
- `bx_tenzorofd` — Tensor OFD 
- `bx_conturofd` — Kontur OFD 

By default, without OFD
||
|| **OFD_SETTINGS**
[`object`](../../data-types.md) | OFD settings (detailed description provided [below](#ofd_settings)). 

By default, an empty array 
||
|| **NUMBER_KKM**
[`string`](../../data-types.md) | External identifier of the cash register.

By default, empty ||
|| **ACTIVE**
[`string`](../../data-types.md) | Activity status of the cash register. Possible values:
- `Y` — yes
- `N` — no
  
Default value: `N` ||
|| **SORT**
[`integer`](../../data-types.md) | Sorting. Default `100` ||
|| **USE_OFFLINE**
[`string`](../../data-types.md) | Whether the cash register is used offline. Possible values:
- `Y` — yes
- `N` — no
  
Default value: `N`
||
|| **SETTINGS**
[`array`](../../data-types.md) | Cash register settings according to the settings structure passed in the `CONFIG` key of the `SETTINGS` field of the method [sale.cashbox.handler.add](./sale-cashbox-handler-add.md).

By default, empty ||
|#

### OFD_SETTINGS Parameter {#ofd_settings}

#|
|| **Name**
`type` | **Description** ||
|| **Settings for all OFDs** |  ||
|| **OFD_MODE**
[`object`](../../data-types.md) | Settings related to the OFD operation mode. The `IS_TEST` parameter is passed ([`string`](../../data-types.md) with values `Y/N`) — OFD operation mode: 
- `Y` — test mode 
- `N` — working mode ||
|| **Additional settings for OFD.RU** |  ||
|| **SELLER_INFO**
[`object`](../../data-types.md) | Settings for the "Seller Information" section. The required parameter `INN` ([`string`](../../data-types.md)) — seller's INN is passed
||
|| **Additional settings for YARUS OFD** |  ||
|| **AUTH**
[`object`](../../data-types.md) | Authorization settings. The `INN` parameter is passed ([`string`](../../data-types.md)) — security key
||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"NAME":"Rest-Cash Register","REST_CODE":"restcashbox01","EMAIL":"user@example.com","NUMBER_KKM":"123","ACTIVE":"Y","SORT":100,"OFD":"bx_ofdruofd","OFD_SETTINGS":{"OFD_MODE":{"IS_TEST":"N"}},"SETTINGS":{"AUTH":{"KEYWORD":"top_secret!","PREFERENCE":"SECOND"},"INTERACTION":{"MODE":"ACTIVE"}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.cashbox.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"NAME":"Rest-Cash Register","REST_CODE":"restcashbox01","EMAIL":"user@example.com","NUMBER_KKM":"123","ACTIVE":"Y","SORT":100,"OFD":"bx_ofdruofd","OFD_SETTINGS":{"OFD_MODE":{"IS_TEST":"N"}},"SETTINGS":{"AUTH":{"KEYWORD":"top_secret!","PREFERENCE":"SECOND"},"INTERACTION":{"MODE":"ACTIVE"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.cashbox.add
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
        method: 'sale.cashbox.add',
        params: {
          NAME: 'Rest-cashbox',
          REST_CODE: 'restcashbox01',
          EMAIL: 'user@example.com',
          NUMBER_KKM: '123',
          ACTIVE: 'Y',
          SORT: 100,
          OFD: 'bx_ofdruofd',
          OFD_SETTINGS: {
            OFD_MODE: {
              IS_TEST: 'N',
            },
          },
          SETTINGS: {
            AUTH: {
              KEYWORD: 'top_secret!',
              PREFERENCE: 'SECOND',
            },
            INTERACTION: {
              MODE: 'ACTIVE',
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
        console.info('Added cashbox ID:', result)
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
      async function addCashbox() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.cashbox.add',
            params: {
              NAME: 'Rest-cashbox',
              REST_CODE: 'restcashbox01',
              EMAIL: 'user@example.com',
              NUMBER_KKM: '123',
              ACTIVE: 'Y',
              SORT: 100,
              OFD: 'bx_ofdruofd',
              OFD_SETTINGS: {
                OFD_MODE: {
                  IS_TEST: 'N',
                },
              },
              SETTINGS: {
                AUTH: {
                  KEYWORD: 'top_secret!',
                  PREFERENCE: 'SECOND',
                },
                INTERACTION: {
                  MODE: 'ACTIVE',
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
          console.info('Added cashbox ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addCashbox)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    settings = {
        "AUTH": {
            "KEYWORD": "top_secret!",
            "PREFERENCE": "SECOND",
        },
        "INTERACTION": {
            "MODE": "ACTIVE",
        },
    }

    try:
        bitrix_response = client.sale.cashbox.add(
            name="Rest cash register",
            rest_code="restcashbox01",
            email="user@example.com",
            number_kkm="123",
            active=True,
            sort=100,
            ofd="bx_ofdruofd",
            ofd_settings={
                "OFD_MODE": {
                    "IS_TEST": "N",
                },
            },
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
                'sale.cashbox.add',
                [
                    'NAME'       => 'Rest-Cash Register',
                    'REST_CODE'  => 'restcashbox01',
                    'EMAIL'      => 'user@example.com',
                    'NUMBER_KKM' => '123',
                    'ACTIVE'     => 'Y',
                    'SORT'       => 100,
                    'OFD'        => 'bx_ofdruofd',
                    'OFD_SETTINGS' => [
                        'OFD_MODE' => [
                            'IS_TEST' => 'N'
                        ]
                    ],
                    'SETTINGS' => [
                        'AUTH' => [
                            'KEYWORD'    => 'top_secret!',
                            'PREFERENCE' => 'SECOND'
                        ],
                        'INTERACTION' => [
                            'MODE' => 'ACTIVE'
                        ]
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your required data processing logic
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding cash register: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.cashbox.add",
        {
            "NAME": 'Rest-Cash Register',
            "REST_CODE": 'restcashbox01',
            "EMAIL": "user@example.com",
            "NUMBER_KKM": "123",
            "ACTIVE": "Y",
            "SORT": 100,
            "OFD": "bx_ofdruofd",
            "OFD_SETTINGS":
            {
                "OFD_MODE":
                {
                    "IS_TEST": "N"
                }
            },
            "SETTINGS":
            {
                "AUTH":
                {
                    "KEYWORD": "top_secret!",
                    "PREFERENCE": "SECOND"
                },
                "INTERACTION":
                {
                    "MODE": "ACTIVE"
                }
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.cashbox.add',
        [
            'NAME' => 'Rest-Cash Register',
            'REST_CODE' => 'restcashbox01',
            'EMAIL' => 'user@example.com',
            'NUMBER_KKM' => '123',
            'ACTIVE' => 'Y',
            'SORT' => 100,
            'OFD' => 'bx_ofdruofd',
            'OFD_SETTINGS' =>
            [
                'OFD_MODE' =>
                [
                    'IS_TEST' => 'N'
                ]
            ],
            'SETTINGS' =>
            [
                'AUTH' =>
                [
                    'KEYWORD' => 'top_secret!',
                    'PREFERENCE' => 'SECOND'
                ],
                'INTERACTION' =>
                [
                    'MODE' => 'ACTIVE'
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
    res, err := client.Core().Call(ctx, "sale.cashbox.add", b24.Params{
    	"NAME":       "Rest-Cash Register",
    	"REST_CODE":  "restcashbox01",
    	"EMAIL":      "user@example.com",
    	"NUMBER_KKM": "123",
    	"ACTIVE":     "Y",
    	"SORT":       100,
    	"OFD":        "bx_ofdruofd",
    	"OFD_SETTINGS": b24.Params{
    		"OFD_MODE": b24.Params{
    			"IS_TEST": "N",
    		},
    	},
    	"SETTINGS": b24.Params{
    		"AUTH": b24.Params{
    			"KEYWORD":    "top_secret!",
    			"PREFERENCE": "SECOND",
    		},
    		"INTERACTION": b24.Params{
    			"MODE": "ACTIVE",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.cashbox.add: %w", err)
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
        "NAME": "Rest-Cash Register",
        "REST_CODE": "restcashbox01",
        "EMAIL": "user@example.com",
        "NUMBER_KKM": "123",
        "ACTIVE": "Y",
        "SORT": 100,
        "OFD": "bx_ofdruofd",
        "OFD_SETTINGS": {"OFD_MODE": {"IS_TEST": "N"}},
        "SETTINGS": {
            "AUTH": {
                "KEYWORD": std::env::var("B24_KEYWORD")?,
                "PREFERENCE": "SECOND"
            },
            "INTERACTION": {"MODE": "ACTIVE"}
        }
    });
    let result: Value = client.call_json("sale.cashbox.add", &params).await?;
    ```

{% endlist %}

{% note tip "Typical use-cases and scenarios" %}

- [{#T}](../../../tutorials/sale/cashbox-add-example.md)

{% endnote %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 5,
    "time": {
        "start": 1712132792.910734,
        "finish": 1712132793.530359,
        "duration": 0.6196250915527344,
        "processing": 0.032338857650756836,
        "date_start": "2024-04-03T10:26:32+02:00",
        "date_finish": "2024-04-03T10:26:33+02:00",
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
`sale_cashbox.ID` | Identifier of the added cash register ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**, **403**

```json
{
    "error": "ERROR_CHECK_FAILURE",
    "error_description": "Parameter NAME is not defined"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Status** ||
|| `ACCESS_DENIED` | Insufficient rights to add a cash register | 403 ||
|| `ERROR_CHECK_FAILURE` | A required field value is not specified or the value of one of the fields is incorrect | 400 ||
|| `ERROR_CASHBOX_ADD` | Other errors. More detailed information about the error can be found in `error_description` | 400 ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-cashbox-handler-add.md)
- [{#T}](./sale-cashbox-handler-update.md)
- [{#T}](./sale-cashbox-handler-list.md)
- [{#T}](./sale-cashbox-handler-delete.md)
- [{#T}](./sale-cashbox-update.md)
- [{#T}](./sale-cashbox-list.md)
- [{#T}](./sale-cashbox-delete.md)
- [{#T}](./sale-cashbox-check-apply.md)
- [{#T}](../../../tutorials/sale/cashbox-add-example.md)
