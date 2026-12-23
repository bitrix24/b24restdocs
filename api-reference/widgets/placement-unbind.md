# Delete a Widget Handler placement.unbind

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement`](../scopes/permissions.md)
>
> Who can execute the method: administrator, an employee with permission to create applications, or the owner of a personal application

The method `placement.unbind` removes the registered widget handler.

A handler can be removed by the same users who can register it with the method [placement.bind](./placement-bind.md):

- the Bitrix24 administrator — in any application
- an employee with the *Who can create apps for everyone* permission — in a local application the employee has access to
- the owner of a personal application — in their own application, if they have the *Embeddings in users' own applications* permission. By default, all users have this permission. In the on-premise version, the administrator can restrict it in the `rest` module settings

{% note info "" %}

The method works only in the context of the [application](../../settings/app-installation/index.md).

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **PLACEMENT**^*^
[`string`](../data-types.md) | Code of the placement.

`PLACEMENT` can be obtained by:
- using the [placement.list](./placement-list.md) method
- using the [placement.get](./placement-get.md) method in the `placement` field ||
|| **HANDLER**
[`string`](../data-types.md) | URL of the widget handler.

`HANDLER` can be obtained using the [placement.get](./placement-get.md) method in the `handler` field.

If the parameter is not provided or is empty, the method removes the handlers of the specified placement registered by the application. An administrator removes all such handlers; a non-administrator removes shared handlers and their own personal ones ||
|| **USER_ID**
[`integer`](../data-types.md) | Identifier of the Bitrix24 user for whom the handler was registered.

`USER_ID` can be obtained by:
- using the [user.get](../user/user-get.md) method
- using the [user.current](../user/user-current.md) method for the current user

If the parameter is provided, the method removes only the handlers for the specified user. With the value `0`, the method removes only shared handlers that are not bound to a user. A non-administrator can pass only `0` or their own identifier. Only the [PAGE_BACKGROUND_WORKER](./universal/background-worker.md) placement has personal handlers ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

Example of removing a registered widget handler, where:
- `PLACEMENT` — code of the placement
- `HANDLER` — URL of the widget handler

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "PLACEMENT": "CRM_LEAD_DETAIL_TAB",
        "HANDLER": "https://www.myapplicationhost.com/placement/",
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/placement.unbind.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PlacementUnbindResult = {
      count: number
    }

    try {
      const response = await $b24.actions.v2.call.make<PlacementUnbindResult>({
        method: 'placement.unbind',
        params: {
          PLACEMENT: 'CRM_LEAD_DETAIL_TAB',
          HANDLER: 'https://www.myapplicationhost.com/placement/',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Unbound handlers count:', result.count)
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
      async function unbindPlacement() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.unbind',
            params: {
              PLACEMENT: 'CRM_LEAD_DETAIL_TAB',
              HANDLER: 'https://www.myapplicationhost.com/placement/',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Unbound handlers count:', result.count)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', unbindPlacement)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.placement.unbind(
            placement="CRM_LEAD_DETAIL_TAB",
            handler="https://www.myapplicationhost.com/placement/",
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
                'placement.unbind',
                [
                    'PLACEMENT' => 'CRM_LEAD_DETAIL_TAB',
                    'HANDLER' => 'https://www.myapplicationhost.com/placement/',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error unbinding placement: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'placement.unbind',
        {
            PLACEMENT: 'CRM_LEAD_DETAIL_TAB',
            HANDLER: 'https://www.myapplicationhost.com/placement/'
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
    $result = CRest::call(
        'placement.unbind',
        [
            'PLACEMENT' => 'CRM_LEAD_DETAIL_TAB',
            'HANDLER' => 'https://www.myapplicationhost.com/placement/',
        ]
    );

    echo '<pre>';
    print_r($result);
    echo '</pre>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "placement.unbind", b24.Params{
    	"PLACEMENT": "CRM_LEAD_DETAIL_TAB",
    	"HANDLER":   "https://www.myapplicationhost.com/placement/",
    })
    if err != nil {
    	return fmt.Errorf("placement.unbind: %w", err)
    }

    var item struct {
    	Count int `json:"count"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Count)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "PLACEMENT": "CRM_LEAD_DETAIL_TAB",
        "HANDLER": "https://app.example/placement/"
    });
    let result: Value = client.call_json("placement.unbind", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "count": 1
    },
    "time": {
        "start": 1775058296,
        "finish": 1775058296.998083,
        "duration": 0.9980831146240234,
        "processing": 0,
        "date_start": "2026-04-01T18:44:56+02:00",
        "date_finish": "2026-04-01T18:44:56+02:00",
        "operating_reset_at": 1775058896,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Object with the result of the removal:

- **count** [`integer`](../data-types.md) — the number of removed handlers. In the example above, one handler with the specified URL is removed. Without `HANDLER`, the method removes all matching handlers of the placement, and `count` can be greater than `1`. If there are no matching handlers, for example when the placement is specified with a typo, `result.count` is `0` and no error is returned ||
|| **time**
[`time`](../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **403**

```json
{
    "error": "WRONG_AUTH_TYPE",
    "error_description": "Current authorization type is denied for this method Application context required"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | Method call not from application context ||
|| `403` | `ACCESS_DENIED` | Access denied! | User does not have permission to remove the application's widgets, or a non-administrator specified another user in `USER_ID` ||
|| `400` | `ERROR_ARGUMENT` | Argument 'PLACEMENT' is null or empty | An empty string is passed in `PLACEMENT` ||
|| `400` | `ERROR_ARGUMENT` | The value of an argument 'PLACEMENT' must be of type string | The `PLACEMENT` parameter is not provided or is not a string ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./placements.md)
- [{#T}](./placement-list.md)
- [{#T}](./placement-bind.md)
- [{#T}](./placement-get.md)
- [{#T}](./ui-interaction/index.md)
