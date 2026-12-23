# Add File to Chat im.disk.file.commit

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Who can execute the method: chat participant

{% note warning "Deprecated method" %}

The method is kept to support existing integrations. For new development, use [im.v2.File.upload](../../chat-bots/chat-bots-v2/im.v2/files/file-upload.md): it uploads a file to the chat in a single call, without uploading the file through Drive methods first.

{% endnote %}

The method `im.disk.file.commit` adds a file to a chat.

To add a file, specify:
- one of the chat identifier parameters — `CHAT_ID` or `DIALOG_ID`
- one of the file identifier parameters — `FILE_ID` or `UPLOAD_ID`

If you pass both parameters of a pair, the method uses `DIALOG_ID` rather than `CHAT_ID`, and `FILE_ID` rather than `UPLOAD_ID`.

You can obtain the identifier of the new file after uploading it using the method [disk.folder.uploadfile](../../disk/folder/disk-folder-upload-file.md). To get the identifier of an existing file, use:
- [disk.storage.getchildren](../../disk/storage/disk-storage-get-children.md) — if the file is located in the root of the storage
- [disk.folder.getchildren](../../disk/folder/disk-folder-get-children.md) — if the file is located in a folder

In a BitrixGPT chat, the number, size, and format of files are checked: no more than 10 files per message, up to 5 MiB per file, and the format must be supported by BitrixGPT. A voice file can be up to 25 MiB.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **CHAT_ID***
[`integer`](../../data-types.md) | Identifier of the chat.

Required if `DIALOG_ID` is not provided ||
|| **DIALOG_ID***
[`string`](../../data-types.md) | Identifier of the dialog in the format:
- `chatXXX` — chat
- `sgXXX` — group or project chat
- `XXX` — user identifier for personal chat

Required if `CHAT_ID` is not provided ||
|| **FILE_ID***
[`integer`](../../data-types.md)
[`array`](../../data-types.md) | Identifier of a file stored on Drive outside the chat folder, for example, on the user's personal Drive. You can pass an array of identifiers.

The method copies the file to the chat folder and sends the copy with a new identifier.

Required if `UPLOAD_ID` is not provided ||
|| **UPLOAD_ID***
[`integer`](../../data-types.md)
[`array`](../../data-types.md) | Identifier of a file already uploaded to the chat folder, for example, with the [disk.folder.uploadfile](../../disk/folder/disk-folder-upload-file.md) method. The chat folder is returned by [im.disk.folder.get](./im-disk-folder-get.md). You can pass an array of identifiers.

The method sends the file without copying it — the identifier does not change. The file must be uploaded by the current user.

Required if `FILE_ID` is not provided ||
|| **MESSAGE**
[`string`](../../data-types.md) | Text message with the file ||
|| **COPILOT**
[`array`](../../data-types.md) | Array of BitrixGPT request parameters, for example `promptCode` — the prompt code ||
|| **SILENT_MODE**
[`string`](../../data-types.md) | Parameter for Open Channels chat

Possible values:
- `Y` — do not send the message with the file to the client
- `N` — send the message to the client ||
|| **AS_FILE**
[`string`](../../data-types.md) | Send an image as a file, without compression. Only for `UPLOAD_ID`.

