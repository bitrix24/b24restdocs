# Add a Custom Block to the Repository landing.repo.register

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with View access permission in the Sites and Stores section

The method `landing.repo.register` adds a new custom block to the repository.

The method updates the block if it already exists with the same code for the current application. If it does not exist, it creates a new one.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **code**^*^
[`string`](../../data-types.md) | Unique block code ||
|| **fields**^*^
[`object`](../../data-types.md) | Block fields [more details](#fields) ||
|| **manifest**
[`object`](../../data-types.md) | Block manifest.

See the structure of the manifest in the method [landing.block.getManifestFile](../block/methods/landing-block-get-manifest-file.md) and in the section [Manifest File](../block/manifest.md).

The method silently removes the `callbacks` and `assets.class` keys from the manifest: they are not stored, and no error is returned. The method does not accept the `widget` and `widgetvue` subtypes in `block.subtype` and returns the `UNSUPPORTED_BLOCK_SUBTYPE` error ||
|#

### Type fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME**^*^
[`string`](../../data-types.md) | Block name ||
|| **CONTENT**^*^
[`string`](../../data-types.md) | HTML content of the block. It undergoes a sanitize check before saving ||
|| **SECTIONS**^*^
[`string`](../../data-types.md) | Block categories as a comma-separated string, e.g., `cover,about` ||
|| **PREVIEW**^*^
[`string`](../../data-types.md) | Block preview URL ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Block description ||
|| **ACTIVE**
[`string`](../../data-types.md) | Block activity (`Y`/`N`) ||
|| **SITE_TEMPLATE_ID**
[`string`](../../data-types.md) | Binding of the block to the site template ||
|| **RESET**
[`string`](../../data-types.md) | If `Y` is passed, the method registers updates for blocks added to pages with the code `repo_<ID>` ||
|#

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

Example of registering a block where:
- `code` — unique block code `myblockx`
- `fields` — main parameters of the block (`NAME`, `DESCRIPTION`, `SECTIONS`, `PREVIEW`, `CONTENT`)
- `manifest` — basic manifest of the block with the description of `block` and `nodes`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "code": "myblockx",
        "fields": {
          "NAME": "Test block",
          "DESCRIPTION": "Just try!",
          "SECTIONS": "cover,about",
          "PREVIEW": "https://www.bitrix24.com/images/b24_screen.png",
          "CONTENT": "<section class=\"landing-block\"><div class=\"container\">Test</div></section>"
        },
        "manifest": {
          "block": {"name": "Test block"},
          "nodes": {
            ".landing-block-node-text": {"name": "Text", "type": "text"}
          }
        }
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.repo.register.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "code": "myblockx",
        "fields": {
          "NAME": "Test block",
          "SECTIONS": "cover,about",
          "PREVIEW": "https://www.bitrix24.com/images/b24_screen.png",
          "CONTENT": "<section class=\"landing-block\"><div class=\"container\">Test</div></section>"
        },
        "manifest": {
          "block": {"name": "Test block"}
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.repo.register.json"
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
        method: 'landing.repo.register',
        params: {
          code: 'myblockx',
          fields: {
            NAME: 'Test block',
            DESCRIPTION: 'Just try!',
            SECTIONS: 'cover,about',
            PREVIEW: 'https://www.bitrix24.com/images/b24_screen.png',
            CONTENT: '<section class="landing-block"><div class="container">Test</div></section>',
          },
          manifest: {
            block: { name: 'Test block' },
            nodes: {
              '.landing-block-node-text': { name: 'Text', type: 'text' },
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Registered block id:', result)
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
      async function registerBlock() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.repo.register',
            params: {
              code: 'myblockx',
              fields: {
                NAME: 'Test block',
                DESCRIPTION: 'Just try!',
                SECTIONS: 'cover,about',
                PREVIEW: 'https://www.bitrix24.com/images/b24_screen.png',
                CONTENT: '<section class="landing-block"><div class="container">Test</div></section>',
              },
              manifest: {
                block: { name: 'Test block' },
                nodes: {
                  '.landing-block-node-text': { name: 'Text', type: 'text' },
                },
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
          console.info('Registered block id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', registerBlock)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.repo.register(
            code="myblockx",
            fields={
                "NAME": "Test block",
                "DESCRIPTION": "Just try!",
                "SECTIONS": "cover,about",
                "PREVIEW": "https://www.bitrix24.com/images/b24_screen.png",
                "CONTENT": '<section class="landing-block"><div class="container">Test</div></section>',
            },
            manifest={
                "block": {
                    "name": "Test block",
                },
                "nodes": {
                    ".landing-block-node-text": {
                        "name": "Text",
                        "type": "text",
                    },
                },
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
                'landing.repo.register',
                [
                    'code' => 'myblockx',
                    'fields' => [
                        'NAME' => 'Test block',
                        'DESCRIPTION' => 'Just try!',
                        'SECTIONS' => 'cover,about',
                        'PREVIEW' => 'https://www.bitrix24.com/images/b24_screen.png',
                        'CONTENT' => '<section class="landing-block"><div class="container">Test</div></section>',
                    ],
                    'manifest' => [
                        'block' => ['name' => 'Test block'],
                        'nodes' => [
                            '.landing-block-node-text' => ['name' => 'Text', 'type' => 'text'],
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error calling landing.repo.register: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.repo.register',
        {
            code: 'myblockx',
            fields: {
                NAME: 'Test block',
                DESCRIPTION: 'Just try!',
                SECTIONS: 'cover,about',
                PREVIEW: 'https://www.bitrix24.com/images/b24_screen.png',
                CONTENT: '<section class="landing-block"><div class="container">Test</div></section>'
            },
            manifest: {
                block: { name: 'Test block' },
                nodes: {
                    '.landing-block-node-text': { name: 'Text', type: 'text' }
                }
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
        'landing.repo.register',
        [
            'code' => 'myblockx',
            'fields' => [
                'NAME' => 'Test block',
                'DESCRIPTION' => 'Just try!',
                'SECTIONS' => 'cover,about',
                'PREVIEW' => 'https://www.bitrix24.com/images/b24_screen.png',
                'CONTENT' => '<section class="landing-block"><div class="container">Test</div></section>',
            ],
            'manifest' => [
                'block' => ['name' => 'Test block'],
            ],
        ]
    );

    echo '<pre>';
    print_r($result);
    echo '</pre>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "landing.repo.register", b24.Params{
    	"code": "myblockx",
    	"fields": b24.Params{
    		"NAME":        "Test block",
    		"DESCRIPTION": "Just try!",
    		"SECTIONS":    "cover,about",
    		"PREVIEW":     "https://www.bitrix24.com/images/b24_screen.png",
    		"CONTENT":     "<section class=\"landing-block\"><div class=\"container\">Test</div></section>",
    	},
    	"manifest": b24.Params{
    		"block": b24.Params{
    			"name": "Test block",
    		},
    		"nodes": b24.Params{
    			".landing-block-node-text": b24.Params{
    				"name": "Text",
    				"type": "text",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.repo.register: %w", err)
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
        "code": "myblockx",
        "fields": {
            "NAME": "Test block",
            "DESCRIPTION": "Just try!",
            "SECTIONS": "cover,about",
            "PREVIEW": "https://app.example/images/b24_screen.png",
            "CONTENT": "<section class=\"landing-block\"><div class=\"container\">Test</div></section>"
        },
        "manifest": {
            "block": {"name": "Test block"},
            "nodes": {
                ".landing-block-node-text": {"name": "Text", "type": "text"}
            }
        }
    });
    let result: Value = client.call_json("landing.repo.register", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 7,
    "time": {
        "start": 1774879194,
        "finish": 1774879194.526507,
        "duration": 0.5265069007873535,
        "processing": 0,
        "date_start": "2026-03-30T16:59:54+02:00",
        "date_finish": "2026-03-30T16:59:54+02:00",
        "operating_reset_at": 1774879794,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Identifier of the added or updated block in the repository ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "MANIFEST_INTERSECT_IMG",
    "error_description": "The editable manifest element \".landing-block-node-text\" cannot have a style type of \"Image\". Change the style type."
}
```

```json
{
    "error": "ERROR_ARGUMENT",
    "error_description": "The value of an argument 'code' has an invalid type",
    "argument": "code"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `ACCESS_DENIED` | Insufficient permissions | User did not pass general access checks ||
|| `ERROR_ARGUMENT` | Invalid argument type | An argument was passed in an incorrect type. The name of the argument is returned in the `argument` field ||
|| `MISSING_PARAMS` | Insufficient call parameters | A required parameter (`code` or `fields`) was not passed ||
|| `REQUIRED_FIELD_NO_EXISTS` | Missing required field | One of the fields was not passed: `NAME`, `CONTENT`, `SECTIONS`, `PREVIEW` ||
|| `MANIFEST_INTERSECT_IMG` | Type conflict in the manifest | A `node` and a style with type `background`, `block-default`, or `block-border` are set for one selector ||
|| `CONTENT_IS_BAD` | Unsafe block content | The `fields.CONTENT` field did not pass the sanitize check ||
|| `PRESET_CONTENT_IS_BAD` | Unsafe preset content | Unsafe content in `manifest.cards[*].presets[*]` ||
|| `UNSUPPORTED_BLOCK_TYPE` | Unsupported block type | The method code checks the restriction on `MAINPAGE` in `manifest.block.type` ||
|| `UNSUPPORTED_BLOCK_SUBTYPE` | Unsupported block subtype | `widget` or `widgetvue` was passed in `manifest.block.subtype` ||
|| `insufficient_scope` | Insufficient scope for the token | The token does not contain the `landing` scope ||
|| `SYSTEM_ERROR` | Internal error | Execution error on the server side ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-repo-check-content.md)
- [{#T}](./landing-repo-get-list.md)
- [{#T}](./landing-repo-unregister.md)
- [{#T}](./index.md)
