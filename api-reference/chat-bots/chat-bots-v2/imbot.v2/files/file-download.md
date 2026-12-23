# Get a Link to Download the File imbot.v2.File.download

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the method: owner of the registered bot

The `imbot.v2.File.download` method returns a link for downloading a file from a chat in which the bot is a participant.

{% note warning "" %}

The link contains a REST access key, so do not pass it to users or external systems. Download the file to your server and share the file itself instead of the link.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#| 
|| **Name** 
`type` | **Description** ||
|| **botId*** 
[`integer`](../../../../data-types.md) | Bot ID. Returned by the [imbot.v2.Bot.register](../bots/bot-register.md) method ||
|| **botToken** 
[`string`](../../../../data-types.md) | Unique authorization token for the bot. Required for webhook authorization, not needed for OAuth.

Pass the current token: the one specified when registering the bot, or a new one if the token was changed with the [imbot.v2.Bot.update](../bots/bot-update.md) method ||
|| **fileId*** 
[`integer`](../../../../data-types.md) | ID of the file on Drive. If the files were sent by a user, their IDs arrive in the [message.params.FILE_ID](../../entities.md#message-params) array of the [ONIMBOTV2MESSAGEADD](../events/events.md#onimbotv2messageadd) event. Call the method separately for each file.

If the file was uploaded by the bot, take `result.file.id` from the response of the [imbot.v2.File.upload](./file-upload.md) method ||
|#

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","fileId":138}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.File.download
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"fileId":138,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.File.download
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FileDownloadResult = {
      downloadUrl: string
    }

    try {
      const response = await $b24.actions.v2.call.make<FileDownloadResult>({
        method: 'imbot.v2.File.download',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          fileId: 138,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Download URL:', result.downloadUrl)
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
      async function getDownloadUrl() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.File.download',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              fileId: 138,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Download URL:', result.downloadUrl)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDownloadUrl)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.file.download(
            bot_id=456,
            bot_token="my_bot_token",
            file_id=138,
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
                'imbot.v2.File.download',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'fileId' => 138,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'result: ' . print_r($result, true);
    } catch (Throwable $exception) {
        error_log($exception->getMessage());
        echo 'Error: ' . $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imbot.v2.File.download',
        {
            botId: 456,
            botToken: 'my_bot_token',
            fileId: 138,
        },
        function(result) {
            if (result.error()) {
                console.error(result.error().ex);
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'imbot.v2.File.download',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
            'fileId' => 138,
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        $content = file_get_contents($result['result']['downloadUrl']);

        if ($content === false) {
            echo 'Error: file not downloaded';
        } else {
            file_put_contents('report.pdf', $content);
            echo 'File saved';
        }
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imbot.v2.File.download", b24.Params{
    	"botId":    456,
    	"botToken": "my_bot_token",
    	"fileId":   138,
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.File.download: %w", err)
    }

    var item struct {
    	DownloadUrl string `json:"downloadUrl"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.DownloadUrl)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "fileId": 138
    });
    let result: Value = client.call_json("imbot.v2.File.download", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "downloadUrl": "https://**put_your_bitrix24_address**/rest/download.json?auth=66ab...&token=imbot%7CaW..."
    },
    "time": {
        "start": 1728626400.123,
        "finish": 1728626400.234,
        "duration": 0.111,
        "processing": 0.045,
        "date_start": "2024-10-11T08:00:00+02:00",
        "date_finish": "2024-10-11T08:00:00+02:00"
    }
}
```

## Returned Data

#| 
|| **Name** 
`type` | **Description** ||
|| **result** 
[`object`](../../../../data-types.md) | Result of the operation ||
|| **result.downloadUrl** 
[`string`](../../../../data-types.md) | Link for downloading the file. It opens without additional authorization, and the file can be downloaded multiple times. The file name is returned in the `Content-Disposition` header during the download.

With OAuth authorization, the link works as long as the `access_token` used to call the method is valid. When it expires, request a new link ||
|| **time** 
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "FILE_ACCESS_ERROR",
    "error_description": "FILE_ACCESS_ERROR"
}
```

{% include notitle [Error Handling](../../../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Code** | **Description** | **Value** ||
|| `BOT_TOKEN_NOT_SPECIFIED` | Bot token not specified (botToken is required for webhook auth) | `botToken` is not specified. Required for webhook authorization ||
|| `BOT_ID_REQUIRED` | botId is required | `botId` is not specified ||
|| `BOT_NOT_FOUND` | Bot not found | Bot not found ||
|| `BOT_OWNERSHIP_ERROR` | Bot was installed by another rest application | The bot was registered by another application or with a different `botToken` ||
|| `100` | `Could not find value for parameter {fileId}` | `fileId` is not specified ||
|| `100` | `Invalid value {abc} to match with parameter {fileId}. Should be value of type int.` | The value passed in `fileId` is not a number ||
|| `FILE_ACCESS_ERROR` | FILE_ACCESS_ERROR | The bot is not a participant in the chat that contains this file ||
|| `FILE_NOT_FOUND` | File not found | There is no file with the specified `fileId` ||
|| `VIDEO_NOTE_DOWNLOAD_RESTRICTED` | Cannot download video notes | The file is a video note, and downloading video notes is disabled in the Bitrix24 settings ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API Change Log for imbot.v2](../../change-log.md)
- [{#T}](./file-upload.md)
- [{#T}](../messages/chat-message-send.md)
- [Files imbot.v2](./index.md)
- [{#T}](../../migration.md)