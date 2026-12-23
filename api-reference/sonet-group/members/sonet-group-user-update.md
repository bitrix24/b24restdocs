# Change Role of Group Participants sonet_group.user.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sonet_group`](../../scopes/permissions.md)
>
> Who can execute the method: Bitrix24 administrator or Social Network module administrator

The method `sonet_group.user.update` changes the role of participants in a workgroup or project.

To change the owner, use the method [sonet_group.setowner](../sonet-group-setowner.md)

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **GROUP_ID***
[`integer`](../../data-types.md) | Identifier of the workgroup or project.

The identifier can be obtained using the method [sonet_group.get](../sonet-group-get.md) ||
|| **USER_ID***
[```integer | integer[]```](../../data-types.md#compound-types) | Identifier of the participant or an array of participant identifiers.

The identifier can be obtained using the method [sonet_group.user.get](./sonet-group-user-get.md).

For a single value, the method checks that it is greater than zero after conversion to an integer. For an array, it only checks that the array is not empty ||
|| **ROLE***
[`string`](../../data-types.md) | Code of the new participant role.

Possible values:
- `E` - moderator
- `K` - participant
||
|#

{% note info "" %}

The user's role will not be updated if the user is the owner of the group or project.

If a user has been invited to the group but has not yet accepted the invitation, the method can change their role and make them a participant without the invitation being accepted.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"GROUP_ID":69,"USER_ID":[1271,1272],"ROLE":"E"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sonet_group.user.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"GROUP_ID":69,"USER_ID":[1271,1272],"ROLE":"E","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sonet_group.user.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<string[]>({
        method: 'sonet_group.user.update',
        params: {
          GROUP_ID: 69,
          USER_ID: [1271, 1272],
          ROLE: 'E',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated user IDs:', result)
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
      async function updateGroupUsersRole() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sonet_group.user.update',
            params: {
              GROUP_ID: 69,
              USER_ID: [1271, 1272],
              ROLE: 'E',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Updated user IDs:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateGroupUsersRole)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sonet_group.user.update(
            group_id=69,
            user_id=[
                1271,
                1272,
            ],
            role="E",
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
                'sonet_group.user.update',
                [
                    'GROUP_ID' => 69,
                    'USER_ID' => [1271, 1272],
                    'ROLE' => 'E'
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating group users: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sonet_group.user.update',
        {
            GROUP_ID: 69,
            USER_ID: [1271, 1272],
            ROLE: 'E'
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
        'sonet_group.user.update',
        [
            'GROUP_ID' => 69,
            'USER_ID' => [1271, 1272],
            'ROLE' => 'E'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sonet_group.user.update", b24.Params{
    	"GROUP_ID": 69,
    	"USER_ID":  []int{1271, 1272},
    	"ROLE":     "E",
    })
    if err != nil {
    	return fmt.Errorf("sonet_group.user.update: %w", err)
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
    let params = json!({"GROUP_ID": 69, "USER_ID": [1271, 1272], "ROLE": "E"});
    let result: Value = client.call_json("sonet_group.user.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": ["1271", "1272"],
    "time": {
        "start": 1773810360,
        "finish": 1773810360.6451,
        "duration": 0.6451,
        "processing": 0.3112,
        "date_start": "2026-03-18T08:46:00+02:00",
        "date_finish": "2026-03-18T08:46:00+02:00",
        "operating_reset_at": 1773810960,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | Array of string user identifiers for which the role was successfully updated.

An empty array means that no roles were updated. For example, the specified users have no link to the group or already have the specified role. ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "Incorrect role code"
}
```

{% include notitle [Error Handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `Wrong group ID` | `GROUP_ID` was not provided, or its value converted to an integer is not greater than zero. ||
|| `400` | Empty value | `No permissions to update users role` | Insufficient rights to change participant roles. ||
|| `400` | Empty value | `Incorrect role code` | An unsupported value for `ROLE` was provided. ||
|| `400` | Empty value | `Wrong user IDs` | `USER_ID` was not provided, a single value converted to an integer is not greater than zero, or an empty array was provided. ||
|| `400` | Empty value | `Socialnetwork group not found` | The group or project with the specified `GROUP_ID` was not found. ||
|| `400` | Empty value | `The required modules are not installed: extranet` | The group is a collab, the `extranet` module is unavailable, and the change creates a membership for a user who is not an employee or raises their role. ||
|#

{% include [System Errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sonet-group-user-invite.md)
- [{#T}](./sonet-group-user-request.md)
- [{#T}](./sonet-group-user-add.md)
- [{#T}](./sonet-group-user-get.md)
- [{#T}](./sonet-group-user-delete.md)