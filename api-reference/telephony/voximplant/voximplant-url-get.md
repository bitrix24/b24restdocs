# Get Links for Navigation in the Telephony Pages voximplant.url.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`telephony`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `voximplant.url.get` returns links for navigation in the telephony pages.

## Method Parameters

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
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/voximplant.url.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/voximplant.url.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UrlGetResult = {
      detail_statistics: string
      buy_connector: string
      edit_config: string
      lines: string
    }

    try {
      const response = await $b24.actions.v2.call.make<UrlGetResult>({
        method: 'voximplant.url.get',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.detail_statistics, result.buy_connector, result.edit_config, result.lines)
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
      async function getVoximplantUrls() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'voximplant.url.get',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.detail_statistics, result.buy_connector, result.edit_config, result.lines)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getVoximplantUrls)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.voximplant.url.get().response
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
                'voximplant.url.get',
                []
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'voximplant.url.get',
        {},
        function(result)
        {
            if (result.error())
            {
                console.error(result.error(), result.error_description());
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'voximplant.url.get',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "voximplant.url.get", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("voximplant.url.get: %w", err)
    }

    var item struct {
    	DetailStatistics string `json:"detail_statistics"`
    	BuyConnector     string `json:"buy_connector"`
    	EditConfig       string `json:"edit_config"`
    	Lines            string `json:"lines"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.DetailStatistics, item.BuyConnector)
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("voximplant.url.get", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "detail_statistics": "https://test.bitrix24.com/telephony/detail.php",
        "buy_connector": "https://test.bitrix24.com/settings/license_phone_sip.php",
        "edit_config": "https://test.bitrix24.com/telephony/edit.php?ID=#CONFIG_ID#",
        "lines": "https://test.bitrix24.com/telephony/lines.php"
    },
    "time": {
        "start": 1773323182,
        "finish": 1773323182.857974,
        "duration": 0.8579740524291992,
        "processing": 0,
        "date_start": "2026-03-12T16:46:22+01:00",
        "date_finish": "2026-03-12T16:46:22+01:00",
        "operating_reset_at": 1773323782,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | An object containing links to telephony pages [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **detail_statistics**
[`string`](../../data-types.md) | Link to the detailed statistics page ||
|| **buy_connector**
[`string`](../../data-types.md) | Link to the page for purchasing the SIP connector ||
|| **edit_config**
[`string`](../../data-types.md) | Link to the page for editing the connected line. Replace `#CONFIG_ID#` with the configuration ID from [voximplant.sip.get](./sip/voximplant-sip-get.md) ||
|| **lines**
[`string`](../../data-types.md) | Link to the list of lines page ||
|#

## Error Handling

HTTP Status: **401**

```json
{
    "error": "INVALID_CREDENTIALS",
    "error_description": "Invalid request credentials"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

The method has no parameters, so it has no errors of its own. It returns only system errors, for example:

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `401` | `INVALID_CREDENTIALS` | Invalid request credentials | Invalid webhook code or authorization token ||
|| `401` | `insufficient_scope` | The request requires higher privileges than provided by the webhook token | The webhook or application does not have the `telephony` scope ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./voximplant-statistic-get.md)
- [{#T}](./lines/voximplant-line-get.md)
- [{#T}](./sip/voximplant-sip-get.md)