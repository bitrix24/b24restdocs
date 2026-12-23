# Get a List of Templates for Creating Websites landing.demos.getSiteList

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with View access permission in the Sites section

The method `landing.demos.getSiteList` retrieves a list of file demo templates for websites.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **type**^*^
[`string`](../../data-types.md) | Template type.

Possible values:
- `page` — templates for pages
- `store` — templates for stores
- `knowledge` — templates for knowledge bases
- `group` — templates for groups
- `mainpage` — templates for main pages ||
|| **filter**
[`object`](../../data-types.md) | Object format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n
}
```

where:
- `field_n` — filter field
- `value_n` — filter value

Filtering is applied to the top-level fields of the template object.

You can filter by fields from the [Website Template Type](#site-template). Nested fields (e.g., `DATA.*`) are not considered in the filter ||
|#

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

Example of retrieving a list of website templates, where:
- `type` — code of the template set
- `filter` — filter by website template fields

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "type": "page",
        "filter": {
          "TYPE": "page"
        }
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.demos.getSiteList.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "type": "page",
        "filter": {
          "TYPE": "page"
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.demos.getSiteList.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type SiteListResult = Record<string, SiteTemplate>

    type SiteTemplate = {
      ID: string,
      XML_ID: string,
      TYPE: string[] | string,
      TITLE: string,
      ACTIVE: boolean,
      PUBLICATION: boolean,
      LOCK_DELETE: boolean,
      AVAILABLE: boolean,
      SINGLETON: boolean,
      SECTION: string[],
      DESCRIPTION: string,
      PREVIEW: string,
      PREVIEW2X: string,
      PREVIEW3X: string,
      APP_CODE: string,
      REST: number,
      DATA: Record<string, unknown>,
    }

    try {
      const response = await $b24.actions.v2.call.make<SiteListResult>({
        method: 'landing.demos.getSiteList',
        params: {
          type: 'page',
          filter: {
            TYPE: 'page',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Site demo templates:', Object.keys(result))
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
      async function fetchSiteList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.demos.getSiteList',
            params: {
              type: 'page',
              filter: {
                TYPE: 'page',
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
          console.info('Site demo templates:', Object.keys(result))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchSiteList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.demos.get_site_list(
            type="page",
            filter={
                "TYPE": "page",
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
                'landing.demos.getSiteList',
                [
                    'type' => 'page',
                    'filter' => [
                        'TYPE' => 'page',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting site demo list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.demos.getSiteList',
        {
            type: 'page',
            filter: {
                TYPE: 'page'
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
        'landing.demos.getSiteList',
        [
            'type' => 'page',
            'filter' => [
                'TYPE' => 'page',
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
    res, err := client.Core().Call(ctx, "landing.demos.getSiteList", b24.Params{
    	"type": "page",
    	"filter": b24.Params{
    		"TYPE": "page",
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.demos.getSiteList: %w", err)
    }

    // The method wraps the response in an object with the "empty" key.
    raw, ok := b24.Unwrap(res.Result, "empty")
    if !ok {
    	return fmt.Errorf("no empty key in the response")
    }

    var item struct {
    	ID          string `json:"ID"`
    	XMLID       string `json:"XML_ID"`
    	Title       string `json:"TITLE"`
    	Active      bool   `json:"ACTIVE"`
    	Publication bool   `json:"PUBLICATION"`
    	LockDelete  bool   `json:"LOCK_DELETE"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.XMLID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"type": "page", "filter": {"TYPE": "page"}});
    let result: Value = client.call_json("landing.demos.getSiteList", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "empty": {
            "ID": "empty",
            "XML_ID": "empty",
            "TYPE": ["KNOWLEDGE", "GROUP", "PAGE", "MAINPAGE"],
            "TITLE": "Empty Template",
            "ACTIVE": true,
            "PUBLICATION": false,
            "LOCK_DELETE": false,
            "AVAILABLE": true,
            "SINGLETON": false,
            "SECTION": [],
            "DESCRIPTION": "Create your own website from scratch and attract customers!",
            "PREVIEW": "//bitrix24.com/bitrix/components/bitrix/landing.demo/data/site/empty/preview.jpg",
            "PREVIEW2X": "//bitrix24.com/bitrix/components/bitrix/landing.demo/data/site/empty/preview@2x.jpg",
            "PREVIEW3X": "//bitrix24.com/bitrix/components/bitrix/landing.demo/data/site/empty/preview@3x.jpg",
            "APP_CODE": "",
            "REST": 0,
            "DATA": {
                "name": "Empty Template",
                "items": [],
                "encoded": true,
                "charset": "UTF-8"
            }
        }
    },
    "time": {
        "start": 1774623040,
        "finish": 1774623040.337361,
        "duration": 0.33736109733581543,
        "processing": 0,
        "date_start": "2026-03-27T17:50:40+01:00",
        "date_finish": "2026-03-27T17:50:40+01:00",
        "operating_reset_at": 1774623640,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Map of website demo templates in the format:

```
{
    "template_code": site_template
}
```

where:
- `template_code` — template code
- `site_template` — template object [more details](#site-template)

If no suitable templates are found, the method returns an empty array `result: []`.

The composition of template fields may vary and depends on the specific template ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

### Website Template Type {#site-template}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Template identifier ||
|| **XML_ID**
[`string`](../../data-types.md) | External template code ||
|| **TYPE**
[`string[]`](../../data-types.md) \| [`string`](../../data-types.md) | Types for which the template is available.

For file templates, an array is usually returned; for registered application templates, a string ||
|| **TITLE**
[`string`](../../data-types.md) | Template title ||
|| **ACTIVE**
[`boolean`](../../data-types.md) | Active status ||
|| **PUBLICATION**
[`boolean`](../../data-types.md) | Publication availability status ||
|| **LOCK_DELETE**
[`boolean`](../../data-types.md) | Deletion prohibition status ||
|| **AVAILABLE**
[`boolean`](../../data-types.md) | Template availability status ||
|| **SINGLETON**
[`boolean`](../../data-types.md) | Singleton status ||
|| **SECTION**
[`string[]`](../../data-types.md) | Template sections ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Template description ||
|| **PREVIEW**
[`string`](../../data-types.md) | Preview 1x ||
|| **PREVIEW2X**
[`string`](../../data-types.md) | Preview 2x ||
|| **PREVIEW3X**
[`string`](../../data-types.md) | Preview 3x ||
|| **APP_CODE**
[`string`](../../data-types.md) | Application code ||
|| **REST**
[`integer`](../../data-types.md) | REST template status ||
|| **DATA**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Template data from file source [more details](#site-template-data).

For registered application templates, an empty array may be returned ||
|#

### Template DATA Type {#site-template-data}

#|
|| **Name**
`type` | **Description** ||
|| **code**
[`string`](../../data-types.md) | Template code in export data ||
|| **name**
[`string`](../../data-types.md) | Template name in export data ||
|| **type**
[`string[]`](../../data-types.md) | Template types.

Possible values:
- `page` — templates for pages
- `store` — templates for stores
- `knowledge` — templates for knowledge bases
- `group` — templates for groups
- `mainpage` — templates for main pages ||
|| **description**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Template description ||
|| **active**
[`boolean`](../../data-types.md) | Template active status in export data ||
|| **singleton**
[`boolean`](../../data-types.md) | Template singleton status in export data ||
|| **lock_delete**
[`boolean`](../../data-types.md) | Deletion prohibition status in export data ||
|| **preview**
[`string`](../../data-types.md) | Preview 1x in export data ||
|| **preview2x**
[`string`](../../data-types.md) | Preview 2x in export data ||
|| **preview3x**
[`string`](../../data-types.md) | Preview 3x in export data ||
|| **preview_url**
[`string`](../../data-types.md) | Preview link in export data ||
|| **show_in_list**
[`string`](../../data-types.md) | Show in list status (`Y`/`N`) ||
|| **sort**
[`integer`](../../data-types.md) | Template sort index ||
|| **fields**
[`object`](../../data-types.md) | Template fields [more details](../site/landing-site-full-export.md#result-fields).

Codes for `fields.ADDITIONAL_FIELDS` can be found in the section [Additional Website Fields](../site/additional-fields.md) ||
|| **items**
[`array`](../../data-types.md) \| [`object`](../../data-types.md) | Template composition [more details](../site/landing-site-full-export.md#result-items) ||
|| **layout**
[`array`](../../data-types.md) \| [`object`](../../data-types.md) | Template layout data [more details](../site/landing-site-full-export.md#result-layout) ||
|| **folders**
[`array`](../../data-types.md) \| [`object`](../../data-types.md) | Template folders [more details](../site/landing-site-full-export.md#result) ||
|| **syspages**
[`array`](../../data-types.md) \| [`object`](../../data-types.md) | Template system pages [more details](../site/landing-site-full-export.md#result) ||
|| **master_pages**
[`array`](../../data-types.md) | List of template master pages [more details](../site/landing-site-full-export.md#result) ||
|| **version**
[`integer`](../../data-types.md) | Data format version ||
|| **old_id**
[`integer`](../../data-types.md) \| [`string`](../../data-types.md) | Original identifier ||
|| **encoded**
[`boolean`](../../data-types.md) | Added by the method with the value `true` if there is a field `items` in `DATA` ||
|| **charset**
[`string`](../../data-types.md) | Added by the method with the value `UTF-8` if there is a field `items` in `DATA` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ERROR_ARGUMENT",
    "error_description": "The value of an argument 'filter' has an invalid type",
    "argument": "filter"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `ERROR_ARGUMENT` | The value of an argument 'filter' has an invalid type | The `filter` parameter is passed in an incorrect type ||
|| `MISSING_PARAMS` | Insufficient call parameters | The required parameter `type` is missing ||
|| `ACCESS_DENIED` | Insufficient permissions | The user did not pass the general access checks for the Landing module ||
|| `TYPE_ERROR` | Data type error | Method call with incorrect parameter types ||
|| `SYSTEM_ERROR` | Internal error | Error executing the method on the server side ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-demos-register.md)
- [{#T}](./landing-demos-get-page-list.md)
- [{#T}](./landing-demos-get-list.md)
- [{#T}](./landing-demos-unregister.md)
- [{#T}](./localization.md)
- [{#T}](./index.md)