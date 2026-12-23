# Get a Link to Download the File imbot.v2.File.download

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the method: owner of the registered bot

The method `imbot.v2.File.download` returns a link to download a file from the chat.

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#| 
|| **Name** 
`Type` | **Description** ||
|| **botId*** 
[`integer`](../../../../data-types.md) | Bot ID ||
|| **botToken** 
[`string`](../../../../data-types.md) | Unique authorization token for the bot. Required for webhook authorization, not needed for OAuth.

Pass the same botToken that was specified during the chat-bot registration ||
|| **fileId*** 
[`integer`](../../../../data-types.md) | File ID on Drive. Can be obtained from the response of the method [imbot.v2.File.upload](./file-upload.md) ||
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

- JS

    ```js
    try {
      const response = await $b24.callMethod('imbot.v2.File.download', {
        botId: 456,
        fileId: 138,
      });

      const { result } = response.getData();
      console.log('result:', result);
    } catch (error) {
      console.error('Error:', error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.file.download(
            bot_id=456,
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
            fileId: 138,
        },
        function(result) {
            if (result.error()) {
                console.error(result.error().ex);
            } else {
                const downloadUrl = result.data().downloadUrl;
                window.open(downloadUrl);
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
            'fileId' => 138,
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'Download URL: ' . $result['result']['downloadUrl'];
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
        "downloadUrl": "https://**put_your_bitrix24_address**/rest/download.json?token=imbot%7CaW..."
    },
    "time": {
        "start": 1728626400.123,
        "finish": 1728626400.234,
        "duration": 0.111,
        "processing": 0.045,
        "date_start": "2024-10-11T10:00:00+02:00",
        "date_finish": "2024-10-11T10:00:00+02:00"
    }
}
```

## Returned Data

#| 
|| **Name** 
`Type` | **Description** ||
|| **result** 
[`object`](../../../../data-types.md) | Result of the operation ||
|| **result.downloadUrl** 
[`string`](../../../../data-types.md) | One-time link to download the file. The link contains an authorization token, reuse is not guaranteed ||
|| **time** 
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "FILE_NOT_FOUND",
    "error_description": "File not found"
}
```

{% include notitle [Error Handling](../../../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Code** | **Description** | **Value** ||
|| `BOT_TOKEN_NOT_SPECIFIED` | Bot token is not specified | Bot token is not specified. Required for webhook authorization ||
|| `BOT_ID_REQUIRED` | Bot ID is required | Bot ID is required ||
|| `BOT_NOT_FOUND` | Bot not found | Bot not found ||
|| `BOT_OWNERSHIP_ERROR` | Bot is registered by another application | Bot is registered by another application ||
|| `FILE_ACCESS_ERROR` | File access error | No permission to download the file ||
|| `FILE_NOT_FOUND` | File not found | File not found ||
|| `VIDEO_NOTE_DOWNLOAD_RESTRICTED` | Cannot download video notes. | The file is a video message, and downloading video messages is disabled in the Bitrix24 settings ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API Change Log for imbot.v2](../../change-log.md)
- [{#T}](./file-upload.md)
- [{#T}](../messages/chat-message-send.md)