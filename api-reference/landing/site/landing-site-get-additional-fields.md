# Get Additional Fields of the Site landing.site.getadditionalfields

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "view" access permission for the site

The method `landing.site.getadditionalfields` retrieves additional fields of the site.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../data-types.md) | Internal scope of the landing pages. It is not related to the REST scope `landing` in the method name.

Possible values: `KNOWLEDGE`, `GROUP`, `VIBE`, or the legacy value `MAINPAGE`. For sites of the `PAGE`, `STORE`, and `SMN` types, do not pass the parameter, for `VIBE`, either do not pass it or pass `VIBE` or `MAINPAGE`. For the `KNOWLEDGE` and `GROUP` knowledge bases, pass a `scope` that matches the site type [(detailed description)](../types.md) ||
|| **id*** 
[`integer`](../../data-types.md) | Identifier of the site.

The site identifier can be obtained using the method [landing.site.getList](./landing-site-get-list.md) or from the result of the method [landing.site.add](./landing-site-add.md) ||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 205
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.getadditionalfields"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 205,
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.getadditionalfields"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AdditionalFieldsResult = Record<string, string | number | string[] | { ID: number, CHECKED: string, REQUIRED: string }[]> | null

    try {
      const response = await $b24.actions.v2.call.make<AdditionalFieldsResult>({
        method: 'landing.site.getadditionalfields',
        params: {
          id: 205,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Additional fields:', result)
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
      async function getAdditionalFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.getadditionalfields',
            params: {
              id: 205,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Additional fields:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAdditionalFields)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.getadditionalfields(
            bitrix_id=205,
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
                'landing.site.getadditionalfields',
                [
                    'id' => 205,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting additional fields: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.getadditionalfields',
        {
            id: 205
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
        'landing.site.getadditionalfields',
        [
            'id' => 205,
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
    res, err := client.Core().Call(ctx, "landing.site.getadditionalfields", b24.Params{
    	"id": 205,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("landing.site.getadditionalfields: %w", err)
    }

    // If the site is not found, the method returns null; if the site has no filled fields, it returns an empty array []
    if raw := string(res.Result); raw == "null" || raw == "[]" {
    	fmt.Println("additional fields not found")
    	return nil
    }

    var item struct {
    	CookiesUse         string `json:"COOKIES_USE"`
    	CookiesAgreementID b24.ID `json:"COOKIES_AGREEMENT_ID"`
    	CookiesColorBg     string `json:"COOKIES_COLOR_BG"`
    	CookiesColorText   string `json:"COOKIES_COLOR_TEXT"`
    	CookiesPosition    string `json:"COOKIES_POSITION"`
    	CookiesMode        string `json:"COOKIES_MODE"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.CookiesUse, item.CookiesAgreementID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 205});
    let result: Value = client.call_json("landing.site.getadditionalfields", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

Below is a shortened example of a response. The actual set of fields depends on the specific site settings.

```json
{
    "result": {
        "COOKIES_USE": "Y",
        "COOKIES_AGREEMENT_ID": "19",
        "COOKIES_COLOR_BG": "#03c1fe",
        "COOKIES_COLOR_TEXT": "#fff",
        "COOKIES_POSITION": "bottom_left",
        "COOKIES_MODE": "I",
        "B24BUTTON_CODE": "https://cdn.com.bitrix24.com/b1234567/crm/site_button/loader_1_abc123.js",
        "B24BUTTON_COLOR": "site",
        "B24BUTTON_COLOR_VALUE": "#03c1fe",
        "COPYRIGHT_SHOW": "Y",
        "COPYRIGHT_CODE": "6",
        "SETTINGS_PRICE_CODE": [
            "BASE"
        ],
        "SETTINGS_SHOW_PRICE_COUNT": 1,
        "SETTINGS_CURRENCY_ID": "EUR",
        "SPEED_USE_LAZY": "Y",
        "THEME_CODE": "1construction",
        "THEME_COLOR": "#f7b70b",
        "YACOUNTER_USE": "Y",
        "YACOUNTER_COUNTER": "12345678",
        "ROBOTS_USE": "Y",
        "ROBOTS_CONTENT": "Disallow: /preview/*",
        "CSSBLOCK_USE": "N",
        "HEADBLOCK_USE": "N"
    },
    "time": {
        "start": 1773278929,
        "finish": 1773278929.806224,
        "duration": 0.8062241077423096,
        "processing": 0,
        "date_start": "2026-03-12T04:28:49+01:00",
        "date_finish": "2026-03-12T04:28:49+01:00",
        "operating_reset_at": 1773279529,
        "operating": 0.11928892135620117
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) \| `null` | A set of additional fields of the site in the format `{"<FIELD_CODE>": "<VALUE>"}`.

The method returns only fields with a non-empty value. If a site with the passed `id` is not found or is unavailable to the user, the method returns `null` without an error. For an existing site, the method returns an object: the [`SETTINGS_*`](./additional-fields.md#settings) fields are returned with default values, even if they were not filled. An empty array `[]` is possible only if the site has no non-empty fields [(detailed description)](#result-fields) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### Result Object {#result-fields}

#| 
|| **Name**
`type` | **Description** ||
|| **<FIELD_CODE>**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) \| [`array`](../../data-types.md) | Pair "field code → field value".

The value can be a string (`"Y"`, `"#03c1fe"`), a number (`1`), or an array: an array of strings, for example `["BASE"]` in `SETTINGS_PRICE_CODE`, or an array of `{"ID": 1, "CHECKED": "Y", "REQUIRED": "N"}` objects in [`SETTINGS_AGREEMENTS`](./additional-fields.md#agreements).

The composition and type of the value depend on the specific additional field. Available field codes are described in the [list of additional fields of the site](./additional-fields.md) ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "MISSING_PARAMS",
    "error_description": "Not enough call parameters, missing: id"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: id | The required parameter `id` is not passed ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The user does not have access to the Sites and Stores section ||
|| `400` | `SYSTEM_ERROR` | Internal error. See the event log for details. | Internal error while executing the method ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-get-list.md)
- [{#T}](./landing-site-get-public-url.md)
- [{#T}](./landing-site-get-preview.md)
- [{#T}](./landing-site-get-folders.md)