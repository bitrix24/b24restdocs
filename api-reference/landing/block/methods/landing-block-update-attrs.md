# Change Attributes of Block Elements landing.block.updateattrs

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "edit" access permission for the site

The method `landing.block.updateattrs` updates the attributes of HTML elements within a block in the draft of a page.

This method does not change the text, the entire HTML code of the block, or styles. It only updates the attribute values of already existing elements, such as `href`, `target`, `alt`, `title`, `data-*`, and `aria-*`.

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
[`object`](../../../data-types.md) | Set of attributes to update [(detailed description)](#data) ||
|#

### Parameter data {#data}

#|
|| **Key**
`type` | **Description** ||
|| **<selector>**
[`object`](../../../data-types.md) | The key must match the CSS selector from the block's manifest. The value must be an object of the form `{ '<attribute>': <value> }`.

The method finds elements by the selector and assigns them new attribute values. If the selector appears multiple times, you can specify the position using `@`, for example, `.landing-block-node-text@1`. Positions are numbered starting from `0`.

If the position is not specified, the method updates all found elements with that selector ||
|#

The allowed selectors and attributes are taken from the `style.nodes`, `attrs`, `cards`, and `style.block` sections of the block's manifest. You can check them using the [landing.block.getmanifest](./landing-block-get-manifest.md) method. If you are checking a block from the version of the page for editing, pass the parameter `params.edit_mode = 1` to `landing.block.getmanifest`.

If the required attribute is described only in the `nodes` section of the manifest, use [landing.block.updatenodes](./landing-block-update-nodes.md). If the selector or attribute is not present in the supported sections of the manifest, the method will ignore it without an error.

Use the method when you need to change the settings of an element through attributes, rather than its content. For example, you can change the link of a button, the `target` for opening in a new tab, the `alt` for an image, or `data-*` for a form.

For instance, in the CRM form block, the method allows you to change the `data-b24form` attribute of the `.bitrix24forms` element and connect a different form. The acceptable values for such an attribute should be taken from the manifest of the specific block.

Strings, numbers, and boolean values are saved as HTML attributes. If you pass an array or object, the method converts them into a JSON string. The data format must match the type of the attribute specified in the block's manifest. The method does not check whether the passed value is suitable for the logic of a specific block, so it is better to refer to the manifest. Examples of formats for different types of attributes can be found in the article [Attribute Types](../attributes.md#attribute-types).

For example, if a repeating element in the manifest allows the attribute `data-test-checkbox`, the request for the second card might look like this:

```json
{
    ".container-fluid@1": {
        "data-test-checkbox": [1, 2, 3]
    }
}
```

For example, if there is a button in the block:

```html
<a class="landing-block-node-button" href="/old/" target="_self">Buy</a>
```

If you pass the following data:

```json
{
    ".landing-block-node-button": {
        "href": "/catalog/",
        "target": "_blank"
    }
}
```

The button text will not change, but the method will update its attributes. After the call, the button will link to `/catalog/` and open in a new tab.

To change the attributes of the block wrapper, pass the actual identifier in the format `#block<blockId>`, for example, `#block6058`. You cannot pass `#wrapper` as a key in `data`: such a request will not work.

For dynamic block and component parameters, use [landing.block.updatenodes](./landing-block-update-nodes.md).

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
          ".bitrix24forms": {
            "data-b24form": "#crmFormInline45",
            "data-b24form-use-style": "N"
          }
        }
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.block.updateattrs.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 313,
        "block": 6134,
        "data": {
          ".bitrix24forms": {
            "data-b24form": "#crmFormInline45",
            "data-b24form-use-style": "N"
          }
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.block.updateattrs.json"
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
        method: 'landing.block.updateattrs',
        params: {
          lid: 313,
          block: 6134,
          data: {
            '.bitrix24forms': {
              'data-b24form': '#crmFormInline45',
              'data-b24form-use-style': 'N',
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
        console.info('Update attributes result:', result)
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
      async function updateBlockAttrs() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.block.updateattrs',
            params: {
              lid: 313,
              block: 6134,
              data: {
                '.bitrix24forms': {
                  'data-b24form': '#crmFormInline45',
                  'data-b24form-use-style': 'N',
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
          console.info('Update attributes result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateBlockAttrs)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.block.updateattrs(
            lid=313,
            block=6134,
            data={
                ".bitrix24forms": {
                    "data-b24form": "#crmFormInline45",
                    "data-b24form-use-style": "N",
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
                'landing.block.updateattrs',
                [
                    'lid' => 313,
                    'block' => 6134,
                    'data' => [
                        '.bitrix24forms' => [
                            'data-b24form' => '#crmFormInline45',
                            'data-b24form-use-style' => 'N',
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
        echo 'Error updating block attributes: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.block.updateattrs',
        {
            lid: 313,
            block: 6134,
            data: {
                '.bitrix24forms': {
                    'data-b24form': '#crmFormInline45',
                    'data-b24form-use-style': 'N'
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
        'landing.block.updateattrs',
        [
            'lid' => 313,
            'block' => 6134,
            'data' => [
                '.bitrix24forms' => [
                    'data-b24form' => '#crmFormInline45',
                    'data-b24form-use-style' => 'N',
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
    res, err := client.Core().Call(ctx, "landing.block.updateattrs", b24.Params{
    	"lid":   313,
    	"block": 6134,
    	"data": b24.Params{
    		".bitrix24forms": b24.Params{
    			"data-b24form":           "#crmFormInline45",
    			"data-b24form-use-style": "N",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.block.updateattrs: %w", err)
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
            ".bitrix24forms": {
                "data-b24form": "#crmFormInline45",
                "data-b24form-use-style": "N"
            }
        }
    });
    let result: Value = client.call_json("landing.block.updateattrs", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1774442460,
        "finish": 1774442460.28751,
        "duration": 0.2875099182128906,
        "processing": 0,
        "date_start": "2026-03-25T11:01:00+01:00",
        "date_finish": "2026-03-25T11:01:00+01:00",
        "operating_reset_at": 1774443060,
        "operating": 0.09410285949707031
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | The result of updating the attributes. Upon successful execution, the method returns `true` ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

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
|| `LANDING_NOT_EXIST` | The page with identifier `lid` is not found or is not accessible to the current user ||
|| `BLOCK_NOT_FOUND` | The block with identifier `block` is not found on the page `lid` or is not accessible in the version of the page for editing ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-block-update-nodes.md)
- [{#T}](./landing-block-update-styles.md)
- [{#T}](./landing-block-get-list.md)
- [{#T}](./landing-block-get-manifest.md)
- [{#T}](../../page/methods/landing-landing-publication.md)