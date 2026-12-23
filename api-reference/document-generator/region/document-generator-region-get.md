# Get Region by ID or Code documentgenerator.region.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify document generator templates

The method `documentgenerator.region.get` returns region data based on the identifier or code.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`string`](../../data-types.md) | Identifier of the custom region, for example `1`, or code of a pre-installed region, for example `de`. That is why the parameter type is `string`: the custom region identifier can be passed as a string or a number.

You can obtain the identifier after [creating a region](./document-generator-region-add.md) or by using the [get regions list method](./document-generator-region-list.md) ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":"1"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.region.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":"1","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.region.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    // A custom region has id and format fields, a predefined region has code instead of id
    type RegionGetResult = {
      region: {
        id?: string
        code?: string
        title: string
        languageId: string | null
        formatDate?: string | null
        formatDatetime?: string | null
        formatName?: string | null
        phrases: Record<string, string> | []
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<RegionGetResult>({
        method: 'documentgenerator.region.get',
        params: {
          id: '1',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.region.id ?? result.region.code, result.region.title, result.region.languageId)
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
      async function getRegion() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'documentgenerator.region.get',
            params: {
              id: '1',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.region.id ?? result.region.code, result.region.title, result.region.languageId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRegion)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.documentgenerator.region.get(
            bitrix_id='1',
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
            'documentgenerator.region.get',
            [
                'id' => '1',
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
        'documentgenerator.region.get',
        {
            id: '1'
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
        'documentgenerator.region.get',
        [
            'id' => '1',
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "documentgenerator.region.get", b24.Params{
    	"id": "1",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("documentgenerator.region.get: %w", err)
    }

    // The method wraps the response in an object with the "region" key.
    raw, ok := b24.Unwrap(res.Result, "region")
    if !ok {
    	return fmt.Errorf("no region key in the response")
    }

    var item struct {
    	ID             b24.ID `json:"id"`
    	Title          string `json:"title"`
    	LanguageID     string `json:"languageId"`
    	FormatDate     string `json:"formatDate"`
    	FormatDatetime string `json:"formatDatetime"`
    	FormatName     string `json:"formatName"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Title)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": "1"});
    let result: Value = client.call_json("documentgenerator.region.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "region": {
            "id": "1",
            "title": "Germany (Custom)",
            "languageId": "de",
            "formatDate": "YYYY-MM-DD",
            "formatDatetime": "DD.MM.YYYY HH:MI:SS",
            "formatName": "#LAST_NAME# #NAME# #SECOND_NAME#",
            "phrases": {
                "TAX_INCLUDED": "Tax included in price",
                "TAX_NOT_INCLUDED": "VAT not included in price"
            }
        }
    },
    "time": {
        "start": 1774505900,
        "finish": 1774505900.746113,
        "duration": 0.7461130619049072,
        "processing": 0,
        "date_start": "2026-03-26T09:18:20+01:00",
        "date_finish": "2026-03-26T09:18:20+01:00",
        "operating_reset_at": 1774506500,
        "operating": 0
    }
}
```

Example response for a pre-installed region when `"id": "de"` is passed:

```json
{
    "result": {
        "region": {
            "code": "de",
            "title": "Germany",
            "languageId": "de",
            "phrases": {
                "TAX_INCLUDED": "inkl. #NAME#",
                "TAX_NOT_INCLUDED": "zzgl. #NAME#",
                "TAX_INCLUDED_NOT_VAT": "Darunter #NAME#",
                "TAX_NOT_INCLUDED_NOT_VAT": "#NAME#",
                "UF_TYPE_BOOLEAN_YES": "Ja",
                "UF_TYPE_BOOLEAN_NO": "Nein"
            }
        }
    },
    "time": {
        "start": 1796725218,
        "finish": 1796725218.91531,
        "duration": 0.9153099060058594,
        "processing": 0,
        "date_start": "2026-12-08T11:20:18+01:00",
        "date_finish": "2026-12-08T11:20:18+01:00",
        "operating_reset_at": 1796725800,
        "operating": 0.739905834197998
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

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **region**
[`object`](../../data-types.md) | Region data [(detailed description)](#region) ||
|#

#### Region Object {#region}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../data-types.md) | Identifier of the custom region. This field is not returned for a pre-installed region ||
|| **code**
[`string`](../../data-types.md) | Code of the pre-installed region, for example `de`. This field is not returned for a custom region ||
|| **title**
[`string`](../../data-types.md) | Name of the region ||
|| **languageId**
[`string`](../../data-types.md) | Language identifier of the region. If the language is not set, `null` is returned ||
|| **formatDate**
[`string`](../../data-types.md) | Date format. Returned only for a custom region; if the format is not set, `null` is returned ||
|| **formatDatetime**
[`string`](../../data-types.md) | Date and time format. Returned only for a custom region; if the format is not set, `null` is returned ||
|| **formatName**
[`string`](../../data-types.md) | Full name template. Returned only for a custom region; if the template is not set, `null` is returned ||
|| **phrases**
[`object`](../../data-types.md) | Set of phrases in the format `code: text`, where keys and values are strings. If there are no phrases, an empty array `[]` is returned.

Examples of keys: `TAX_INCLUDED`, `TAX_NOT_INCLUDED`

The list of template fields can be obtained using the [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) method ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "Region not found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {id} | Required parameter `id` is missing ||
|| `400` | `0` | Region not found | The parameter `id` specifies a non-existent region ||
|| `400` | `0` | You do not have permissions to modify templates | Insufficient permissions to modify document generator templates ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./document-generator-region-add.md)
- [{#T}](./document-generator-region-update.md)
- [{#T}](./document-generator-region-list.md)
- [{#T}](./document-generator-region-delete.md)