# Create a Numerator v 3.0 crm.document.template.numerator.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify document generator templates

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.document.template.numerator.add` method creates a document template numerator and returns its ID. Pass the ID as `numeratorId` to a document template so that documents are numbered by this numerator.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | Fields of the new numerator. [Parameter description](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../data-types.md) | Numerator name, up to 255 characters ||
|| **template***
[`string`](../../../data-types.md) | Number template with placeholders, for example, `C-{NUMBER}`, up to 255 characters. The `{NUMBER}`, `{PREFIX}`, `{RANDOM}`, `{DAY}`, `{MONTH}`, and `{YEAR}` placeholders are described in the [overview of methods](./index.md) ||
|| **settings**
[`object`](../../../data-types.md) | Template placeholder settings: the `sequence`, `prefix`, and `random` sections. Pass only the sections for placeholders that are in `template`. If a section is not passed, the default settings apply. [Object description](./crm-document-template-numerator-get-rest-v3.md#settings) ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.document.template.numerator.add`

{% endnote %}

The examples create the "Contract number" numerator with the `C-{NUMBER}` template: the counter starts at `100`, the number is padded with zeros to five digits and resets every year.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Contract number","template":"C-{NUMBER}","settings":{"sequence":{"start":100,"step":1,"length":5,"padString":"0","periodicBy":"year"}}}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.document.template.numerator.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Contract number","template":"C-{NUMBER}","settings":{"sequence":{"start":100,"step":1,"length":5,"padString":"0","periodicBy":"year"}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.document.template.numerator.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type NumeratorAddResult = {
      id: number
    }

    try {
      const response = await $b24.actions.v3.call.make<NumeratorAddResult>({
        method: 'crm.document.template.numerator.add',
        params: {
          fields: {
            name: 'Contract number',
            template: 'C-{NUMBER}',
            settings: {
              sequence: {
                start: 100,
                step: 1,
                length: 5,
                padString: '0',
                periodicBy: 'year',
              },
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Numerator created:', result.id)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function addNumerator() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.document.template.numerator.add',
            params: {
              fields: {
                name: 'Contract number',
                template: 'C-{NUMBER}',
                settings: {
                  sequence: {
                    start: 100,
                    step: 1,
                    length: 5,
                    padString: '0',
                    periodicBy: 'year',
                  },
                },
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Numerator created:', result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addNumerator)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.document.template.numerator.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "name": "Contract number",
                    "template": "C-{NUMBER}",
                    "settings": {
                        "sequence": {
                            "start": 100,
                            "step": 1,
                            "length": 5,
                            "padString": "0",
                            "periodicBy": "year",
                        },
                    },
                },
            },
            prefer_version=3,
        )
        print(response["result"]["id"])
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.document.template.numerator.add',
                [
                    'fields' => [
                        'name' => 'Contract number',
                        'template' => 'C-{NUMBER}',
                        'settings' => [
                            'sequence' => [
                                'start' => 100,
                                'step' => 1,
                                'length' => 5,
                                'padString' => '0',
                                'periodicBy' => 'year',
                            ],
                        ],
                    ],
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```js
    BX24.callMethod(
        'crm.document.template.numerator.add',
        {
            fields: {
                name: 'Contract number',
                template: 'C-{NUMBER}',
                settings: {
                    sequence: {
                        start: 100,
                        step: 1,
                        length: 5,
                        padString: '0',
                        periodicBy: 'year',
                    },
                },
            },
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.document.template.numerator.add',
        [
            'fields' => [
                'name' => 'Contract number',
                'template' => 'C-{NUMBER}',
                'settings' => [
                    'sequence' => [
                        'start' => 100,
                        'step' => 1,
                        'length' => 5,
                        'padString' => '0',
                        'periodicBy' => 'year',
                    ],
                ],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.document.template.numerator.add", b24.Params{
    	"fields": b24.Params{
    		"name":     "Contract number",
    		"template": "C-{NUMBER}",
    		"settings": b24.Params{
    			"sequence": b24.Params{
    				"start":      100,
    				"step":       1,
    				"length":     5,
    				"padString":  "0",
    				"periodicBy": "year",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.document.template.numerator.add: %w", err)
    }

    var result struct {
    	ID int `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.ID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "name": "Contract number",
            "template": "C-{NUMBER}",
            "settings": {
                "sequence": {
                    "start": 100,
                    "step": 1,
                    "length": 5,
                    "padString": "0",
                    "periodicBy": "year"
                }
            }
        }
    });
    let result: Value = client.call_json("crm.document.template.numerator.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "id": 1107
    },
    "time": {
        "start": 1797332314.016382,
        "finish": 1797332314.057374,
        "duration": 0.040992021560668945,
        "processing": 0.02757883071899414,
        "date_start": "2026-12-15T13:58:34+03:00",
        "date_finish": "2026-12-15T13:58:34+03:00",
        "operating_reset_at": 1797332880,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Response data object ||
|| **result.id**
[`integer`](../../../data-types.md) | ID of the created numerator ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION",
        "message": "Error validating object.",
        "validation": [
            {
                "message": "Required field \"template\" is empty.",
                "field": "template"
            }
        ]
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `fields` | Required field `fields` is missing | Pass the numerator fields in `fields` ||
|| `settings.sequence.periodicBy` | This request requires data type `NumeratorPeriod` in field `settings.sequence.periodicBy` | Pass `none`, `day`, `month`, or `year` ||
|| `fields` | Error validating request object | Check the `settings` sections: each one must match a placeholder in `template`. Check the values: the `step` must not be `0`, and a `length` greater than `0` requires the `padString` padding character ||
|#

#### Object Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `name` | Required field "name" is empty | Pass the numerator name ||
|| `template` | Required field "template" is empty | Pass a number template, for example, `{NUMBER}` ||
|| `name` | String must not be longer than 255 characters | Shorten the name to 255 characters ||
|| `settings.sequence.length` | Field value must not exceed 255 | Pass a number length from `0` to `255` ||
|| `settings.random.length` | Field value must be 1 or greater | Pass a random part length from `1` to `255` ||
|| `settings.sequence.timezone` | Field value is not one of the possible values | Pass a time zone in the `Europe/Berlin` format ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `NumeratorDto` | Pass only `name`, `template`, and `settings` in `fields` ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Call the method as a user with permission to modify document generator templates ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.document.template.numerator.Add` was not found | Write the method name in lowercase: `crm.document.template.numerator.add` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-document-template-numerator-get-rest-v3.md)
- [{#T}](./crm-document-template-numerator-update-rest-v3.md)
- [{#T}](../../document-generator/templates/crm-document-generator-template-add.md)
