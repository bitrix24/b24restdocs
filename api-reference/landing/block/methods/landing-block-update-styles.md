# Update Styles for landing.block.updateStyles

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "edit" access permission for the site

The method `landing.block.updateStyles` updates the CSS classes and inline styles of block elements in the draft of a page.

If the page is already published, changes will be visible to visitors after re-publishing through the interface or using the [landing.landing.publication](../../page/methods/landing-landing-publication.md) method.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../../data-types.md) | Internal scope of landings. It is not related to the REST scope `landing` in the method name.

The value of `scope` must correspond to the type of site [(detailed description)](../../types.md) ||
|| **lid*** 
[`integer`](../../../data-types.md) | Identifier of the page.

The page identifier can be obtained using the [landing.landing.getList](../../page/methods/landing-landing-get-list.md) method ||
|| **block*** 
[`integer`](../../../data-types.md) | Identifier of the block in the version of the page for editing.

The block identifier can be obtained using the [landing.block.getlist](./landing-block-get-list.md) method with the parameter `params.edit_mode = 1`. If you pass the block identifier from the published version of the page, the method may return an error ||
|| **data*** 
[`object`](../../../data-types.md) | Object format:

```json
{
    "<selector>": {
        "classList": [],
        "affect": [],
        "style": {}
    }
}
```

where:
- `<selector>` — CSS selector from the block manifest or `#wrapper`,
- `classList` — list of CSS classes for the element after the update,
- `affect` — list of CSS properties to be removed from nested elements,
- `style` — set of inline styles for the element itself.

