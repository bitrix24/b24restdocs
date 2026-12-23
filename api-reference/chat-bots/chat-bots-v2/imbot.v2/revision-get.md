# Get API revisions imbot.v2.Revision.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

The `imbot.v2.Revision.get` method returns the revision numbers of the REST API and client protocols of the messenger. A revision is a version number: the higher it is, the newer the API. It shows which methods and features a specific Bitrix24 supports.

## Purpose of the Method

Cloud and on-premise versions of Bitrix24 may have different API revisions. The cloud version is updated automatically. The on-premise version may lag behind, in which case it does not have the new methods and fields.

Check the revision before using a new method or field. This way, the bot can do without them if this Bitrix24 does not support them yet.

The method itself appeared in revision 33. If the method name is correct but the `ERROR_METHOD_NOT_FOUND` error is returned instead of a response, the Bitrix24 revision is lower than 33.

## Method Parameters

No parameters. The method does not require `botId` and `botToken`.

## Code Examples

{% include [Examples Note](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Revision.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Revision.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type RevisionGetResult = {
      rest: number
      web: number
      mobile: number
      desktop: number
    }

    try {
      const response = await $b24.actions.v2.call.make<RevisionGetResult>({
        method: 'imbot.v2.Revision.get',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('REST revision:', result.rest)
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
      async function getRevision() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Revision.get',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('REST revision:', result.rest)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRevision)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.revision.get().response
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
            ->call('imbot.v2.Revision.get');

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'result: ' . print_r($result, true);
    } catch (Throwable $exception) {
        error_log($exception->getMessage());
        echo 'Error: ' . $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imbot.v2.Revision.get',
        {},
        function(result) {
            if (result.error()) {
                console.error(result.error().ex);
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call('imbot.v2.Revision.get');

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'REST revision: ' . $result['result']['rest'];
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imbot.v2.Revision.get", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("imbot.v2.Revision.get: %w", err)
    }

    var item struct {
    	Rest    int `json:"rest"`
    	Web     int `json:"web"`
    	Mobile  int `json:"mobile"`
    	Desktop int `json:"desktop"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Rest, item.Web)
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("imbot.v2.Revision.get", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "rest": 35,
        "web": 131,
        "mobile": 34,
        "desktop": 6
    },
    "time": {
        "start": 1728626400.123,
        "finish": 1728626400.234,
        "duration": 0.111,
        "processing": 0.045,
        "date_start": "2024-10-11T08:00:00+02:00",
        "date_finish": "2024-10-11T08:00:00+02:00"
    }
}
```

## Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | API revision numbers and client protocols [(detailed description)](#revision-object) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

### Fields of the Revision Object {#revision-object}

#|
|| **Name**
`type` | **Description** ||
|| **rest**
[`integer`](../../../data-types.md) | Revision of the server REST API. Use it to check whether a method or field is available ||
|| **web**
[`integer`](../../../data-types.md) | Revision of the web client protocol of the messenger ||
|| **mobile**
[`integer`](../../../data-types.md) | Revision of the mobile client protocol ||
|| **desktop**
[`integer`](../../../data-types.md) | Revision of the desktop application protocol ||
|#

## Checking Compatibility Before a Call

A typical scenario is to check the revision before using a method or field that appeared in one of the later revisions. For example, you can change `botToken` with the [imbot.v2.Bot.update](./bots/bot-update.md) method starting from revision 35:

```js
let restRevision = 0;

try {
    const response = await $b24.actions.v2.call.make({
        method: 'imbot.v2.Revision.get',
        params: {}
    });
    restRevision = response.getData().result.rest;
} catch (error) {
    // the method does not exist yet — the revision is lower than 33; handle other errors as usual
    if (error.code !== 'ERROR_METHOD_NOT_FOUND') {
        throw error;
    }
}

if (restRevision >= 35) {
    // changing the token is supported
    await $b24.actions.v2.call.make({
        method: 'imbot.v2.Bot.update',
        params: {
            botId: 456,
            botToken: 'my_bot_token',
            fields: { botToken: 'new_bot_token' }
        }
    });
} else {
    // on this Bitrix24, the bot continues to work with the previous token
}
```

The revision number from which a specific change becomes available is listed in the [API Change Log for imbot.v2](../change-log.md).

## Error Handling

HTTP Status: **401**

```json
{
    "error": "NO_AUTH_FOUND",
    "error_description": "Wrong authorization data"
}
```

The method has no error codes of its own — only system REST API errors are possible.

{% include notitle [Error Handling](../../../../_includes/error-info.md) %}

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [API Change Log for imbot.v2](../change-log.md)
- [{#T}](../index.md)
- [{#T}](./bots/bot-register.md)
- [{#T}](./bots/bot-update.md)