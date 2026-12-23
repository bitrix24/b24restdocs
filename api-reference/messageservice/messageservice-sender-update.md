# Update Message Provider messageservice.sender.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`messageservice`](../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `messageservice.sender.update` updates the data of a registered message provider.

This method works only in the context of an [application](../../settings/app-installation/index.md).

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **CODE***
[`string`](../data-types.md) | The code of the provider to be updated.

The provider code can be obtained using the [messageservice.sender.list](./messageservice-sender-list.md) method. ||
|| **HANDLER**
[`string`](../data-types.md) | New application handler URL.

The address must start with `http://` or `https://`, and the domain must contain a dot ||
|| **NAME**
[`string` \| `object`](../data-types.md) | New name of the provider.

It can be a string or an associative array of localized strings in the following format:

```js
'NAME': {
    'de': 'Anbietername',
    'en': 'provider name',
    ...
},
```
 ||
|| **DESCRIPTION**
[`string` \| `object`](../data-types.md) | New description of the provider.

It can be a string or an associative array of localized strings in the following format:

```js
'DESCRIPTION': {
    'de': 'Anbieterbeschreibung',
    'en': 'provider description',
    ...
},
```
||
|#

{% note info "" %}

The request must include `CODE` and at least one of the parameters `HANDLER`, `NAME`, or `DESCRIPTION`. The provider type `TYPE` cannot be changed: the method ignores it.

{% endnote %}

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CODE":"provider1","HANDLER":"https://provider.example/api/new-handler","NAME":"Provider 1 Updated","DESCRIPTION":"Updated description","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/messageservice.sender.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'messageservice.sender.update',
        params: {
          CODE: 'provider1',
          HANDLER: 'https://provider.example/api/new-handler',
          NAME: 'Provider 1 Updated',
          DESCRIPTION: 'Updated provider description',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Sender updated:', result)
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
      async function updateSender() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'messageservice.sender.update',
            params: {
              CODE: 'provider1',
              HANDLER: 'https://provider.example/api/new-handler',
              NAME: 'Provider 1 Updated',
              DESCRIPTION: 'Updated provider description',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Sender updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateSender)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.messageservice.sender.update(
            code="provider1",
            handler="https://provider.example/api/new-handler",
            name="Provider 1 Updated",
            description="Updated provider description",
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
                'messageservice.sender.update',
                [
                    'CODE' => 'provider1',
                    'HANDLER' => 'https://provider.example/api/new-handler',
                    'NAME' => 'Provider 1 Updated',
                    'DESCRIPTION' => 'Updated description',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating sender: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'messageservice.sender.update',
        {
            CODE: 'provider1',
            HANDLER: 'https://provider.example/api/new-handler',
            NAME: 'Provider 1 Updated',
            DESCRIPTION: 'Updated description'
        },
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
        'messageservice.sender.update',
        [
            'CODE' => 'provider1',
            'HANDLER' => 'https://provider.example/api/new-handler',
            'NAME' => 'Provider 1 Updated',
            'DESCRIPTION' => 'Updated description',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "messageservice.sender.update", b24.Params{
    	"CODE":        "provider1",
    	"HANDLER":     "https://provider.example/api/new-handler",
    	"NAME":        "Provider 1 Updated",
    	"DESCRIPTION": "Updated description",
    })
    if err != nil {
    	return fmt.Errorf("messageservice.sender.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "CODE": "provider1",
        "HANDLER": "https://provider.example/api/new-handler",
        "NAME": "Provider 1 Updated",
        "DESCRIPTION": "Updated description"
    });
    let result: Value = client.call_json("messageservice.sender.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1742895600,
        "finish": 1742895600.845505,
        "duration": 0.845505952835083,
        "processing": 0.1402289867401123,
        "date_start": "2025-03-25T10:00:00+01:00",
        "date_finish": "2025-03-25T10:00:00+01:00",
        "operating_reset_at": 1742896200,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../data-types.md) | `true` if the provider was successfully updated. ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time. ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_SENDER_OTHER_PARAMS_REQUIRED",
    "error_description": "At least one other parameter is required!"
}
```

{% include notitle [Error Handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_SENDER_CODE_REQUIRED` | `CODE is required!` | The required parameter `CODE` is missing. ||
|| `400` | `ERROR_SENDER_OTHER_PARAMS_REQUIRED` | `At least one other parameter is required!` | No parameters for updating (`HANDLER`, `NAME`, `DESCRIPTION`) were provided. ||
|| `400` | `ERROR_WRONG_HANDLER_URL` | `Wrong handler URL` | `HANDLER` is not an address or the domain has no dot, for example, `http://localhost/handler`. ||
|| `400` | `ERROR_UNSUPPORTED_PROTOCOL` | `Unsupported handler protocol` | The `HANDLER` address does not start with `http://` or `https://`. ||
|| `400` | `ERROR_SENDER_NOT_FOUND` | `Sender not found!` | The provider with the given `CODE` was not found among the providers of the current application. ||
|| `400` | `ERROR_SENDER_UPDATE_FAILURE` | `Sender update error!` | An error occurred while updating the provider. ||
|| `403` | `ACCESS_DENIED` | `Access denied! Application context required` | The method was called outside the application context. ||
|| `403` | `ACCESS_DENIED` | `Access denied!` | The method was executed by a non-administrator. ||
|#

{% include [System Errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./messageservice-sender-add.md)
- [{#T}](./messageservice-sender-update.md)
- [{#T}](./messageservice-sender-list.md)
- [{#T}](./messageservice-sender-delete.md)
- [{#T}](./messageservice-message-status-update.md)