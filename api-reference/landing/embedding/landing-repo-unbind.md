# Remove Embedding Placement landing.repo.unbind

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View" permission in the "Sites" area

The method `landing.repo.unbind` removes the embedding placement registered by the current application in the `landing` section.

{% note info "" %}

The method works only in the context of an [application](../../../settings/app-installation/index.md). When called through a webhook, it removes nothing and returns `result: null` without an error.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **code**^*^
[`string`](../../data-types.md) | Code of the embedding placement.

Available codes for the `landing` section can be found on the [LANDING_SETTINGS](./settings.md) and [LANDING_BLOCK_*](./block.md) pages. ||
|| **handler**
[`string`](../../data-types.md) | Full address of the embedding placement handler.

The `handler` value must match the `PLACEMENT_HANDLER` field that was passed during the registration of the embedding placement using the [landing.repo.bind](./landing-repo-bind.md) method.

For examples of passing `PLACEMENT_HANDLER`, refer to the [LANDING_SETTINGS](./settings.md) and [LANDING_BLOCK_*](./block.md) pages.

If the parameter is not provided, the method removes all embedding placements of the current application with the specified `code`.

If the parameter is provided, the method removes only the embedding placement with the specified `code` and `handler`. ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

Example of removing an embedding placement, where:
- `code` — code of the embedding placement
- `handler` — full address of the embedding placement handler

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "code": "LANDING_SETTINGS",
        "handler": "https://your-domain.com/widgets/landing-settings-handler.php",
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.repo.unbind.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean | null>({
        method: 'landing.repo.unbind',
        params: {
          code: 'LANDING_SETTINGS',
          handler: 'https://your-domain.com/widgets/landing-settings-handler.php',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Unbind result:', result)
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
      async function unbindLandingRepo() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.repo.unbind',
            params: {
              code: 'LANDING_SETTINGS',
              handler: 'https://your-domain.com/widgets/landing-settings-handler.php',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Unbind result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', unbindLandingRepo)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.repo.unbind(
            code="LANDING_SETTINGS",
            handler="https://your-domain.com/widgets/landing-settings-handler.php",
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
                'landing.repo.unbind',
                [
                    'code' => 'LANDING_SETTINGS',
                    'handler' => 'https://your-domain.com/widgets/landing-settings-handler.php',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error unbinding landing placement: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.repo.unbind',
        {
            code: 'LANDING_SETTINGS',
            handler: 'https://your-domain.com/widgets/landing-settings-handler.php'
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
        'landing.repo.unbind',
        [
            'code' => 'LANDING_SETTINGS',
            'handler' => 'https://your-domain.com/widgets/landing-settings-handler.php',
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
    res, err := client.Core().Call(ctx, "landing.repo.unbind", b24.Params{
    	"code":    "LANDING_SETTINGS",
    	"handler": "https://your-domain.com/widgets/landing-settings-handler.php",
    })
    if err != nil {
    	return fmt.Errorf("landing.repo.unbind: %w", err)
    }

    // result can be null if the method is called outside an application
    var ok *bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    if ok == nil {
    	fmt.Println("removal was not started")
    } else {
    	fmt.Println("done:", *ok)
    }
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "code": "LANDING_SETTINGS",
        "handler": "https://app.example/widgets/landing-settings-handler.php"
    });
    let result: Value = client.call_json("landing.repo.unbind", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1775203200,
        "finish": 1775203200.764211,
        "duration": 0.7642109394073486,
        "processing": 0,
        "date_start": "2026-04-03T11:00:00+02:00",
        "date_finish": "2026-04-03T11:00:00+02:00",
        "operating_reset_at": 1775203800,
        "operating": 0
    }
}
```

If the method is called outside an application, removal is not started:

```json
{
    "result": null,
    "time": {
        "start": 1775203260,
        "finish": 1775203260.118204,
        "duration": 0.11820411682128906,
        "processing": 0,
        "date_start": "2026-04-03T11:01:00+02:00",
        "date_finish": "2026-04-03T11:01:00+02:00",
        "operating_reset_at": 1775203860,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) \| [`null`](../../data-types.md) | Result of removing the embedding placement:

- `true` — embedding placement is removed
- `null` — removal was not started. This happens if the method is called outside an application, for example through a webhook, or if `code` is passed as a number ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "PLACEMENT_NO_EXIST",
    "error_description": "This embedding area does not exist"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: code | Method call without `code` ||
|| `400` | `TYPE_ERROR` | Invalid type of the call argument: code | The `code` parameter is passed as an array ||
|| `400` | `TYPE_ERROR` | Invalid type of the call argument: handler | The `handler` parameter is passed as an array ||
|| `400` | `PLACEMENT_NO_EXIST` | This embedding area does not exist | The current application has no embedding placements with the specified `code` or, if `handler` is passed, with this `code` and `handler` pair ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The method is called by an extranet user, or the user does not have the "View" permission in the "Sites" area ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./settings.md)
- [{#T}](./block.md)
- [{#T}](./landing-repo-bind.md)
