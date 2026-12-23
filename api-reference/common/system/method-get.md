# Check Method Availability method.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`basic`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The `method.get` method checks whether a method exists in Bitrix24 and whether it can be called with the current scopes.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | The name of the method to check, for example `user.get`.

Pass the method name in lowercase, even if the documentation spells the method with capital letters: for `telephony.externalLine.get` and `User.Get` the method returns `false`, for `telephony.externalline.get` — `true`. For module methods such as `crm.item.*` and `tasks.task.*`, the action is not checked: for `crm.item.lst` and `tasks.Task.list` the method returns `true`.

The parameter key is lowercase only — the method does not recognize `NAME`.

If the parameter is not provided or is empty, the method returns `isExisting` and `isAvailable` with the value `false` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "name": "user.get"
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/method.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "name": "user.get",
        "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/method.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MethodGetResult = {
      isExisting: boolean
      isAvailable: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<MethodGetResult>({
        method: 'method.get',
        params: {
          name: 'user.get',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('isExisting:', result.isExisting, 'isAvailable:', result.isAvailable)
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
      async function checkMethod() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'method.get',
            params: {
              name: 'user.get',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('isExisting:', result.isExisting, 'isAvailable:', result.isAvailable)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', checkMethod)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.method.get(
            name="user.get",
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
                'method.get',
                [
                    'name' => 'user.get',
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "method.get",
        {
            "name": "user.get"
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'method.get',
        [
            'name' => 'user.get'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "method.get", b24.Params{
    	"name": "user.get",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("method.get: %w", err)
    }

    var item struct {
    	IsExisting  bool `json:"isExisting"`
    	IsAvailable bool `json:"isAvailable"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.IsExisting, item.IsAvailable)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"name": "user.get"});
    let result: Value = client.call_json("method.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "isExisting": true,
        "isAvailable": true
    },
    "time": {
        "start": 1721983189.4629,
        "finish": 1721983189.50346,
        "duration": 0.0405528545379639,
        "processing": 0.000152111053466796,
        "date_start": "2024-07-26T08:39:49+00:00",
        "date_finish": "2024-07-26T08:39:49+00:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Check result [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **isExisting**
[`boolean`](../../data-types.md) | `true` — the method exists in this Bitrix24, `false` — the method does not exist, for example, the module is not installed, or the name is misspelled or not in lowercase ||
|| **isAvailable**
[`boolean`](../../data-types.md) | `true` — the method can be called with the current [scopes](./scope.md) of the application or webhook, `false` — the application lacks the required scope or the method does not exist.

The value `true` does not guarantee a successful call: the method checks user permissions only at call time ||
|#

Value combinations:

- `isExisting: true`, `isAvailable: true` — the method can be called
- `isExisting: true`, `isAvailable: false` — add the required scope to the application or webhook settings
- `isExisting: false`, `isAvailable: false` — the method does not exist in this Bitrix24

## Error Handling

The method has no errors of its own.

{% include notitle [error handling](../../../_includes/error-info.md) %}

{% include [system errors](../../../_includes/system-errors.md) %}


## Continue Learning

- [{#T}](./index.md)
- [{#T}](./scope.md)
- [{#T}](./app-info.md)
- [{#T}](./access-name.md)
- [{#T}](./feature-get.md)
- [{#T}](./server-time.md)