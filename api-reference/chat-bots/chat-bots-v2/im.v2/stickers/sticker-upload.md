# Upload a Sticker File im.v2.Sticker.upload

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`im`](../../../../scopes/permissions.md)
>
> Who can execute the method: a company employee. The method is not available to extranet users, collab guests, and guests

The method `im.v2.Sticker.upload` uploads a file to be used as a sticker and returns its token. Pass the token to the [im.v2.Sticker.Pack.add](./sticker-pack-add.md) method to create a pack, or to [im.v2.Sticker.add](./sticker-add.md) to add the sticker to your pack.

The method accepts only POST requests and does not work in [batch](../../../../../settings/how-to-call-rest-api/batch.md). A single call uploads one file of up to 512,000 bytes.

The token works only in the webhook or application that uploaded the file. If you pass it from another webhook or application, the [im.v2.Sticker.Pack.add](./sticker-pack-add.md) and [im.v2.Sticker.add](./sticker-add.md) methods return the `BROKEN_FILE` error.

The method does not fully check the file format: a file that does not meet the [sticker requirements](./index.md#file-requirements) can upload without an error. Such a file is then not added to the pack when you call [im.v2.Sticker.Pack.add](./sticker-pack-add.md) or [im.v2.Sticker.add](./sticker-add.md).

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Name**
`Type` | **Description** ||
|| **fields***
[`object`](../../../../data-types.md) | Object with the file data [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`Type` | **Description** ||
|| **name***
[`string`](../../../../data-types.md) | File name with extension, for example `thumbs-up.png`. Up to 255 characters ||
|| **type**
[`string`](../../../../data-types.md) | MIME type of the file, for example `image/png`. If not passed, Bitrix24 detects the type by the extension in `name` ||
|| **content***
[`string`](../../../../data-types.md) | File content in [Base64](../../../../files/how-to-upload-files.md#how-to-encode-a-file-in-base64) encoding ||
|#

{% note info "" %}

How to prepare the value for `fields.content`:

1. Read the file in binary format.
2. Encode the content in Base64.
3. Pass only the Base64 string, without the prefix `data:*/*;base64,`.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

The examples pass a 1 × 1 pixel PNG image in `content` to keep the Base64 string short. For your own sticker, pass the Base64 of its file.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"thumbs-up.png","type":"image/png","content":"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.v2.Sticker.upload
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"thumbs-up.png","type":"image/png","content":"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.v2.Sticker.upload
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type StickerUploadResult = {
      token: string
      uuid: string
    }

    try {
      const response = await $b24.actions.v2.call.make<StickerUploadResult>({
        method: 'im.v2.Sticker.upload',
        params: {
          fields: {
            name: 'thumbs-up.png',
            type: 'image/png',
            content: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Token:', result.token)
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
      async function uploadStickerFile() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.v2.Sticker.upload',
            params: {
              fields: {
                name: 'thumbs-up.png',
                type: 'image/png',
                content: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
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
          console.info('Token:', result.token)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', uploadStickerFile)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` yet. Call it via `bitrix_token.call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="im.v2.Sticker.upload",
            params={
                "fields": {
                    "name": "thumbs-up.png",
                    "type": "image/png",
                    "content": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
                },
            },
        )
        print(response["result"])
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

    The SDK does not support this method yet: it converts the method name to lowercase, and Bitrix24 returns the `ERROR_METHOD_NOT_FOUND` error. Use a direct HTTP request, for example via cURL, or PHP CRest.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'im.v2.Sticker.upload',
                [
                    'fields' => [
                        'name' => 'thumbs-up.png',
                        'type' => 'image/png',
                        // for your own file: base64_encode(file_get_contents('/path/to/thumbs-up.png'))
                        'content' => 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.v2.Sticker.upload',
        {
            fields: {
                name: 'thumbs-up.png',
                type: 'image/png',
                content: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
            },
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
        'im.v2.Sticker.upload',
        [
            'fields' => [
                'name' => 'thumbs-up.png',
                'type' => 'image/png',
                // for your own file: base64_encode(file_get_contents('/path/to/thumbs-up.png'))
                'content' => 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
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
    res, err := client.Core().Call(ctx, "im.v2.Sticker.upload", b24.Params{
    	"fields": b24.Params{
    		"name":    "thumbs-up.png",
    		"type":    "image/png",
    		"content": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
    	},
    })
    if err != nil {
    	return fmt.Errorf("im.v2.Sticker.upload: %w", err)
    }

    var item struct {
    	Token string `json:"token"`
    	UUID  string `json:"uuid"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Token, item.UUID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "name": "thumbs-up.png",
            "type": "image/png",
            "content": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
        }
    });
    let result: Value = client.call_json("im.v2.Sticker.upload", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "token": "sticker_token_1",
        "uuid": "92d964e2-238b-42c4-9823-4c6884668a43"
    },
    "time": {
        "start": 1797236405,
        "finish": 1797236405.214,
        "duration": 0.214,
        "processing": 0,
        "date_start": "2026-12-14T11:20:05+02:00",
        "date_finish": "2026-12-14T11:20:05+02:00",
        "operating_reset_at": 1797237005,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`Type` | **Description** ||
|| **result**
[`object`](../../../../data-types.md) | Root object of the response [(detailed description)](#result) ||
|| **time**
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

#### result Object {#result}

#|
|| **Name**
`Type` | **Description** ||
|| **token**
[`string`](../../../../data-types.md) | Token of the uploaded file. Pass it in `uuids` or `items[].uuid` of the [im.v2.Sticker.Pack.add](./sticker-pack-add.md) and [im.v2.Sticker.add](./sticker-add.md) methods ||
|| **uuid**
[`string`](../../../../data-types.md) | Upload ID. The add methods return it in `uuids` to show which sticker was created from this file ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "FILE_LIMIT_EXCEEDED",
    "error_description": "FILE_LIMIT_EXCEEDED"
}
```

{% include notitle [error handling](../../../../../_includes/error-info.md) %}

### Possible Error Codes

Sticker methods return error codes without descriptive messages: `error_description` repeats the code. The `100`, `INVALID_FILENAME`, `INVALID_CONTENT_TYPE`, and `0` errors have their own text.

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` object was not passed ||
|| `400` | `BROKEN_FILE` | BROKEN_FILE | The file name is empty or consists of spaces, or the content is empty or not a Base64 string ||
|| `400` | `INVALID_FILENAME` | Filename is invalid. | The file name is longer than 255 characters ||
|| `400` | `INVALID_CONTENT_TYPE` | Content-Type header is required. | The value in `type` is not a MIME type. Pass, for example, `image/png`, or do not pass `type` ||
|| `400` | `FILE_LIMIT_EXCEEDED` | FILE_LIMIT_EXCEEDED | The file is larger than 512,000 bytes ||
|| `400` | `0` | File is too large | The image width and height are too large, for example 600 × 600 pixels. Neither the width nor the height may exceed 512 pixels ||
|| `400` | `ACCESS_DENIED` | ACCESS_DENIED | The method was called by an extranet user, a collab guest, or a guest, or the method was called neither via a webhook nor from an application ||
|| `400` | `SAVE_FILE_FAILED` | — | Failed to store the file ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API imbot.v2 Change Log](../../change-log.md)
- [{#T}](./sticker-pack-add.md)
- [{#T}](./sticker-add.md)
- [{#T}](./index.md)
- [Stickers in Chats: Overview of Methods](../../../../chats/stickers/index.md)
