# Update The crm.documentgenerator.numerator.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "modify" access permission for document generator templates

The method `crm.documentgenerator.numerator.update` updates an existing numerator.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | The identifier of the numerator ||
|| **fields***
[`object`](../../../data-types.md) | Object with fields to update in the format:

```json
{
    "field_1": "value_1",
    "field_2": "value_2",
    "...": "..."
}
```

where:
- `field_n` — field name
- `value_n` — field value

The list of fields is [below](#parameter-fields) ||
|#

### Parameter fields {#parameter-fields}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../../data-types.md) | The name of the numerator ||
|| **template**
[`string`](../../../data-types.md) | The number template, for example `{NUMBER}` ||
|| **settings**
[`object`](../../../data-types.md) | Generator settings. Description of parameters is [below](#parameter-settings) ||
|#

### Parameter Settings {#parameter-settings}

#|
|| **Name**
`type` | **Description** ||
|| **Bitrix_Main_Numerator_Generator_SequentNumberGenerator**
[`object`](../../../data-types.md) | Settings for sequential numbering. Parameter descriptions are [below](#parameter-sequent-settings) ||
|#

#### Parameters of Bitrix_Main_Numerator_Generator_SequentNumberGenerator {#parameter-sequent-settings}

#|
|| **Name**
`type` | **Description** ||
|| **start**
[`integer`](../../../data-types.md) | The initial value of the counter. Default is `1` ||
|| **step**
[`integer`](../../../data-types.md) | The increment step of the counter. Default is `1` ||
|| **length**
[`integer`](../../../data-types.md) | The minimum length of the number. Default is `0` ||
|| **padString**
[`string`](../../../data-types.md) | The left padding character when `length > 0`. Default is `'0'` ||
|| **periodicBy**
[`string`](../../../data-types.md) | The reset period for the counter:
- `''` — no reset
- `day` — daily
- `month` — monthly
- `year` — yearly ||
|| **timezone**
[`string`](../../../data-types.md) | Timezone identifier for periodic reset, for example `Europe/Berlin` ||
|| **isDirectNumeration**
[`boolean`](../../../data-types.md) | Indicator of direct numbering. Default is `false` ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

Example of updating a numerator:
- new template — `INV-{NUMBER}`
- start of the sequence — `100`
- step — `1`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":45,"fields":{"name":"REST Enumerator (updated)","template":"INV-{NUMBER}","settings":{"Bitrix_Main_Numerator_Generator_SequentNumberGenerator":{"start":100,"step":1,"length":6,"padString":"0","periodicBy":"","timezone":"","isDirectNumeration":false}}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.documentgenerator.numerator.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":45,"fields":{"name":"REST Enumerator (updated)","template":"INV-{NUMBER}","settings":{"Bitrix_Main_Numerator_Generator_SequentNumberGenerator":{"start":100,"step":1,"length":6,"padString":"0","periodicBy":"","timezone":"","isDirectNumeration":false}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.documentgenerator.numerator.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NumeratorUpdateResult = {
      id: string
      name: string
      template: string
      code: string | null
      settings: {
        Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
          start: number
          step: number
          length: number
          padString: string
          periodicBy: string | null
          timezone: string | null
          isDirectNumeration: boolean
        }
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<NumeratorUpdateResult>({
        method: 'crm.documentgenerator.numerator.update',
        params: {
          id: 45,
          fields: {
            name: 'Numerator from REST (updated)',
            template: 'INV-{NUMBER}',
            settings: {
              Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
                start: 100,
                step: 1,
                length: 6,
                padString: '0',
                periodicBy: '',
                timezone: '',
                isDirectNumeration: false,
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
        console.info(result.id, result.name, result.template)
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
      async function updateNumerator() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.documentgenerator.numerator.update',
            params: {
              id: 45,
              fields: {
                name: 'Numerator from REST (updated)',
                template: 'INV-{NUMBER}',
                settings: {
                  Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
                    start: 100,
                    step: 1,
                    length: 6,
                    padString: '0',
                    periodicBy: '',
                    timezone: '',
                    isDirectNumeration: false,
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
          console.info(result.id, result.name, result.template)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateNumerator)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.documentgenerator.numerator.update(
            bitrix_id=45,
            fields={
                "name": "REST Enumerator (updated)",
                "template": "INV-{NUMBER}",
                "settings": {
                    "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
                        "start": 100,
                        "step": 1,
                        "length": 6,
                        "padString": "0",
                        "periodicBy": "",
                        "timezone": "",
                        "isDirectNumeration": False,
                    },
                },
            },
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
                'crm.documentgenerator.numerator.update',
                [
                    'id' => 45,
                    'fields' => [
                        'name' => 'REST Enumerator (updated)',
                        'template' => 'INV-{NUMBER}',
                        'settings' => [
                            'Bitrix_Main_Numerator_Generator_SequentNumberGenerator' => [
                                'start' => 100,
                                'step' => 1,
                                'length' => 6,
                                'padString' => '0',
                                'periodicBy' => '',
                                'timezone' => '',
                                'isDirectNumeration' => false,
                            ],
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo '<pre>';
        print_r($result);
        echo '</pre>';

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating numerator: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.documentgenerator.numerator.update',
        {
            id: 45,
            fields: {
                name: 'REST Enumerator (updated)',
                template: 'INV-{NUMBER}',
                settings: {
                    Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
                        start: 100,
                        step: 1,
                        length: 6,
                        padString: '0',
                        periodicBy: '',
                        timezone: '',
                        isDirectNumeration: false,
                    },
                },
            },
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.documentgenerator.numerator.update',
        [
            'id' => 45,
            'fields' => [
                'name' => 'REST Enumerator (updated)',
                'template' => 'INV-{NUMBER}',
                'settings' => [
                    'Bitrix_Main_Numerator_Generator_SequentNumberGenerator' => [
                        'start' => 100,
                        'step' => 1,
                        'length' => 6,
                        'padString' => '0',
                        'periodicBy' => '',
                        'timezone' => '',
                        'isDirectNumeration' => false,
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
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.documentgenerator.numerator.update", b24.Params{
    	"id": 45,
    	"fields": b24.Params{
    		"name":     "REST Enumerator (updated)",
    		"template": "INV-{NUMBER}",
    		"settings": b24.Params{
    			"Bitrix_Main_Numerator_Generator_SequentNumberGenerator": b24.Params{
    				"start":              100,
    				"step":               1,
    				"length":             6,
    				"padString":          "0",
    				"periodicBy":         "",
    				"timezone":           "",
    				"isDirectNumeration": false,
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.documentgenerator.numerator.update: %w", err)
    }

    var item struct {
    	Name     string `json:"name"`
    	Template string `json:"template"`
    	ID       b24.ID `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Name, item.Template)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 45,
        "fields": {
            "name": "REST Enumerator (updated)",
            "template": "INV-{NUMBER}",
            "settings": {
                "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
                    "start": 100,
                    "step": 1,
                    "length": 6,
                    "padString": "0",
                    "periodicBy": "",
                    "timezone": "",
                    "isDirectNumeration": false
                }
            }
        }
    });
    let result: Value = client.call_json("crm.documentgenerator.numerator.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "name": "REST Enumerator (updated)",
        "template": "INV-{NUMBER}",
        "id": "45",
        "code": null,
        "settings": {
            "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
                "start": 100,
                "step": 1,
                "length": 0,
                "padString": "0",
                "periodicBy": null,
                "timezone": null,
                "isDirectNumeration": false
            }
        }
    },
    "time": {
        "start": 1773743992,
        "finish": 1773743992.664487,
        "duration": 0.6644868850708008,
        "processing": 0,
        "date_start": "2026-03-17T13:39:52+03:00",
        "date_finish": "2026-03-17T13:39:52+03:00",
        "operating_reset_at": 1773744592,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root element of the response. Contains numerator data directly in the format [`result`](#result), without additional wrapping `numerator` — unlike the methods [crm.documentgenerator.numerator.add](./crm-document-generator-numerator-add.md) and [crm.documentgenerator.numerator.get](./crm-document-generator-numerator-get.md) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Result Type {#result}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../../data-types.md) | The identifier of the numerator ||
|| **name**
[`string`](../../../data-types.md) | The name of the numerator ||
|| **template**
[`string`](../../../data-types.md) | The number template ||
|| **code**
[`string`](../../../data-types.md) \| [`null`](../../../data-types.md) | The symbolic code of the numberer. Returns `null` if the code is not specified ||
|| **settings**
[`object`](../../../data-types.md) | Saved settings for sequential numbering of type [`settings`](#settings) ||
|#

#### Settings Type {#settings}

#|
|| **Name**
`type` | **Description** ||
|| **Bitrix_Main_Numerator_Generator_SequentNumberGenerator**
[`object`](../../../data-types.md) | Sequential number generator settings [(detailed description)](#sequent-number-generator) ||
|#

#### Bitrix_Main_Numerator_Generator_SequentNumberGenerator Type {#sequent-number-generator}

#|
|| **Name**
`type` | **Description** ||
|| **start**
[`integer`](../../../data-types.md) | The initial value of the counter ||
|| **step**
[`integer`](../../../data-types.md) | The increment step of the counter ||
|| **length**
[`integer`](../../../data-types.md) | The minimum length of the number ||
|| **padString**
[`string`](../../../data-types.md) | The left padding character ||
|| **periodicBy**
[`string`](../../../data-types.md) \| [`null`](../../../data-types.md) | The counter reset period: `day`, `month`, `year`, or `null` if reset is disabled ||
|| **timezone**
[`string`](../../../data-types.md) \| [`null`](../../../data-types.md) | The timezone identifier for periodic reset. Returns `null` if the timezone is not specified ||
|| **isDirectNumeration**
[`boolean`](../../../data-types.md) | Indicator of direct numbering ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "100",
    "error_description": "Could not construct parameter {numerator}"
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `100` | `Could not find value for parameter {fields}` | Required parameter `fields` not provided ||
|| `100` | `Bitrix\Main\Numerator\Numerator constructor must be is public` | Internal error while creating the numerator object ||
|| `100` | Invalid value {...} to match with parameter {fields}. Should be value of type array. | The `fields` parameter was not passed as an array/object ||
|| `100` | `Could not construct parameter {numerator}` | Numerator with the specified `id` not found ||
|| Empty value | `You do not have permissions to modify templates` | Insufficient permissions to modify document generator templates ||
|| Empty value | `Module documentgenerator is not installed` | The `documentgenerator` module is not available ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-document-generator-numerator-add.md)
- [{#T}](./crm-document-generator-numerator-get.md)
- [{#T}](./crm-document-generator-numerator-list.md)
- [{#T}](./crm-document-generator-numerator-delete.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-generate-documents.md)

