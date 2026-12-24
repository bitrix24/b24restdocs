# Update REST Handler for Payment System sale.paysystem.handler.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Who can execute the method: CRM administrator (permission "Allow to modify settings")

The method `sale.paysystem.handler.update` updates the REST handler for the payment system.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **ID*** 
[`sale_paysystem_handler.ID`](../sale/data-types.md#sale_paysystem_handler) | Identifier of the REST handler. The identifier is returned by the [sale.paysystem.handler.add](./sale-pay-system-handler-add.md) method, and the list of handlers by the [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) method ||
|| **FIELDS*** 
[`object`](../data-types.md) | Set of values for updating (detailed description provided [below](#fields-parameter)). Only the passed fields are updated ||
|#

### FIELDS Parameter

#| 
|| **Name**
`type` | **Description** ||
|| **NAME** 
[`string`](../data-types.md) | Name of the handler, from 1 to 255 characters ||
|| **CODE** 
[`string`](../data-types.md) | Code of the handler, up to 50 characters. Must be unique among all handlers of the Bitrix24 account. The character restrictions are the same as in [sale.paysystem.handler.add](./sale-pay-system-handler-add.md) ||
|| **SETTINGS** 
[`object`](../data-types.md) | Handler settings. The format is similar to the `SETTINGS` parameter in [sale.paysystem.handler.add](./sale-pay-system-handler-add.md#settings-parameter).

The object replaces the saved settings entirely: pass `CODES`, the operating mode `FORM_DATA`, `CHECKOUT_DATA`, or `IFRAME_DATA`, and the other keys, even if they do not change. The current settings are returned by the [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) method: take `SETTINGS` from it, change the required keys, and pass the entire object ||
|| **SORT** 
[`integer`](../data-types.md) | Sorting. If not passed, the current value does not change ||
|#

{% note warning "" %}

When updating, the method checks only `CLIENT_TYPE` and the `FIELDS` descriptions in the operating modes within `SETTINGS`. The presence of `CODES` and `ACTION_URI` is not checked: if they are not passed, they are removed from the settings.

If you change `CODE`, payment systems created with this handler keep the old code and lose their link to the handler. Change the code only if there are no payment systems with this handler. You can check this with the [sale.paysystem.list](./sale-pay-system-list.md) method filtered by `ACTION_FILE`.

{% endnote %}

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":3,"FIELDS":{"CODE":"newresthandlercode","NAME":"New Handler Name","SORT":200,"SETTINGS":{"CURRENCY":["EUR","CHF"],"FORM_DATA":{"ACTION_URI":"http://example.com/payment_form.php","METHOD":"POST","FIELDS":{"serviceid":{"CODE":"REST_SERVICE_ID_2"},"invoiceNumber":{"CODE":"PAYMENT_ID_2","VISIBLE":"Y"},"Sum":{"CODE":"PAYMENT_SHOULD_PAY_2"},"customer":{"CODE":"PAYMENT_BUYER_ID_2"}}},"CODES":{"REST_SERVICE_ID_2":{"NAME":"Store Number","DESCRIPTION":"Store Number","SORT":"100"},"REST_SERVICE_KEY_2":{"NAME":"Secret Key","DESCRIPTION":"Secret Key","SORT":"300"},"PAYMENT_ID_2":{"NAME":"Payment Number","SORT":"400","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"PAYMENT","PROVIDER_VALUE":"ACCOUNT_NUMBER"}},"PAYMENT_SHOULD_PAY_2":{"NAME":"Payment Amount","SORT":"600","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"PAYMENT","PROVIDER_VALUE":"SUM"}},"PS_CHANGE_STATUS_PAY_2":{"NAME":"Automatic Payment Status Change","SORT":"700","INPUT":{"TYPE":"Y/N"}},"PAYMENT_BUYER_ID_2":{"NAME":"Buyer Code","SORT":"1000","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"ORDER","PROVIDER_VALUE":"USER_ID"}}}}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.handler.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":3,"FIELDS":{"CODE":"newresthandlercode","NAME":"New Handler Name","SORT":200,"SETTINGS":{"CURRENCY":["EUR","CHF"],"FORM_DATA":{"ACTION_URI":"http://example.com/payment_form.php","METHOD":"POST","FIELDS":{"serviceid":{"CODE":"REST_SERVICE_ID_2"},"invoiceNumber":{"CODE":"PAYMENT_ID_2","VISIBLE":"Y"},"Sum":{"CODE":"PAYMENT_SHOULD_PAY_2"},"customer":{"CODE":"PAYMENT_BUYER_ID_2"}}},"CODES":{"REST_SERVICE_ID_2":{"NAME":"Store Number","DESCRIPTION":"Store Number","SORT":"100"},"REST_SERVICE_KEY_2":{"NAME":"Secret Key","DESCRIPTION":"Secret Key","SORT":"300"},"PAYMENT_ID_2":{"NAME":"Payment Number","SORT":"400","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"PAYMENT","PROVIDER_VALUE":"ACCOUNT_NUMBER"}},"PAYMENT_SHOULD_PAY_2":{"NAME":"Payment Amount","SORT":"600","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"PAYMENT","PROVIDER_VALUE":"SUM"}},"PS_CHANGE_STATUS_PAY_2":{"NAME":"Automatic Payment Status Change","SORT":"700","INPUT":{"TYPE":"Y/N"}},"PAYMENT_BUYER_ID_2":{"NAME":"Buyer Code","SORT":"1000","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"ORDER","PROVIDER_VALUE":"USER_ID"}}}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.handler.update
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
        method: 'sale.paysystem.handler.update',
        params: {
          ID: 3,
          FIELDS: {
            CODE: 'newresthandlercode',
            NAME: 'New handler name',
            SORT: 200,
            SETTINGS: {
              CURRENCY: ['USD', 'EUR'],
              FORM_DATA: {
                ACTION_URI: 'http://example.com/payment_form.php',
                METHOD: 'POST',
                FIELDS: {
                  serviceid: { CODE: 'REST_SERVICE_ID_2' },
                  invoiceNumber: { CODE: 'PAYMENT_ID_2', VISIBLE: 'Y' },
                  Sum: { CODE: 'PAYMENT_SHOULD_PAY_2' },
                  customer: { CODE: 'PAYMENT_BUYER_ID_2' },
                },
              },
              CODES: {
                REST_SERVICE_ID_2: {
                  NAME: 'Store number',
                  DESCRIPTION: 'Store number',
                  SORT: '100',
                },
                REST_SERVICE_KEY_2: {
                  NAME: 'Secret key',
                  DESCRIPTION: 'Secret key',
                  SORT: '300',
                },
                PAYMENT_ID_2: {
                  NAME: 'Payment number',
                  SORT: '400',
                  GROUP: 'PAYMENT',
                  DEFAULT: {
                    PROVIDER_KEY: 'PAYMENT',
                    PROVIDER_VALUE: 'ACCOUNT_NUMBER',
                  },
                },
                PAYMENT_SHOULD_PAY_2: {
                  NAME: 'Payment amount',
                  SORT: '600',
                  GROUP: 'PAYMENT',
                  DEFAULT: {
                    PROVIDER_KEY: 'PAYMENT',
                    PROVIDER_VALUE: 'SUM',
                  },
                },
                PS_CHANGE_STATUS_PAY_2: {
                  NAME: 'Automatic payment status change',
                  SORT: '700',
                  INPUT: {
                    TYPE: 'Y/N',
                  },
                },
                PAYMENT_BUYER_ID_2: {
                  NAME: 'Customer code',
                  SORT: '1000',
                  GROUP: 'PAYMENT',
                  DEFAULT: {
                    PROVIDER_KEY: 'ORDER',
                    PROVIDER_VALUE: 'USER_ID',
                  },
                },
              },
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
        console.info('Handler updated:', result)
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
      async function updatePaySystemHandler() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.handler.update',
            params: {
              ID: 3,
              FIELDS: {
                CODE: 'newresthandlercode',
                NAME: 'New handler name',
                SORT: 200,
                SETTINGS: {
                  CURRENCY: ['USD', 'EUR'],
                  FORM_DATA: {
                    ACTION_URI: 'http://example.com/payment_form.php',
                    METHOD: 'POST',
                    FIELDS: {
                      serviceid: { CODE: 'REST_SERVICE_ID_2' },
                      invoiceNumber: { CODE: 'PAYMENT_ID_2', VISIBLE: 'Y' },
                      Sum: { CODE: 'PAYMENT_SHOULD_PAY_2' },
                      customer: { CODE: 'PAYMENT_BUYER_ID_2' },
                    },
                  },
                  CODES: {
                    REST_SERVICE_ID_2: {
                      NAME: 'Store number',
                      DESCRIPTION: 'Store number',
                      SORT: '100',
                    },
                    REST_SERVICE_KEY_2: {
                      NAME: 'Secret key',
                      DESCRIPTION: 'Secret key',
                      SORT: '300',
                    },
                    PAYMENT_ID_2: {
                      NAME: 'Payment number',
                      SORT: '400',
                      GROUP: 'PAYMENT',
                      DEFAULT: {
                        PROVIDER_KEY: 'PAYMENT',
                        PROVIDER_VALUE: 'ACCOUNT_NUMBER',
                      },
                    },
                    PAYMENT_SHOULD_PAY_2: {
                      NAME: 'Payment amount',
                      SORT: '600',
                      GROUP: 'PAYMENT',
                      DEFAULT: {
                        PROVIDER_KEY: 'PAYMENT',
                        PROVIDER_VALUE: 'SUM',
                      },
                    },
                    PS_CHANGE_STATUS_PAY_2: {
                      NAME: 'Automatic payment status change',
                      SORT: '700',
                      INPUT: {
                        TYPE: 'Y/N',
                      },
                    },
                    PAYMENT_BUYER_ID_2: {
                      NAME: 'Customer code',
                      SORT: '1000',
                      GROUP: 'PAYMENT',
                      DEFAULT: {
                        PROVIDER_KEY: 'ORDER',
                        PROVIDER_VALUE: 'USER_ID',
                      },
                    },
                  },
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
          console.info('Handler updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updatePaySystemHandler)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "CODE": "newresthandlercode",
        "NAME": "New handler name",
        "SORT": 200,
        "SETTINGS": {
            "CURRENCY": [
                "EUR",
                "CHF",
            ],
            "FORM_DATA": {
                "ACTION_URI": "http://example.com/payment_form.php",
                "METHOD": "POST",
                "FIELDS": {
                    "serviceid": {"CODE": "REST_SERVICE_ID_2"},
                    "invoiceNumber": {"CODE": "PAYMENT_ID_2", "VISIBLE": "Y"},
                    "Sum": {"CODE": "PAYMENT_SHOULD_PAY_2"},
                    "customer": {"CODE": "PAYMENT_BUYER_ID_2"},
                },
            },
            "CODES": {
                "REST_SERVICE_ID_2": {
                    "NAME": "Store number",
                    "DESCRIPTION": "Store number",
                    "SORT": "100",
                },
                "REST_SERVICE_KEY_2": {
                    "NAME": "Secret key",
                    "DESCRIPTION": "Secret key",
                    "SORT": "300",
                },
                "PAYMENT_ID_2": {
                    "NAME": "Payment number",
                    "SORT": "400",
                    "GROUP": "PAYMENT",
                    "DEFAULT": {
                        "PROVIDER_KEY": "PAYMENT",
                        "PROVIDER_VALUE": "ACCOUNT_NUMBER",
                    },
                },
                "PAYMENT_SHOULD_PAY_2": {
                    "NAME": "Payment amount",
                    "SORT": "600",
                    "GROUP": "PAYMENT",
                    "DEFAULT": {
                        "PROVIDER_KEY": "PAYMENT",
                        "PROVIDER_VALUE": "SUM",
                    },
                },
                "PS_CHANGE_STATUS_PAY_2": {
                    "NAME": "Automatic payment status change",
                    "SORT": "700",
                    "INPUT": {
                        "TYPE": "Y/N",
                    },
                },
                "PAYMENT_BUYER_ID_2": {
                    "NAME": "Customer code",
                    "SORT": "1000",
                    "GROUP": "PAYMENT",
                    "DEFAULT": {
                        "PROVIDER_KEY": "ORDER",
                        "PROVIDER_VALUE": "USER_ID",
                    },
                },
            },
        },
    }

    try:
        bitrix_response = client.sale.paysystem.handler.update(
            bitrix_id=3,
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
                'sale.paysystem.handler.update',
                [
                    'ID'     => 3,
                    'FIELDS' => [
                        'CODE'     => 'newresthandlercode',
                        'NAME'     => 'New Handler Name',
                        'SORT'     => 200,
                        'SETTINGS' => [
                            'CURRENCY'  => ['EUR', 'CHF'],
                            'FORM_DATA' => [
                                'ACTION_URI' => 'http://example.com/payment_form.php',
                                'METHOD'     => 'POST',
                                'FIELDS'     => [
                                    'serviceid'     => ['CODE' => 'REST_SERVICE_ID_2'],
                                    'invoiceNumber' => ['CODE' => 'PAYMENT_ID_2', 'VISIBLE' => 'Y'],
                                    'Sum'           => ['CODE' => 'PAYMENT_SHOULD_PAY_2'],
                                    'customer'      => ['CODE' => 'PAYMENT_BUYER_ID_2'],
                                ],
                            ],
                            'CODES'    => [
                                'REST_SERVICE_ID_2' => [
                                    'NAME'        => 'Store Number',
                                    'DESCRIPTION' => 'Store Number',
                                    'SORT'        => '100',
                                ],
                                'REST_SERVICE_KEY_2' => [
                                    'NAME'        => 'Secret Key',
                                    'DESCRIPTION' => 'Secret Key',
                                    'SORT'        => '300',
                                ],
                                'PAYMENT_ID_2' => [
                                    'NAME'   => 'Payment Number',
                                    'SORT'   => '400',
                                    'GROUP'  => 'PAYMENT',
                                    'DEFAULT' => [
                                        'PROVIDER_KEY'  => 'PAYMENT',
                                        'PROVIDER_VALUE' => 'ACCOUNT_NUMBER',
                                    ],
                                ],
                                'PAYMENT_SHOULD_PAY_2' => [
                                    'NAME'   => 'Payment Amount',
                                    'SORT'   => '600',
                                    'GROUP'  => 'PAYMENT',
                                    'DEFAULT' => [
                                        'PROVIDER_KEY'  => 'PAYMENT',
                                        'PROVIDER_VALUE' => 'SUM',
                                    ],
                                ],
                                'PS_CHANGE_STATUS_PAY_2' => [
                                    'NAME'  => 'Automatic Payment Status Change',
                                    'SORT'  => '700',
                                    'INPUT' => [
                                        'TYPE' => 'Y/N',
                                    ],
                                ],
                                'PAYMENT_BUYER_ID_2' => [
                                    'NAME'   => 'Buyer Code',
                                    'SORT'   => '1000',
                                    'GROUP'  => 'PAYMENT',
                                    'DEFAULT' => [
                                        'PROVIDER_KEY'  => 'ORDER',
                                        'PROVIDER_VALUE' => 'USER_ID',
                                    ],
                                ],
                            ],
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
        echo 'Error updating payment system handler: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.paysystem.handler.update",
        {
            'ID': 3,
            'FIELDS': {
                'CODE': 'newresthandlercode',
                'NAME': 'New Handler Name',
                'SORT': 200,
                'SETTINGS': {
                    "CURRENCY": [
                        "EUR", "CHF"
                    ],
                    "FORM_DATA": {
                        "ACTION_URI": "http://example.com/payment_form.php",
                        "METHOD": "POST",
                        "FIELDS": {
                            "serviceid": {"CODE": "REST_SERVICE_ID_2"},
                            "invoiceNumber": {"CODE": "PAYMENT_ID_2", "VISIBLE": "Y"},
                            "Sum": {"CODE": "PAYMENT_SHOULD_PAY_2"},
                            "customer": {"CODE": "PAYMENT_BUYER_ID_2"}
                        }
                    },
                    "CODES": {
                        "REST_SERVICE_ID_2": {
                            "NAME": "Store Number",
                            "DESCRIPTION": "Store Number",
                            "SORT": "100"
                        },
                        "REST_SERVICE_KEY_2": {
                            "NAME": "Secret Key",
                            "DESCRIPTION": "Secret Key",
                            "SORT": "300"
                        },
                        "PAYMENT_ID_2": {
                            "NAME": "Payment Number",
                            "SORT": "400",
                            "GROUP": "PAYMENT",
                            "DEFAULT": {
                                "PROVIDER_KEY": "PAYMENT",
                                "PROVIDER_VALUE": "ACCOUNT_NUMBER"
                            }
                        },
                        "PAYMENT_SHOULD_PAY_2": {
                            "NAME": "Payment Amount",
                            "SORT": "600",
                            "GROUP": "PAYMENT",
                            "DEFAULT": {
                                "PROVIDER_KEY": "PAYMENT",
                                "PROVIDER_VALUE": "SUM"
                            }
                        },
                        "PS_CHANGE_STATUS_PAY_2": {
                            "NAME": "Automatic Payment Status Change",
                            "SORT": "700",
                            "INPUT": {
                                "TYPE": "Y/N"
                            }
                        },
                        "PAYMENT_BUYER_ID_2": {
                            "NAME": "Buyer Code",
                            "SORT": "1000",
                            "GROUP": "PAYMENT",
                            "DEFAULT": {
                                "PROVIDER_KEY": "ORDER",
                                "PROVIDER_VALUE": "USER_ID"
                            }
                        }
                    }
                }
            }
        }
        ,
        function (result) {
            if (result.error()) {
                console.error(result.error());
            }
            else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.paysystem.handler.update',
        [
            'ID' => 3,
            'FIELDS' => [
                'CODE' => 'newresthandlercode',
                'NAME' => 'New Handler Name',
                'SORT' => 200,
                'SETTINGS' => [
                    'CURRENCY' => ['EUR', 'CHF'],
                    'FORM_DATA' => [
                        'ACTION_URI' => 'http://example.com/payment_form.php',
                        'METHOD' => 'POST',
                        'FIELDS' => [
                            'serviceid' => ['CODE' => 'REST_SERVICE_ID_2'],
                            'invoiceNumber' => ['CODE' => 'PAYMENT_ID_2', 'VISIBLE' => 'Y'],
                            'Sum' => ['CODE' => 'PAYMENT_SHOULD_PAY_2'],
                            'customer' => ['CODE' => 'PAYMENT_BUYER_ID_2']
                        ]
                    ],
                    'CODES' => [
                        'REST_SERVICE_ID_2' => [
                            'NAME' => 'Store Number',
                            'DESCRIPTION' => 'Store Number',
                            'SORT' => '100'
                        ],
                        'REST_SERVICE_KEY_2' => [
                            'NAME' => 'Secret Key',
                            'DESCRIPTION' => 'Secret Key',
                            'SORT' => '300'
                        ],
                        'PAYMENT_ID_2' => [
                            'NAME' => 'Payment Number',
                            'SORT' => '400',
                            'GROUP' => 'PAYMENT',
                            'DEFAULT' => [
                                'PROVIDER_KEY' => 'PAYMENT',
                                'PROVIDER_VALUE' => 'ACCOUNT_NUMBER'
                            ]
                        ],
                        'PAYMENT_SHOULD_PAY_2' => [
                            'NAME' => 'Payment Amount',
                            'SORT' => '600',
                            'GROUP' => 'PAYMENT',
                            'DEFAULT' => [
                                'PROVIDER_KEY' => 'PAYMENT',
                                'PROVIDER_VALUE' => 'SUM'
                            ]
                        ],
                        'PS_CHANGE_STATUS_PAY_2' => [
                            'NAME' => 'Automatic Payment Status Change',
                            'SORT' => '700',
                            'INPUT' => [
                                'TYPE' => 'Y/N'
                            ]
                        ],
                        'PAYMENT_BUYER_ID_2' => [
                            'NAME' => 'Buyer Code',
                            'SORT' => '1000',
                            'GROUP' => 'PAYMENT',
                            'DEFAULT' => [
                                'PROVIDER_KEY' => 'ORDER',
                                'PROVIDER_VALUE' => 'USER_ID'
                            ]
                        ]
                    ]
                ]
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "ID": 3,
        "FIELDS": {
            "CODE": "newresthandlercode",
            "NAME": "New Handler Name",
            "SORT": 200,
            "SETTINGS": {
                "CURRENCY": ["EUR", "CHF"],
                "FORM_DATA": {
                    "ACTION_URI": "http://example.com/payment_form.php",
                    "METHOD": "POST",
                    "FIELDS": {
                        "serviceid": {"CODE": "REST_SERVICE_ID_2"},
                        "invoiceNumber": {"CODE": "PAYMENT_ID_2", "VISIBLE": "Y"},
                        "Sum": {"CODE": "PAYMENT_SHOULD_PAY_2"},
                        "customer": {"CODE": "PAYMENT_BUYER_ID_2"}
                    }
                },
                "CODES": {
                    "REST_SERVICE_ID_2": {
                        "NAME": "Store Number",
                        "DESCRIPTION": "Store Number",
                        "SORT": "100"
                    },
                    "REST_SERVICE_KEY_2": {
                        "NAME": "Secret Key",
                        "DESCRIPTION": "Secret Key",
                        "SORT": "300"
                    },
                    "PAYMENT_ID_2": {
                        "NAME": "Payment Number",
                        "SORT": "400",
                        "GROUP": "PAYMENT",
                        "DEFAULT": {
                            "PROVIDER_KEY": "PAYMENT",
                            "PROVIDER_VALUE": "ACCOUNT_NUMBER"
                        }
                    },
                    "PAYMENT_SHOULD_PAY_2": {
                        "NAME": "Payment Amount",
                        "SORT": "600",
                        "GROUP": "PAYMENT",
                        "DEFAULT": {
                            "PROVIDER_KEY": "PAYMENT",
                            "PROVIDER_VALUE": "SUM"
                        }
                    },
                    "PS_CHANGE_STATUS_PAY_2": {
                        "NAME": "Automatic Payment Status Change",
                        "SORT": "700",
                        "INPUT": {"TYPE": "Y/N"}
                    },
                    "PAYMENT_BUYER_ID_2": {
                        "NAME": "Buyer Code",
                        "SORT": "1000",
                        "GROUP": "PAYMENT",
                        "DEFAULT": {
                            "PROVIDER_KEY": "ORDER",
                            "PROVIDER_VALUE": "USER_ID"
                        }
                    }
                }
            }
        }
    });
    let result: Value = client.call_json("sale.paysystem.handler.update", &params).await?;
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
[`boolean`](../data-types.md) | `true` if the handler is updated. The method also returns `true` for an empty `FIELDS` object. You can check the saved values with the [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) method ||
|| **time** 
[`time`](../data-types.md) | Information about the execution time of the request ||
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
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user does not have CRM administrator permissions, or the application is modifying a handler added by another application ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter FIELDS is not defined | The `FIELDS` parameter is not passed or is not passed as an object ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter FIELDS[SETTINGS] is invalid | `FIELDS.SETTINGS` is not passed as an object ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter value FIELDS[SETTINGS][CLIENT_TYPE] is invalid | A value other than `b2c` and `b2b` is passed in `CLIENT_TYPE` ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter SETTINGS[FORM_DATA][FIELDS] is invalid | `FIELDS` in the operating mode is not passed as an object. For `CHECKOUT_DATA` and `IFRAME_DATA`, the error text contains the corresponding key ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter SETTINGS[FORM_DATA][FIELDS] contains invalid field | A field description in `FIELDS` is not an object, has no `CODE` key, or `CODE` is an empty string. For `CHECKOUT_DATA` and `IFRAME_DATA`, the error text contains the corresponding key ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter CODE contains invalid characters | An empty string or invalid characters are passed in `FIELDS.CODE` ||
|| `400` | `ERROR_HANDLER_NOT_FOUND` | Handler not found | `ID` is not passed, or a handler with this `ID` is not found ||
|| `400` | `ERROR_HANDLER_ALREADY_EXIST` | Handler already exists! | Another handler with the code from `FIELDS.CODE` already exists ||
|| `400` | `ERROR_HANDLER_UPDATE` | The length of "NAME" should be at least 1 characters. | An empty string is passed in `FIELDS.NAME`. If `FIELDS.CODE` is longer than 50 characters, the method returns this code with the text `The length of "CODE" should not exceed 50 characters.` ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-pay-system-handler-add.md)
- [{#T}](./sale-pay-system-handler-list.md)
- [{#T}](./sale-pay-system-handler-delete.md)
- [{#T}](./sale-pay-system-add.md)
- [{#T}](./sale-pay-system-update.md)
- [{#T}](./sale-pay-system-list.md)
- [{#T}](./sale-pay-system-settings-get.md)
- [{#T}](./sale-pay-system-settings-update.md)
- [{#T}](./sale-pay-system-delete.md)
- [{#T}](./sale-pay-system-pay-payment.md)
- [{#T}](./sale-pay-system-settings-payment-get.md)
