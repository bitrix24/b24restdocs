# Change group or project sonet_group.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sonet_group`](../scopes/permissions.md)
>
> Who can execute the method: administrator or owner of the group or project

The method `sonet_group.update` modifies the parameters of a workgroup or project.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **GROUP_ID***
[`integer`](../data-types.md) | Identifier of the group or project.

The identifier can be obtained using the [sonet_group.get](./sonet-group-get.md) method. ||
|| **NAME**
[`string`](../data-types.md) | New name. ||
|| **DESCRIPTION**
[`string`](../data-types.md) | New description. ||
|| **VISIBLE**
[`string`](../data-types.md) | Visibility of the group in the list.

Possible values:
- `Y` — group is visible in the general list
- `N` — group is hidden from the general list

For extranet users, the value is forcibly set to `N`. ||
|| **OPENED**
[`string`](../data-types.md) | Is the group open for free joining?

Possible values:
- `Y` — user can join the group without confirmation
- `N` — joining by invitation or request

For extranet users, the value is forcibly set to `N`. ||
|| **CLOSED**
[`string`](../data-types.md) | Is the group archived?

Possible values:
- `Y` — group is archived
- `N` — active group. ||
|| **KEYWORDS**
[`string`](../data-types.md) | Keywords separated by commas. ||
|| **INITIATE_PERMS**
[`string`](../data-types.md) | Who can invite participants.

Possible values:
- `A` — only the owner of the group
- `E` — owner and moderators
- `K` — all participants. ||
|| **PROJECT_DATE_START**
[`datetime`](../data-types.md) | Project start date in ISO-8601 format. ||
|| **PROJECT_DATE_FINISH**
[`datetime`](../data-types.md) | Project end date in ISO-8601 format. ||
|| **SCRUM_MASTER_ID**
[`integer`](../data-types.md) | Scrum master identifier.

If the project does not have a scrum master yet, the assignment counts toward the Scrum project limit of the plan. When the limit is reached and no trial is available, the method returns the `Cannot update group` error.

The user identifier can be obtained using the [user.get](../user/user-get.md) method. ||
|| **OWNER_ID**
[`integer`](../data-types.md) | New owner of the group.

The user identifier can be obtained using the [user.get](../user/user-get.md) method. ||
|| **IMAGE**
[`file`](../data-types.md) | New group avatar. An array of two elements: the file name and the file content in [Base64](../files/how-to-upload-files.md#how-to-encode-a-file-in-base64) format, for example `["avatar.png", "iVBORw0KGgo..."]`.

If `IMAGE_FILE_ID` is passed, the `IMAGE` parameter is ignored ||
|| **IMAGE_FILE_ID**
[`integer`](../data-types.md) | File identifier from Drive for setting the avatar.

The file identifier can be obtained using the [disk.storage.getchildren](../disk/storage/disk-storage-get-children.md) and [disk.folder.getchildren](../disk/folder/disk-folder-get-children.md) methods.

To delete the avatar, pass `IMAGE_FILE_ID: 0`. The avatar will be removed even if `IMAGE` is passed simultaneously; it will not be used. ||
|| **SITE_ID**
[`array`](../data-types.md) | List of sites to which the group is linked.

An array of strings — site IDs, for example `["s1"]`. The current site of a group is returned in the `SITE_ID` field of the [sonet_group.get](./sonet-group-get.md) method ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"GROUP_ID":77,"NAME":"New project title"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sonet_group.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"GROUP_ID":77,"NAME":"New project title","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sonet_group.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'sonet_group.update',
        params: {
          GROUP_ID: 77,
          NAME: 'New project title',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated group ID:', result)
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
      async function updateSonetGroup() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sonet_group.update',
            params: {
              GROUP_ID: 77,
              NAME: 'New project title',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Updated group ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateSonetGroup)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sonet_group.update(
            group_id=77,
            name="New project title",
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
                'sonet_group.update',
                [
                    'GROUP_ID' => 77,
                    'NAME' => 'New project title'
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating group: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sonet_group.update',
        {
            GROUP_ID: 77,
            NAME: 'New project title'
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
        'sonet_group.update',
        [
            'GROUP_ID' => 77,
            'NAME' => 'New project title'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sonet_group.update", b24.Params{
    	"GROUP_ID": 77,
    	"NAME":     "New project title",
    })
    if err != nil {
    	return fmt.Errorf("sonet_group.update: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("result:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"GROUP_ID": 77, "NAME": "New project title"});
    let result: Value = client.call_json("sonet_group.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 77,
    "time": {
        "start": 1773923568,
        "finish": 1773923568.505599,
        "duration": 0.5055990219116211,
        "processing": 0,
        "date_start": "2026-03-19T15:32:48+01:00",
        "date_finish": "2026-03-19T15:32:48+01:00",
        "operating_reset_at": 1773924168,
        "operating": 0.3419780731201172
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../data-types.md) | Identifier of the updated group or project. ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time. ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "Wrong group ID"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| — | `Wrong group ID` | Incorrect `GROUP_ID` provided. ||
|| — | `User has no permissions to update group` | Insufficient rights to modify the group or project. ||
|| — | `The required modules are not installed: extranet` | The group is a collab, the `extranet` module is not installed, and `OWNER_ID` or the new members include a user who is not an employee. ||
|| — | `Cannot update group` | Failed to update the group or project. For example, the Scrum project limit is reached when assigning `SCRUM_MASTER_ID`. ||
|| `ERROR_IMAGE_ID` | `Image is incorrect: Invalid file type` | Incorrect `IMAGE` provided. ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sonet-group-create.md)
- [{#T}](./socialnetwork-api-workgroup-get.md)
- [{#T}](./socialnetwork-api-workgroup-list.md)
- [{#T}](./sonet-group-get.md)
- [{#T}](./sonet-group-delete.md)