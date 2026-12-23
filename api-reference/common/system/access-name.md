# Get Access Code Names access.name

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`basic`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `access.name` retrieves the names of access codes. Access codes identify users, departments, groups, and other permission subjects, for example, in the [user.access](../users/user-access.md) method.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **ACCESS**
[`string[]`](../../data-types.md) | List of access codes for which names need to be retrieved, for example `["U1", "D107"]`.

Main code formats:

- `U<id>` — user, for example `U1`
- `IU<id>` — user and their supervisors, for example `IU1`
- `G<id>` — user group, for example `G1`
- `D<id>` — all employees of a department, for example `D107`
- `DR<id>` — all employees of a department and its subdepartments, for example `DR107`
- `SG<id>_A`, `SG<id>_E`, `SG<id>_K` — owner, moderators, and all members of a workgroup or project, for example `SG1_K`
- `AU` — all authorized users
- `CR` — author

If the parameter is not provided, is empty, or is passed as a string instead of an array, the method returns `false` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```curl
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "ACCESS": ["G2", "AU"]
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/access.name
    ```

- cURL (OAuth)

    ```curl
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "ACCESS": ["G2", "AU"],
        "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/access.name
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AccessNameItem = {
      provider: string
      name: string
      provider_id: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AccessNameResult = Record<string, AccessNameItem>

    try {
      const response = await $b24.actions.v2.call.make<AccessNameResult | [] | false>({
        method: 'access.name',
        params: {
          ACCESS: ['G2', 'AU'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(Object.keys(result), result)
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
      async function getAccessNames() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'access.name',
            params: {
              ACCESS: ['G2', 'AU'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(Object.keys(result), result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAccessNames)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.access.name(
            access=[
                "G2",
                "AU",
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
                'access.name',
                [
                    'ACCESS' => ['G2', 'AU']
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
        "access.name",
        {
            "ACCESS": ["G2", "AU"]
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
        'access.name',
        [
            'ACCESS' => ['G2','AU']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "access.name", b24.Params{
    	"ACCESS": []string{"G2", "AU"},
    })
    if err != nil {
    	return fmt.Errorf("access.name: %w", err)
    }

    keys, ok := b24.Keys(res.Result)
    if !ok {
    	return fmt.Errorf("expected an object in the response")
    }
    fmt.Println("fields in response:", len(keys))
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ACCESS": ["G2", "AU"]});
    let result: Value = client.call_json("access.name", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "G2": {
            "provider": "",
            "name": "All visitors",
            "provider_id": "other"
        },
        "AU": {
            "provider": "",
            "name": "All authorized users",
            "provider_id": "other"
        }
    },
    "time": {
        "start": 1722002504.2838,
        "finish": 1722002504.32483,
        "duration": 0.0410301685333252,
        "processing": 0.00145506858825684,
        "date_start": "2024-07-26T14:01:44+00:00",
        "date_finish": "2024-07-26T14:01:44+00:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md)\|[`array`](../../data-types.md)\|[`boolean`](../../data-types.md) | An object: the key is an access code from the `ACCESS` parameter, the value is the description of that code [(detailed description)](#access-item).

If none of the passed codes exist in Bitrix24, the method returns an empty array `[]`.

If the `ACCESS` parameter is not provided, is empty, or is passed as a string, the method returns `false` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

### Access Code Description {#access-item}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | Name of the access code in the Bitrix24 language, for example `All authorized users` ||
|| **provider**
[`string`](../../data-types.md) | Name of the access code provider in the Bitrix24 language, for example `User`, `Department`, `Project`. For the `G2`, `AU`, and `CR` codes, it is an empty string ||
|| **provider_id**
[`string`](../../data-types.md) | Identifier of the access code provider:

- `user` — `U` codes
- `intranet` — `IU`, `D`, `DR` codes
- `group` — `G` codes, except `G2`
- `socnetgroup` — `SG` codes
- `other` — `G2`, `AU`, `CR` codes ||
|#

Codes that do not exist in Bitrix24, for example, a department with a nonexistent ID, are not returned in the response. The order of keys in `result` may differ from the order in `ACCESS`.

## Error Handling

The method has no errors of its own.

{% include notitle [error handling](../../../_includes/error-info.md) %}

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](../users/user-access.md)
- [{#T}](./method-get.md)
- [{#T}](./scope.md)
- [{#T}](./app-info.md)
- [{#T}](./feature-get.md)
- [{#T}](./server-time.md)