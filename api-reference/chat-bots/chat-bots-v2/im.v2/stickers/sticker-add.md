# Add Stickers to a Pack im.v2.Sticker.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`im`](../../../../scopes/permissions.md)
>
> Who can execute the method: the pack author. The method is not available to extranet users, collab guests, and guests

The method `im.v2.Sticker.add` adds stickers to a custom pack. First upload the files with the [im.v2.Sticker.upload](./sticker-upload.md) method, then pass their tokens. The method returns all stickers in the pack, including the added ones.

A pack can contain up to 50 stickers. File requirements are described in the [overview of methods](./index.md#file-requirements).

If some files do not meet the requirements, the method responds with 200 and adds only the suitable files. It does not report the rejected files: compare `uuids` in the response with the uploaded files — a file that is not listed there is not in the pack. If none of the files meet the requirements, the method returns an error.

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Name**
`Type` | **Description** ||
|| **packId***
[`integer`](../../../../data-types.md) | Pack ID. It is returned by the [im.v2.Sticker.Pack.add](./sticker-pack-add.md) method in the `pack.id` field ||
|| **packType***
[`string`](../../../../data-types.md) | Pack type: `custom` ||
|| **uuids***
[`array`](../../../../data-types.md) | Array of uploaded file tokens. Pass `token` from the [im.v2.Sticker.upload](./sticker-upload.md) response, not `uuid`. No more than 50 files.

Required if `items` is not passed ||
|| **items***
[`array`](../../../../data-types.md) | Array of file objects. Needed for animated stickers: each WebM file must have a preview frame [(detailed description)](#items).

Required if `uuids` is not passed ||
|#

### Parameter items {#items}

#|
|| **Name**
`Type` | **Description** ||
|| **uuid***
[`string`](../../../../data-types.md) | Token of the uploaded sticker file. Pass `token` from the [im.v2.Sticker.upload](./sticker-upload.md) response, not `uuid` ||
|| **previewUuid**
[`string`](../../../../data-types.md) | Token of the preview frame for an animated sticker: a PNG, JPEG, or WebP image uploaded with the [im.v2.Sticker.upload](./sticker-upload.md) method. Without it, the animated sticker is not added ||
|#

Pass files in one way only: `uuids` or `items`. If you pass both parameters, the method does not read the files and returns the `EMPTY_STICKERS` error.

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"packId":7,"packType":"custom","uuids":["sticker_token_2"]}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.v2.Sticker.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"packId":7,"packType":"custom","uuids":["sticker_token_2"],"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.v2.Sticker.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type Sticker = {
      id: number
      uri: string
      previewUri: string
      type: 'image' | 'webm'
      width: number
      height: number
      packId: number
      packType: 'custom' | 'vendor'
      sort: number
    }

    type StickerPack = {
      id: number
      name: string
      type: 'custom' | 'vendor'
      authorId: number | null
      isAdded: boolean
    }

    type StickerAddResult = {
      stickers: Sticker[]
      pack: StickerPack
      uuids: Array<{ id: number, packId: number, packType: string, uuid: string | null }>
    }

    try {
      const response = await $b24.actions.v2.call.make<StickerAddResult>({
        method: 'im.v2.Sticker.add',
        params: {
          packId: 7,
          packType: 'custom',
          uuids: ['sticker_token_2'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Pack ID:', result.pack.id, '| Stickers:', result.stickers.length)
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
      async function addStickers() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.v2.Sticker.add',
            params: {
              packId: 7,
              packType: 'custom',
              uuids: ['sticker_token_2'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Pack ID:', result.pack.id, '| Stickers:', result.stickers.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addStickers)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` yet. Call it via `bitrix_token.call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="im.v2.Sticker.add",
            params={
                "packId": 7,
                "packType": "custom",
                "uuids": ["sticker_token_2"],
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
                'im.v2.Sticker.add',
                [
                    'packId' => 7,
                    'packType' => 'custom',
                    'uuids' => ['sticker_token_2'],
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
        'im.v2.Sticker.add',
        {
            packId: 7,
            packType: 'custom',
            uuids: ['sticker_token_2'],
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
        'im.v2.Sticker.add',
        [
            'packId' => 7,
            'packType' => 'custom',
            'uuids' => ['sticker_token_2'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "im.v2.Sticker.add", b24.Params{
    	"packId":   7,
    	"packType": "custom",
    	"uuids":    []string{"sticker_token_2"},
    })
    if err != nil {
    	return fmt.Errorf("im.v2.Sticker.add: %w", err)
    }

    var item struct {
    	Stickers []struct {
    		ID   b24.ID `json:"id"`
    		URI  string `json:"uri"`
    		Type string `json:"type"`
    	} `json:"stickers"`
    	Pack struct {
    		ID   b24.ID `json:"id"`
    		Name string `json:"name"`
    	} `json:"pack"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Pack.ID, item.Pack.Name, len(item.Stickers))
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"packId": 7, "packType": "custom", "uuids": ["sticker_token_2"]});
    let result: Value = client.call_json("im.v2.Sticker.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "stickers": [
            {
                "id": 3,
                "uri": "https://mysite.bitrix24.com/upload/im/ad8/ad89da88308cb8f1d25b19a8e060877b/3fee9d5c08aeb7fb0b0c3c34ee382d1e.png",
                "previewUri": "https://mysite.bitrix24.com/upload/im/ad8/ad89da88308cb8f1d25b19a8e060877b/3fee9d5c08aeb7fb0b0c3c34ee382d1e.png",
                "type": "image",
                "width": 128,
                "height": 128,
                "packId": 7,
                "packType": "custom",
                "sort": 3
            },
            {
                "id": 5,
                "uri": "https://mysite.bitrix24.com/upload/im/87b/87bb7886b009d76215c9b80fc1d058e2/353c8331a9a1224a53e3d409f1646374.png",
                "previewUri": "https://mysite.bitrix24.com/upload/im/87b/87bb7886b009d76215c9b80fc1d058e2/353c8331a9a1224a53e3d409f1646374.png",
                "type": "image",
                "width": 96,
                "height": 96,
                "packId": 7,
                "packType": "custom",
                "sort": 5
            }
        ],
        "pack": {
            "id": 7,
            "name": "Sales Team",
            "type": "custom",
            "authorId": 1,
            "isAdded": true
        },
        "uuids": [
            {
                "id": 3,
                "packId": 7,
                "packType": "custom",
                "uuid": null
            },
            {
                "id": 5,
                "packId": 7,
                "packType": "custom",
                "uuid": "88396659-c140-4496-8ae8-1d76e0508839"
            }
        ]
    },
    "time": {
        "start": 1797236405,
        "finish": 1797236405.291,
        "duration": 0.291,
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
|| **stickers**
[`array`](../../../../data-types.md) | All stickers in the pack [(detailed description)](#stickers) ||
|| **pack**
[`object`](../../../../data-types.md) | Pack data [(detailed description)](#pack) ||
|| **uuids**
[`array`](../../../../data-types.md) | Which sticker was created from which uploaded file [(detailed description)](#uuids) ||
|#

#### stickers Array Element {#stickers}

#|
|| **Name**
`Type` | **Description** ||
|| **id**
[`integer`](../../../../data-types.md) | Sticker ID ||
|| **uri**
[`string`](../../../../data-types.md) | Link to the sticker file ||
|| **previewUri**
[`string`](../../../../data-types.md) | Link to the sticker preview. For an image, it matches `uri` ||
|| **type**
[`string`](../../../../data-types.md) | Sticker type:
- `image` — an image
- `webm` — an animation ||
|| **width**
[`integer`](../../../../data-types.md) | Sticker width in pixels ||
|| **height**
[`integer`](../../../../data-types.md) | Sticker height in pixels ||
|| **packId**
[`integer`](../../../../data-types.md) | Pack ID ||
|| **packType**
[`string`](../../../../data-types.md) | Pack type: `custom` — a custom pack, `vendor` — a built-in Bitrix24 pack ||
|| **sort**
[`integer`](../../../../data-types.md) | Position of the sticker in the pack ||
|#

#### pack Object {#pack}

#|
|| **Name**
`Type` | **Description** ||
|| **id**
[`integer`](../../../../data-types.md) | Pack ID ||
|| **name**
[`string`](../../../../data-types.md) | Pack name ||
|| **type**
[`string`](../../../../data-types.md) | Pack type: `custom` — a custom pack, `vendor` — a built-in Bitrix24 pack ||
|| **authorId**
[`integer`](../../../../data-types.md)
[`null`](../../../../data-types.md) | ID of the pack author. For a built-in pack — `null` ||
|| **isAdded**
[`boolean`](../../../../data-types.md) | Whether the pack is in the current user's sticker list in the messenger ||
|#

#### uuids Array Element {#uuids}

#|
|| **Name**
`Type` | **Description** ||
|| **id**
[`integer`](../../../../data-types.md) | Sticker ID ||
|| **packId**
[`integer`](../../../../data-types.md) | Pack ID ||
|| **packType**
[`string`](../../../../data-types.md) | Pack type ||
|| **uuid**
[`string`](../../../../data-types.md) | The `uuid` value from the [im.v2.Sticker.upload](./sticker-upload.md) response that the sticker was created from. For stickers that were in the pack before the call — `null` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "PACK_NOT_FOUND",
    "error_description": "PACK_NOT_FOUND"
}
```

{% include notitle [error handling](../../../../../_includes/error-info.md) %}

### Possible Error Codes

Sticker methods return error codes without descriptive messages: `error_description` repeats the code. Only the `100` error has text.

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {packId} | The pack ID `packId` was not passed ||
|| `400` | `100` | Could not find value for parameter {packType} | The pack type `packType` was not passed ||
|| `400` | `EMPTY_STICKERS` | EMPTY_STICKERS | No files were passed: neither `uuids` nor `items` is present, the array is empty, or both parameters were passed at once ||
|| `400` | `PACK_NOT_FOUND` | PACK_NOT_FOUND | A pack with this `packId` was not found ||
|| `400` | `ACCESS_DENIED` | ACCESS_DENIED | The user is not the pack author, or the method was called by an extranet user, a collab guest, or a guest ||
|| `400` | `MAX_STICKERS_ERROR` | MAX_STICKERS_ERROR | After the addition, the pack would contain more than 50 stickers ||
|| `400` | `BROKEN_FILE` | BROKEN_FILE | The token was not found, the file was uploaded by another webhook or application, or the file is corrupted ||
|| `400` | `WRONG_FILE_FORMAT` | WRONG_FILE_FORMAT | The file is not PNG, JPEG, WebP, or WebM, the WebP image is animated, or a WebM animation was passed while animated stickers are not available in this Bitrix24 account ||
|| `400` | `WRONG_VIDEO_CODEC` | WRONG_VIDEO_CODEC | The WebM animation is not encoded with the VP9 codec with an alpha channel ||
|| `400` | `FILE_LIMIT_EXCEEDED` | FILE_LIMIT_EXCEEDED | The file does not meet the size limits: larger than 512,000 bytes for an image or 262,144 bytes for an animation, a side longer than 512 pixels, an animation longer than 3000 ms or faster than 30 frames per second ||
|| `400` | `PREVIEW_REQUIRED` | PREVIEW_REQUIRED | `previewUuid` was not passed for an animated sticker, or the preview does not meet the [image requirements](./index.md#file-requirements) ||
|| `400` | `PACK_IS_BUSY` | PACK_IS_BUSY | Another operation is being performed on the user's packs at the same time. Repeat the request ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API imbot.v2 Change Log](../../change-log.md)
- [{#T}](./sticker-upload.md)
- [{#T}](./sticker-pack-add.md)
- [{#T}](./sticker-pack-get.md)
- [{#T}](./sticker-pack-delete.md)
- [{#T}](./index.md)
- [Stickers in Chats: Overview of Methods](../../../../chats/stickers/index.md)