A detailed description of the selector value is provided [below](#selector-value) ||
|| **preventHistory**
[`boolean`](../../../data-types.md) | If `true` is passed, the method will not add the change to the page history.

Default is `false`.

If `data` contains several selectors and at least one of them has the `styleImage` key, changes to all selectors are added to the history as a single step ||
|| **returnStyleImageFiles**
[`boolean`](../../../data-types.md) | If `true` is passed, the method returns a `styleImageFiles` object with the IDs of the background files saved via the `styleImage` key instead of `true`. [Response description](#style-image-files).

Default is `false` ||
|#

### Parameter data {#data}

#|
|| **Key**
`type` | **Description** ||
|| **<selector>**
[`string`](../../../data-types.md) \| [`array`](../../../data-types.md) \| [`object`](../../../data-types.md) | CSS selector from the `style` section of the block manifest or the special selector `#wrapper` for the block wrapper.

If the same selector appears multiple times, you can specify the position using `@`, for example, `.landing-block-node-text@1`. Positions are numbered starting from `0`. If the position is not specified, the method applies changes to all found elements with this selector.

The format of the value depends on the data being passed [(detailed description)](#selector-value) ||
|#

The method only processes selectors that are described in the block manifest. The special selector `#wrapper` allows you to change the block wrapper. A list of available selectors can be obtained using the [landing.block.getmanifest](./landing-block-get-manifest.md) method.

### Selector Value {#selector-value}

#|
|| **Name**
`type` | **Description** ||
|| **classList**
[`array`](../../../data-types.md) | List of CSS classes for the element after the update.

The method completely replaces the `class` attribute instead of adding classes to the current list.

If the selector value is passed as an object, the field is required. Without `classList`, the method treats the whole object as a list of classes: `style` and `affect` are not applied, and `Array` is written to the `class` attribute ||
|| **affect**
[`array`](../../../data-types.md) | List of CSS properties to be removed from the inline styles of all nested elements of the found node. For example, `["text-align", "color"]` ||
|| **style**
[`object`](../../../data-types.md) | Set of inline styles for the found element in the format `{ "css-property": "value" }`. The method merges the passed values with the current `style` attribute.

To remove a property and restore its default value, pass an empty string for it: `{ "color": "" }`. A string of spaces only works the same way.

If the field is not passed and the element does not have a `background-image`, the current inline style remains unchanged. If `background-image` is already set, the method retains only this property and removes other inline styles ||
|| **styleImage**
[`object`](../../../data-types.md) | Background image of the element. Works for the `#wrapper` block wrapper and for nodes with the `styleimg` type in the block manifest. The node type is returned by the [landing.block.getcontent](./landing-block-get-content.md) method in `manifest.nodes`. [Object description](#style-image) ||
|#

#### styleImage Object {#style-image}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Background file ID. The file must be uploaded to this block with the [landing.block.uploadfile](./landing-block-upload-file.md) method; otherwise, the background does not change.

To set a background from an external URL, pass `0` and the image URL in `src` ||
|| **id2x**
[`integer`](../../../data-types.md) | Background file ID for high-density screens. This file must also be uploaded to the block ||
|| **src**
[`string`](../../../data-types.md) | Background image URL. Used only if `id` is `0` ||
|| **src2x**
[`string`](../../../data-types.md) | Background image URL for high-density screens. Used together with `src` ||
|#

Example: set the block wrapper background to a file uploaded to the block and retrieve the IDs of the saved files.

```json
{
    "lid": 313,
    "block": 6134,
    "data": {
        "#wrapper": {
            "classList": ["landing-block", "g-bg-gray-light-v5"],
            "styleImage": {
                "id": 41691
            }
        }
    },
    "returnStyleImageFiles": true
}
```

Instead of an object, you can pass a string with a single class or an array of classes directly. This format is equivalent to the `classList` field.

{% note warning %}

If system classes of the block, such as `landing-block-node-text`, are not included in `classList`, the element may stop being editable through the interface. The method completely replaces the class list.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 313,
        "block": 6134,
        "data": {
          ".landing-block-node-text": {
            "classList": [
              "landing-block-node-text",
              "g-color-white",
              "text-right"
            ],
            "affect": [
              "text-align",
              "color"
            ],
            "style": {
              "font-weight": "700"
            }
          }
        }
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.block.updateStyles.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 313,
        "block": 6134,
        "data": {
          ".landing-block-node-text": {
            "classList": [
              "landing-block-node-text",
              "g-color-white",
              "text-right"
            ],
            "affect": [
              "text-align",
              "color"
            ],
            "style": {
              "font-weight": "700"
            }
          }
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.block.updateStyles.json"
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
        method: 'landing.block.updateStyles',
        params: {
          lid: 313,
          block: 6134,
          data: {
            '.landing-block-node-text': {
              classList: [
                'landing-block-node-text',
                'g-color-white',
                'text-right',
              ],
              affect: [
                'text-align',
                'color',
              ],
              style: {
                'font-weight': '700',
              },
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
        console.info('Styles updated:', result)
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
      async function updateBlockStyles() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.block.updateStyles',
            params: {
              lid: 313,
              block: 6134,
              data: {
                '.landing-block-node-text': {
                  classList: [
                    'landing-block-node-text',
                    'g-color-white',
                    'text-right',
                  ],
                  affect: [
                    'text-align',
                    'color',
                  ],
                  style: {
                    'font-weight': '700',
                  },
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
          console.info('Styles updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateBlockStyles)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        # The method has no dedicated wrapper in b24pysdk, so call it by name
        bitrix_response = bitrix_token.call_method(
            "landing.block.updateStyles",
            {
                "lid": 313,
                "block": 6134,
                "data": {
                    ".landing-block-node-text": {
                        "classList": [
                            "g-font-size-18",
                            "g-color-gray-dark-v2",
                        ],
                        "affect": [
                            "text",
                        ],
                        "style": {
                            "font-weight": "600",
                        },
                    },
                },
            },
        )
        result = bitrix_response["result"]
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
                'landing.block.updateStyles',
                [
                    'lid' => 313,
                    'block' => 6134,
                    'data' => [
                        '.landing-block-node-text' => [
                            'classList' => [
                                'landing-block-node-text',
                                'g-color-white',
                                'text-right',
                            ],
                            'affect' => [
                                'text-align',
                                'color',
                            ],
                            'style' => [
                                'font-weight' => '700',
                            ],
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating block styles: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.block.updateStyles',
        {
            lid: 313,
            block: 6134,
            data: {
                '.landing-block-node-text': {
                    classList: [
                        'landing-block-node-text',
                        'g-color-white',
                        'text-right'
                    ],
                    affect: [
                        'text-align',
                        'color'
                    ],
                    style: {
                        'font-weight': '700'
                    }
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
        'landing.block.updateStyles',
        [
            'lid' => 313,
            'block' => 6134,
            'data' => [
                '.landing-block-node-text' => [
                    'classList' => [
                        'landing-block-node-text',
                        'g-color-white',
                        'text-right',
                    ],
                    'affect' => [
                        'text-align',
                        'color',
                    ],
                    'style' => [
                        'font-weight' => '700',
                    ],
                ],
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
    res, err := client.Core().Call(ctx, "landing.block.updateStyles", b24.Params{
    	"lid":   313,
    	"block": 6134,
    	"data": b24.Params{
    		".landing-block-node-text": b24.Params{
    			"classList": []string{"landing-block-node-text", "g-color-white", "text-right"},
    			"affect":    []string{"text-align", "color"},
    			"style": b24.Params{
    				"font-weight": "700",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.block.updateStyles: %w", err)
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
        "lid": 313,
        "block": 6134,
        "data": {
            ".landing-block-node-text": {
                "classList": [
                    "landing-block-node-text",
                    "g-color-white",
                    "text-right"
                ],
                "affect": ["text-align", "color"],
                "style": {"font-weight": "700"}
            }
        }
    });
    let result: Value = client.call_json("landing.block.updateStyles", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1774520356,
        "finish": 1774520356.142134,
        "duration": 0.1421339511871338,
        "processing": 0,
        "date_start": "2026-03-26T13:19:16+02:00",
        "date_finish": "2026-03-26T13:19:16+02:00",
        "operating_reset_at": 1774520956,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) \| [`object`](../../../data-types.md) | Result of the style update. Upon successful execution, the method returns `true`.

If `returnStyleImageFiles: true` is passed, the method returns a `styleImageFiles` object. [Object description](#style-image-files) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
|#

#### styleImageFiles Object {#style-image-files}

The object keys are the selectors from `data` that have `styleImage` passed. Each value is an array of the elements found by the selector, in the order of their positions. Each element has two fields:

- `id` — background file ID, `0` for a background from an external URL
- `id2x` — background file ID for high-density screens, `0` if there is no such file

```json
{
    "result": {
        "styleImageFiles": {
            "#wrapper": [
                {
                    "id": 41691,
                    "id2x": 0
                }
            ]
        }
    }
}
```

## Error Handling

HTTP Status: **400**

```json
{
    "error": "BLOCK_NOT_FOUND",
    "error_description": "Block not found"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `MISSING_PARAMS` | Required parameter `lid`, `block`, or `data` is missing ||
|| `ACCESS_DENIED` | Insufficient permissions to edit the site ||
|| `LANDING_NOT_EXIST` | Page with identifier `lid` not found or not accessible to the current user ||
|| `BLOCK_NOT_FOUND` | Block with identifier `block` not found on page `lid` or not accessible in the version of the page for editing ||
|| `TYPE_ERROR` | Incorrect type of one of the method parameters, for example, `data` in an unsuitable format ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-block-update-nodes.md)
- [{#T}](./landing-block-update-attrs.md)
- [{#T}](./landing-block-get-list.md)
- [{#T}](./landing-block-get-manifest.md)
- [{#T}](../../page/methods/landing-landing-publication.md)