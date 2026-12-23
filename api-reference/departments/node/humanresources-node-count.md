# Get the Number of Departments humanresources.node.count

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: a user with both the "View departments" and "View teams" permissions

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `humanresources.node.count` method returns the number of departments and the number of teams in the company structure. The method counts only the departments and teams that the user can view.

{% note warning "" %}

The method works only if the user can view both departments and teams. If either of these permissions is missing, the method returns HTTP status **500** with the `INTERNAL_SERVER_ERROR` error. For instructions on counting departments or teams with only one permission, see [Internal Error](#internal-error).

{% endnote %}

## Method Parameters

No parameters.

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.count`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.count
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.count
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeCountResult = {
      departments: number
      teams: number
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeCountResult>({
        method: 'humanresources.node.count',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Departments:', result.departments, 'Teams:', result.teams)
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
      async function getNodeCount() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.count',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Departments:', result.departments, 'Teams:', result.teams)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getNodeCount)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.humanresources.node.count(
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call('humanresources.node.count', [], ApiVersion::v3);

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error counting nodes: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'humanresources.node.count',
        {},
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

    $result = CRest::call('humanresources.node.count', []);

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.count", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.node.count: %w", err)
    }

    var item struct {
    	Departments int `json:"departments"`
    	Teams       int `json:"teams"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Departments, item.Teams)
    ```

- Rust

    ```rust
    // REST 3.0 · OAuth
    let result: Value = client.call_json("humanresources.node.count", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "departments": 25,
        "teams": 8
    },
    "time": {
        "start": 1780396500,
        "finish": 1780396500.211403,
        "duration": 0.21140313148498535,
        "processing": 0.1825411319732666,
        "date_start": "2026-06-02T13:35:00+02:00",
        "date_finish": "2026-06-02T13:35:00+02:00",
        "operating_reset_at": 1780397100,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with final counters ||
|| **departments**
[`integer`](../../data-types.md) | Number of departments, including the root department ||
|| **teams**
[`integer`](../../data-types.md) | Number of teams. If there are no teams, the value is `0` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **403**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION",
        "message": "Insufficient access permissions: required scope is missing."
    }
}
```

{% include notitle [Error Handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Internal Error {#internal-error}

Error Code: `INTERNAL_SERVER_ERROR`, HTTP Status: **500**

The error is returned in the format of the previous API version, without the `error.code` field:

```json
{
    "error": "INTERNAL_SERVER_ERROR",
    "error_description": "Internal server error"
}
```

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Internal server error | The user cannot view any departments or cannot view any teams. Check that the user has both permissions: "View departments" and "View teams".

If the user has only one permission, retrieve the available departments or teams with the [humanresources.node.list](./humanresources-node-list.md) method and count the records in `items` across all pages ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Insufficient access rights: required scope is missing | Check the `humanresources` scope ||
|#

{% include [System Errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-node-children.md)
- [{#T}](./humanresources-node-list.md)
- [{#T}](./index.md)
