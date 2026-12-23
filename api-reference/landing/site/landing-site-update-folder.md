# Change Folder in landing.site.updateFolder

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "edit" access permission for the site

The method `landing.site.updateFolder` updates the parameters of a site folder.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../data-types.md) | Internal scope of the landing. It is not related to the REST scope `landing` in the method name.

Possible values: `KNOWLEDGE`, `GROUP`, `VIBE`, or the legacy value `MAINPAGE`. For sites of the `PAGE`, `STORE`, and `SMN` types, do not pass the parameter, for `VIBE`, either do not pass it or pass `VIBE` or `MAINPAGE`. For the `KNOWLEDGE` and `GROUP` knowledge bases, pass a `scope` that matches the site type [(detailed description)](../types.md) ||
|| **siteId*** 
[`integer`](../../data-types.md) | Identifier of the site to which the folder belongs.

The site identifier can be obtained using the [landing.site.getList](./landing-site-get-list.md) method ||
|| **folderId*** 
[`integer`](../../data-types.md) | Identifier of the folder to be updated.

The folder identifier can be obtained using the [landing.site.getFolders](./landing-site-get-folders.md) method ||
|| **fields*** 
[`object`](../../data-types.md) | Set of fields to update the folder [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **TITLE**
[`string`](../../data-types.md) | Title of the folder. An empty string is not allowed. If the parameter is not provided, the title does not change ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the folder for the page address, for example `services-catalog`. If the parameter is not provided, the code does not change. An empty string is not allowed.

The code must be unique among folders with the same `PARENT_ID` in this site. You cannot use the `/` character, single, double, and back quotes, `$`, `\`, `<`, `>`, parentheses and curly braces, or control characters ||
|| **PARENT_ID**
[`integer`](../../data-types.md) | Identifier of the parent folder of the same site. You cannot pass the identifier of the folder itself or of its nested folder.

If the value is `0`, `null`, or the parameter is not provided, the folder is moved to the root of the site ||
|| **INDEX_ID**
[`integer`](../../data-types.md) | Identifier of the home page of the folder. The page must belong to the same site.

You can get the page identifier with the [landing.landing.getList](../page/methods/landing-landing-get-list.md) method ||
|| **ACTIVE**
[`string`](../../data-types.md) | Folder publication flag:
- `Y` — published
- `N` — not published

If the parameter is not provided, the value does not change ||
|#

{% note warning "" %}

If `fields` does not contain `PARENT_ID`, the method moves the folder to the root of the site. To keep the folder in place, pass the current `PARENT_ID` from the [landing.site.getFolders](./landing-site-get-folders.md) response.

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
        "folderId": 736,
        "fields": {
          "TITLE": "Services Catalog",
          "CODE": "services-catalog",
          "PARENT_ID": 0,
          "INDEX_ID": 1023,
          "ACTIVE": "Y"
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.updateFolder"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "siteId": 1817,
        "folderId": 736,
        "fields": {
          "TITLE": "Services Catalog",
          "CODE": "services-catalog",
          "PARENT_ID": 0,
          "INDEX_ID": 1023,
          "ACTIVE": "Y"
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.updateFolder"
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
        method: 'landing.site.updateFolder',
        params: {
          siteId: 1817,
          folderId: 736,
          fields: {
            TITLE: 'Services Catalog',
            CODE: 'services-catalog',
            PARENT_ID: 0,
            INDEX_ID: 1023,
            ACTIVE: 'Y',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Folder updated successfully:', result)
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
      async function updateFolder() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.updateFolder',
            params: {
              siteId: 1817,
              folderId: 736,
              fields: {
                TITLE: 'Services Catalog',
                CODE: 'services-catalog',
                PARENT_ID: 0,
                INDEX_ID: 1023,
                ACTIVE: 'Y',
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
          console.info('Folder updated successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateFolder)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.update_folder(
            site_id=1817,
            folder_id=736,
            fields={
                "TITLE": "Services Catalog",
                "CODE": "services-catalog",
                "PARENT_ID": 0,
                "INDEX_ID": 1023,
                "ACTIVE": "Y",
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
                'landing.site.updateFolder',
                [
                    'siteId' => 1817,
                    'folderId' => 736,
                    'fields' => [
                        'TITLE' => 'Services Catalog',
                        'CODE' => 'services-catalog',
                        'PARENT_ID' => 0,
                        'INDEX_ID' => 1023,
                        'ACTIVE' => 'Y',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating folder: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.updateFolder',
        {
            siteId: 1817,
            folderId: 736,
            fields: {
                TITLE: 'Services Catalog',
                CODE: 'services-catalog',
                PARENT_ID: 0,
                INDEX_ID: 1023,
                ACTIVE: 'Y'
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
        'landing.site.updateFolder',
        [
            'siteId' => 1817,
            'folderId' => 736,
            'fields' => [
                'TITLE' => 'Services Catalog',
                'CODE' => 'services-catalog',
                'PARENT_ID' => 0,
                'INDEX_ID' => 1023,
                'ACTIVE' => 'Y',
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
    res, err := client.Core().Call(ctx, "landing.site.updateFolder", b24.Params{
    	"siteId":   1817,
    	"folderId": 736,
    	"fields": b24.Params{
    		"TITLE":     "Services Catalog",
    		"CODE":      "services-catalog",
    		"PARENT_ID": 0,
    		"INDEX_ID":  1023,
    		"ACTIVE":    "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.site.updateFolder: %w", err)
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
    let params = json!({
        "siteId": 1817,
        "folderId": 736,
        "fields": {
            "TITLE": "Services Catalog",
            "CODE": "services-catalog",
            "PARENT_ID": 0,
            "INDEX_ID": 1023,
            "ACTIVE": "Y"
        }
    });
    let result: Value = client.call_json("landing.site.updateFolder", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773291230,
        "finish": 1773291230.313858,
        "duration": 0.3138580322265625,
        "processing": 0,
        "date_start": "2026-03-12T07:53:50+01:00",
        "date_finish": "2026-03-12T07:53:50+01:00",
        "operating_reset_at": 1773291830,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Returns `true` if the folder was successfully updated ||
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
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: fields | The `siteId`, `folderId`, or `fields` parameter is not passed. The text lists all missing parameters ||
|| `400` | `TYPE_ERROR` | Invalid type of the call argument: fields | A non-object value is passed in `fields` ||
|| `400` | `TYPE_ERROR` | Invalid type of a call argument. | A non-numeric value is passed in `siteId` or `folderId` ||
|| `400` | `ACCESS_DENIED` | Site was not found or access was denied | There is no site with this `siteId`, or the user does not have the "edit" access permission for this site ||
|| `400` | `ACCESS_DENIED` | Folder not found or access denied. | The `folderId` or `fields.PARENT_ID` folder does not exist in the `siteId` site ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The user does not have access to the Sites and Stores section ||
|| `400` | `MOVE_RESTRICTION` | Cannot move folder. | The identifier of the folder itself or of its nested folder is passed in `fields.PARENT_ID` ||
|| `400` | `FOLDER_INDEX_OUT_OF_SITE` | The folder index page must be a page of the same site. | The page from `fields.INDEX_ID` belongs to another site or does not exist ||
|| `400` | `BX_EMPTY_REQUIRED` | The field Folder name is required. | An empty string is passed in `fields.TITLE` ||
|| `400` | `BX_EMPTY_REQUIRED` | The field Folder symbolic code is required. | An empty string is passed in `fields.CODE` ||
|| `400` | `FOLDER_IS_NOT_UNIQUE` | Folder with this name already exists | A folder with this `CODE` already exists in this site at the same nesting level ||
|| `400` | `SLASH_IS_NOT_ALLOWED` | Folder address cannot include slash characters. | The character `/` is passed in `fields.CODE` ||
|| `400` | `WRONG_CODE_CHARS` | Folder address contains forbidden characters. | A forbidden character is passed in `fields.CODE`: a quote, `$`, `\`, `<`, `>`, a bracket, or a control character ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-add-folder.md)
- [{#T}](./landing-site-get-folders.md)
- [{#T}](./landing-site-mark-folder-delete.md)
- [{#T}](./landing-site-mark-folder-undelete.md)
- [{#T}](./landing-site-publication-folder.md)
- [{#T}](./landing-site-unpublic-folder.md)