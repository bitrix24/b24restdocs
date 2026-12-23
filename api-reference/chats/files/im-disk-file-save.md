# Save File to Your Drive im.disk.file.save

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access to the file, for example, a participant of the chat the file was sent to

{% note info "" %}

The method belongs to the [im.disk.*](./index.md#all-methods) group of the previous generation of the messenger API. It has no replacement in `im.v2` yet — use this method.

{% endnote %}

The method `im.disk.file.save` saves a copy of a file from the chat to the user's personal Drive. The copy has a new identifier; the original file in the chat does not change.

The file is saved in the *Saved Files* folder. If the folder does not exist, the system will create it automatically.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **FILE_ID***
[`integer`](../../data-types.md) | Identifier of the file on Drive from a chat message. It is returned by the [im.dialog.messages.get](../messages/im-dialog-messages-get.md) method in the `result.files[].id` field ||
|#

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"FILE_ID":5155}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.disk.file.save
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"FILE_ID":5155,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.disk.file.save
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FileSaveResult = {
      folder: {
        id: number
        name: string
      }
      file: {
        id: number
        name: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<FileSaveResult>({
        method: 'im.disk.file.save',
        params: {
          FILE_ID: 5155,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.folder, result.file)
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
      async function saveFileToDisk() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.disk.file.save',
            params: {
              FILE_ID: 5155,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.folder, result.file)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', saveFileToDisk)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.disk.file.save(
            file_id=5155,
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
                'im.disk.file.save',
                [
                    'FILE_ID' => 5155,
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
        'im.disk.file.save',
        {
            FILE_ID: 5155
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
        'im.disk.file.save',
        [
            'FILE_ID' => 5155,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "im.disk.file.save", b24.Params{
    	"FILE_ID": 5155,
    })
    if err != nil {
    	return fmt.Errorf("im.disk.file.save: %w", err)
    }

    keys, ok := b24.Keys(res.Result)
    if !ok {
    	return fmt.Errorf("expected an object in the response")
    }
    fmt.Println("fields in response:", len(keys))
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"FILE_ID": 5155});
    let result: Value = client.call_json("im.disk.file.save", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "folder": {
            "id": 4821,
            "name": "Saved Files"
        },
        "file": {
            "id": 5159,
            "name": "image.jpg"
        }
    },
    "time": {
        "start": 1772193101,
        "finish": 1772193101.625023,
        "duration": 0.6250228881835938,
        "processing": 0,
        "date_start": "2026-02-27T14:51:41+01:00",
        "date_finish": "2026-02-27T14:51:41+01:00",
        "operating_reset_at": 1772193701,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **result.folder**
[`object`](../../data-types.md) | The *Saved Files* folder on the personal Drive [(detailed description)](#folder) ||
|| **result.file**
[`object`](../../data-types.md) | The saved file [(detailed description)](#file) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Folder Object {#folder}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Folder identifier ||
|| **name**
[`string`](../../data-types.md) | Folder name in the Bitrix24 language, for example, *Saved Files* ||
|#

#### File Object {#file}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the saved file ||
|| **name**
[`string`](../../data-types.md) | Name of the saved file ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "FILE_ID_EMPTY",
    "error_description": "File ID can't be empty"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `FILE_ID_EMPTY` | File ID can't be empty | The required parameter `FILE_ID` is missing or empty ||
|| `400` | `FILE_SAVE_ERROR` | File ID can't be saved | Possible reasons:
- The user does not have access to the file
- The specified file was not found
- Drive is disabled
- Failed to save the file in the *Saved Files* folder, for example, due to lack of space
- Failed to create the *Saved Files* folder ||
|| `403` | `VIDEO_NOTE_DOWNLOAD_RESTRICTED` | Cannot download video notes. | The file is a video message, and downloading video messages is disabled in the Bitrix24 settings or is not available to guests and external users ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./im-disk-file-commit.md)
- [{#T}](./im-disk-file-delete.md)
- [{#T}](./im-disk-folder-get.md)
- [{#T}](./index.md)