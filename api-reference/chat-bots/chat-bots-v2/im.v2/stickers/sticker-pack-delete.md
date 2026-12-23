# Delete a Sticker Pack im.v2.Sticker.Pack.delete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`im`](../../../../scopes/permissions.md)
>
> Who can execute the method: the pack author

The method `im.v2.Sticker.Pack.delete` deletes a custom sticker pack. After deletion, the [im.v2.Sticker.Pack.get](./sticker-pack-get.md) method returns the `PACK_NOT_AVAILABLE` error for this pack.

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Name**
`Type` | **Description** ||
|| **id***
[`integer`](../../../../data-types.md) | Pack ID. It is returned by the [im.v2.Sticker.Pack.add](./sticker-pack-add.md) method in the `pack.id` field ||
|| **type***
[`string`](../../../../data-types.md) | Pack type: `custom` ||
|#

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":7,"type":"custom"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.v2.Sticker.Pack.delete
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":7,"type":"custom","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.v2.Sticker.Pack.delete
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type StickerPackDeleteResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<StickerPackDeleteResult>({
        method: 'im.v2.Sticker.Pack.delete',
        params: {
          id: 7,
          type: 'custom',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Deleted:', result.result)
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
      async function deleteStickerPack() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.v2.Sticker.Pack.delete',
            params: {
              id: 7,
              type: 'custom',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Deleted:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', deleteStickerPack)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` yet. Call it via `bitrix_token.call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="im.v2.Sticker.Pack.delete",
            params={
                "id": 7,
                "type": "custom",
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
                'im.v2.Sticker.Pack.delete',
                [
                    'id' => 7,
                    'type' => 'custom',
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
        'im.v2.Sticker.Pack.delete',
        {
            id: 7,
            type: 'custom',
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
        'im.v2.Sticker.Pack.delete',
        [
            'id' => 7,
            'type' => 'custom',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "im.v2.Sticker.Pack.delete", b24.Params{
    	"id":   7,
    	"type": "custom",
    })
    if err != nil {
    	return fmt.Errorf("im.v2.Sticker.Pack.delete: %w", err)
    }

    var item struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 7, "type": "custom"});
    let result: Value = client.call_json("im.v2.Sticker.Pack.delete", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1797236405,
        "finish": 1797236405.143,
        "duration": 0.143,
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
|| **result**
[`boolean`](../../../../data-types.md) | `true` if the pack was deleted ||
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

Sticker methods return error codes without descriptive messages: `error_description` repeats the code. Only the `100` error has text, and in it the `type` parameter is named `packType`.

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {id} | The pack ID `id` was not passed ||
|| `400` | `100` | Could not find value for parameter {packType} | The pack type `type` was not passed ||
|| `400` | `PACK_NOT_FOUND` | PACK_NOT_FOUND | A pack with this `id` was not found ||
|| `400` | `ACCESS_DENIED` | ACCESS_DENIED | The user is not the pack author, or `vendor` was passed in `type`: a built-in pack cannot be deleted ||
|| `400` | `PACK_IS_BUSY` | PACK_IS_BUSY | Another operation is being performed on the user's packs at the same time. Repeat the request ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API imbot.v2 Change Log](../../change-log.md)
- [{#T}](./sticker-pack-add.md)
- [{#T}](./sticker-pack-get.md)
- [{#T}](./index.md)
- [Stickers in Chats: Overview of Methods](../../../../chats/stickers/index.md)
