# Move Block to Page landing.landing.moveblock

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "edit" access permission for the site

The method `landing.landing.moveblock` moves a block to the specified page and returns the identifier of the moved block. The block can be moved within the same page or to another page.

If the pages are already published, changes will be visible to visitors after the "Publish Changes" command in the interface or after calling the [landing.landing.publication](../methods/landing-landing-publication.md) method.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../../data-types.md) | Internal scope of the landing. It is not related to the REST scope `landing` in the method name.

The value of `scope` must correspond to the type of site [(detailed description)](../../types.md) ||
|| **lid***
[`integer`](../../../data-types.md) | Identifier of the page to which the block needs to be moved.

The page identifier can be obtained using the [landing.landing.getList](../methods/landing-landing-get-list.md) method, as well as from the results of the [landing.landing.add](../methods/landing-landing-add.md), [landing.landing.addByTemplate](../methods/landing-landing-add-by-template.md), and [landing.landing.copy](../methods/landing-landing-copy.md) methods ||
|| **block***
[`integer`](../../../data-types.md) | Identifier of the block.

The block identifier should be obtained using the [landing.block.getList](../../block/methods/landing-block-get-list.md) method with the parameter `params.edit_mode = 1`. If the block is being moved from another page, request blocks from the source page.

The block can be located on another page or on the same page `lid`. Only existing blocks that are not marked as deleted can be moved. ||
|| **params**
[`object`](../../../data-types.md) | Additional parameters for the move [(detailed description)](#params) ||
|#

### Parameter params {#params}

#|
|| **Name**
`type` | **Description** ||
|| **AFTER_ID**
[`integer`](../../../data-types.md) | Identifier of the block on the page `lid`, after which the moved block should be placed.

If the parameter is not provided, is set to `0`, or points to a block that does not exist on the page `lid`, the block will be moved to the end of the page. ||
|| **RETURN_CONTENT**
[`string`](../../../data-types.md) | If set to `Y`, the method will return an object with a success flag and data of the moved block [(detailed description)](#result-content). For any other value, the method will return only the identifier of the moved block. ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 351,
        "block": 26723,
        "params": {
          "AFTER_ID": 6429,
          "RETURN_CONTENT": "Y"
        }
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.landing.moveblock.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 351,
        "block": 26723,
        "params": {
          "AFTER_ID": 6429,
          "RETURN_CONTENT": "Y"
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.landing.moveblock.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MoveBlockResult = {
      result: boolean
      content: {
        id: number
        sections: string
        active: boolean
        access: string
        anchor: string
        php: boolean
        designed: boolean
        repoId: number | null
        content: string
        content_ext: string
        css: string[]
        js: string[]
        assetStrings: string[]
        lang: Record<string, string> | string[]
        manifest: Record<string, unknown>
        dynamicParams: unknown[]
        requiredUserAction?: unknown[]
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<MoveBlockResult>({
        method: 'landing.landing.moveblock',
        params: {
          lid: 351,
          block: 26723,
          params: {
            AFTER_ID: 6429,
            RETURN_CONTENT: 'Y',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Moved block id:', result.content.id, 'success:', result.result)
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
      async function moveBlock() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.landing.moveblock',
            params: {
              lid: 351,
              block: 26723,
              params: {
                AFTER_ID: 6429,
                RETURN_CONTENT: 'Y',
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
          console.info('Moved block id:', result.content.id, 'success:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', moveBlock)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.landing.moveblock(
            lid=351,
            block=26723,
            params={
                "AFTER_ID": 6429,
                "RETURN_CONTENT": "Y",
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
                'landing.landing.moveblock',
                [
                    'lid' => 351,
                    'block' => 26723,
                    'params' => [
                        'AFTER_ID' => 6429,
                        'RETURN_CONTENT' => 'Y',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.landing.moveblock',
        {
            lid: 351,
            block: 26723,
            params: {
                AFTER_ID: 6429,
                RETURN_CONTENT: 'Y'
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
        'landing.landing.moveblock',
        [
            'lid' => 351,
            'block' => 26723,
            'params' => [
                'AFTER_ID' => 6429,
                'RETURN_CONTENT' => 'Y',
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
    res, err := client.Core().Call(ctx, "landing.landing.moveblock", b24.Params{
    	"lid":   351,
    	"block": 26723,
    	"params": b24.Params{
    		"AFTER_ID":       6429,
    		"RETURN_CONTENT": "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.landing.moveblock: %w", err)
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
    let params = json!({
        "lid": 351,
        "block": 26723,
        "params": {"AFTER_ID": 6429, "RETURN_CONTENT": "Y"}
    });
    let result: Value = client.call_json("landing.landing.moveblock", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "result": true,
        "content": {
            "id": 26723,
            "sections": "text_image,recommended,widgets_image",
            "active": true,
            "access": "X",
            "anchor": "b383315",
            "php": false,
            "designed": true,
            "repoId": null,
            "content": "<div id=\"block26723\" data-id=\"26723\" class=\"block-wrapper block-31-3-two-cols-text-img-fix\">...</div>",
            "content_ext": "",
            "css": [],
            "js": [
                "/bitrix/js/pull/protobuf/protobuf.js?1592315491274055",
                "/bitrix/js/pull/protobuf/model.min.js?159231549114190",
                "/bitrix/js/main/core/core_promise.min.js?17647596972494",
                "/bitrix/js/rest/client/rest.client.min.js?16015491189240",
                "/bitrix/js/pull/client/pull.client.min.js?174471771449849"
            ],
            "assetStrings": [],
            "lang": [],
            "manifest": {
                "block": {
                    "name": "Text with Image on the Right",
                    "type": [
                        "page",
                        "store",
                        "smn",
                        "knowledge",
                        "group",
                        "mainpage"
                    ],
                    "section": [
                        "text_image",
                        "recommended",
                        "widgets_image"
                    ]
                },
                "timestamp": 1751467642,
                "namespace": "bitrix",
                "code": "31.3.two_cols_text_img_fix",
                "preview": "/bitrix/blocks/bitrix/31.3.two_cols_text_img_fix/preview.jpg"
            },
            "dynamicParams": []
        }
    },
    "time": {
        "start": 1774062200,
        "finish": 1774062200.463154,
        "duration": 0.4631540775299072,
        "processing": 0,
        "date_start": "2026-03-21T06:03:20+01:00",
        "date_finish": "2026-03-21T06:03:20+01:00",
        "operating_reset_at": 1774062800,
        "operating": 0
    }
}
```

### Example Response Without `RETURN_CONTENT`

```json
{
    "result": 26723,
    "time": {
        "start": 1774062265,
        "finish": 1774062265.312441,
        "duration": 0.3124408721923828,
        "processing": 0,
        "date_start": "2026-03-21T06:04:25+01:00",
        "date_finish": "2026-03-21T06:04:25+01:00",
        "operating_reset_at": 1774062865,
        "operating": 0
    }
}
```
### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../../data-types.md) \| [`object`](../../../data-types.md) | Identifier of the moved block. If `params.RETURN_CONTENT = 'Y'` is provided, the method will return an object with a success flag and block data [(detailed description)](#result-content) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
|#

### Result Object When `RETURN_CONTENT = 'Y'` {#result-content}

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | Success flag for the move. Returns `true` upon successful execution. ||
|| **content**
[`object`](../../../data-types.md) | Data of the moved block [(detailed description)](#content) ||
|#

### Content Object {#content}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Identifier of the moved block ||
|| **sections**
[`string`](../../../data-types.md) | Codes of the block sections from the manifest, concatenated into a single string separated by commas ||
|| **active**
[`boolean`](../../../data-types.md) | Active status of the block ||
|| **access**
[`string`](../../../data-types.md) | Access level to the block. Possible values:
`A` — the current user does not have permission to edit the page,
`D` — access denied,
`V` — can only edit design, which is insufficient for moving the block,
`W` — can edit content and design without deletion,
`X` — full access ||
|| **anchor**
[`string`](../../../data-types.md) | Local anchor of the block ||
|| **php**
[`boolean`](../../../data-types.md) | Indicates whether there is PHP code in the block content ||
|| **designed**
[`boolean`](../../../data-types.md) | Indicates whether the block is a designed block ||
|| **repoId**
[`integer`](../../../data-types.md) | Identifier of the REST block from the repository or `null` if the block is not linked to a REST repository ||
|| **content**
[`string`](../../../data-types.md) | Prepared HTML code of the block ||
|| **content_ext**
[`string`](../../../data-types.md) | Additional HTML code of connected extensions ||
|| **css**
[`array`](../../../data-types.md) | List of CSS resources for the block. If there are no separate CSS connections for the block, an empty array is returned ||
|| **js**
[`array`](../../../data-types.md) | List of JS resources for the block and related client libraries that need to be included for its operation.

For REST blocks of the type `repo_<ID>`, this field returns an empty array ||
|| **assetStrings**
[`array`](../../../data-types.md) | Initialization strings for resources that need to be added to the page ||
|| **lang**
[`array`](../../../data-types.md) \| [`object`](../../../data-types.md) | Language messages of connected extensions. If messages exist, this field is returned as a key-value object. If there are no additional messages, it may return an empty array ||
|| **manifest**
[`object`](../../../data-types.md) | The complete manifest of the block. The format is described in the section [Block Manifest](../../block/manifest.md) ||
|| **dynamicParams**
[`array`](../../../data-types.md) | Parameters of the dynamic block from `SOURCE_PARAMS`.

For regular static blocks, this field usually returns an empty array ||
|| **requiredUserAction**
[`array`](../../../data-types.md) | This field contains the same data as `manifest.requiredUserAction`. It is returned when the user needs to perform additional actions on the client side after moving the block ||
|#

## Error Handling

HTTP Status: **400 Bad Request**

```json
{
    "error": "BLOCK_NOT_FOUND",
    "error_description": "Block not found in the landing"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `MISSING_PARAMS` | Required parameter `lid` or `block` is missing ||
|| `LANDING_NOT_EXIST` | The page with identifier `lid` is not found or is not accessible to the current user ||
|| `ACCESS_DENIED` | The user does not have permission to call landing methods, edit the page `lid`, or edit the block's source page ||
|| `BLOCK_NOT_FOUND` | The source block with identifier `block` is not found, is not accessible to the current user, marked as deleted, provided from the published version of the page, or cannot be loaded from the source page ||
|| `BLOCK_INCOMPATIBLE_SITE_TYPE` | This block cannot be pasted onto the page: the block is not intended for the site type of the `lid` page. For example, a store block cannot be moved to a page of a `PAGE` site ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-landing-add-block.md)
- [{#T}](./landing-landing-copy-block.md)
- [{#T}](./landing-landing-cut-block.md)
- [{#T}](./landing-landing-delete-block.md)
- [{#T}](./landing-landing-down-block.md)
- [{#T}](./landing-landing-hide-block.md)
- [{#T}](./landing-landing-mark-deleted-block.md)
- [{#T}](./landing-landing-mark-undeleted-block.md)
- [{#T}](./landing-landing-show-block.md)
- [{#T}](./landing-landing-up-block.md)
- [{#T}](../methods/landing-landing-publication.md)