# Get the List of Page Blocks landing.block.getlist

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "view" access permission for sites

The method `landing.block.getlist` returns all blocks of the selected page in a single call: pagination is not applied.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../../data-types.md) | Internal scope for landings. It is not related to the REST scope `landing` in the method name.

The value of `scope` must correspond to the type of site [(detailed description)](../../types.md) ||
|| **lid*** 
[`integer`](../../../data-types.md) \| [`integer[]`](../../../data-types.md) | Identifier of the page or an array of page identifiers.

Page identifiers can be obtained using the method [landing.landing.getList](../../page/methods/landing-landing-get-list.md)

If `lid` is passed as an array, the method combines blocks from all specified pages into a single list. Each element in the response contains a `lid` field, which indicates the source page.

If an array is passed and at least one page is not found or is unavailable, the entire call results in an error. ||
|| **params**
[`object`](../../../data-types.md) | Additional parameters for reading the list [(detailed description)](#params) ||
|#

### Parameter params {#params}

#| 
|| **Name**
`type` | **Description** ||
|| **edit_mode**
[`boolean`](../../../data-types.md) \| [`integer`](../../../data-types.md) | If the value is cast to `true`, the method reads the draft version of the page instead of the published version.

By default — `false`. Without this parameter, the method reads only published blocks. ||
|| **deleted**
[`boolean`](../../../data-types.md) \| [`integer`](../../../data-types.md) | If the value is cast to `true`, the method returns only blocks marked as deleted.

By default — `false`. This parameter only affects the selection of blocks. It does not include the search for deleted pages, so for a page in the trash, the method will return an error.

To retrieve deleted blocks, pass `deleted: true` along with `edit_mode: true`. The `deleted` parameter alone does not switch the method to draft mode.

If `edit_mode` is not specified, the method will search for blocks only in the published version of the page. ||
|| **get_content**
[`boolean`](../../../data-types.md) \| [`integer`](../../../data-types.md) | If `true` is passed, the method will add the `content`, `css`, and `js` fields to each result element. By default — `false`.

The `content` field contains the prepared HTML of the block along with the system container of the block, not the original saved content.

If `edit_mode` is off, the method will return the HTML of the published version of the block. 
If `edit_mode` is on, the method will return the HTML of the draft. ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 2215,
        "params": {
          "edit_mode": true,
          "get_content": true
        }
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.block.getlist.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 2215,
        "params": {
          "edit_mode": true,
          "get_content": true
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.block.getlist.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each LandingBlock returned in result[]
    type LandingBlock = {
      id: number
      lid: number
      code: string
      name: string
      active: boolean
      meta: Record<string, string>
      content?: string
      css?: string[]
      js?: string[]
    }

    try {
      // landing.block.getlist has no pagination: it returns every block of the page
      // in a single response, so no list helper is needed here.
      const response = await $b24.actions.v2.call.make<LandingBlock[]>({
        method: 'landing.block.getlist',
        params: {
          lid: 2215,
          params: {
            edit_mode: true,
            get_content: true,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Blocks on page:', result.length, result)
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
      async function getBlockList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // landing.block.getlist has no pagination: it returns every block of the page
          // in a single response, so no list helper is needed here.
          const response = await $b24.actions.v2.call.make({
            method: 'landing.block.getlist',
            params: {
              lid: 2215,
              params: {
                edit_mode: true,
                get_content: true,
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
          console.info('Blocks on page:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getBlockList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.block.getlist(
            lid=2215,
            params={
                "edit_mode": True,
                "get_content": True,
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
                'landing.block.getlist',
                [
                    'lid' => 2215,
                    'params' => [
                        'edit_mode' => true,
                        'get_content' => true,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting block list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.block.getlist',
        {
            lid: 2215,
            params: {
                edit_mode: true,
                get_content: true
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
        'landing.block.getlist',
        [
            'lid' => 2215,
            'params' => [
                'edit_mode' => true,
                'get_content' => true,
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
    res, err := client.Core().Call(ctx, "landing.block.getlist", b24.Params{
    	"lid": 2215,
    	"params": b24.Params{
    		"edit_mode":   true,
    		"get_content": true,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("landing.block.getlist: %w", err)
    }

    var items []struct {
    	ID      b24.ID `json:"id"`
    	Lid     int    `json:"lid"`
    	Code    string `json:"code"`
    	Name    string `json:"name"`
    	Active  bool   `json:"active"`
    	Content string `json:"content"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Lid)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"lid": 2215, "params": {"edit_mode": true, "get_content": true}});
    let result: Value = client.call_json("landing.block.getlist", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "id": 28181,
            "lid": 2215,
            "code": "0.menu_02",
            "name": "Menu with logo on the left and menu items on the right",
            "active": true,
            "meta": {
                "LID": "2215",
                "FAVORITE_META": "Array",
                "CREATED_BY_ID": "779",
                "DATE_CREATE": "09/13/2024 10:28:08 am",
                "MODIFIED_BY_ID": "1295",
                "DATE_MODIFY": "03/26/2026 12:21:48 pm",
                "SITE_TYPE": "PAGE",
                "LANDING_TITLE": "",
                "LANDING_TPL_CODE": "bitrix.krayt_otdykh_na_prirode",
                "SITE_TPL_CODE": "empty",
                "XML_ID": "",
                "DESIGNER_MODE": ""
            },
            "content": "<div id=\"b28181\" class=\"block-wrapper block-0-menu-02\"><header class=\"landing-block u-header u-header--float u-header--sticky\">...</header></div>",
            "css": [],
            "js": []
        }
    ],
    "time": {
        "start": 1774521039,
        "finish": 1774521039.570632,
        "duration": 0.5706319808959961,
        "processing": 0,
        "date_start": "2026-03-26T13:30:39+02:00",
        "date_finish": "2026-03-26T13:30:39+02:00",
        "operating_reset_at": 1774521639,
        "operating": 0.48987889289855957
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result**
[`object[]`](../../../data-types.md) | List of blocks [(detailed description)](#block).

The method can return `result: []` without an error, for example, if:

- there are no blocks on the page for the selected reading mode
- the page has not yet been published and `params.edit_mode` is not enabled
- the `deleted` filter did not find any suitable blocks ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request. ||
|#

#### Block Object {#block}

#| 
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Identifier of the block. ||
|| **lid**
[`integer`](../../../data-types.md) | Identifier of the page to which the block belongs. ||
|| **code**
[`string`](../../../data-types.md) | Symbolic code of the block from the library, for example `0.menu_02`. ||
|| **name**
[`string`](../../../data-types.md) | Name of the block from its manifest. ||
|| **active**
[`boolean`](../../../data-types.md) | Indicator of the block's activity.

An active block is displayed on the page. An inactive block is hidden. ||
|| **meta**
[`object`](../../../data-types.md) | Service data of the block and page [(detailed description)](#meta).

All values within `meta` are returned as strings. The format of string dates depends on the language settings of Bitrix24. ||
|| **content**
[`string`](../../../data-types.md) | Prepared HTML of the block. This field is returned only if `params.get_content` is enabled.

If `params.edit_mode = false`, the method will return the HTML of the published version of the block. 
If `params.edit_mode = true`, the method will return the HTML of the draft. ||
|| **css**
[`string[]`](../../../data-types.md) | Paths to the CSS files of the block needed for its display.

This field is returned only if `params.get_content` is enabled. If there are no separate CSS resources, an empty array will be returned. ||
|| **js**
[`string[]`](../../../data-types.md) | Paths to the JS files of the block needed for its operation.

This field is returned only if `params.get_content` is enabled. If there are no separate JS resources, an empty array will be returned. ||
|#

#### Meta Object {#meta}

#| 
|| **Name**
`type` | **Description** ||
|| **LID**
[`string`](../../../data-types.md) | Identifier of the block's page in string format.

Duplicates the top-level field `lid`. ||
|| **FAVORITE_META**
[`string`](../../../data-types.md) | Service field for blocks saved to "My Blocks". It is returned as the string `Array`. ||
|| **CREATED_BY_ID**
[`string`](../../../data-types.md) | Identifier of the user who created the block. ||
|| **DATE_CREATE**
[`string`](../../../data-types.md) | Date of block creation.

The format depends on the language settings of the account. ||
|| **MODIFIED_BY_ID**
[`string`](../../../data-types.md) | Identifier of the user who last modified the block. ||
|| **DATE_MODIFY**
[`string`](../../../data-types.md) | Date of the last modification of the block.

The format depends on the language settings of the account. ||
|| **SITE_TYPE**
[`string`](../../../data-types.md) | Type of the site to which the page belongs, such as `PAGE` or `STORE`. ||
|| **LANDING_TITLE**
[`string`](../../../data-types.md) | Service field. The method does not fill it and returns an empty string even if the page has a title. The page title is returned by the [landing.landing.getList](../../page/methods/landing-landing-get-list.md) method in the `TITLE` field. ||
|| **LANDING_TPL_CODE**
[`string`](../../../data-types.md) | Code of the page template. ||
|| **SITE_TPL_CODE**
[`string`](../../../data-types.md) | Code of the site template. ||
|| **XML_ID**
[`string`](../../../data-types.md) | External identifier of the block.

If it is not specified, an empty string will be returned. ||
|| **DESIGNER_MODE**
[`string`](../../../data-types.md) | Service field of the designer mode. This method always returns an empty string in it. ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "LANDING_NOT_EXIST",
    "error_description": "Landing not found"
}
```

{% include notitle [Error Handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Code** | **Description** ||
|| `MISSING_PARAMS` | Required top-level parameter `lid` is not provided. ||
|| `LANDING_NOT_EXIST` | The page is not found, deleted, or unavailable to the current user. ||
|| `ACCESS_DENIED` | The user does not have permission to view sites. ||
|| `TYPE_ERROR` | Internal type mismatch error when calling the method. ||
|| `SYSTEM_ERROR` | Internal error during method execution. ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-block-get-content.md)
- [{#T}](./landing-block-get-by-id.md)
- [{#T}](./landing-block-get-manifest.md)
- [{#T}](./landing-block-get-manifest-file.md)