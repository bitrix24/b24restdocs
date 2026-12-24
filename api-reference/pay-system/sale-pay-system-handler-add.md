# Add REST Handler for Payment System sale.paysystem.handler.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Who can execute the method: CRM administrator (permission "Allow changing settings")

The method `sale.paysystem.handler.add` adds a REST handler for the payment system and returns its identifier.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../data-types.md) | Name of the REST handler, from 1 to 255 characters ||
|| **SORT**
[`integer`](../data-types.md) | Sorting order. Default is `100` ||
|| **CODE***
[`string`](../data-types.md) | Code of the REST handler, up to 50 characters. Must be unique among all handlers of the Bitrix24 account.

The code cannot be empty and must not contain the characters ```\ / : * ? " ' < > | ~ # & ;```.

This code identifies the handler in the `BX_REST_HANDLER` parameter when creating a payment system with the [sale.paysystem.add](./sale-pay-system-add.md) method ||
|| **SETTINGS***
[`object`](../data-types.md) | Handler settings (detailed description provided [below](#settings-parameter)) ||
|#

Top-level parameter names can be passed in any case. Pass the keys inside `SETTINGS` in uppercase, as in the tables below.

### SETTINGS Parameter

{% include [Note on required parameters](../../_includes/required.md) %}

Depending on the operating mode used, at least one of the following parameters must be present: `FORM_DATA`, `CHECKOUT_DATA`, `IFRAME_DATA`. If several are passed, `IFRAME_DATA` is used for payment, then `CHECKOUT_DATA`, then `FORM_DATA`.

#|
|| **Name**
`type` | **Description** ||
|| **CODES***
[`object`](../data-types.md) | List of handler parameters. Keys are parameter codes (`string`), values are parameter descriptions (detailed description provided [below](#codes-parameter)).

The key is required but can be an empty object `{}`. The [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) method returns an empty object as an empty array `[]`.

Parameter values will be available to the administrator for filling in the settings of the created payment system. They can be specified when adding the payment system in the method [sale.paysystem.add](./sale-pay-system-add.md) in the `SETTINGS` parameter and modified using the method [sale.paysystem.settings.update](./sale-pay-system-settings-update.md) ||
|| **FORM_DATA**
[`object`](../data-types.md) | Form settings when using the operating mode in [form](#form) ||
|| **CHECKOUT_DATA**
[`object`](../data-types.md) | Settings for the [Checkout](#checkout) mode (creating an order on the service side and redirecting the buyer to this page for payment) ||
|| **IFRAME_DATA**
[`object`](../data-types.md) | Settings for the page displayed in the [iframe](#iframe) on the seller's site on the payment page ||
|| **CLIENT_TYPE**
[`string`](../data-types.md) | Type of buyers that the handler can work with. Available values:
- `b2c` — individuals
- `b2b` — legal entities

Values are case-sensitive: `B2B` returns the error `Parameter value SETTINGS[CLIENT_TYPE] is invalid`. Default value is `b2c`
||
|| **CURRENCY**
[`crm_currency.CURRENCY[]`](../crm/data-types.md) | List of currencies supported by the payment system. Default is empty ||
|#

### CODES Parameter

#|
|| **Name**
`type` | **Description** ||
|| **NAME**
[`string`](../data-types.md) | Name of the parameter ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Description of the parameter ||
|| **SORT**
[`integer`](../data-types.md) | Sorting order ||
|| **GROUP**
[`string`](../data-types.md) | Code of the group to which the parameter belongs ||
|| **DEFAULT**
[`object`](../data-types.md) | Description of the default value (detailed description provided [below](#default-parameter))
||
|| **INPUT**
[`object`](../data-types.md) | Object describing the input field. The structure of the object contains the `TYPE` parameter — the type of the field. Supported fields:
- `STRING` — string
- `Y/N` — checkbox
- `ENUM` — list

For `ENUM`, the options are passed in the `OPTIONS` key as an object where the key is the option code and the value is its name, for example `{"TYPE": "ENUM", "OPTIONS": {"TEST": "Test", "REGULAR": "Live"}}`. If `INPUT` is not passed, a string is used ||
|#

### DEFAULT Parameter

#|
|| **Name**
`type` | **Description** ||
|| **PROVIDER_KEY**
[`string`](../data-types.md) | Key of the provider from which the default value will be taken. Possible key values are listed [below](#possible-values-for-provider_key) ||
|| **PROVIDER_VALUE**
[`string`](../data-types.md) | Code of the value that will be taken from the provider. Possible key values are listed [below](#possible-values-for-provider_value).

For `PROVIDER_KEY` with the values `VALUE` and `INPUT`, pass the default value itself ||
|#

Default values from `DEFAULT` are substituted into the payment system settings when it is created with the [sale.paysystem.add](./sale-pay-system-add.md) method. The [sale.paysystem.settings.get](./sale-pay-system-settings-get.md) method returns them as `{"TYPE": "<PROVIDER_KEY>", "VALUE": "<PROVIDER_VALUE>"}`.

### Possible Values for PROVIDER_KEY 

#|
|| **Name** | **Description** ||
|| **ORDER** | Order ||
|| **PROPERTY** | Order property; for invoices — invoice property. Pass the property identifier in `PROVIDER_VALUE`. For a property of the Location type, you can pass `<ID>_COUNTRY`, `<ID>_REGION`, or `<ID>_CITY` to retrieve the country, region, or city ||
|| **PAYMENT** | Payment ||
|| **USER** | User ||
|| **VALUE** | Arbitrary string. Pass the string in `PROVIDER_VALUE` ||
|| **INPUT** | Value of the input field from `INPUT` for the `Y/N` and `ENUM` types. Pass `Y` or `N` in `PROVIDER_VALUE` for a checkbox, or the option code from `OPTIONS` for a list ||
|#

### Possible Values for PROVIDER_VALUE 

#|
|| **Name** | **Description** ||
|| **ORDER** | 
- `ID` — identifier (for invoices corresponds to the `ID` of the invoice)
- `ACCOUNT_NUMBER` — order number (for invoices corresponds to the invoice number)
- `ORDER_TOPIC` — topic
- `DATE_INSERT` — order date (for invoices corresponds to the invoice date)
- `DATE_INSERT_DATE` — order date without time (for invoices corresponds to the invoice date)
- `DATE_BILL` — date and time of issuance
- `DATE_BILL_DATE` — date of issuance
- `DATE_PAY_BEFORE` — payment deadline
- `SHOULD_PAY` — invoice amount (for invoices corresponds to the invoice amount)
- `CURRENCY` — currency
- `PRICE` — order cost (for invoices corresponds to the invoice cost)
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
- `DATE_BILL` — date and time of issuance
- `DATE_BILL_DATE` — date of issuance without time
- `SUM` — invoice amount
- `CURRENCY` — currency
- `PAID` — paid
- `DATE_PAID` — payment date
- `PAY_SYSTEM_ID` — payment system code
- `PAY_VOUCHER_NUM` — voucher number
- `PAY_VOUCHER_DATE` — voucher date
- `DATE_PAY_BEFORE` — pay by
- `XML_ID` — XML identifier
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
- `EMAIL` — EMail
- `PERSONAL_PROFESSION` — profession
- `PERSONAL_WWW` — personal website
- `PERSONAL_ICQ` — ICQ number
- `PERSONAL_GENDER` — gender
- `PERSONAL_FAX` — fax number
- `PERSONAL_MOBILE` — phone number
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

## Form Operating Mode {#form}

When adding a handler, the `FORM_DATA` parameter must be passed. This method is suitable if no information needs to be requested from the buyer or if only a small set of data needs to be requested.

Form fields are automatically displayed according to the design of the payment page.

Form data (the `FIELDS` values from `FORM_DATA`) will be sent to `ACTION_URI`. In addition to the data defined in `FORM_DATA`, two system keys will also be sent with the form:

#|
|| **Name**
`type` | **Description** ||
|| **BX_PAYSYSTEM_ID**
[`sale_paysystem.ID`](../sale/data-types.md) | Identifier of the payment system through which the payment is made. Can be used to call the payment method [sale.paysystem.pay.payment](./sale-pay-system-pay-payment.md) ||
|| **BX_RETURN_URL**
[`string`](../data-types.md) | URL of the store site to which the user will be redirected ||
|#

### Parameters Passed When Adding a Handler in the FORM_DATA Array

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ACTION_URI***
[`string`](../data-types.md) | URL to which the form is sent. A full address with the `http` or `https` protocol and a host name is required, or a path from the site root starting with `/`. Otherwise, instead of the form, the buyer sees the error `ACTION_URI parameter is missing` ||
|| **METHOD**
[`string`](../data-types.md) | HTTP method used when submitting the form. Default is empty, in which case the GET method is used ||
|| **FIELDS**
[`object`](../data-types.md) | Description of form fields (detailed description provided [below](#fields-parameter)) ||
|| **PARAMS**
[`object`](../data-types.md) | Description of form fields. This parameter is deprecated; it is recommended to use the `FIELDS` parameter.

Represents a mapping between field names in the form (`string`) and handler parameter codes (`string`): `[field_code => handler_parameter_code, ...]`

Fields are added to the form as `hidden` type elements.

If both `FIELDS` and `PARAMS` are passed, only `FIELDS` will be used.
||
|#

### FIELDS Parameter

{% include [Note on required parameters](../../_includes/required.md) %}

Represents an array of descriptions of fields displayed in the form and sent to `ACTION_URI`. The key is the field code used as the field name in the form. The values are the field parameter objects.

#|
|| **Name**
`type` | **Description** ||
|| **CODE***
[`string`\|`object`](../data-types.md) | If the value of the `CODE` key is of type `string`, this value will be used to find a match between form fields and handler parameters (`CODES`). The name and value will be obtained from the handler parameters.

If an `object` is passed in the `CODE` key, a field will be added to the payment form according to the description in the array content (detailed description provided [below](#code-parameter))
||
|| **VISIBLE**
[`string`](../data-types.md) | Whether the field is displayed in the form for input. Available values: 
- `Y` — yes
- `N` — no

Default value is `N`, the field is displayed in the form as `hidden` ||
|#

### CODE Parameter

#|
|| **Name**
`type` | **Description** ||
|| **NAME**
[`string`](../data-types.md) | Name of the field ||
|| **INPUT**
[`object`](../data-types.md) | Description of the input field. Contains the `TYPE` key — the type of the field, which can take values:
- `STRING` — string
- `Y/N` — checkbox
- `ENUM` — list; the options are passed in the `OPTIONS` key, as in the [CODES parameter](#codes-parameter)

If `INPUT` is not passed, the field is displayed as a string
||
|#

### Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"NAME":"Handler.Rest FORM","CODE":"resthandlerform","SORT":100,"SETTINGS":{"CURRENCY":["USD"],"CLIENT_TYPE":"b2c","FORM_DATA":{"ACTION_URI":"http://example.com/payment_form.php","METHOD":"POST","FIELDS":{"phone":{"VISIBLE":"Y","CODE":{"NAME":"Phone Number","INPUT":{"TYPE":"STRING"}}},"selection":{"VISIBLE":"Y","CODE":{"NAME":"Illusion of Choice","INPUT":{"TYPE":"Y/N"}}},"paymentId":{"CODE":"PAYMENT_ID","VISIBLE":"Y"},"serviceid":{"CODE":"REST_SERVICE_ID"}}},"CODES":{"REST_SERVICE_ID":{"NAME":"Store Number","DESCRIPTION":"Store Number","SORT":"100"},"REST_SERVICE_KEY":{"NAME":"Secret Key","DESCRIPTION":"Secret Key","SORT":"300"},"PAYMENT_ID":{"NAME":"Payment Number","SORT":"400","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"PAYMENT","PROVIDER_VALUE":"ACCOUNT_NUMBER"}},"PAYMENT_SHOULD_PAY":{"NAME":"Payment Amount","SORT":"600","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"PAYMENT","PROVIDER_VALUE":"SUM"}},"PS_CHANGE_STATUS_PAY":{"NAME":"Automatic Payment Status Change","SORT":"700","INPUT":{"TYPE":"Y/N"}},"PAYMENT_BUYER_ID":{"NAME":"Buyer Code","SORT":"1000","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"ORDER","PROVIDER_VALUE":"USER_ID"}},"PS_WORK_MODE":{"NAME":"Payment System Operating Mode","SORT":"1100","INPUT":{"TYPE":"ENUM","OPTIONS":{"TEST":"Test","REGULAR":"Live"}}}}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.handler.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"NAME":"Handler.Rest FORM","CODE":"resthandlerform","SORT":100,"SETTINGS":{"CURRENCY":["USD"],"CLIENT_TYPE":"b2c","FORM_DATA":{"ACTION_URI":"http://example.com/payment_form.php","METHOD":"POST","FIELDS":{"phone":{"VISIBLE":"Y","CODE":{"NAME":"Phone Number","INPUT":{"TYPE":"STRING"}}},"selection":{"VISIBLE":"Y","CODE":{"NAME":"Illusion of Choice","INPUT":{"TYPE":"Y/N"}}},"paymentId":{"CODE":"PAYMENT_ID","VISIBLE":"Y"},"serviceid":{"CODE":"REST_SERVICE_ID"}}},"CODES":{"REST_SERVICE_ID":{"NAME":"Store Number","DESCRIPTION":"Store Number","SORT":"100"},"REST_SERVICE_KEY":{"NAME":"Secret Key","DESCRIPTION":"Secret Key","SORT":"300"},"PAYMENT_ID":{"NAME":"Payment Number","SORT":"400","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"PAYMENT","PROVIDER_VALUE":"ACCOUNT_NUMBER"}},"PAYMENT_SHOULD_PAY":{"NAME":"Payment Amount","SORT":"600","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"PAYMENT","PROVIDER_VALUE":"SUM"}},"PS_CHANGE_STATUS_PAY":{"NAME":"Automatic Payment Status Change","SORT":"700","INPUT":{"TYPE":"Y/N"}},"PAYMENT_BUYER_ID":{"NAME":"Buyer Code","SORT":"1000","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"ORDER","PROVIDER_VALUE":"USER_ID"}},"PS_WORK_MODE":{"NAME":"Payment System Operating Mode","SORT":"1100","INPUT":{"TYPE":"ENUM","OPTIONS":{"TEST":"Test","REGULAR":"Live"}}}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.handler.add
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
        method: 'sale.paysystem.handler.add',
        params: {
          NAME: 'Rest handler FORM',
          CODE: 'resthandlerform',
          SORT: 100,
          SETTINGS: {
            CURRENCY: ['USD'],
            CLIENT_TYPE: 'b2c',
            FORM_DATA: {
              ACTION_URI: 'http://example.com/payment_form.php',
              METHOD: 'POST',
              FIELDS: {
                phone: {
                  VISIBLE: 'Y',
                  CODE: {
                    NAME: 'Phone number',
                    INPUT: {
                      TYPE: 'STRING',
                    },
                  },
                },
                selection: {
                  VISIBLE: 'Y',
                  CODE: {
                    NAME: 'Illusion of choice',
                    INPUT: {
                      TYPE: 'Y/N',
                    },
                  },
                },
                paymentId: {
                  CODE: 'PAYMENT_ID',
                  VISIBLE: 'Y',
                },
                serviceid: {
                  CODE: 'REST_SERVICE_ID',
                },
              },
            },
            CODES: {
              REST_SERVICE_ID: {
                NAME: 'Shop ID',
                DESCRIPTION: 'Shop ID',
                SORT: '100',
              },
              REST_SERVICE_KEY: {
                NAME: 'Secret key',
                DESCRIPTION: 'Secret key',
                SORT: '300',
              },
              PAYMENT_ID: {
                NAME: 'Payment number',
                SORT: '400',
                GROUP: 'PAYMENT',
                DEFAULT: {
                  PROVIDER_KEY: 'PAYMENT',
                  PROVIDER_VALUE: 'ACCOUNT_NUMBER',
                },
              },
              PAYMENT_SHOULD_PAY: {
                NAME: 'Payment amount',
                SORT: '600',
                GROUP: 'PAYMENT',
                DEFAULT: {
                  PROVIDER_KEY: 'PAYMENT',
                  PROVIDER_VALUE: 'SUM',
                },
              },
              PS_CHANGE_STATUS_PAY: {
                NAME: 'Automatic payment status change',
                SORT: '700',
                INPUT: {
                  TYPE: 'Y/N',
                },
              },
              PAYMENT_BUYER_ID: {
                NAME: 'Buyer ID',
                SORT: '1000',
                GROUP: 'PAYMENT',
                DEFAULT: {
                  PROVIDER_KEY: 'ORDER',
                  PROVIDER_VALUE: 'USER_ID',
                },
              },
              PS_WORK_MODE: {
                NAME: 'Payment system work mode',
                SORT: '1100',
                INPUT: {
                  TYPE: 'ENUM',
                  OPTIONS: {
                    TEST: 'Test',
                    REGULAR: 'Live',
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
        console.info('Handler added with ID:', result)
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
      async function addPaySystemHandlerForm() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.handler.add',
            params: {
              NAME: 'Rest handler FORM',
              CODE: 'resthandlerform',
              SORT: 100,
              SETTINGS: {
                CURRENCY: ['USD'],
                CLIENT_TYPE: 'b2c',
                FORM_DATA: {
                  ACTION_URI: 'http://example.com/payment_form.php',
                  METHOD: 'POST',
                  FIELDS: {
                    phone: {
                      VISIBLE: 'Y',
                      CODE: {
                        NAME: 'Phone number',
                        INPUT: {
                          TYPE: 'STRING',
                        },
                      },
                    },
                    selection: {
                      VISIBLE: 'Y',
                      CODE: {
                        NAME: 'Illusion of choice',
                        INPUT: {
                          TYPE: 'Y/N',
                        },
                      },
                    },
                    paymentId: {
                      CODE: 'PAYMENT_ID',
                      VISIBLE: 'Y',
                    },
                    serviceid: {
                      CODE: 'REST_SERVICE_ID',
                    },
                  },
                },
                CODES: {
                  REST_SERVICE_ID: {
                    NAME: 'Shop ID',
                    DESCRIPTION: 'Shop ID',
                    SORT: '100',
                  },
                  REST_SERVICE_KEY: {
                    NAME: 'Secret key',
                    DESCRIPTION: 'Secret key',
                    SORT: '300',
                  },
                  PAYMENT_ID: {
                    NAME: 'Payment number',
                    SORT: '400',
                    GROUP: 'PAYMENT',
                    DEFAULT: {
                      PROVIDER_KEY: 'PAYMENT',
                      PROVIDER_VALUE: 'ACCOUNT_NUMBER',
                    },
                  },
                  PAYMENT_SHOULD_PAY: {
                    NAME: 'Payment amount',
                    SORT: '600',
                    GROUP: 'PAYMENT',
                    DEFAULT: {
                      PROVIDER_KEY: 'PAYMENT',
                      PROVIDER_VALUE: 'SUM',
                    },
                  },
                  PS_CHANGE_STATUS_PAY: {
                    NAME: 'Automatic payment status change',
                    SORT: '700',
                    INPUT: {
                      TYPE: 'Y/N',
                    },
                  },
                  PAYMENT_BUYER_ID: {
                    NAME: 'Buyer ID',
                    SORT: '1000',
                    GROUP: 'PAYMENT',
                    DEFAULT: {
                      PROVIDER_KEY: 'ORDER',
                      PROVIDER_VALUE: 'USER_ID',
                    },
                  },
                  PS_WORK_MODE: {
                    NAME: 'Payment system work mode',
                    SORT: '1100',
                    INPUT: {
                      TYPE: 'ENUM',
                      OPTIONS: {
                        TEST: 'Test',
                        REGULAR: 'Live',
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
          console.info('Handler added with ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPaySystemHandlerForm)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    settings = {
        "CURRENCY": [
            "USD",
        ],
        "CLIENT_TYPE": "b2c",
        "FORM_DATA": {
            "ACTION_URI": "http://example.com/payment_form.php",
            "METHOD": "POST",
            "FIELDS": {
                "phone": {
                    "VISIBLE": "Y",
                    "CODE": {
                        "NAME": "Phone number",
                        "INPUT": {
                            "TYPE": "STRING",
                        },
                    },
                },
                "selection": {
                    "VISIBLE": "Y",
                    "CODE": {
                        "NAME": "Illusion of choice",
                        "INPUT": {
                            "TYPE": "Y/N",
                        },
                    },
                },
                "paymentId": {
                    "CODE": "PAYMENT_ID",
                    "VISIBLE": "Y",
                },
                "serviceid": {
                    "CODE": "REST_SERVICE_ID",
                },
            },
        },
        "CODES": {
            "REST_SERVICE_ID": {
                "NAME": "Shop ID",
                "DESCRIPTION": "Shop ID",
                "SORT": "100",
            },
            "REST_SERVICE_KEY": {
                "NAME": "Secret key",
                "DESCRIPTION": "Secret key",
                "SORT": "300",
            },
            "PAYMENT_ID": {
                "NAME": "Payment number",
                "SORT": "400",
                "GROUP": "PAYMENT",
                "DEFAULT": {
                    "PROVIDER_KEY": "PAYMENT",
                    "PROVIDER_VALUE": "ACCOUNT_NUMBER",
                },
            },
        },
    }

    try:
        bitrix_response = client.sale.paysystem.handler.add(
            name="Rest handler FORM",
            code="resthandlerform",
            sort=100,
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
                'sale.paysystem.handler.add',
                [
                    'NAME'     => 'Handler.Rest FORM',
                    'CODE'     => 'resthandlerform',
                    'SORT'     => 100,
                    'SETTINGS' => [
                        'CURRENCY'    => ['USD'],
                        'CLIENT_TYPE' => 'b2c',
                        'FORM_DATA'   => [
                            'ACTION_URI' => 'http://example.com/payment_form.php',
                            'METHOD'     => 'POST',
                            'FIELDS'     => [
                                'phone'     => [
                                    'VISIBLE' => 'Y',
                                    'CODE'    => [
                                        'NAME'  => 'Phone Number',
                                        'INPUT' => [
                                            'TYPE' => 'STRING',
                                        ],
                                    ],
                                ],
                                'selection' => [
                                    'VISIBLE' => 'Y',
                                    'CODE'    => [
                                        'NAME' => 'Illusion of Choice',
                                        'INPUT' => [
                                            'TYPE' => 'Y/N',
                                        ],
                                    ],
                                ],
                                'paymentId' => [
                                    'CODE'    => 'PAYMENT_ID',
                                    'VISIBLE' => 'Y',
                                ],
                                'serviceid' => [
                                    'CODE' => 'REST_SERVICE_ID',
                                ],
                            ],
                        ],
                        'CODES'      => [
                            'REST_SERVICE_ID'    => [
                                'NAME'        => 'Store Number',
                                'DESCRIPTION' => 'Store Number',
                                'SORT'        => '100',
                            ],
                            'REST_SERVICE_KEY'   => [
                                'NAME'        => 'Secret Key',
                                'DESCRIPTION' => 'Secret Key',
                                'SORT'        => '300',
                            ],
                            'PAYMENT_ID'         => [
                                'NAME'    => 'Payment Number',
                                'SORT'    => '400',
                                'GROUP'   => 'PAYMENT',
                                'DEFAULT' => [
                                    'PROVIDER_KEY'   => 'PAYMENT',
                                    'PROVIDER_VALUE' => 'ACCOUNT_NUMBER',
                                ],
                            ],
                            'PAYMENT_SHOULD_PAY' => [
                                'NAME'    => 'Payment Amount',
                                'SORT'    => '600',
                                'GROUP'   => 'PAYMENT',
                                'DEFAULT' => [
                                    'PROVIDER_KEY'   => 'PAYMENT',
                                    'PROVIDER_VALUE' => 'SUM',
                                ],
                            ],
                            'PS_CHANGE_STATUS_PAY' => [
                                'NAME'  => 'Automatic Payment Status Change',
                                'SORT'  => '700',
                                'INPUT' => [
                                    'TYPE' => 'Y/N',
                                ],
                            ],
                            'PAYMENT_BUYER_ID'     => [
                                'NAME'    => 'Buyer Code',
                                'SORT'    => '1000',
                                'GROUP'   => 'PAYMENT',
                                'DEFAULT' => [
                                    'PROVIDER_KEY'   => 'ORDER',
                                    'PROVIDER_VALUE' => 'USER_ID',
                                ],
                            ],
                            'PS_WORK_MODE'        => [
                                'NAME'  => 'Payment System Operating Mode',
                                'SORT'  => '1100',
                                'INPUT' => [
                                    'TYPE'    => 'ENUM',
                                    'OPTIONS' => [
                                        'TEST'    => 'Test',
                                        'REGULAR' => 'Live',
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
        echo 'Error adding payment system handler: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.paysystem.handler.add",
        {
            "NAME": "Handler.Rest FORM",
            "CODE": "resthandlerform",
            "SORT": 100,
            "SETTINGS": {
                "CURRENCY": [
                    "USD"
                ],
                "CLIENT_TYPE": "b2c",
                "FORM_DATA": {
                    "ACTION_URI": "http://example.com/payment_form.php",
                    "METHOD": "POST",
                    "FIELDS": {
                        "phone": {
                            "VISIBLE": "Y",
                            "CODE": {
                                "NAME": "Phone Number",
                                "INPUT": {
                                    "TYPE": "STRING"
                                }
                            }
                        },
                        "selection": {
                            "VISIBLE": "Y",
                            "CODE": {
                                "NAME": "Illusion of Choice",
                                "INPUT": {
                                    "TYPE": "Y/N"
                                }
                            }
                        },
                        "paymentId": {
                            "CODE": "PAYMENT_ID",
                            "VISIBLE": "Y"
                        },
                        "serviceid": {
                            "CODE": "REST_SERVICE_ID"
                        }
                    }
                },
                "CODES": {
                    "REST_SERVICE_ID": {
                        "NAME": "Store Number",
                        "DESCRIPTION": "Store Number",
                        "SORT": "100"
                    },
                    "REST_SERVICE_KEY": {
                        "NAME": "Secret Key",
                        "DESCRIPTION": "Secret Key",
                        "SORT": "300"
                    },
                    "PAYMENT_ID": {
                        "NAME": "Payment Number",
                        "SORT": "400",
                        "GROUP": "PAYMENT",
                        "DEFAULT": {
                            "PROVIDER_KEY": "PAYMENT",
                            "PROVIDER_VALUE": "ACCOUNT_NUMBER"
                        }
                    },
                    "PAYMENT_SHOULD_PAY": {
                        "NAME": "Payment Amount",
                        "SORT": "600",
                        "GROUP": "PAYMENT",
                        "DEFAULT": {
                            "PROVIDER_KEY": "PAYMENT",
                            "PROVIDER_VALUE": "SUM"
                        }
                    },
                    "PS_CHANGE_STATUS_PAY": {
                        "NAME": "Automatic Payment Status Change",
                        "SORT": "700",
                        "INPUT": {
                            "TYPE": "Y/N"
                        }
                    },
                    "PAYMENT_BUYER_ID": {
                        "NAME": "Buyer Code",
                        "SORT": "1000",
                        "GROUP": "PAYMENT",
                        "DEFAULT": {
                            "PROVIDER_KEY": "ORDER",
                            "PROVIDER_VALUE": "USER_ID"
                        }
                    },
                    "PS_WORK_MODE": {
                        "NAME": "Payment System Operating Mode",
                        "SORT": "1100",
                        "INPUT": {
                            "TYPE": "ENUM",
                            "OPTIONS": {
                                "TEST": "Test",
                                "REGULAR": "Live"
                            }
                        }
                    }
                }
            }
        }
        ,
        function (result) {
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
        'sale.paysystem.handler.add',
        [
            'NAME' => 'Handler.Rest FORM',
            'CODE' => 'resthandlerform',
            'SORT' => 100,
            'SETTINGS' => [
                'CURRENCY' => ['USD'],
                'CLIENT_TYPE' => 'b2c',
                'FORM_DATA' => [
                    'ACTION_URI' => 'http://example.com/payment_form.php',
                    'METHOD' => 'POST',
                    'FIELDS' => [
                        'phone' => [
                            'VISIBLE' => 'Y',
                            'CODE' => [
                                'NAME' => 'Phone Number',
                                'INPUT' => [
                                    'TYPE' => 'STRING'
                                ]
                            ]
                        ],
                        'selection' => [
                            'VISIBLE' => 'Y',
                            'CODE' => [
                                'NAME' => 'Illusion of Choice',
                                'INPUT' => [
                                    'TYPE' => 'Y/N'
                                ]
                            ]
                        ],
                        'paymentId' => [
                            'CODE' => 'PAYMENT_ID',
                            'VISIBLE' => 'Y'
                        ],
                        'serviceid' => [
                            'CODE' => 'REST_SERVICE_ID'
                        ]
                    ]
                ],
                'CODES' => [
                    'REST_SERVICE_ID' => [
                        'NAME' => 'Store Number',
                        'DESCRIPTION' => 'Store Number',
                        'SORT' => '100'
                    ],
                    'REST_SERVICE_KEY' => [
                        'NAME' => 'Secret Key',
                        'DESCRIPTION' => 'Secret Key',
                        'SORT' => '300'
                    ],
                    'PAYMENT_ID' => [
                        'NAME' => 'Payment Number',
                        'SORT' => '400',
                        'GROUP' => 'PAYMENT',
                        'DEFAULT' => [
                            'PROVIDER_KEY' => 'PAYMENT',
                            'PROVIDER_VALUE' => 'ACCOUNT_NUMBER'
                        ]
                    ],
                    'PAYMENT_SHOULD_PAY' => [
                        'NAME' => 'Payment Amount',
                        'SORT' => '600',
                        'GROUP' => 'PAYMENT',
                        'DEFAULT' => [
                            'PROVIDER_KEY' => 'PAYMENT',
                            'PROVIDER_VALUE' => 'SUM'
                        ]
                    ],
                    'PS_CHANGE_STATUS_PAY' => [
                        'NAME' => 'Automatic Payment Status Change',
                        'SORT' => '700',
                        'INPUT' => [
                            'TYPE' => 'Y/N'
                        ]
                    ],
                    'PAYMENT_BUYER_ID' => [
                        'NAME' => 'Buyer Code',
                        'SORT' => '1000',
                        'GROUP' => 'PAYMENT',
                        'DEFAULT' => [
                            'PROVIDER_KEY' => 'ORDER',
                            'PROVIDER_VALUE' => 'USER_ID'
                        ]
                    ],
                    'PS_WORK_MODE' => [
                        'NAME' => 'Payment System Operating Mode',
                        'SORT' => '1100',
                        'INPUT' => [
                            'TYPE' => 'ENUM',
                            'OPTIONS' => [
                                'TEST' => 'Test',
                                'REGULAR' => 'Live'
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
        "NAME": "Handler.Rest FORM",
        "CODE": "resthandlerform",
        "SORT": 100,
        "SETTINGS": {
            "CURRENCY": ["USD"],
            "CLIENT_TYPE": "b2c",
            "FORM_DATA": {
                "ACTION_URI": "http://example.com/payment_form.php",
                "METHOD": "POST",
                "FIELDS": {
                    "phone": {
                        "VISIBLE": "Y",
                        "CODE": {"NAME": "Phone Number", "INPUT": {"TYPE": "STRING"}}
                    },
                    "selection": {
                        "VISIBLE": "Y",
                        "CODE": {
                            "NAME": "Illusion of Choice",
                            "INPUT": {"TYPE": "Y/N"}
                        }
                    },
                    "paymentId": {"CODE": "PAYMENT_ID", "VISIBLE": "Y"},
                    "serviceid": {"CODE": "REST_SERVICE_ID"}
                }
            },
            "CODES": {
                "REST_SERVICE_ID": {
                    "NAME": "Store Number",
                    "DESCRIPTION": "Store Number",
                    "SORT": "100"
                },
                "REST_SERVICE_KEY": {
                    "NAME": "Secret Key",
                    "DESCRIPTION": "Secret Key",
                    "SORT": "300"
                },
                "PAYMENT_ID": {
                    "NAME": "Payment Number",
                    "SORT": "400",
                    "GROUP": "PAYMENT",
                    "DEFAULT": {
                        "PROVIDER_KEY": "PAYMENT",
                        "PROVIDER_VALUE": "ACCOUNT_NUMBER"
                    }
                },
                "PAYMENT_SHOULD_PAY": {
                    "NAME": "Payment Amount",
                    "SORT": "600",
                    "GROUP": "PAYMENT",
                    "DEFAULT": {
                        "PROVIDER_KEY": "PAYMENT",
                        "PROVIDER_VALUE": "SUM"
                    }
                },
                "PS_CHANGE_STATUS_PAY": {
                    "NAME": "Automatic Payment Status Change",
                    "SORT": "700",
                    "INPUT": {"TYPE": "Y/N"}
                },
                "PAYMENT_BUYER_ID": {
                    "NAME": "Buyer Code",
                    "SORT": "1000",
                    "GROUP": "PAYMENT",
                    "DEFAULT": {
                        "PROVIDER_KEY": "ORDER",
                        "PROVIDER_VALUE": "USER_ID"
                    }
                },
                "PS_WORK_MODE": {
                    "NAME": "Payment System Operating Mode",
                    "SORT": "1100",
                    "INPUT": {
                        "TYPE": "ENUM",
                        "OPTIONS": {"TEST": "Test", "REGULAR": "Live"}
                    }
                }
            }
        }
    });
    let result: Value = client.call_json("sale.paysystem.handler.add", &params).await?;
    ```

{% endlist %}

## Checkout Operating Mode {#checkout}

When adding a handler, the `CHECKOUT_DATA` must be passed in the `SETTINGS` parameter.

A script that will process the received data, create the payment, and return the identifier of the created payment and the URL of the payment page must be located at the address specified in `ACTION_URI`.

Data for payment will be sent to `ACTION_URI` in the form of an array. It contains an array of system parameters under the key `BX_SYSTEM_PARAMS` and the values of `FIELDS` from `CHECKOUT_DATA`, each as a separate key at the top level of the array. 

Structure of the `BX_SYSTEM_PARAMS` array:

#|
|| **Name**
`type` | **Description** ||
|| **RETURN_URL**
[`string`](../data-types.md) | Current page ||
|| **PAYSYSTEM_ID**
[`sale_paysystem.ID`](../sale/data-types.md) | Identifier of the payment system ||
|| **PAYMENT_ID**
[`sale_order_payment.id`](../sale/data-types.md) | Identifier of the payment ||
|| **SUM**
[`double`](../data-types.md) | Payment amount ||
|| **CURRENCY**
[`string`](../data-types.md) | Currency ||
|| **EXTERNAL_PAYMENT_ID**
[`string`](../data-types.md) | Identifier of the payment in the payment system (if any). For example, if a request for the current payment has already been sent to `ACTION_URI` ||
|#

In response to a request to `ACTION_URI`, the script must return the identifier of the created payment and the URL of the payment page.

#|
|| **Name**
`type` | **Description** ||
|| **PAYMENT_URL**
[`string`](../data-types.md) | URL of the payment page. It must be an absolute URL with the `http` or `https` scheme and a host name, for example `https://example.com/pay/123`. If a relative URL or a URL with another scheme is returned, the payment is not created and the `Error registering order in payment system` error is returned ||
|| **PAYMENT_ID**
[`string`](../data-types.md) | Identifier of the payment in the payment system ||
|#

The buyer will be redirected to the link from `PAYMENT_URL` automatically or by clicking the "Buy" button. If fields intended for filling through the form are passed among others in `FIELDS`, a form will be displayed to the buyer.

As a result, an array of errors can be returned under the key `PAYMENT_ERRORS`. The manager will see the errors in the timeline or on the payment page (depending on the template used).

#|
|| **Name**
`type` | **Description** ||
|| **PAYMENT_ERRORS**
[`string[]`](../data-types.md) | List of errors that occurred during payment creation ||
|#

If nothing is returned, the default error `Error registering order in payment system` will be used.

### Parameters Passed When Adding a Handler in the CHECKOUT_DATA Array

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ACTION_URI***
[`string`](../data-types.md) | URL to which the request for payment creation is sent. Bitrix24 sends a POST request from its server, so a full address with a protocol that is accessible from the internet is required. The script must respond with the HTTP status `200` and return JSON. The address format is not checked when the handler is added ||
|| **FIELDS**
[`object`](../data-types.md) | Description of fields sent to `ACTION_URI`. The format is similar to the `FIELDS` field in the form operating mode (`FORM_DATA`) ||
|#

### Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"NAME":"Handler.Rest CHECKOUT","CODE":"resthandlercheckout","SORT":100,"SETTINGS":{"CURRENCY":["USD"],"CLIENT_TYPE":"b2c","CHECKOUT_DATA":{"ACTION_URI":"http://example.com/payment_checkout.php","FIELDS":{"serviceKey":{"CODE":"REST_SERVICE_KEY_CHECKOUT"},"serviceid":{"CODE":"REST_SERVICE_ID_CHECKOUT"}}},"CODES":{"REST_SERVICE_ID_CHECKOUT":{"NAME":"Store Number","DESCRIPTION":"Store Number","SORT":"100"},"REST_SERVICE_KEY_CHECKOUT":{"NAME":"Secret Key","DESCRIPTION":"Secret Key","SORT":"300"},"PS_WORK_MODE_CHECKOUT":{"NAME":"Payment System Operating Mode","SORT":"1100","INPUT":{"TYPE":"ENUM","OPTIONS":{"TEST":"Test","REGULAR":"Live"}}}}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.handler.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"NAME":"Handler.Rest CHECKOUT","CODE":"resthandlercheckout","SORT":100,"SETTINGS":{"CURRENCY":["USD"],"CLIENT_TYPE":"b2c","CHECKOUT_DATA":{"ACTION_URI":"http://example.com/payment_checkout.php","FIELDS":{"serviceKey":{"CODE":"REST_SERVICE_KEY_CHECKOUT"},"serviceid":{"CODE":"REST_SERVICE_ID_CHECKOUT"}}},"CODES":{"REST_SERVICE_ID_CHECKOUT":{"NAME":"Store Number","DESCRIPTION":"Store Number","SORT":"100"},"REST_SERVICE_KEY_CHECKOUT":{"NAME":"Secret Key","DESCRIPTION":"Secret Key","SORT":"300"},"PS_WORK_MODE_CHECKOUT":{"NAME":"Payment System Operating Mode","SORT":"1100","INPUT":{"TYPE":"ENUM","OPTIONS":{"TEST":"Test","REGULAR":"Live"}}}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.handler.add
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
        method: 'sale.paysystem.handler.add',
        params: {
          NAME: 'Rest handler CHECKOUT',
          CODE: 'resthandlercheckout',
          SORT: 100,
          SETTINGS: {
            CURRENCY: ['USD'],
            CLIENT_TYPE: 'b2c',
            CHECKOUT_DATA: {
              ACTION_URI: 'http://example.com/payment_checkout.php',
              FIELDS: {
                serviceKey: {
                  CODE: 'REST_SERVICE_KEY_CHECKOUT',
                },
                serviceid: {
                  CODE: 'REST_SERVICE_ID_CHECKOUT',
                },
              },
            },
            CODES: {
              REST_SERVICE_ID_CHECKOUT: {
                NAME: 'Shop ID',
                DESCRIPTION: 'Shop ID',
                SORT: '100',
              },
              REST_SERVICE_KEY_CHECKOUT: {
                NAME: 'Secret key',
                DESCRIPTION: 'Secret key',
                SORT: '300',
              },
              PS_WORK_MODE_CHECKOUT: {
                NAME: 'Payment system work mode',
                SORT: '1100',
                INPUT: {
                  TYPE: 'ENUM',
                  OPTIONS: {
                    TEST: 'Test',
                    REGULAR: 'Live',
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
        console.info('Handler added with ID:', result)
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
      async function addPaySystemHandlerCheckout() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.handler.add',
            params: {
              NAME: 'Rest handler CHECKOUT',
              CODE: 'resthandlercheckout',
              SORT: 100,
              SETTINGS: {
                CURRENCY: ['USD'],
                CLIENT_TYPE: 'b2c',
                CHECKOUT_DATA: {
                  ACTION_URI: 'http://example.com/payment_checkout.php',
                  FIELDS: {
                    serviceKey: {
                      CODE: 'REST_SERVICE_KEY_CHECKOUT',
                    },
                    serviceid: {
                      CODE: 'REST_SERVICE_ID_CHECKOUT',
                    },
                  },
                },
                CODES: {
                  REST_SERVICE_ID_CHECKOUT: {
                    NAME: 'Shop ID',
                    DESCRIPTION: 'Shop ID',
                    SORT: '100',
                  },
                  REST_SERVICE_KEY_CHECKOUT: {
                    NAME: 'Secret key',
                    DESCRIPTION: 'Secret key',
                    SORT: '300',
                  },
                  PS_WORK_MODE_CHECKOUT: {
                    NAME: 'Payment system work mode',
                    SORT: '1100',
                    INPUT: {
                      TYPE: 'ENUM',
                      OPTIONS: {
                        TEST: 'Test',
                        REGULAR: 'Live',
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
          console.info('Handler added with ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPaySystemHandlerCheckout)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paysystem.handler.add(
            name='Handler.Rest CHECKOUT',
            code='resthandlercheckout',
            settings={
                "CURRENCY": [
                    "USD",
                ],
                "CLIENT_TYPE": "b2c",
                "CHECKOUT_DATA": {
                    "ACTION_URI": 'http://example.com/payment_checkout.php',
                    "FIELDS": {
                        "serviceKey": {
                            "CODE": 'REST_SERVICE_KEY_CHECKOUT',
                        },
                        "serviceid": {
                            "CODE": 'REST_SERVICE_ID_CHECKOUT',
                        },
                    },
                },
                "CODES": {
                    'REST_SERVICE_ID_CHECKOUT': {
                        "NAME": "Service key",
                        "DESCRIPTION": "Service key",
                        "SORT": "100",
                    },
                    'REST_SERVICE_KEY_CHECKOUT': {
                        "NAME": "Identifier",
                        "DESCRIPTION": "Identifier",
                        "SORT": "300",
                    },
                    'PS_WORK_MODE_CHECKOUT': {
                        "NAME": "Payment system operating mode",
                        "SORT": "1100",
                        "INPUT": {
                            "TYPE": "ENUM",
                            "OPTIONS": {
                                "TEST": "Test",
                                "REGULAR": "Live",
                            },
                        },
                    },
                },
            },
            sort=100,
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
                'sale.paysystem.handler.add',
                [
                    'NAME'     => 'Handler.Rest CHECKOUT',
                    'CODE'     => 'resthandlercheckout',
                    'SORT'     => 100,
                    'SETTINGS' => [
                        'CURRENCY'    => ['USD'],
                        'CLIENT_TYPE' => 'b2c',
                        'CHECKOUT_DATA' => [
                            'ACTION_URI' => 'http://example.com/payment_checkout.php',
                            'FIELDS'     => [
                                'serviceKey' => [
                                    'CODE' => 'REST_SERVICE_KEY_CHECKOUT',
                                ],
                                'serviceid'  => [
                                    'CODE' => 'REST_SERVICE_ID_CHECKOUT'
                                ]
                            ]
                        ],
                        'CODES' => [
                            'REST_SERVICE_ID_CHECKOUT' => [
                                'NAME'        => 'Store Number',
                                'DESCRIPTION' => 'Store Number',
                                'SORT'        => '100'
                            ],
                            'REST_SERVICE_KEY_CHECKOUT' => [
                                'NAME'        => 'Secret Key',
                                'DESCRIPTION' => 'Secret Key',
                                'SORT'        => '300'
                            ],
                            'PS_WORK_MODE_CHECKOUT'     => [
                                'NAME'  => 'Payment System Operating Mode',
                                'SORT'  => '1100',
                                'INPUT' => [
                                    'TYPE'    => 'ENUM',
                                    'OPTIONS' => [
                                        'TEST'    => 'Test',
                                        'REGULAR' => 'Live'
                                    ]
                                ]
                            ]
                        ]
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Handler added with ID ' . $result;
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding payment system handler: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.paysystem.handler.add",
        {
            "NAME": "Handler.Rest CHECKOUT",
            "CODE": "resthandlercheckout",
            "SORT": 100,
            "SETTINGS": {
                "CURRENCY": [
                    "USD"
                ],
                "CLIENT_TYPE": "b2c",
                "CHECKOUT_DATA": {
                    "ACTION_URI": "http://example.com/payment_checkout.php",
                    "FIELDS": {
                        "serviceKey": {
                            "CODE": "REST_SERVICE_KEY_CHECKOUT",
                        },
                        "serviceid": {
                            "CODE": "REST_SERVICE_ID_CHECKOUT"
                        }
                    }
                },
                "CODES": {
                    "REST_SERVICE_ID_CHECKOUT": {
                        "NAME": "Store Number",
                        "DESCRIPTION": "Store Number",
                        "SORT": "100"
                    },
                    "REST_SERVICE_KEY_CHECKOUT": {
                        "NAME": "Secret Key",
                        "DESCRIPTION": "Secret Key",
                        "SORT": "300"
                    },
                    "PS_WORK_MODE_CHECKOUT": {
                        "NAME": "Payment System Operating Mode",
                        "SORT": "1100",
                        "INPUT": {
                            "TYPE": "ENUM",
                            "OPTIONS": {
                                "TEST": "Test",
                                "REGULAR": "Live"
                            }
                        }
                    }
                }
            }
        }
        ,
        function (result) {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.info("Handler added with ID " + result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.paysystem.handler.add',
        [
            'NAME' => 'Handler.Rest CHECKOUT',
            'CODE' => 'resthandlercheckout',
            'SORT' => 100,
            'SETTINGS' => [
                'CURRENCY'    => ['USD'],
                'CLIENT_TYPE' => 'b2c',
                'CHECKOUT_DATA' => [
                    'ACTION_URI' => 'http://example.com/payment_checkout.php',
                    'FIELDS' => [
                        'serviceKey' => [
                            'CODE' => 'REST_SERVICE_KEY_CHECKOUT',
                        ],
                        'serviceid' => [
                            'CODE' => 'REST_SERVICE_ID_CHECKOUT'
                        ]
                    ]
                ],
                'CODES' => [
                    'REST_SERVICE_ID_CHECKOUT' => [
                        'NAME' => 'Store Number',
                        'DESCRIPTION' => 'Store Number',
                        'SORT' => '100'
                    ],
                    'REST_SERVICE_KEY_CHECKOUT' => [
                        'NAME' => 'Secret Key',
                        'DESCRIPTION' => 'Secret Key',
                        'SORT' => '300'
                    ],
                    'PS_WORK_MODE_CHECKOUT' => [
                        'NAME' => 'Payment System Operating Mode',
                        'SORT' => '1100',
                        'INPUT' => [
                            'TYPE' => 'ENUM',
                            'OPTIONS' => [
                                'TEST' => 'Test',
                                'REGULAR' => 'Live'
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
        "NAME": "Handler.Rest CHECKOUT",
        "CODE": "resthandlercheckout",
        "SORT": 100,
        "SETTINGS": {
            "CURRENCY": ["USD"],
            "CLIENT_TYPE": "b2c",
            "CHECKOUT_DATA": {
                "ACTION_URI": "http://example.com/payment_checkout.php",
                "FIELDS": {
                    "serviceKey": {"CODE": "REST_SERVICE_KEY_CHECKOUT"},
                    "serviceid": {"CODE": "REST_SERVICE_ID_CHECKOUT"}
                }
            },
            "CODES": {
                "REST_SERVICE_ID_CHECKOUT": {
                    "NAME": "Store Number",
                    "DESCRIPTION": "Store Number",
                    "SORT": "100"
                },
                "REST_SERVICE_KEY_CHECKOUT": {
                    "NAME": "Secret Key",
                    "DESCRIPTION": "Secret Key",
                    "SORT": "300"
                },
                "PS_WORK_MODE_CHECKOUT": {
                    "NAME": "Payment System Operating Mode",
                    "SORT": "1100",
                    "INPUT": {
                        "TYPE": "ENUM",
                        "OPTIONS": {"TEST": "Test", "REGULAR": "Live"}
                    }
                }
            }
        }
    });
    let result: Value = client.call_json("sale.paysystem.handler.add", &params).await?;
    ```

{% endlist %}

## IFrame Operating Mode {#iframe}

When adding a handler, the `IFRAME_DATA` must be passed in the `SETTINGS` parameter.

A page that will be loaded in an iframe on the seller's site must be located at the address specified in `ACTION_URI`.

When loading the iframe via the [Window.postMessage()](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) method, the values of `FIELDS` from `IFRAME_DATA` will be sent to `ACTION_URI` (each as a separate key at the top level of the array), as well as the following data:

#|
|| **Name**
`type` | **Description** ||
|| **BX_SYSTEM_PARAMS**
[`object`](../data-types.md) | System parameters ||
|| **BX_COMPUTED_STYLE**
[`object`](../data-types.md) | Styles of the parent iframe element obtained via the [window.getComputedStyle()](https://developer.mozilla.org/en-US/docs/Web/API/Window/getComputedStyle) method ||
|#

Data sent in `BX_SYSTEM_PARAMS`:

#|
|| **Name**
`type` | **Description** ||
|| **RETURN_URL**
[`string`](../data-types.md) | Current page ||
|| **PAYSYSTEM_ID**
[`sale_paysystem.ID`](../sale/data-types.md) | Identifier of the payment system ||
|| **PAYMENT_ID**
[`sale_order_payment.id`](../sale/data-types.md) | Identifier of the payment ||
|| **SUM**
[`double`](../data-types.md) | Payment amount ||
|| **CURRENCY**
[`string`](../data-types.md) | Currency ||
|| **EXTERNAL_PAYMENT_ID**
[`string`](../data-types.md) | Identifier of the payment in the payment system, if it is already saved in the payment ||
|#

You can get values in the iframe through the `message` event handler, for example:

```js
document.addEventListener("DOMContentLoaded", function() {
    window.addEventListener("message", function (event) {
        // receiving data from the site (from the payment system)
        var paymentData = event.data;
        // working with BX_SYSTEM_PARAMS
        if (paymentData.BX_SYSTEM_PARAMS)
        {
            // ...
        }
        // using site styles
        if (paymentData.BX_COMPUTED_STYLE)
        {
            document.body.style.background = paymentData.BX_COMPUTED_STYLE.background;
            document.body.style.color = paymentData.BX_COMPUTED_STYLE.color;
        }
    }, false);
});
```

By default, the width of the iframe is 100% of the parent element, and the height is 350px.

The dimensions of the iframe can be changed. To do this, the height and/or width must be sent from the iframe to the seller's site. For example:

```js
document.addEventListener("DOMContentLoaded", function() {
    var size = {
        width: document.body.scrollWidth,
        height: document.body.scrollHeight
    };
    // sending data to the seller's site
    parent.postMessage(size, "*");
});
```
`width` and `height` are reserved variable names, and only they are processed on the seller's site.

### Parameters Passed When Adding a Handler in the IFRAME_DATA Array

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ACTION_URI***
[`string`](../data-types.md) | URL of the page that will be displayed in the iframe. It must be an absolute URL with the `http` or `https` scheme and a host name. Otherwise, the `ACTION_URI parameter is missing` error is returned instead of the iframe ||
|| **FIELDS**
[`object`](../data-types.md) | Description of fields sent to the `iframe`. The format is similar to the `FIELDS` field in the form operating mode (`FORM_DATA`) ||
|#

### Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"NAME":"Handler.Rest IFrame","CODE":"resthandleriframe","SORT":100,"SETTINGS":{"CURRENCY":["USD"],"CLIENT_TYPE":"b2c","IFRAME_DATA":{"ACTION_URI":"http://example.com/payment_iframe.php","FIELDS":{"serviceKey":{"CODE":"REST_SERVICE_KEY_IFRAME"},"serviceid":{"CODE":"REST_SERVICE_ID_IFRAME"}}},"CODES":{"REST_SERVICE_ID_IFRAME":{"NAME":"Store Number","DESCRIPTION":"Store Number","SORT":"100"},"REST_SERVICE_KEY_IFRAME":{"NAME":"Secret Key","DESCRIPTION":"Secret Key","SORT":"300"},"PS_WORK_MODE_IFRAME":{"NAME":"Payment System Operating Mode","SORT":"1100","INPUT":{"TYPE":"ENUM","OPTIONS":{"TEST":"Test","REGULAR":"Live"}}}}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.handler.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"NAME":"Handler.Rest IFrame","CODE":"resthandleriframe","SORT":100,"SETTINGS":{"CURRENCY":["USD"],"CLIENT_TYPE":"b2c","IFRAME_DATA":{"ACTION_URI":"http://example.com/payment_iframe.php","FIELDS":{"serviceKey":{"CODE":"REST_SERVICE_KEY_IFRAME"},"serviceid":{"CODE":"REST_SERVICE_ID_IFRAME"}}},"CODES":{"REST_SERVICE_ID_IFRAME":{"NAME":"Store Number","DESCRIPTION":"Store Number","SORT":"100"},"REST_SERVICE_KEY_IFRAME":{"NAME":"Secret Key","DESCRIPTION":"Secret Key","SORT":"300"},"PS_WORK_MODE_IFRAME":{"NAME":"Payment System Operating Mode","SORT":"1100","INPUT":{"TYPE":"ENUM","OPTIONS":{"TEST":"Test","REGULAR":"Live"}}}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.handler.add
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
        method: 'sale.paysystem.handler.add',
        params: {
          NAME: 'Rest handler IFrame',
          CODE: 'resthandleriframe',
          SORT: 100,
          SETTINGS: {
            CURRENCY: ['USD'],
            CLIENT_TYPE: 'b2c',
            IFRAME_DATA: {
              ACTION_URI: 'http://example.com/payment_iframe.php',
              FIELDS: {
                serviceKey: {
                  CODE: 'REST_SERVICE_KEY_IFRAME',
                },
                serviceid: {
                  CODE: 'REST_SERVICE_ID_IFRAME',
                },
              },
            },
            CODES: {
              REST_SERVICE_ID_IFRAME: {
                NAME: 'Shop ID',
                DESCRIPTION: 'Shop ID',
                SORT: '100',
              },
              REST_SERVICE_KEY_IFRAME: {
                NAME: 'Secret key',
                DESCRIPTION: 'Secret key',
                SORT: '300',
              },
              PS_WORK_MODE_IFRAME: {
                NAME: 'Payment system work mode',
                SORT: '1100',
                INPUT: {
                  TYPE: 'ENUM',
                  OPTIONS: {
                    TEST: 'Test',
                    REGULAR: 'Live',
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
        console.info('Handler added with ID:', result)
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
      async function addPaySystemHandlerIframe() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.handler.add',
            params: {
              NAME: 'Rest handler IFrame',
              CODE: 'resthandleriframe',
              SORT: 100,
              SETTINGS: {
                CURRENCY: ['USD'],
                CLIENT_TYPE: 'b2c',
                IFRAME_DATA: {
                  ACTION_URI: 'http://example.com/payment_iframe.php',
                  FIELDS: {
                    serviceKey: {
                      CODE: 'REST_SERVICE_KEY_IFRAME',
                    },
                    serviceid: {
                      CODE: 'REST_SERVICE_ID_IFRAME',
                    },
                  },
                },
                CODES: {
                  REST_SERVICE_ID_IFRAME: {
                    NAME: 'Shop ID',
                    DESCRIPTION: 'Shop ID',
                    SORT: '100',
                  },
                  REST_SERVICE_KEY_IFRAME: {
                    NAME: 'Secret key',
                    DESCRIPTION: 'Secret key',
                    SORT: '300',
                  },
                  PS_WORK_MODE_IFRAME: {
                    NAME: 'Payment system work mode',
                    SORT: '1100',
                    INPUT: {
                      TYPE: 'ENUM',
                      OPTIONS: {
                        TEST: 'Test',
                        REGULAR: 'Live',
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
          console.info('Handler added with ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPaySystemHandlerIframe)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paysystem.handler.add(
            name='Handler.Rest IFrame',
            code='resthandleriframe',
            settings={
                "CURRENCY": [
                    "USD",
                ],
                "CLIENT_TYPE": "b2c",
                "IFRAME_DATA": {
                    "ACTION_URI": 'http://example.com/payment_iframe.php',
                    "FIELDS": {
                        "serviceKey": {
                            "CODE": 'REST_SERVICE_KEY_IFRAME',
                        },
                        "serviceid": {
                            "CODE": 'REST_SERVICE_ID_IFRAME',
                        },
                    },
                },
                "CODES": {
                    'REST_SERVICE_ID_IFRAME': {
                        "NAME": "Service key",
                        "DESCRIPTION": "Service key",
                        "SORT": "100",
                    },
                    'REST_SERVICE_KEY_IFRAME': {
                        "NAME": "Identifier",
                        "DESCRIPTION": "Identifier",
                        "SORT": "300",
                    },
                    'PS_WORK_MODE_IFRAME': {
                        "NAME": "Payment system operating mode",
                        "SORT": "1100",
                        "INPUT": {
                            "TYPE": "ENUM",
                            "OPTIONS": {
                                "TEST": "Test",
                                "REGULAR": "Live",
                            },
                        },
                    },
                },
            },
            sort=100,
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
                'sale.paysystem.handler.add',
                [
                    'NAME'     => 'Handler.Rest IFrame',
                    'CODE'     => 'resthandleriframe',
                    'SORT'     => 100,
                    'SETTINGS' => [
                        'CURRENCY'    => ['USD'],
                        'CLIENT_TYPE' => 'b2c',
                        'IFRAME_DATA' => [
                            'ACTION_URI' => 'http://example.com/payment_iframe.php',
                            'FIELDS'     => [
                                'serviceKey' => [
                                    'CODE' => 'REST_SERVICE_KEY_IFRAME',
                                ],
                                'serviceid'  => [
                                    'CODE' => 'REST_SERVICE_ID_IFRAME'
                                ]
                            ]
                        ],
                        'CODES'      => [
                            'REST_SERVICE_ID_IFRAME' => [
                                'NAME'        => 'Store Number',
                                'DESCRIPTION' => 'Store Number',
                                'SORT'        => '100'
                            ],
                            'REST_SERVICE_KEY_IFRAME' => [
                                'NAME'        => 'Secret Key',
                                'DESCRIPTION' => 'Secret Key',
                                'SORT'        => '300'
                            ],
                            'PS_WORK_MODE_IFRAME'     => [
                                'NAME'  => 'Payment System Operating Mode',
                                'SORT'  => '1100',
                                'INPUT' => [
                                    'TYPE'    => 'ENUM',
                                    'OPTIONS' => [
                                        'TEST'    => 'Test',
                                        'REGULAR' => 'Live'
                                    ]
                                ]
                            ]
                        ]
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding payment system handler: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.paysystem.handler.add",
        {
            "NAME": "Handler.Rest IFrame",
            "CODE": "resthandleriframe",
            "SORT": 100,
            "SETTINGS": {
                "CURRENCY": [
                    "USD"
                ],
                "CLIENT_TYPE": "b2c",
                "IFRAME_DATA": {
                    "ACTION_URI": "http://example.com/payment_iframe.php",
                    "FIELDS": {
                        "serviceKey": {
                            "CODE": "REST_SERVICE_KEY_IFRAME",
                        },
                        "serviceid": {
                            "CODE": "REST_SERVICE_ID_IFRAME"
                        }
                    }
                },
                "CODES": {
                    "REST_SERVICE_ID_IFRAME": {
                        "NAME": "Store Number",
                        "DESCRIPTION": "Store Number",
                        "SORT": "100"
                    },
                    "REST_SERVICE_KEY_IFRAME": {
                        "NAME": "Secret Key",
                        "DESCRIPTION": "Secret Key",
                        "SORT": "300"
                    },
                    "PS_WORK_MODE_IFRAME": {
                        "NAME": "Payment System Operating Mode",
                        "SORT": "1100",
                        "INPUT": {
                            "TYPE": "ENUM",
                            "OPTIONS": {
                                "TEST": "Test",
                                "REGULAR": "Live"
                            }
                        }
                    }
                }
            }
        }
        ,
        function (result) {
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
        'sale.paysystem.handler.add',
        [
            'NAME' => 'Handler.Rest IFrame',
            'CODE' => 'resthandleriframe',
            'SORT' => 100,
            'SETTINGS' => [
                'CURRENCY' => ['USD'],
                'CLIENT_TYPE' => 'b2c',
                'IFRAME_DATA' => [
                    'ACTION_URI' => 'http://example.com/payment_iframe.php',
                    'FIELDS' => [
                        'serviceKey' => [
                            'CODE' => 'REST_SERVICE_KEY_IFRAME',
                        },
                        'serviceid' => [
                            'CODE' => 'REST_SERVICE_ID_IFRAME'
                        ]
                    ]
                ],
                'CODES' => [
                    'REST_SERVICE_ID_IFRAME' => [
                        'NAME' => 'Store Number',
                        'DESCRIPTION' => 'Store Number',
                        'SORT' => '100'
                    ],
                    'REST_SERVICE_KEY_IFRAME' => [
                        'NAME' => 'Secret Key',
                        'DESCRIPTION' => 'Secret Key',
                        'SORT' => '300'
                    ],
                    'PS_WORK_MODE_IFRAME' => [
                        'NAME' => 'Payment System Operating Mode',
                        'SORT' => '1100',
                        'INPUT' => [
                            'TYPE' => 'ENUM',
                            'OPTIONS' => [
                                'TEST' => 'Test',
                                'REGULAR' => 'Live'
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
        "NAME": "Handler.Rest IFrame",
        "CODE": "resthandleriframe",
        "SORT": 100,
        "SETTINGS": {
            "CURRENCY": ["USD"],
            "CLIENT_TYPE": "b2c",
            "IFRAME_DATA": {
                "ACTION_URI": "http://example.com/payment_iframe.php",
                "FIELDS": {
                    "serviceKey": {"CODE": "REST_SERVICE_KEY_IFRAME"},
                    "serviceid": {"CODE": "REST_SERVICE_ID_IFRAME"}
                }
            },
            "CODES": {
                "REST_SERVICE_ID_IFRAME": {
                    "NAME": "Store Number",
                    "DESCRIPTION": "Store Number",
                    "SORT": "100"
                },
                "REST_SERVICE_KEY_IFRAME": {
                    "NAME": "Secret Key",
                    "DESCRIPTION": "Secret Key",
                    "SORT": "300"
                },
                "PS_WORK_MODE_IFRAME": {
                    "NAME": "Payment System Operating Mode",
                    "SORT": "1100",
                    "INPUT": {
                        "TYPE": "ENUM",
                        "OPTIONS": {"TEST": "Test", "REGULAR": "Live"}
                    }
                }
            }
        }
    });
    let result: Value = client.call_json("sale.paysystem.handler.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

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
[`sale_paysystem_handler.ID`](../sale/data-types.md#sale_paysystem_handler) | Identifier of the created handler. Pass it in `ID` of the [sale.paysystem.handler.update](./sale-pay-system-handler-update.md) and [sale.paysystem.handler.delete](./sale-pay-system-handler-delete.md) methods. It is returned as a number, and in the [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) response — as a string ||
|| **time**
[`time`](../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_HANDLER_ALREADY_EXIST",
    "error_description": "Handler already exists!"
}
```

{% include notitle [Error Handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user does not have CRM administrator permissions ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter NAME is not defined | The `NAME` parameter is not passed ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter CODE is not defined | The `CODE` parameter is not passed ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter CODE contains invalid characters | An empty string or invalid characters are passed in `CODE` ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter SETTINGS is not defined | The `SETTINGS` parameter is not passed ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter SETTINGS[CODES] is not defined | `SETTINGS` has no `CODES` key ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter SETTINGS[FORM_DATA] or SETTINGS[CHECKOUT_DATA] or SETTINGS[IFRAME_DATA] is not defined | None of the operating modes is passed in `SETTINGS` ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter SETTINGS[FORM_DATA][ACTION_URI] is not defined | `ACTION_URI` is not passed in `FORM_DATA` ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter SETTINGS[IFRAME_DATA][ACTION_URI] is not defined | `ACTION_URI` is not passed in `IFRAME_DATA` or `CHECKOUT_DATA`. For `CHECKOUT_DATA`, the method returns the same text with `IFRAME_DATA` ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter value SETTINGS[CLIENT_TYPE] is invalid | A value other than `b2c` and `b2b` is passed in `CLIENT_TYPE` ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter SETTINGS[FORM_DATA][FIELDS] is invalid | `FIELDS` is not passed as an object. For `CHECKOUT_DATA` and `IFRAME_DATA`, the error text contains the corresponding key ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter SETTINGS[FORM_DATA][FIELDS] contains invalid field | A field description in `FIELDS` is not an object, has no `CODE` key, or `CODE` is an empty string. For `CHECKOUT_DATA` and `IFRAME_DATA`, the error text contains the corresponding key ||
|| `400` | `ERROR_HANDLER_ALREADY_EXIST` | Handler already exists! | A handler with the code from `CODE` already exists ||
|| `400` | `ERROR_HANDLER_ADD` | The length of "NAME" should be at least 1 characters. | An empty string is passed in `NAME` ||
|| `400` | `ERROR_HANDLER_ADD` | The length of "CODE" should not exceed 50 characters. | `CODE` is longer than 50 characters ||
|#

{% include [System Errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-pay-system-handler-update.md)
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
