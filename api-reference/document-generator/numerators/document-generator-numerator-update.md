# Update the documentgenerator.numerator.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify document generator templates

The method `documentgenerator.numerator.update` updates the numerator by its identifier.

{% note warning "" %}

You can only update a numberer created using the `documentgenerator.numerator.add` method.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the numerator.

You can obtain the identifier after [creating a numerator](./document-generator-numerator-add.md) or by using the [method to get the list of numerators](./document-generator-numerator-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Set of fields to update [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | New name of the numerator ||
|| **template**
[`string`](../../data-types.md) | New number template with the placeholder `{NUMBER}`.

`{NUMBER}` should be specified in curly braces; when generating a document, the placeholder is replaced with the next counter value according to the `settings`.

Template examples:
- `{NUMBER}` → `1000`
- `INV-{NUMBER}` → `INV-1000`
- `DG/{NUMBER}/2026` → `DG/1000/2026` ||
|| **settings**
[`object`](../../data-types.md) | Updated generator settings [(detailed description)](#fields-settings) ||
|#

#### Parameter settings {#fields-settings}

#|
|| **Name**
`type` | **Description** ||
|| **Bitrix_Main_Numerator_Generator_SequentNumberGenerator**
[`object`](../../data-types.md) | Settings for sequential numbering [(detailed description)](#fields-settings-sequent) ||
|#

#### Parameters Bitrix_Main_Numerator_Generator_SequentNumberGenerator {#fields-settings-sequent}

#|
|| **Name**
`type` | **Description** ||
|| **start**
[`integer`](../../data-types.md) | Initial counter value. Default is `1` ||
|| **step**
[`integer`](../../data-types.md) | Counter increment step. Default is `1` ||
|| **length**
[`integer`](../../data-types.md) | Minimum length of the number. Default is `0` ||
|| **padString**
[`string`](../../data-types.md) | Padding character on the left when `length > 0`. Default is `0` ||
|| **periodicBy**
[`string`](../../data-types.md) | Counter reset period:
- `''` — no reset
- `day` — daily
- `month` — monthly
- `year` — yearly

By default, periodic reset is disabled ||
|| **timezone**
[`string`](../../data-types.md) | Timezone identifier for periodic reset, e.g., `Europe/Berlin` ||
|| **isDirectNumeration**
[`boolean`](../../data-types.md) | Direct numbering flag.

Possible values:
- `false` — disabled
- `true` — enabled

Default is `false` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

Example of updating a numerator:
- identifier — `55`
- new name — `REST Invoice Numerator Updated`
- new template — `INV-UPD-{NUMBER}`
- starting value — `2000`
- step — `10`
- minimum length of the number — `8`
- padding character — `0`
- reset number — yearly `year`
- timezone — `Europe/Berlin`
- direct numbering — `0`

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "id": 55,
      "fields": {
        "name": "REST Invoice Numerator Updated",
        "template": "INV-UPD-{NUMBER}",
        "settings": {
          "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
            "start": 2000,
            "step": 10,
            "length": 8,
            "padString": "0",
            "periodicBy": "year",
            "timezone": "Europe/Berlin",
            "isDirectNumeration": false
          }
        }
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.numerator.update
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "id": 55,
      "fields": {
        "name": "REST Invoice Numerator Updated",
        "template": "INV-UPD-{NUMBER}",
        "settings": {
          "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
            "start": 2000,
            "step": 10,
            "length": 8,
            "padString": "0",
            "periodicBy": "year",
            "timezone": "Europe/Berlin",
            "isDirectNumeration": false
          }
        }
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/documentgenerator.numerator.update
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
        method: 'documentgenerator.numerator.update',
        params: {
          id: 55,
          fields: {
            name: 'REST Invoice Numerator Updated',
            template: 'INV-UPD-{NUMBER}',
            settings: {
              Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
                start: 2000,
                step: 10,
                length: 8,
                padString: '0',
                periodicBy: 'year',
                timezone: 'Europe/Berlin',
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
            method: 'documentgenerator.numerator.update',
            params: {
              id: 55,
              fields: {
                name: 'REST Invoice Numerator Updated',
                template: 'INV-UPD-{NUMBER}',
                settings: {
                  Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
                    start: 2000,
                    step: 10,
                    length: 8,
                    padString: '0',
                    periodicBy: 'year',
                    timezone: 'Europe/Berlin',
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
      bitrix_response = client.documentgenerator.numerator.update(
          bitrix_id=55,
          fields={
              "name": "REST Invoice Numerator Updated",
              "template": "INV-UPD-{NUMBER}",
              "settings": {
                  "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
                      "start": 2000,
                      "step": 10,
                      "length": 8,
                      "padString": "0",
                      "periodicBy": "",
                      "timezone": "Europe/Berlin",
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
      $response = $b24Service->core->call(
          'documentgenerator.numerator.update',
          [
              'id' => 55,
              'fields' => [
                  'name' => 'REST Invoice Numerator Updated',
                  'template' => 'INV-UPD-{NUMBER}',
                  'settings' => [
                      'Bitrix_Main_Numerator_Generator_SequentNumberGenerator' => [
                          'start' => 2000,
                          'step' => 10,
                          'length' => 8,
                          'padString' => '0',
                          'periodicBy' => 'year',
                          'timezone' => 'Europe/Berlin',
                          'isDirectNumeration' => false,
                      ],
                  ],
              ],
          ]
      );

      $result = $response->getResponseData()->getResult();
      print_r($result);
  } catch (Throwable $e) {
      echo $e->getMessage();
  }
  ```

- BX24.js

  ```js
  BX24.callMethod(
      'documentgenerator.numerator.update',
      {
          id: 55,
          fields: {
              name: 'REST Invoice Numerator Updated',
              template: 'INV-UPD-{NUMBER}',
              settings: {
                  Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
                      start: 2000,
                      step: 10,
                      length: 8,
                      padString: '0',
                      periodicBy: 'year',
                      timezone: 'Europe/Berlin',
                      isDirectNumeration: false
                  }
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
              console.log(result.data());
          }
      }
  );
  ```

- PHP CRest

  ```php
  require_once('crest.php');

  $result = CRest::call(
      'documentgenerator.numerator.update',
      [
          'id' => 55,
          'fields' => [
              'name' => 'REST Invoice Numerator Updated',
              'template' => 'INV-UPD-{NUMBER}',
              'settings' => [
                  'Bitrix_Main_Numerator_Generator_SequentNumberGenerator' => [
                      'start' => 2000,
                      'step' => 10,
                      'length' => 8,
                      'padString' => '0',
                      'periodicBy' => 'year',
                      'timezone' => 'Europe/Berlin',
                      'isDirectNumeration' => false,
                  ],
              ],
          ],
      ]
  );

  print_r($result);
  ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "documentgenerator.numerator.update", b24.Params{
    	"id": 55,
    	"fields": b24.Params{
    		"name":     "REST Invoice Numerator Updated",
    		"template": "INV-UPD-{NUMBER}",
    		"settings": b24.Params{
    			"Bitrix_Main_Numerator_Generator_SequentNumberGenerator": b24.Params{
    				"start":              2000,
    				"step":               10,
    				"length":             8,
    				"padString":          "0",
    				"periodicBy":         "year",
    				"timezone":           "Europe/Berlin",
                    "isDirectNumeration": false,
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("documentgenerator.numerator.update: %w", err)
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
        "id": 55,
        "fields": {
            "name": "REST Invoice Numerator Updated",
            "template": "INV-UPD-{NUMBER}",
            "settings": {
                "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
                    "start": 2000,
                    "step": 10,
                    "length": 8,
                    "padString": "0",
                    "periodicBy": "year",
                    "timezone": "Europe/Berlin",
                    "isDirectNumeration": false
                }
            }
        }
    });
    let result: Value = client.call_json("documentgenerator.numerator.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "name": "REST Invoice Numerator Updated",
        "template": "INV-UPD-{NUMBER}",
        "id": "55",
        "code": null,
        "settings": {
            "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
                "start": 2000,
                "step": 10,
                "length": 8,
                "padString": "0",
                "periodicBy": "year",
                "timezone": "Europe/Berlin",
                "isDirectNumeration": false
            }
        }
    },
    "time": {
        "start": 1774362882,
        "finish": 1774362882.472678,
        "duration": 0.47267794609069824,
        "processing": 0,
        "date_start": "2026-03-24T17:34:42+01:00",
        "date_finish": "2026-03-24T17:34:42+01:00",
        "operating_reset_at": 1774363482,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../data-types.md) | Identifier of the numerator ||
|| **name**
[`string`](../../data-types.md) | Name of the numerator ||
|| **template**
[`string`](../../data-types.md) | Number template ||
|| **code**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Symbolic code of the numberer. Returns `null` for a numberer created by the `documentgenerator.numerator.add` method ||
|| **settings**
[`object`](../../data-types.md) | Settings of the numerator generators [(detailed description)](#result-settings) ||
|#

#### Object settings {#result-settings}

#|
|| **Name**
`type` | **Description** ||
|| **Bitrix_Main_Numerator_Generator_SequentNumberGenerator**
[`object`](../../data-types.md) | Settings for sequential numbering [(detailed description)](#result-settings-sequent) ||
|#

#### Object Bitrix_Main_Numerator_Generator_SequentNumberGenerator {#result-settings-sequent}

#|
|| **Name**
`type` | **Description** ||
|| **start**
[`integer`](../../data-types.md) | Initial counter value ||
|| **step**
[`integer`](../../data-types.md) | Counter increment step ||
|| **length**
[`integer`](../../data-types.md) | Minimum length of the number ||
|| **padString**
[`string`](../../data-types.md) | Padding character on the left when `length > 0` ||
|| **periodicBy**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Counter reset period. Returns `null` if periodic reset is disabled ||
|| **timezone**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Timezone identifier for periodic reset. Returns `null` if the timezone is not specified ||
|| **isDirectNumeration**
[`boolean`](../../data-types.md) | Direct numbering flag ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "DOCGEN_ACCESS_ERROR",
    "error_description": "Access denied"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {id} | Required parameter `id` not provided ||
|| `400` | `100` | Could not construct parameter {numerator} | Non-existent or incorrect numerator identifier provided ||
|| `400` | `100` | Could not find value for parameter {fields} | Required parameter `fields` not provided ||
|| `400` | `0` | You do not have permissions to modify templates | Insufficient rights to modify document generator templates ||
|| `400` | `DOCGEN_ACCESS_ERROR` | Access denied | Cannot modify a numberer that was not created using the `documentgenerator.numerator.add` method ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./document-generator-numerator-add.md)
- [{#T}](./document-generator-numerator-get.md)
- [{#T}](./document-generator-numerator-list.md)
- [{#T}](./document-generator-numerator-delete.md)
