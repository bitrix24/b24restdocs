# Invite users to group sonet_group.user.invite

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sonet_group`](../../scopes/permissions.md)
>
> Who can perform the method: a user with the permission to Invite to a group or project. A specific user can be invited only if their privacy settings allow it. This check does not apply to administrators

The method `sonet_group.user.invite` sends invitations to users in a workgroup or project.

## Method parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **GROUP_ID***
[`integer`](../../data-types.md) | Identifier of the workgroup or project.

The identifier can be obtained using the [sonet_group.get](../sonet-group-get.md) method. ||
|| **USER_ID***
[```integer | integer[]```](../../data-types.md#compound-types) | User identifier or an array of user identifiers.

The identifiers can be obtained using the [user.get](../../user/user-get.md) method. ||
|| **MESSAGE**
[`string`](../../data-types.md) | Invitation text. If the parameter is not provided or is empty, the standard invitation text with the name of the group or project is used. ||
|#

## Code examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"GROUP_ID":69,"USER_ID":1271,"MESSAGE":"Join the project"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sonet_group.user.invite
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"GROUP_ID":69,"USER_ID":1271,"MESSAGE":"Join the project","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sonet_group.user.invite
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number[]>({
        method: 'sonet_group.user.invite',
        params: {
          GROUP_ID: 69,
          USER_ID: 1271,
          MESSAGE: 'Join the project',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Invited user IDs:', result)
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
      async function inviteGroupUser() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sonet_group.user.invite',
            params: {
              GROUP_ID: 69,
              USER_ID: 1271,
              MESSAGE: 'Join the project',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Invited user IDs:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', inviteGroupUser)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sonet_group.user.invite(
            group_id=69,
            user_id=1271,
            message="Join the project",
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
                'sonet_group.user.invite',
                [
                    'GROUP_ID' => 69,
                    'USER_ID' => 1271,
                    'MESSAGE' => 'Join the project'
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error inviting user to group: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sonet_group.user.invite',
        {
            GROUP_ID: 69,
            USER_ID: 1271,
            MESSAGE: 'Join the project'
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
        'sonet_group.user.invite',
        [
            'GROUP_ID' => 69,
            'USER_ID' => 1271,
            'MESSAGE' => 'Join the project'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sonet_group.user.invite", b24.Params{
    	"GROUP_ID": 69,
    	"USER_ID":  1271,
    	"MESSAGE":  "Join the project",
    })
    if err != nil {
    	return fmt.Errorf("sonet_group.user.invite: %w", err)
    }

    var items []b24.ID
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("received:", len(items))
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"GROUP_ID": 69, "USER_ID": 1271, "MESSAGE": "Join the project"});
    let result: Value = client.call_json("sonet_group.user.invite", &params).await?;
    ```

{% endlist %}

## Response handling

HTTP status: **200**

```json
{
    "result": [1271],
    "time": {
        "start": 1773846932,
        "finish": 1773846933.077318,
        "duration": 1.0773179531097412,
        "processing": 0,
        "date_start": "2026-03-18T18:15:32+02:00",
        "date_finish": "2026-03-18T18:15:33+02:00",
        "operating_reset_at": 1773847533,
        "operating": 0
    }
}
```

### Returned data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | An array of user identifiers that were successfully invited. The identifiers are returned in the same form as they were passed in `USER_ID`: numbers in a JSON body are returned as numbers, values from a form or a query string as strings.

An empty array means that none of the provided users could be invited. For example, the user is already a member of the group or the current user does not have permission to invite. ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time. ||
|#

## Error handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "Wrong user IDs"
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible error codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `Wrong group ID` | `GROUP_ID` was not provided, or its value converted to an integer is not greater than zero. ||
|| `400` | Empty value | `Wrong user IDs` | `USER_ID` was not provided, a single value converted to an integer is not greater than zero, or an empty array was provided. ||
|| `400` | Empty value | `Socialnetwork group not found` | The group or project was not found or is not accessible to the current user. ||
|| `400` | Empty value | `The required modules are not installed: extranet` | The group is a collab, the `extranet` module is not installed, and `USER_ID` contains a user who is not an employee. ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue exploring

- [{#T}](./index.md)
- [{#T}](./sonet-group-user-add.md)
- [{#T}](./sonet-group-user-update.md)
- [{#T}](./sonet-group-user-get.md)
- [{#T}](./sonet-group-user-delete.md)
- [{#T}](./sonet-group-user-request.md)