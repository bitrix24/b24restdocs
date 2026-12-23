# Add Logo crm.timeline.logo.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can execute the method: administrator

The `crm.timeline.logo.add` method adds a new custom logotype. You can pass its code in [`layout.body.logo.code`](../../activities/configurable/structure/body.md#logo-dto) when creating or updating a configurable activity.

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **code***
[`string`](../../../../data-types.md) | Unique custom logotype code, for example, `info`. The code must not match an existing custom or system logotype code ||
|| **fileContent***
[`string`](../../../../data-types.md) | Encoded `base64` content of the logo file.

File requirements:

- Type — PNG
- Size — 60x60 pixels

||
|#

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"code":"info","fileContent":"iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAABHElEQVR42u3bOQ7DMAwEQP+/y+vynAQpA9gwJe9yeQlwbU4hSOJxHLOc1uv9qYna/VogU+EZ0JBwD2gIuAIqg0fAuqEjYanoiFAaPAMWim4FzoR9jM6I3UYHB/0WFh0ciwUnwJrAZnQCLA6cBGsG36KTYDHgRNgl8CW6KhYB3vqpCnsKZp2FEbCnaPZ5qMYiwSg0FYsGPw2KjmWAd4NzwbLAq0G6YZ+CEcG6Yv/Agr3njlWi9VjAtdKKkGHRYAtGimWA71BSLAu8itZlMh0fABIsGxxiz6KfiIo7NzYxHyW1mh3skSEplcjj1pnagauhy5dJKxbUODXiduB2HQAtezymbWma06YFcRpMp4V4GsVnFGCGPWZuaSbTzOsLvDMavWkjDb0AAAAASUVORK5CYII="}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.timeline.logo.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"code":"info","fileContent":"iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAABHElEQVR42u3bOQ7DMAwEQP+/y+vynAQpA9gwJe9yeQlwbU4hSOJxHLOc1uv9qYna/VogU+EZ0JBwD2gIuAIqg0fAuqEjYanoiFAaPAMWim4FzoR9jM6I3UYHB/0WFh0ciwUnwJrAZnQCLA6cBGsG36KTYDHgRNgl8CW6KhYB3vqpCnsKZp2FEbCnaPZ5qMYiwSg0FYsGPw2KjmWAd4NzwbLAq0G6YZ+CEcG6Yv/Agr3njlWi9VjAtdKKkGHRYAtGimWA71BSLAu8itZlMh0fABIsGxxiz6KfiIo7NzYxHyW1mh3skSEplcjj1pnagauhy5dJKxbUODXiduB2HQAtezymbWma06YFcRpMp4V4GsVnFGCGPWZuaSbTzOsLvDMavWkjDb0AAAAASUVORK5CYII=","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.timeline.logo.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AddLogoResult = {
      logo: {
        code: string
        isSystem: boolean
        fileUri: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<AddLogoResult>({
        method: 'crm.timeline.logo.add',
        params: {
          code: 'info',
          fileContent: 'iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAABHElEQVR42u3bOQ7DMAwEQP+/y+vynAQpA9gwJe9yeQlwbU4hSOJxHLOc1uv9qYna/VogU+EZ0JBwD2gIuAIqg0fAuqEjYanoiFAaPAMWim4FzoR9jM6I3UYHB/0WFh0ciwUnwJrAZnQCLA6cBGsG36KTYDHgRNgl8CW6KhYB3vqpCnsKZp2FEbCnaPZ5qMYiwSg0FYsGPw2KjmWAd4NzwbLAq0G6YZ+CEcG6Yv/Agr3njlWi9VjAtdKKkGHRYAtGimWA71BSLAu8itZlMh0fABIsGxxiz6KfiIo7NzYxHyW1mh3skSEplcjj1pnagauhy5dJKxbUODXiduB2HQAtezymbWma06YFcRpMp4V4GsVnFGCGPWZuaSbTzOsLvDMavWkjDb0AAAAASUVORK5CYII=',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.logo.code, result.logo.isSystem, result.logo.fileUri)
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
      async function addLogo() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.timeline.logo.add',
            params: {
              code: 'info',
              fileContent: 'iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAABHElEQVR42u3bOQ7DMAwEQP+/y+vynAQpA9gwJe9yeQlwbU4hSOJxHLOc1uv9qYna/VogU+EZ0JBwD2gIuAIqg0fAuqEjYanoiFAaPAMWim4FzoR9jM6I3UYHB/0WFh0ciwUnwJrAZnQCLA6cBGsG36KTYDHgRNgl8CW6KhYB3vqpCnsKZp2FEbCnaPZ5qMYiwSg0FYsGPw2KjmWAd4NzwbLAq0G6YZ+CEcG6Yv/Agr3njlWi9VjAtdKKkGHRYAtGimWA71BSLAu8itZlMh0fABIsGxxiz6KfiIo7NzYxHyW1mh3skSEplcjj1pnagauhy5dJKxbUODXiduB2HQAtezymbWma06YFcRpMp4V4GsVnFGCGPWZuaSbTzOsLvDMavWkjDb0AAAAASUVORK5CYII=',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.logo.code, result.logo.isSystem, result.logo.fileUri)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addLogo)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.timeline.logo.add(
            code="info",
            file_content="iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAABHElEQVR42u3bOQ7DMAwEQP+/y+vynAQpA9gwJe9yeQlwbU4hSOJxHLOc1uv9qYna/VogU+EZ0JBwD2gIuAIqg0fAuqEjYanoiFAaPAMWim4FzoR9jM6I3UYHB/0WFh0ciwUnwJrAZnQCLA6cBGsG36KTYDHgRNgl8CW6KhYB3vqpCnsKZp2FEbCnaPZ5qMYiwSg0FYsGPw2KjmWAd4NzwbLAq0G6YZ+CEcG6Yv/Agr3njlWi9VjAtdKKkGHRYAtGimWA71BSLAu8itZlMh0fABIsGxxiz6KfiIo7NzYxHyW1mh3skSEplcjj1pnagauhy5dJKxbUODXiduB2HQAtezymbWma06YFcRpMp4V4GsVnFGCGPWZuaSbTzOsLvDMavWkjDb0AAAAASUVORK5CYII=",
        )
        result = bitrix_response.response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API Error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK Error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.timeline.logo.add',
                [
                    'code'        => 'info',
                    'fileContent' => 'iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAABHElEQVR42u3bOQ7DMAwEQP+/y+vynAQpA9gwJe9yeQlwbU4hSOJxHLOc1uv9qYna/VogU+EZ0JBwD2gIuAIqg0fAuqEjYanoiFAaPAMWim4FzoR9jM6I3UYHB/0WFh0ciwUnwJrAZnQCLA6cBGsG36KTYDHgRNgl8CW6KhYB3vqpCnsKZp2FEbCnaPZ5qMYiwSg0FYsGPw2KjmWAd4NzwbLAq0G6YZ+CEcG6Yv/Agr3njlWi9VjAtdKKkGHRYAtGimWA71BSLAu8itZlMh0fABIsGxxiz6KfiIo7NzYxHyW1mh3skSEplcjj1pnagauhy5dJKxbUODXiduB2HQAtezymbWma06YFcRpMp4V4GsVnFGCGPWZuaSbTzOsLvDMavWkjDb0AAAAASUVORK5CYII=',
                ]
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

    ```js
    BX24.callMethod(
        "crm.timeline.logo.add",
        {
            code: "info",
            fileContent: "iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAABHElEQVR42u3bOQ7DMAwEQP+/y+vynAQpA9gwJe9yeQlwbU4hSOJxHLOc1uv9qYna/VogU+EZ0JBwD2gIuAIqg0fAuqEjYanoiFAaPAMWim4FzoR9jM6I3UYHB/0WFh0ciwUnwJrAZnQCLA6cBGsG36KTYDHgRNgl8CW6KhYB3vqpCnsKZp2FEbCnaPZ5qMYiwSg0FYsGPw2KjmWAd4NzwbLAq0G6YZ+CEcG6Yv/Agr3njlWi9VjAtdKKkGHRYAtGimWA71BSLAu8itZlMh0fABIsGxxiz6KfiIo7NzYxHyW1mh3skSEplcjj1pnagauhy5dJKxbUODXiduB2HQAtezymbWma06YFcRpMp4V4GsVnFGCGPWZuaSbTzOsLvDMavWkjDb0AAAAASUVORK5CYII=",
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

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.timeline.logo.add',
        [
            'code' => 'info',
            'fileContent' => 'iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAABHElEQVR42u3bOQ7DMAwEQP+/y+vynAQpA9gwJe9yeQlwbU4hSOJxHLOc1uv9qYna/VogU+EZ0JBwD2gIuAIqg0fAuqEjYanoiFAaPAMWim4FzoR9jM6I3UYHB/0WFh0ciwUnwJrAZnQCLA6cBGsG36KTYDHgRNgl8CW6KhYB3vqpCnsKZp2FEbCnaPZ5qMYiwSg0FYsGPw2KjmWAd4NzwbLAq0G6YZ+CEcG6Yv/Agr3njlWi9VjAtdKKkGHRYAtGimWA71BSLAu8itZlMh0fABIsGxxiz6KfiIo7NzYxHyW1mh3skSEplcjj1pnagauhy5dJKxbUODXiduB2HQAtezymbWma06YFcRpMp4V4GsVnFGCGPWZuaSbTzOsLvDMavWkjDb0AAAAASUVORK5CYII='
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.timeline.logo.add", b24.Params{
    	"code":        "info",
        "fileContent": "iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAABHElEQVR42u3bOQ7DMAwEQP+/y+vynAQpA9gwJe9yeQlwbU4hSOJxHLOc1uv9qYna/VogU+EZ0JBwD2gIuAIqg0fAuqEjYanoiFAaPAMWim4FzoR9jM6I3UYHB/0WFh0ciwUnwJrAZnQCLA6cBGsG36KTYDHgRNgl8CW6KhYB3vqpCnsKZp2FEbCnaPZ5qMYiwSg0FYsGPw2KjmWAd4NzwbLAq0G6YZ+CEcG6Yv/Agr3njlWi9VjAtdKKkGHRYAtGimWA71BSLAu8itZlMh0fABIsGxxiz6KfiIo7NzYxHyW1mh3skSEplcjj1pnagauhy5dJKxbUODXiduB2HQAtezymbWma06YFcRpMp4V4GsVnFGCGPWZuaSbTzOsLvDMavWkjDb0AAAAASUVORK5CYII=",
    })
    if err != nil {
    	return fmt.Errorf("crm.timeline.logo.add: %w", err)
    }

    // The method wraps the response in an object with the "logo" key.
    raw, ok := b24.Unwrap(res.Result, "logo")
    if !ok {
    	return fmt.Errorf("no logo key in the response")
    }

    var item struct {
    	Code     string `json:"code"`
    	IsSystem bool   `json:"isSystem"`
    	FileUri  string `json:"fileUri"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Code, item.IsSystem)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "code": "info",
        "fileContent": "iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAABHElEQVR42u3bOQ7DMAwEQP+/y+vynAQpA9gwJe9yeQlwbU4hSOJxHLOc1uv9qYna/VogU+EZ0JBwD2gIuAIqg0fAuqEjYanoiFAaPAMWim4FzoR9jM6I3UYHB/0WFh0ciwUnwJrAZnQCLA6cBGsG36KTYDHgRNgl8CW6KhYB3vqpCnsKZp2FEbCnaPZ5qMYiwSg0FYsGPw2KjmWAd4NzwbLAq0G6YZ+CEcG6Yv/Agr3njlWi9VjAtdKKkGHRYAtGimWA71BSLAu8itZlMh0fABIsGxxiz6KfiIo7NzYxHyW1mh3skSEplcjj1pnagauhy5dJKxbUODXiduB2HQAtezymbWma06YFcRpMp4V4GsVnFGCGPWZuaSbTzOsLvDMavWkjDb0AAAAASUVORK5CYII="
    });
    let result: Value = client.call_json("crm.timeline.logo.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "logo": {
            "code": "info",
            "isSystem": false,
            "fileUri": "/upload/crm/286/a1k092hygdrzpiz6a01enuymqoo5qzym/ou0akdwnbxalzk9hgfme39nbvtozblew"
        }
    },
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
[`object`](../../../../data-types.md) | Root response element [(detailed description)](#result) ||
|| **time**
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

#### result Object {#result}

#|
|| **Field**
`type` | **Description** ||
|| **logo**
[`object`](../../../../data-types.md) | Added logotype [(detailed description)](#logo) ||
|#

##### logo Object {#logo}

#|
|| **Field**
`type`  | **Description** ||
|| **code**
[`string`](../../../../data-types.md) | Logotype code ||
|| **isSystem**
[`boolean`](../../../../data-types.md) | System logotype indicator. Possible values:
- `true` — if the logo is standard (provided with the product)
- `false` — if the logo was added by the user 
||
|| **fileUri**
[`string`](../../../../data-types.md) | Path to the file.

If the logo was added by the user, the field contains the path to the logo image file ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Access denied"
}
```

{% include notitle [Error handling](../../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ACCESS_DENIED` | Access denied | The method was called by a user without administrator permissions ||
|| `400` | `INVALID_ARG_VALUE` | Invalid image or Only png 60px on 60px is supported | The content passed in `fileContent` is invalid, or the image is not a 60x60-pixel PNG file ||
|| `400` | `FILE_SAVE_ERROR` | File not saved | The provided file could not be saved ||
|| `400` | `100` | Required fields are not provided | `code` or `fileContent` was not provided ||
|| `400` | `0` | The error text depends on the cause | The code is already used by another custom logotype or matches a system code ||
|#

{% include [System errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-timeline-logo-get.md)
- [{#T}](./crm-timeline-logo-list.md)
- [{#T}](./crm-timeline-logo-delete.md)
