# Check User Access Codes user.access

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`basic`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The `user.access` method checks if the current user has at least one of the access codes passed in the `ACCESS` parameter.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **ACCESS**
[`string[]`](../../data-types.md)\|[`string`](../../data-types.md) | List of access codes to check, for example `["D1", "SG1_K"]`. A single code can be passed as a string, for example `"D1"`.

Code formats:

- `U<id>` — user, for example `U1`
- `G<id>` — user group, for example `G1`. The `G2` code is "All visitors", and with it the method always returns `true`
- `AU` — all authorized users. When called via REST, the user is always authorized, so with `AU` the method always returns `true`
- `D<id>` — a department the user belongs to, for example `D1`
- `DR<id>` — a department together with all its subdepartments, for example `DR1`
- `IU<id>` — an employee and their supervisors: `true` if the current user is employee `<id>` or their supervisor
- `SG<id>_A` — owner of a group or project, `SG<id>_E` — owner and moderators, `SG<id>_K` — all members, for example `SG1_K`

The `CR` (author) code is not assigned to a user in Bitrix24, so with it the method returns `false` to everyone except an administrator. The names of the codes are retrieved by the [access.name](../system/access-name.md) method.

If the parameter is not passed, is empty, or contains only non-existent codes, the method does not return an error: it returns `true` to an administrator and `false` to other users ||
|#

{% note info "" %}

For a Bitrix24 administrator, the method always returns `true`, regardless of the access codes provided. Administrator permissions are checked by the [user.admin](./user-admin.md) method.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```curl
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "ACCESS": ["D1", "SG1_K"]
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/user.access
    ```

- cURL (OAuth)

    ```curl
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "ACCESS": ["D1", "SG1_K"],
        "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/user.access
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
        method: 'user.access',
        params: {
          ACCESS: ['D1', 'SG1_K'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Has access:', result)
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
      async function checkUserAccess() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'user.access',
            params: {
              ACCESS: ['D1', 'SG1_K'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Has access:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', checkUserAccess)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.user.access(
            access=[
                "D1",
                "SG1_K",
            ],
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
                'user.access',
                [
                    'ACCESS' => ["D1", "SG1_K"]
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
        "user.access",
        {
            "ACCESS": ["D1", "SG1_K"]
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
        'user.access',
        [
            'ACCESS' => ['D1','SG1_K']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "user.access", b24.Params{
    	"ACCESS": []string{"D1", "SG1_K"},
    })
    if err != nil {
    	return fmt.Errorf("user.access: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ACCESS": ["D1", "SG1_K"]});
    let result: Value = client.call_json("user.access", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1722001311.94644,
        "finish": 1722001311.98622,
        "duration": 0.0397801399230957,
        "processing": 0.000041961669921875,
        "date_start": "2024-07-26T13:41:51+00:00",
        "date_finish": "2024-07-26T13:41:51+00:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Returns `true` if the current user has at least one of the access codes listed in the `ACCESS` parameter or is a Bitrix24 administrator, `false` otherwise ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

The method has no errors of its own.

{% include notitle [error handling](../../../_includes/error-info.md) %}

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./user-admin.md)
- [{#T}](./profile.md)
- [{#T}](../system/access-name.md)