Possible values:
- `Y` — yes
- `N` — no ||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"CHAT_ID":1489,"UPLOAD_ID":5249,"MESSAGE":"Project documents"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.disk.file.commit
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"CHAT_ID":1489,"UPLOAD_ID":5249,"MESSAGE":"Project documents","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.disk.file.commit
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FileUploadItem = {
      id: number
      chatId: number
      name: string
      extension: string
      size: number
      status: string
      authorId: number
      authorName: string
      urlPreview: string
      urlShow: string
      urlDownload: string
      isTranscribable: boolean
      isVideoNote: boolean
      isVoiceNote: boolean
      duration: number | null
    }

    type FileModelItem = {
      id: number
      name: string
      storageId: number
      size: number
      etag: string
      links: {
        download: string
        showInGrid: string
        preview?: string
      }
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ImDiskFileCommitResult = {
      FILES: Record<string, FileUploadItem>
      DISK_ID: Array<string | number>
      FILE_MODELS: Record<string, FileModelItem>
      MESSAGE_ID: number
    }

    try {
      const response = await $b24.actions.v2.call.make<ImDiskFileCommitResult>({
        method: 'im.disk.file.commit',
        params: {
          CHAT_ID: 1489,
          UPLOAD_ID: 5249,
          MESSAGE: 'Project documents',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.MESSAGE_ID, result.DISK_ID, result.FILES)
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
      async function commitFileToChat() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.disk.file.commit',
            params: {
              CHAT_ID: 1489,
              UPLOAD_ID: 5249,
              MESSAGE: 'Project documents',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.MESSAGE_ID, result.DISK_ID, result.FILES)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', commitFileToChat)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.disk.file.commit(
            chat_id=1489,
            upload_id=5249,
            message="Project documents",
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
                'im.disk.file.commit',
                [
                    'CHAT_ID' => 1489,
                    'UPLOAD_ID' => 5249,
                    'MESSAGE' => 'Project documents',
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
        'im.disk.file.commit',
        {
            CHAT_ID: 1489,
            UPLOAD_ID: 5249,
            MESSAGE: 'Project documents',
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
        'im.disk.file.commit',
        [
            'CHAT_ID' => 1489,
            'UPLOAD_ID' => 5249,
            'MESSAGE' => 'Project documents',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "im.disk.file.commit", b24.Params{
    	"CHAT_ID": 1489,
    	"UPLOAD_ID": 5249,
    	"MESSAGE": "Project documents",
    })
    if err != nil {
    	return fmt.Errorf("im.disk.file.commit: %w", err)
    }

    var item struct {
    	MessageID b24.ID `json:"MESSAGE_ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.MessageID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "CHAT_ID": 1489,
        "UPLOAD_ID": 5249,
        "MESSAGE": "Project documents"
    });
    let result: Value = client.call_json("im.disk.file.commit", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "FILES": {
            "upload5249": {
                "id": 5249,
                "chatId": 1489,
                "date": {},
                "type": "file",
                "name": "image.png",
                "extension": "png",
                "size": 2144,
                "image": {
                    "height": 61,
                    "width": 72
                },
                "status": "done",
                "progress": 100,
                "authorId": 503,
                "authorName": "John Smith",
                "urlPreview": "https://mysite.com/bitrix/services/main/ajax.php?action=disk.api.file.download&SITE_ID=s1&humanRE=1&fileId=5249&exact=N&_esd=hpbccd%2FZFlCVMvT8%2FoXYU%2FfMrCjiXqxIAf6V4Sv1rR0euQRiW7%2BsdhF7n1QGRL8ZBBmpuiVaX9sY2NbsyigTzBiykXGbFEbXUAmoPO8IvcdVkdoD5n6CJHZG9DZ0DRpH6i5goVbMdjo%3D&fileName=image.png",
                "urlShow": "https://mysite.com/bitrix/services/main/ajax.php?action=disk.api.file.showImage&SITE_ID=s1&humanRE=1&fileId=5249&width=1280&height=1280&signature=9f56cfa3412e55679012a6c3bef9ff391f1fc7becf6dc42bea2b8d68656934ce&exact=N&_esd=hpbccd%2FZFlCVMvT8%2FoXYU%2FfMrCjiXqxIAf6V4Sv1rR0euQRiW7%2BsdhF7n1QGRL8ZBBmpuiVaX9sY2NbsyigTzBiykXGbFEbXUAmoPO8IvcdVkdoD5n6CJHZG9DZ0DRpH6i5goVbMdjo%3D&fileName=image.png",
                "urlDownload": "https://mysite.com/bitrix/services/main/ajax.php?action=disk.api.file.download&SITE_ID=s1&humanRE=1&fileId=5249&exact=N&_esd=hpbccd%2FZFlCVMvT8%2FoXYU%2FfMrCjiXqxIAf6V4Sv1rR0euQRiW7%2BsdhF7n1QGRL8ZBBmpuiVaX9sY2NbsyigTzBiykXGbFEbXUAmoPO8IvcdVkdoD5n6CJHZG9DZ0DRpH6i5goVbMdjo%3D&fileName=image.png",
                "viewerAttrs": {
                    "viewer": "",
                    "viewerType": "image",
                    "src": "https://mysite.com/bitrix/services/main/ajax.php?action=disk.api.file.download&SITE_ID=s1&humanRE=1&fileId=5249&exact=N&_esd=hpbccd%2FZFlCVMvT8%2FoXYU%2FfMrCjiXqxIAf6V4Sv1rR0euQRiW7%2BsdhF7n1QGRL8ZBBmpuiVaX9sY2NbsyigTzBiykXGbFEbXUAmoPO8IvcdVkdoD5n6CJHZG9DZ0DRpH6i5goVbMdjo%3D&fileName=image.png",
                    "viewerResized": "",
                    "objectId": "5249",
                    "viewerGroupBy": "1489",
                    "imChatId": 1489,
                    "title": "image.png",
                    "actions": "[{\"type\":\"download\"},{\"type\":\"copyToMe\",\"text\":\"Save to Drive\",\"action\":\"BXIM.disk.saveToDiskAction\",\"params\":{\"fileId\":\"5249\"},\"extension\":\"disk.viewer.actions\",\"buttonIconClass\":\"ui-btn-icon-cloud\"}]"
                },
                "mediaUrl": {
                    "preview": {
                        "250": "https://mysite.com/bitrix/services/main/ajax.php?action=disk.api.file.download&SITE_ID=s1&humanRE=1&fileId=5249&exact=N&_esd=hpbccd%2FZFlCVMvT8%2FoXYU%2FfMrCjiXqxIAf6V4Sv1rR0euQRiW7%2BsdhF7n1QGRL8ZBBmpuiVaX9sY2NbsyigTzBiykXGbFEbXUAmoPO8IvcdVkdoD5n6CJHZG9DZ0DRpH6i5goVbMdjo%3D&fileName=image.png"
                    }
                },
                "isTranscribable": false,
                "isVideoNote": false,
                "isVoiceNote": false,
                "duration": null
            }
        },
        "DISK_ID": [
            "5249"
        ],
        "FILE_MODELS": {
            "upload5249": {
                "id": 5249,
                "name": "image.png",
                "createTime": {},
                "updateTime": {},
                "deleteTime": null,
                "code": "media_original",
                "xmlId": null,
                "storageId": 663,
                "realObjectId": 5249,
                "parentId": 4821,
                "deletedType": 0,
                "createdBy": "503",
                "updatedBy": "503",
                "deletedBy": "0",
                "uniqueCode": "k7lj3sQxTRWSi6K93Vyh",
                "typeFile": 2,
                "globalContentVersion": 2,
                "fileId": 57077,
                "size": 2144,
                "etag": "73c045036a9e96943fa57316371655c2",
                "links": {
                    "download": "/bitrix/services/main/ajax.php?action=disk.file.download&SITE_ID=s1&fileId=5249",
                    "showInGrid": "/bitrix/tools/disk/focus.php?objectId=5249&action=showObjectInGrid&ncc=1",
                    "preview": "/bitrix/services/main/ajax.php?action=disk.api.file.showImage&SITE_ID=s1&humanRE=1&width=640&height=640&signature=8e152b3f4820b07a3f8ea79a6de60b0ae5a82a57467d08d1e8a8a399afb0330f&fileId=5249"
                }
            }
        },
        "MESSAGE_ID": 84779
    },
    "time": {
        "start": 1772451339,
        "finish": 1772451339.658828,
        "duration": 0.6588280200958252,
        "processing": 0,
        "date_start": "2026-03-02T14:35:39+01:00",
        "date_finish": "2026-03-02T14:35:39+01:00",
        "operating_reset_at": 1772451939,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root object of the result [(detailed description)](#result-item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### Object result-item {#result-item}

#|
|| **Name**
`type` | **Description** ||
|| **FILES**
[`object`](../../data-types.md) | Data of added files [(detailed description)](#files-item) ||
|| **DISK_ID**
[`array`](../../data-types.md) | Identifiers of the sent files on Drive. For `FILE_ID`, these are the identifiers of the copies in the chat folder ||
|| **FILE_MODELS**
[`object`](../../data-types.md) | Models of added files on Drive [(detailed description)](#file-models-item) ||
|| **MESSAGE_ID**
[`integer`](../../data-types.md) | Identifier of the message with files ||
|#

#### Object FILES {#files-item}

#|
|| **Name**
`type` | **Description** ||
|| **upload{id}**
[`object`](../../data-types.md) | File object. The key is `upload{id}` if the file is passed in `UPLOAD_ID`, or `disk{id}` if it is passed in `FILE_ID`. The `id` in the key is the passed identifier [(detailed description)](#files-upload-item) ||
|#

#### Object FILES.upload\{id\} {#files-upload-item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the file on Drive ||
|| **chatId**
[`integer`](../../data-types.md) | Identifier of the chat ||
|| **date**
[`object`](../../data-types.md) | Date of file creation ||
|| **type**
[`string`](../../data-types.md) | Type of the item ||
|| **name**
[`string`](../../data-types.md) | Name of the file ||
|| **extension**
[`string`](../../data-types.md) | File extension ||
|| **size**
[`integer`](../../data-types.md) | Size of the file in bytes ||
|| **image**
[`object`](../../data-types.md)
[`boolean`](../../data-types.md) | Image or video preview dimensions [(detailed description)](#files-upload-image). If there are no dimensions, for example, for a document, `false` ||
|| **status**
[`string`](../../data-types.md) | Status of file processing ||
|| **progress**
[`integer`](../../data-types.md) | Progress of file processing in percentage ||
|| **authorId**
[`integer`](../../data-types.md) | Identifier of the file author ||
|| **authorName**
[`string`](../../data-types.md) | Name of the file author ||
|| **urlPreview**
[`string`](../../data-types.md) | Link to the file preview ||
|| **urlShow**
[`string`](../../data-types.md) | Link to view the file ||
|| **urlDownload**
[`string`](../../data-types.md) | Link to download the file ||
|| **viewerAttrs**
[`object`](../../data-types.md)
[`null`](../../data-types.md) | File viewer parameters [(detailed description)](#files-upload-viewer-attrs). If the parameters could not be retrieved, `null` ||
|| **mediaUrl**
[`object`](../../data-types.md) | Links to media file [(detailed description)](#files-upload-media-url) ||
|| **isTranscribable**
[`boolean`](../../data-types.md) | Is the file transcribable ||
|| **isVideoNote**
[`boolean`](../../data-types.md) | Is the file a video note ||
|| **isVoiceNote**
[`boolean`](../../data-types.md) | Is the file a voice note ||
|| **duration**
[`integer`](../../data-types.md) | Audio or video duration. For other files, `null` ||
|#

#### Object image {#files-upload-image}

#|
|| **Name**
`type` | **Description** ||
|| **height**
[`integer`](../../data-types.md) | Height of the image ||
|| **width**
[`integer`](../../data-types.md) | Width of the image ||
|#

#### Object viewerAttrs {#files-upload-viewer-attrs}

#|
|| **Name**
`type` | **Description** ||
|| **viewer**
[`string`](../../data-types.md) | Viewer identifier ||
|| **viewerType**
[`string`](../../data-types.md) | Type of viewer ||
|| **src**
[`string`](../../data-types.md) | Source file for the viewer ||
|| **viewerResized**
[`string`](../../data-types.md) | Source of the reduced version of the file ||
|| **objectId**
[`string`](../../data-types.md) | Identifier of the object in the viewer ||
|| **viewerGroupBy**
[`string`](../../data-types.md) | Identifier of the viewer group ||
|| **imChatId**
[`integer`](../../data-types.md) | Identifier of the chat for the viewer ||
|| **title**
[`string`](../../data-types.md) | Title in the viewer ||
|| **actions**
[`string`](../../data-types.md) | List of actions in the viewer in JSON string format ||
|#

#### Object mediaUrl {#files-upload-media-url}

#|
|| **Name**
`type` | **Description** ||
|| **preview**
[`object`](../../data-types.md) | Set of links to file previews by size [(detailed description)](#files-upload-media-url-preview) ||
|#

#### Object mediaUrl.preview {#files-upload-media-url-preview}

#|
|| **Name**
`type` | **Description** ||
|| **250**
[`string`](../../data-types.md) | Link to preview with a width of 250 px ||
|#

#### Object FILE_MODELS {#file-models-item}

#|
|| **Name**
`type` | **Description** ||
|| **upload{id}**
[`object`](../../data-types.md) | File model object. The key is built the same way as in `FILES`: `upload{id}` or `disk{id}` [(detailed description)](#file-models-upload-item) ||
|#

#### Object FILE_MODELS.upload\{id\} {#file-models-upload-item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the file on Drive ||
|| **name**
[`string`](../../data-types.md) | Name of the file ||
|| **createTime**
[`object`](../../data-types.md) | Date of file creation ||
|| **updateTime**
[`object`](../../data-types.md) | Date of file update ||
|| **deleteTime**
[`null`](../../data-types.md) | Date of file deletion. For a file that has just been sent, `null` ||
|| **code**
[`string`](../../data-types.md) | File type code ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier, can be `null` ||
|| **storageId**
[`integer`](../../data-types.md) | Identifier of the storage ||
|| **realObjectId**
[`integer`](../../data-types.md) | Identifier of the real object ||
|| **parentId**
[`integer`](../../data-types.md) | Identifier of the parent folder ||
|| **deletedType**
[`integer`](../../data-types.md) | Deletion type ||
|| **createdBy**
[`string`](../../data-types.md) | Identifier of the creator ||
|| **updatedBy**
[`string`](../../data-types.md) | Identifier of the updater ||
|| **deletedBy**
[`string`](../../data-types.md) | Identifier of the deleter ||
|| **uniqueCode**
[`string`](../../data-types.md) | Unique code of the file ||
|| **typeFile**
[`integer`](../../data-types.md) | Numeric code of the file type ||
|| **globalContentVersion**
[`integer`](../../data-types.md) | Global content version ||
|| **fileId**
[`integer`](../../data-types.md) | Identifier of the related file ||
|| **size**
[`integer`](../../data-types.md) | Size of the file in bytes ||
|| **etag**
[`string`](../../data-types.md) | ETag of the file ||
|| **links**
[`object`](../../data-types.md) | Links for working with the file [(detailed description)](#file-models-upload-links) ||
|#

#### Object links {#file-models-upload-links}

#|
|| **Name**
`type` | **Description** ||
|| **download**
[`string`](../../data-types.md) | Link to download the file ||
|| **showInGrid**
[`string`](../../data-types.md) | Link to show the file in the grid ||
|| **preview**
[`string`](../../data-types.md) | Link to preview the file. Present only for files with a preview, for example, images ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "CHAT_ID_EMPTY",
    "error_description": "Chat ID can't be empty"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `CHAT_ID_EMPTY` | Chat ID can't be empty | Possible reasons:
- one of the required parameters `CHAT_ID` or `DIALOG_ID` is not provided
- empty `CHAT_ID` is passed ||
|| `400` | `DIALOG_ID_EMPTY` | Dialog ID can't be empty | Empty or invalid `DIALOG_ID` is passed ||
|| `400` | `FILES_ERROR` | List of files in not specified | Neither `FILE_ID` nor `UPLOAD_ID` is provided, or an empty array is passed ||
|| `400` | `SAVE_ERROR` | Error during saving file to chat | Failed to save the file to the chat, for example, because the file from `UPLOAD_ID` was uploaded by another user ||
|| `400` | `DISK_QUOTA_EXCEEDED` | Disk quota exceeded | There is not enough space on Drive to copy the files from `FILE_ID` to the chat folder. The response also includes the `infoHelperCode` field ||
|| `400` | `INVALID_FILE_FORMAT` | — | The file format is not supported in a BitrixGPT chat ||
|| `400` | `FILE_TOO_LARGE` | — | The file size limit in a BitrixGPT chat is exceeded: 5 MiB for a regular file or 25 MiB for a voice file ||
|| `400` | `TOO_MANY_FILES` | — | More than 10 files were added to a message in a BitrixGPT chat ||
|| `400` | `FILE_METADATA_UNAVAILABLE` | — | Failed to retrieve file data for the check in a BitrixGPT chat ||
|| `400` | `ACCESS_ERROR` | You don't have access to this chat | The user is not a member of the chat or the chat does not exist ||
|| `403` | `FILE_ACCESS_ERROR` | You don't have access to the specified file | The user has no access to the file from `FILE_ID` or `UPLOAD_ID`, or there is no file with this identifier ||
|| `403` | `ACCESS_ERROR` | Action unavailable | Sending messages to the general chat is prohibited by the Bitrix24 settings ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./im-disk-file-save.md)
- [{#T}](./im-disk-file-delete.md)
- [{#T}](./im-disk-folder-get.md)
- [{#T}](./index.md)