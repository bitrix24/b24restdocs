# Change Department Order humanresources.node.changeorder

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Edit departments" or "Edit teams" permission

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `humanresources.node.changeorder` moves a department or team among its siblings — the departments and teams of the same parent. The parent does not change: to move a department or team to a different parent, use the [humanresources.node.move](./humanresources-node-move.md) method.

The [humanresources.node.list](./humanresources-node-list.md) and [humanresources.node.children](./humanresources-node-children.md) methods return departments and teams in this order.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the department or team, a positive number.

The identifier can be obtained using the [humanresources.node.list](./humanresources-node-list.md) method ||
|| **direction***
[`integer`](../../data-types.md) | Direction in which to move the department or team.

Possible values:

- `-1` — up, closer to the beginning of the list
- `1` — down, closer to the end of the list ||
|| **count***
[`integer`](../../data-types.md) | Number of positions to move, from `1` to `2147483647`.

If there are fewer positions in this direction, the department or team becomes first or last in the list. If the department or team is already first or last, the method returns `true` and does not change the order ||
|#

The method accepts no other parameters: for example, `parentId` causes the error `Only id, direction and count are allowed.`

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.changeorder`

{% endnote %}

The examples move department `44` one position up.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":44,"direction":-1,"count":1}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.changeorder
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Authorization: Bearer **put_access_token_here**" \
    -d '{"id":44,"direction":-1,"count":1}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.changeorder
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeChangeOrderResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeChangeOrderResult>({
        method: 'humanresources.node.changeorder',
        params: {
          id: 44,
          direction: -1,
          count: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Order changed:', result.result)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function changeNodeOrder() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.changeorder',
            params: {
              id: 44,
              direction: -1,
              count: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Order changed:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', changeNodeOrder)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it with `call_method` of the client token, passing `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.changeorder"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 44,
                "direction": -1,
                "count": 1,
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'humanresources.node.changeorder',
                [
                    'id' => 44,
                    'direction' => -1,
                    'count' => 1,
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error changing node order: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'humanresources.node.changeorder',
        {
            id: 44,
            direction: -1,
            count: 1
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.node.changeorder',
        [
            'id' => 44,
            'direction' => -1,
            'count' => 1
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.changeorder", b24.Params{
    	"id":        44,
    	"direction": -1,
    	"count":     1,
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.changeorder: %w", err)
    }

    var changed struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &changed); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(changed.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 44, "direction": -1, "count": 1});
    let result: Value = client.call_json("humanresources.node.changeorder", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1797330021,
        "finish": 1797330021.512664,
        "duration": 0.5126638412475586,
        "processing": 0.4583420753479004,
        "date_start": "2026-12-15T11:20:21+01:00",
        "date_finish": "2026-12-15T11:20:21+01:00",
        "operating_reset_at": 1797330621,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response.

Contains an object with the `result` key and the value `true` if the request is completed, including when the order has not changed ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID `44` was not found"
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

For some errors, the `field` key of the `validation` object contains a reason code, not a parameter name.

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id`
`direction`
`count` | Required field `#FIELD#` is not specified | Add the specified field to the request body ||
|| `id` | Field `id` requires data type `positive integer` for this request | Pass the identifier as a positive integer ||
|| `direction` | Field `direction` requires data type `-1 or 1` for this request | Pass `-1` or `1` ||
|| `count` | Field `count` requires data type `integer from 1 to 2147483647` for this request | Pass an integer from `1` to `2147483647` ||
|| `-` | Only id, direction and count are allowed. | Remove other parameters from the request ||
|| `ROOT_NODE_ORDER_FORBIDDEN` | The root node cannot be reordered. | The root department of the structure cannot be moved ||
|| `NODE_ORDER_FAILED` | Could not change the node order. | The order has not been changed. Repeat the request later ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | The user does not have permission to edit the department or team ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Insufficient access permissions: required scope is missing | Check the `humanresources` scope ||
|#

#### Data Not Found Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `#ID#` was not found | There is no department or team with this `id`. Check the identifier using the [humanresources.node.list](./humanresources-node-list.md) method ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-node-move.md)
- [{#T}](./humanresources-node-children.md)
- [{#T}](./index.md)
