# Update a Numerator v 3.0 crm.document.template.numerator.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a CRM administrator with permission to modify document generator templates

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.document.template.numerator.update` method updates the name, number template, and settings of a document template numerator.

The method changes only the passed fields. In `settings`, it is enough to pass the section fields you want to change; the rest are retained. A `null` value for a section field restores the default setting.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Numerator ID.

Numerator IDs can be retrieved with the [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md) method ||
|| **fields***
[`object`](../../../data-types.md) | Fields to change: `name`, `template`, `settings`. At least one field is required. The fields are described in the [Numerator Fields](./crm-document-template-numerator-get-rest-v3.md#item) section of the [crm.document.template.numerator.get](./crm-document-template-numerator-get-rest-v3.md) method ||
|#

You can pass a `settings` section only if the template contains its placeholder: `sequence` for `{NUMBER}`, `prefix` for `{PREFIX}`, `random` for `{RANDOM}`. To add a prefix, pass a new template with the `{PREFIX}` placeholder and the `prefix` section in a single request.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.document.template.numerator.update`

{% endnote %}

The examples change the number template of numerator `1107` to `{PREFIX}-{NUMBER}/{YEAR}` and set the prefix `BER`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1107,"fields":{"template":"{PREFIX}-{NUMBER}/{YEAR}","settings":{"prefix":{"prefix":"BER"}}}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.document.template.numerator.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1107,"fields":{"template":"{PREFIX}-{NUMBER}/{YEAR}","settings":{"prefix":{"prefix":"BER"}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.document.template.numerator.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type NumeratorUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<NumeratorUpdateResult>({
        method: 'crm.document.template.numerator.update',
        params: {
          id: 1107,
          fields: {
            template: '{PREFIX}-{NUMBER}/{YEAR}',
            settings: {
              prefix: {
                prefix: 'BER',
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
        console.info('Numerator updated:', result.result)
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
      async function updateNumerator() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.document.template.numerator.update',
            params: {
              id: 1107,
              fields: {
                template: '{PREFIX}-{NUMBER}/{YEAR}',
                settings: {
                  prefix: {
                    prefix: 'BER',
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
          console.info('Numerator updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateNumerator)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.document.template.numerator.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 1107,
                "fields": {
                    "template": "{PREFIX}-{NUMBER}/{YEAR}",
                    "settings": {
                        "prefix": {
                            "prefix": "BER",
                        },
                    },
                },
            },
            prefer_version=3,
        )
        print(response["result"]["result"])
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
                'crm.document.template.numerator.update',
                [
                    'id' => 1107,
                    'fields' => [
                        'template' => '{PREFIX}-{NUMBER}/{YEAR}',
                        'settings' => [
                            'prefix' => [
                                'prefix' => 'BER',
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
        'crm.document.template.numerator.update',
        {
            id: 1107,
            fields: {
                template: '{PREFIX}-{NUMBER}/{YEAR}',
                settings: {
                    prefix: {
                        prefix: 'BER',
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
        'crm.document.template.numerator.update',
        [
            'id' => 1107,
            'fields' => [
                'template' => '{PREFIX}-{NUMBER}/{YEAR}',
                'settings' => [
                    'prefix' => [
                        'prefix' => 'BER',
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
    res, err := client.Core().Call(ctx, "crm.document.template.numerator.update", b24.Params{
    	"id": 1107,
    	"fields": b24.Params{
    		"template": "{PREFIX}-{NUMBER}/{YEAR}",
    		"settings": b24.Params{
    			"prefix": b24.Params{
    				"prefix": "BER",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.document.template.numerator.update: %w", err)
    }

    var result struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 1107,
        "fields": {
            "template": "{PREFIX}-{NUMBER}/{YEAR}",
            "settings": {"prefix": {"prefix": "BER"}}
        }
    });
    let result: Value = client.call_json("crm.document.template.numerator.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1797332376.868177,
        "finish": 1797332376.905028,
        "duration": 0.03685116767883301,
        "processing": 0.013941049575805664,
        "date_start": "2026-12-15T13:59:36+03:00",
        "date_finish": "2026-12-15T13:59:36+03:00",
        "operating_reset_at": 1797332940,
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
|| **result.result**
[`boolean`](../../../data-types.md) | `true` if the numerator is updated ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

The new values are returned by the [crm.document.template.numerator.get](./crm-document-template-numerator-get-rest-v3.md) method.

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Error validating request object.",
                "field": "fields"
            }
        ]
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Numerator Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `99999999` was not found | Check `id`. Numerator IDs are returned by the [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md) method ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the numerator `id` ||
|| `fields` | Error validating request object | Pass at least one field. Make sure that the template contains the placeholders of the passed `settings` sections, the template and the name are not empty, `step` is not `0`, and the `padString` padding character is set if `length` is greater than `0` ||
|#

#### Object Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `settings.sequence.timezone` | Field value is not one of the possible values | Pass the time zone in the `Europe/Berlin` format ||
|| `name` | String must not be longer than 255 characters | Shorten the name to 255 characters ||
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
|| `-` | Access denied | Execute the method on behalf of a CRM administrator with permission to modify document generator templates ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.document.template.numerator.Update` was not found | Write the method name in lowercase: `crm.document.template.numerator.update` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-document-template-numerator-get-rest-v3.md)
- [{#T}](./crm-document-template-numerator-add-rest-v3.md)
- [{#T}](./crm-document-template-numerator-delete-rest-v3.md)
