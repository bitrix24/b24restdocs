# Check the access permissions of the current user sonet_group.feature.access

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sonet_group`](../scopes/permissions.md)
>
> Who can execute the method: any user

The method `sonet_group.feature.access` checks whether the current user has access to operations within the group or project functionality.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **GROUP_ID***
[`integer`](../data-types.md) | Identifier of the group or project.

The identifier can be obtained using the method [sonet_group.get](./sonet-group-get.md) ||
|| **FEATURE***
[`string`](../data-types.md) | Symbolic code of the group functionality.

Basic values:
- `photo` — photo gallery
- `calendar` — calendar
- `tasks` — tasks
- `files` — Drive
- `blog` — messages

Additional values may be available depending on the installed modules and event handlers.

To find out which tools are enabled in a group, use the [socialnetwork.api.workgroup.get](./socialnetwork-api-workgroup-get.md) method: pass `FEATURES` in `select`, and the tool codes are returned in the `featureName` field ||
|| **OPERATION***
[`string`](../data-types.md) | Symbolic code of the operation within the functionality.

Allowed values depend on `FEATURE`:

- for `photo`:
  - `view` — view the photo gallery
  - `write` — modify the photo gallery
- for `calendar`:
  - `view` — view the calendar
  - `write` — modify the calendar
- for `tasks`:
  - `view` — view own tasks
  - `view_all` — view all tasks
  - `sort` — sort and move tasks
  - `create_tasks` — create tasks
  - `edit_tasks` — modify all tasks
  - `delete_tasks` — delete all tasks
- for `files`:
  - `view` — view files
  - `write` — modify files
- for `blog`:
  - `view_post` — view messages
  - `premoderate_post` — write messages with pre-moderation
  - `write_post` — write messages
  - `moderate_post` — moderate messages
  - `full_post` — manage messages
  - `view_comment` — view comments
  - `premoderate_comment` — write comments with pre-moderation
  - `write_comment` — write comments
  - `moderate_comment` — moderate comments
  - `full_comment` — manage comments ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"GROUP_ID":77,"FEATURE":"blog","OPERATION":"write_post"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sonet_group.feature.access
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"GROUP_ID":77,"FEATURE":"blog","OPERATION":"write_post","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sonet_group.feature.access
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
        method: 'sonet_group.feature.access',
        params: {
          GROUP_ID: 77,
          FEATURE: 'blog',
          OPERATION: 'write_post',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Feature access allowed:', result)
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
      async function checkFeatureAccess() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sonet_group.feature.access',
            params: {
              GROUP_ID: 77,
              FEATURE: 'blog',
              OPERATION: 'write_post',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Feature access allowed:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', checkFeatureAccess)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sonet_group.feature.access(
            group_id=77,
            feature="blog",
            operation="write_post",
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
                'sonet_group.feature.access',
                [
                    'GROUP_ID' => 77,
                    'FEATURE' => 'blog',
                    'OPERATION' => 'write_post'
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error checking feature access: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sonet_group.feature.access',
        {
            GROUP_ID: 77,
            FEATURE: 'blog',
            OPERATION: 'write_post'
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
        'sonet_group.feature.access',
        [
            'GROUP_ID' => 77,
            'FEATURE' => 'blog',
            'OPERATION' => 'write_post'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sonet_group.feature.access", b24.Params{
    	"GROUP_ID":  77,
    	"FEATURE":   "blog",
    	"OPERATION": "write_post",
    })
    if err != nil {
    	return fmt.Errorf("sonet_group.feature.access: %w", err)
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
    let params = json!({"GROUP_ID": 77, "FEATURE": "blog", "OPERATION": "write_post"});
    let result: Value = client.call_json("sonet_group.feature.access", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773930920,
        "finish": 1773930920.159131,
        "duration": 0.15913105010986328,
        "processing": 0,
        "date_start": "2026-03-19T17:35:20+02:00",
        "date_finish": "2026-03-19T17:35:20+02:00",
        "operating_reset_at": 1773931520,
        "operating": 0.10687804222106934
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../data-types.md) | `true` if the operation is allowed, otherwise `false` ||
|| **time**
[`time`](../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "Wrong operation"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| — | `Wrong socialnetwork group ID` | An incorrect `GROUP_ID` was provided ||
|| — | `Wrong feature` | An unsupported value for `FEATURE` was provided ||
|| — | `Wrong operation` | An unsupported value for `OPERATION` was provided ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sonet-group-get.md)
- [{#T}](./sonet-group-user-groups.md)
- [{#T}](./socialnetwork-api-workgroup-get.md)
- [{#T}](./socialnetwork-api-workgroup-list.md)