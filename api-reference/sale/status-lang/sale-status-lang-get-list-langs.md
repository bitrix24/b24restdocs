# Get the list of languages for localization sale.statusLang.getListLangs

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.statusLang.getListLangs` retrieves a list of possible languages for localizations.

No parameters.

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.statusLang.getListLangs
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.statusLang.getListLangs
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type GetListLangsResult = {
      langs: Array<{
        active: string
        lid: string
        name: string
      }>
    }

    try {
      const response = await $b24.actions.v2.call.make<GetListLangsResult>({
        method: 'sale.statusLang.getListLangs',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Languages:', result.langs.map(lang => `${lang.lid}: ${lang.name}`))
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
      async function getListLangs() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.statusLang.getListLangs',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Languages:', result.langs.map(lang => `${lang.lid}: ${lang.name}`))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getListLangs)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.statuslang.get_list_langs().response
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
                'sale.statusLang.getListLangs',
                []
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your data processing logic
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting list of languages for sale status: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.statusLang.getListLangs',
        {},
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.statusLang.getListLangs',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.statusLang.getListLangs", nil)
    if err != nil {
        return fmt.Errorf("sale.statusLang.getListLangs: %w", err)
    }

    // The method wraps the response in an object with the "langs" key.
    raw, ok := b24.Unwrap(res.Result, "langs")
    if !ok {
        return fmt.Errorf("no langs key in the response")
    }

    var items []struct {
    	Active string `json:"active"`
    	Lid    string `json:"lid"`
    	Name   string `json:"name"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
        return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Active)
    }
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("sale.statusLang.getListLangs", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "langs": [
            {
                "active": "Y",
                "lid": "ar",
                "name": "عربي"
            },
            {
                "active": "Y",
                "lid": "br",
                "name": "Português (Brasil)"
            },
            {
                "active": "Y",
                "lid": "de",
                "name": "Deutsch"
            },
            {
                "active": "Y",
                "lid": "en",
                "name": "English"
            },
            {
                "active": "Y",
                "lid": "fr",
                "name": "Français"
            },
            {
                "active": "Y",
                "lid": "hi",
                "name": "हिन्दी"
            },
            {
                "active": "Y",
                "lid": "id",
                "name": "Bahasa Indonesia"
            },
            {
                "active": "Y",
                "lid": "in",
                "name": "English (India)"
            },
            {
                "active": "Y",
                "lid": "it",
                "name": "Italiano"
            },
            {
                "active": "Y",
                "lid": "ja",
                "name": "日本語"
            },
            {
                "active": "Y",
                "lid": "la",
                "name": "Español"
            },
            {
                "active": "Y",
                "lid": "ms",
                "name": "Bahasa Melayu"
            },
            {
                "active": "Y",
                "lid": "pl",
                "name": "Polski"
            },
            {
                "active": "Y",
                "lid": "sc",
                "name": "中文（简体）"
            },
            {
                "active": "Y",
                "lid": "tc",
                "name": "中文（繁体）"
            },
            {
                "active": "Y",
                "lid": "th",
                "name": "ภาษาไทย"
            },
            {
                "active": "Y",
                "lid": "tr",
                "name": "Türkçe"
            },
            {
                "active": "Y",
                "lid": "vn",
                "name": "Tiếng Việt"
            }
        ]
    },
    "total": 18,
    "time": {
        "start": 1712230480.81481,
        "finish": 1712230480.8460569,
        "duration": 0.03124690055847168,
        "processing": 0.0043120384216308594,
        "date_start": "2024-04-04T14:34:40+02:00",
        "date_finish": "2024-04-04T14:34:40+02:00",
        "operating_reset_at": 1712231080,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **langs**
[`sale_lang[]`](../data-types.md) | Array of objects with information about selected languages ||
|| **total**
[`integer`](../../data-types.md) | Total number of records found ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
   "error": 0,
   "error_description": "error"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `200040300010` | Insufficient permissions to read the list of possible languages for localizations ||
|| `0` | Other errors (e.g., fatal errors) ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./index.md)
- [{#T}](./sale-status-lang-add.md)
- [{#T}](./sale-status-lang-list.md)
- [{#T}](./sale-status-lang-delete-by-filter.md)
- [{#T}](./sale-status-lang-get-fields.md)
