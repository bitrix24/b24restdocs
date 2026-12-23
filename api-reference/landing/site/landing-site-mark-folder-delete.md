# Mark a Folder as Deleted landing.site.markFolderDelete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "delete" access permission for the site to which the folder belongs

The method `landing.site.markFolderDelete` moves a folder and its pages to the trash.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name** 
`type` | **Description** ||
|| **scope** 
[`string`](../../data-types.md) | Internal scope of the landing pages. It is not related to the REST scope `landing` in the method name.

Possible values: `KNOWLEDGE`, `GROUP`, `VIBE`, or the legacy value `MAINPAGE`. For sites of the `PAGE`, `STORE`, and `SMN` types, do not pass the parameter, for `VIBE`, either do not pass it or pass `VIBE` or `MAINPAGE`. For the `KNOWLEDGE` and `GROUP` knowledge bases, pass a `scope` that matches the site type [(detailed description)](../types.md) ||
|| **id*** 
[`integer`](../../data-types.md) | Identifier of the folder.

The folder identifier can be obtained using the [landing.site.getFolders](./landing-site-get-folders.md) method ||
|| **mark**
[`boolean`](../../data-types.md) | Direction of the operation:
- `true` — move the folder to the trash
- `false` — restore the folder from the trash, like the [landing.site.markFolderUnDelete](./landing-site-mark-folder-undelete.md) method

Default is `true` ||
|#

What happens on deletion:

- the folder gets `DELETED: "Y"` and disappears from the [landing.site.getFolders](./landing-site-get-folders.md) response without a filter by `DELETED`
- pages in the folder and in all nested folders get `DELETED: "Y"` and are unpublished
- nested folders are not marked as deleted and remain in the `landing.site.getFolders` response with `DELETED: "N"`
- a repeated call for a folder in the trash returns `true`

By default, the folder and its pages are kept in the trash for 30 days, unless a different period is set in the settings, and are then deleted automatically. To restore them, use the [landing.site.markFolderUnDelete](./landing-site-mark-folder-undelete.md) method.

{% note warning "" %}

If the folder or its nested folders contain pages with include areas, the method returns the `FOLDER_CONTAINS_AREAS` error. Move such pages out of the folder or delete them, then repeat the call.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 737
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.markFolderDelete"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 737,
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.markFolderDelete"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'landing.site.markFolderDelete',
        params: {
          id: 737,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Folder marked as deleted:', result)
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
      async function markFolderDelete() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.markFolderDelete',
            params: {
              id: 737,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Folder marked as deleted:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', markFolderDelete)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.mark_folder_delete(
            bitrix_id=737,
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
                'landing.site.markFolderDelete',
                [
                    'id' => 737,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error marking folder as deleted: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.markFolderDelete',
        {
            id: 737
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'landing.site.markFolderDelete',
        [
            'id' => 737,
        ]
    );

    if (isset($result['error']))
    {
        echo 'Error: ' . $result['error_description'];
    }
    else
    {
        echo '<pre>';
        print_r($result['result']);
        echo '</pre>';
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "landing.site.markFolderDelete", b24.Params{
    	"id": 737,
    })
    if err != nil {
    	return fmt.Errorf("landing.site.markFolderDelete: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 737});
    let result: Value = client.call_json("landing.site.markFolderDelete", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773282915,
        "finish": 1773282915.508578,
        "duration": 0.5085780620574951,
        "processing": 0,
        "date_start": "2026-03-12T05:35:15+01:00",
        "date_finish": "2026-03-12T05:35:15+01:00",
        "operating_reset_at": 1773283515,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name** 
`type` | **Description** ||
|| **result** 
[`boolean`](../../data-types.md) | Returns `true` if the folder is successfully marked as deleted ||
|| **time** 
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "FOLDER_CONTAINS_AREAS",
    "error_description": "The folder contains included areas and cannot be deleted."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: id | The `id` parameter is not passed ||
|| `400` | `TYPE_ERROR` | Invalid type of a call argument. | A non-numeric value is passed in `id` ||
|| `400` | `ACCESS_DENIED` | Folder not found or access denied. | There is no folder with this `id`, or the user does not have the "delete" access permission for the folder's site ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The user does not have access to the Sites and Stores section ||
|| `400` | `FOLDER_CONTAINS_AREAS` | Cannot delete this folder because it contains include areas. | The folder or its nested folders contain pages with include areas ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-add-folder.md)
- [{#T}](./landing-site-update-folder.md)
- [{#T}](./landing-site-get-folders.md)
- [{#T}](./landing-site-mark-folder-undelete.md)
- [{#T}](./landing-site-publication-folder.md)
- [{#T}](./landing-site-unpublic-folder.md)