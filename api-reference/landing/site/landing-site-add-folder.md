# Add Folder to Site landing.site.addFolder

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "edit" access permission for the site

The method `landing.site.addFolder` creates a folder in the specified site and returns the identifier of the created folder.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../data-types.md) | Internal scope of the landing pages. It is not related to the REST scope `landing` in the method name.

Possible values: `KNOWLEDGE`, `GROUP`, `VIBE`, or the legacy value `MAINPAGE`. For sites of the `PAGE`, `STORE`, and `SMN` types, do not pass the parameter, for `VIBE`, either do not pass it or pass `VIBE` or `MAINPAGE`. For the `KNOWLEDGE` and `GROUP` knowledge bases, pass a `scope` that matches the site type [(detailed description)](../types.md) ||
|| **siteId*** 
[`integer`](../../data-types.md) | Identifier of the site where the folder needs to be created.

The site identifier can be obtained using the method [landing.site.getList](./landing-site-get-list.md) or from the result of the method [landing.site.add](./landing-site-add.md) ||
|| **fields*** 
[`object`](../../data-types.md) | Set of fields for the folder being created [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **TITLE*** 
[`string`](../../data-types.md) | Title of the folder. A value longer than `255` characters is truncated without an error ||
|| **CODE** 
[`string`](../../data-types.md) | Symbolic code of the folder for the page address, for example `catalog`. A value longer than `255` characters is truncated without an error.

The code must be unique among folders with the same `PARENT_ID` in this site. You cannot use the `/` character, single, double, and back quotes, `$`, `\`, `<`, `>`, parentheses and curly braces, or control characters.

If not provided or empty, the code is generated from `TITLE` using transliteration: spaces and punctuation marks are removed, for example `New Folder` → `newfolder`. If the code is empty after transliteration, a random string of `12` characters is created ||
|| **PARENT_ID** 
[`integer`](../../data-types.md) | Identifier of the parent folder of the same site. You can get it with the [landing.site.getFolders](./landing-site-get-folders.md) method.

If the value is `0`, `null`, or the parameter is not passed, the folder is created at the root of the site ||
|| **ACTIVE** 
[`string`](../../data-types.md) | Folder publication flag:
- `Y` — published
- `N` — not published

Default is `N`. Any value other than `Y` is saved as `N` ||
|#

{% note warning "" %}

The method does not check that the folder from `PARENT_ID` exists and belongs to this site. Pass an identifier from the [landing.site.getFolders](./landing-site-get-folders.md) response for the same `siteId`.

{% endnote %}

{% note tip "" %}

`ACTIVE: "Y"` publishes only the folder being created. To publish the folder together with its parent folders, call [landing.site.publicationFolder](./landing-site-publication-folder.md).

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "siteId": 1817,
        "fields": {
          "TITLE": "New Folder",
          "CODE": "new-folder",
          "ACTIVE": "Y",
          "PARENT_ID": 736
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.addFolder"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "siteId": 1817,
        "fields": {
          "TITLE": "New Folder",
          "CODE": "new-folder",
          "ACTIVE": "Y",
          "PARENT_ID": 736
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.addFolder"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'landing.site.addFolder',
        params: {
          siteId: 1817,
          fields: {
            TITLE: 'New Folder',
            CODE: 'new-folder',
            ACTIVE: 'Y',
            PARENT_ID: 736,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created folder ID:', result)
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
      async function addFolder() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.addFolder',
            params: {
              siteId: 1817,
              fields: {
                TITLE: 'New Folder',
                CODE: 'new-folder',
                ACTIVE: 'Y',
                PARENT_ID: 736,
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
          console.info('Created folder ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addFolder)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.add_folder(
            site_id=1817,
            fields={
                "TITLE": "New Folder",
                "CODE": "new-folder",
                "ACTIVE": "Y",
                "PARENT_ID": 736,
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
                'landing.site.addFolder',
                [
                    'siteId' => 1817,
                    'fields' => [
                        'TITLE' => 'New Folder',
                        'CODE' => 'new-folder',
                        'ACTIVE' => 'Y',
                        'PARENT_ID' => 736,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding folder: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.addFolder',
        {
            siteId: 1817,
            fields: {
                TITLE: 'New Folder',
                CODE: 'new-folder',
                ACTIVE: 'Y',
                PARENT_ID: 736
            }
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
        'landing.site.addFolder',
        [
            'siteId' => 1817,
            'fields' => [
                'TITLE' => 'New Folder',
                'CODE' => 'new-folder',
                'ACTIVE' => 'Y',
                'PARENT_ID' => 736,
            ],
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
    res, err := client.Core().Call(ctx, "landing.site.addFolder", b24.Params{
    	"siteId": 1817,
    	"fields": b24.Params{
    		"TITLE":     "New Folder",
    		"CODE":      "new-folder",
    		"ACTIVE":    "Y",
    		"PARENT_ID": 736,
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.site.addFolder: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("result:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "siteId": 1817,
        "fields": {
            "TITLE": "New Folder",
            "CODE": "new-folder",
            "ACTIVE": "Y",
            "PARENT_ID": 736
        }
    });
    let result: Value = client.call_json("landing.site.addFolder", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 89,
    "time": {
        "start": 1773169396,
        "finish": 1773169396.875899,
        "duration": 0.875899076461792,
        "processing": 0,
        "date_start": "2026-03-10T22:03:16+01:00",
        "date_finish": "2026-03-10T22:03:16+01:00",
        "operating_reset_at": 1773169996,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Identifier of the created folder ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Site not found or access to it is denied."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: siteId | The `siteId` or `fields` parameter is not passed. The text lists all missing parameters ||
|| `400` | `TYPE_ERROR` | Invalid type of the call argument: fields | A non-object value is passed in `fields` ||
|| `400` | `TYPE_ERROR` | Invalid type of a call argument. | A non-numeric value is passed in `siteId` ||
|| `400` | `ACCESS_DENIED` | Site was not found or access was denied | There is no site with this `siteId`, or the user does not have the "edit" access permission for this site ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The user does not have access to the Sites and Stores section ||
|| `400` | `BX_EMPTY_REQUIRED` | The field Folder name is required. | `fields.TITLE` is not passed or an empty string is passed ||
|| `400` | `FOLDER_IS_NOT_UNIQUE` | Folder with this name already exists | A folder with this `CODE` already exists in this site at the same nesting level ||
|| `400` | `SLASH_IS_NOT_ALLOWED` | Folder address cannot include slash characters. | The character `/` is passed in `fields.CODE` ||
|| `400` | `WRONG_CODE_CHARS` | Folder address contains forbidden characters. | A forbidden character is passed in `fields.CODE`: a quote, `$`, `\`, `<`, `>`, a bracket, or a control character ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-update-folder.md)
- [{#T}](./landing-site-get-folders.md)
- [{#T}](./landing-site-mark-folder-delete.md)
- [{#T}](./landing-site-mark-folder-undelete.md)
- [{#T}](./landing-site-publication-folder.md)
- [{#T}](./landing-site-unpublic-folder.md)