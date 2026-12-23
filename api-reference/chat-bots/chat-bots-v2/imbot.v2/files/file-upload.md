# Upload File to Chat imbot.v2.File.upload

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the method: owner of the registered bot

The `imbot.v2.File.upload` method uploads a file to the chat on behalf of the bot. A single call stores the file on Drive, attaches it to the chat, and sends a message.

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
|| **dialogId***
[`string`](../../../../data-types.md) | Dialog ID. For group chats — `chat{chatId}`, for personal chats — the user ID as a string, for example, `"27"`. More details: [Format of dialogId](../../index.md#dialog-id) ||
|| **fields***
[`object`](../../../../data-types.md) | File and message data [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../../data-types.md) | File name with extension, up to 255 bytes. A Cyrillic letter takes two bytes. If the chat already has a file with this name, Bitrix24 adds a number to the name, for example, `report (1).txt` ||
|| **content***
[`string`](../../../../data-types.md) | File content in [Base64](../../../../files/how-to-upload-files.md) encoding. The maximum size of the source file is 100 MB; the Base64 string is about a third longer ||
|| **message**
[`string`](../../../../data-types.md) | Text of the message sent along with the file, up to 20,000 characters. The method truncates longer text and adds ` (...)`. More details: [Text Formatting](../messages/message-formatting.md) ||
|#

{% note info "" %}

How to prepare the value for `content`:

1. Read the file in binary mode.
2. Encode the content in Base64.
3. Pass only the Base64 string, without the prefix `data:*/*;base64,`.

More details: [How to upload files](../../../../files/how-to-upload-files.md#how-to-encode-a-file-in-base64).

{% endnote %}

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","dialogId":"chat5","fields":{"name":"report.txt","content":"SGVsbG8gV29ybGQh","message":"Here is the report"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.File.upload
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"dialogId":"chat5","fields":{"name":"report.txt","content":"SGVsbG8gV29ybGQh","message":"Here is the report"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.File.upload
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FileUploadResult = {
      file: {
        id: number
        chatId: number
        date: string | null
        type: string
        name: string
        extension: string
        size: number
        duration: number | null
        image: { height: number; width: number } | false
        authorId: number
        authorName: string
        isTranscribable: boolean
        isVideoNote: boolean
        isVoiceNote: boolean
      }
      messageId: number
      chatId: number
      dialogId: string
    }

    try {
      const response = await $b24.actions.v2.call.make<FileUploadResult>({
        method: 'imbot.v2.File.upload',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          dialogId: 'chat5',
          fields: {
            name: 'report.txt',
            content: 'SGVsbG8gV29ybGQh',
            message: 'Here is the report',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('File ID:', result.file.id)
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
      async function uploadFile() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.File.upload',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              dialogId: 'chat5',
              fields: {
                name: 'report.txt',
                content: 'SGVsbG8gV29ybGQh',
                message: 'Here is the report',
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
          console.info('File ID:', result.file.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', uploadFile)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.file.upload(
            bot_id=456,
            bot_token="my_bot_token",
            dialog_id="chat5",
            fields={
                "name": "report.txt",
                "content": "SGVsbG8gV29ybGQh",
                "message": "Here is the report",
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
                'imbot.v2.File.upload',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'dialogId' => 'chat5',
                    'fields' => [
                        'name' => 'report.txt',
                        // base64_encode(file_get_contents('/path/to/report.txt'))
                        'content' => 'SGVsbG8gV29ybGQh',
                        'message' => 'Here is the report',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'result: '. print_r($result, true);
    } catch (Throwable $exception) {
        error_log($exception->getMessage());
        echo 'Error: '. $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imbot.v2.File.upload',
        {
            botId: 456,
            botToken: 'my_bot_token',
            dialogId: 'chat5',
            fields: { name: 'report.txt', content: 'SGVsbG8gV29ybGQh', message: 'Here is the report' },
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
        'imbot.v2.File.upload',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
            'dialogId' => 'chat5',
            'fields' => [
                'name' => 'report.txt',
                // base64_encode(file_get_contents('/path/to/report.txt'))
                'content' => 'SGVsbG8gV29ybGQh',
                'message' => 'Here is the report',
            ],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: '. $result['error_description'];
    } else {
        echo 'File ID: '. $result['result']['file']['id'];
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imbot.v2.File.upload", b24.Params{
    	"botId":    456,
    	"botToken": "my_bot_token",
    	"dialogId": "chat5",
    	"fields": b24.Params{
    		"name":    "report.txt",
    		"content": "SGVsbG8gV29ybGQh",
    		"message": "Here is the report",
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.File.upload: %w", err)
    }

    var item struct {
    	File struct {
    		ID b24.ID `json:"id"`
    	} `json:"file"`
    	MessageID b24.ID `json:"messageId"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.File.ID, item.MessageID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "dialogId": "chat5",
        "fields": {
            "name": "report.txt",
            "content": "SGVsbG8gV29ybGQh",
            "message": "Here is the report"
        }
    });
    let result: Value = client.call_json("imbot.v2.File.upload", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "file": {
            "id": 138,
            "chatId": 5,
            "date": "2024-10-11T08:00:00+02:00",
            "type": "file",
            "name": "report.txt",
            "extension": "txt",
            "size": 12,
            "duration": null,
            "image": false,
            "authorId": 456,
            "authorName": "Support Bot",
            "isTranscribable": false,
            "isVideoNote": false,
            "isVoiceNote": false
        },
        "messageId": 123,
        "chatId": 5,
        "dialogId": "chat5"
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
|| **result.file**
[`File`](../../entities.md#file) | Data of the uploaded file [(detailed description)](#file-object) ||
|| **result.messageId**
[`integer`](../../../../data-types.md) | ID of the created message with the file ||
|| **result.chatId**
[`integer`](../../../../data-types.md) | Numeric ID of the chat ||
|| **result.dialogId**
[`string`](../../../../data-types.md) | Dialog ID ||
|| **time**
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

### Fields of the File Object {#file-object}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../../data-types.md) | ID of the file on Drive ||
|| **chatId**
[`integer`](../../../../data-types.md) | Chat ID ||
|| **date**
[```string|null```](../../../../data-types.md) | Upload date in ISO 8601 format ||
|| **type**
[`string`](../../../../data-types.md) | Content type: `file`, `image`, `video`, `audio` ||
|| **name**
[`string`](../../../../data-types.md) | File name with extension ||
|| **extension**
[`string`](../../../../data-types.md) | File extension in lowercase ||
|| **size**
[`integer`](../../../../data-types.md) | File size in bytes ||
|| **duration**
[```integer|null```](../../../../data-types.md) | Duration of the audio or video. Always `null` in this method's response ||
|| **image**
[```object|boolean```](../../../../data-types.md) | Image dimensions: `{"height": 600, "width": 800}`. For other files — `false` ||
|| **authorId**
[`integer`](../../../../data-types.md) | ID of the bot that uploaded the file ||
|| **authorName**
[`string`](../../../../data-types.md) | Name of the bot that uploaded the file ||
|| **isTranscribable**
[`boolean`](../../../../data-types.md) | Whether the file can be transcribed ||
|| **isVideoNote**
[`boolean`](../../../../data-types.md) | Whether the file is a video note ||
|| **isVoiceNote**
[`boolean`](../../../../data-types.md) | Whether the file is a voice message ||
|#

Complete descriptions of all object fields can be found on the [Objects and Fields](../../entities.md) page.

## Error Handling

HTTP Status: **400**

```json
{
    "error": "FILE_TOO_LARGE",
    "error_description": "File size exceeds maximum allowed"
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
|| `100` | `Could not find value for parameter {chatId}` | `dialogId` is not specified, or a number was passed instead of a string ||
|| `100` | `Could not find value for parameter {fields}` | The `fields` object was not passed ||
|| `100` | `Invalid value {abc} to match with parameter {fields}. Should be value of type array.` | The value passed in `fields` is not an object ||
|| `CHAT_NOT_FOUND` | CHAT_NOT_FOUND | The chat with the specified `dialogId` was not found ||
|| `ACCESS_DENIED` | ACCESS_DENIED | The bot is not a participant in the chat or does not have permission to post in it ||
|| `FILE_EMPTY` | File name and content are required | The file name or content is not specified ||
|| `FILE_INVALID_CONTENT` | Invalid base64 content | The value passed in `content` is not a Base64 string or is a string with the `data:` prefix ||
|| `FILE_TOO_LARGE` | File size exceeds maximum allowed | The source file is larger than 100 MB ||
|| `STORAGE_QUOTA_EXCEEDED` | Not enough space on the Drive | Not enough space on Bitrix24 Drive ||
|| `FILE_FOLDER_ERROR` | Could not get chat folder | Failed to retrieve the chat folder on Drive ||
|| `FILE_UPLOAD_FAILED` | File upload failed | Failed to store the file. For example, the name is longer than 255 bytes ||
|| `FILE_SEND_FAILED` | Failed to send file message | The file is stored on Drive, but the message with it could not be sent ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API imbot.v2 Change Log](../../change-log.md)
- [{#T}](./file-download.md)
- [{#T}](../messages/chat-message-send.md)
- [Files imbot.v2](./index.md)
- [{#T}](../../migration.md)