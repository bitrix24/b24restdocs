# Create a group or project sonet_group.create

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sonet_group`](../scopes/permissions.md)
>
> Who can execute the method: a user with the right to create a group or project

The method `sonet_group.create` creates a workgroup or project.

## Method parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../data-types.md) | The name of the group or project ||
|| **DESCRIPTION**
[`string`](../data-types.md) | The description of the group or project ||
|| **VISIBLE**
[`string`](../data-types.md) | The visibility of the group in the list.

Possible values:
- `Y` — the group is visible in the general list
- `N` — the group is hidden from the general list

Default — `Y`. For extranet users, the value is forcibly set to `N` ||
|| **OPENED**
[`string`](../data-types.md) | Is the group open for free joining.

Possible values:
- `Y` — the user can join the group without confirmation
- `N` — joining by invitation or request

Default — `N`. For extranet users, the value is forcibly set to `N` ||
|| **CLOSED**
[`string`](../data-types.md) | Is the group archived.

Possible values:
- `Y` — the group is archived
- `N` — the group is active 

Default — `N` ||
|| **KEYWORDS**
[`string`](../data-types.md) | Keywords separated by commas ||
|| **INITIATE_PERMS**
[`string`](../data-types.md) | Who can invite participants.

Possible values:
- `A` — only the group owner
- `E` — owner and moderators
- `K` — all participants

If the parameter is not provided, the default value is used:
- for intranet users — `K`
- for extranet users — `E` ||
|| **PROJECT**
[`string`](../data-types.md) | Create a project instead of a group.

Possible values:
- `Y` — create a project
- `N` — create a group 

Default — `N` ||
|| **PROJECT_DATE_START**
[`datetime`](../data-types.md) | The project start date in ISO-8601 format ||
|| **PROJECT_DATE_FINISH**
[`datetime`](../data-types.md) | The project end date in ISO-8601 format ||
|| **SCRUM_MASTER_ID**
[`integer`](../data-types.md) | The identifier of the scrum master if the project is created as scrum.

The user ID can be obtained using the [user.get](../user/user-get.md) method ||
|| **OWNER_ID**
[`integer`](../data-types.md) | The identifier of the owner.

The user ID can be obtained using the [user.get](../user/user-get.md) method.

Specifying the owner is available only to administrators. For all others, the current user automatically becomes the owner ||
|| **IMAGE**
[`file`](../data-types.md) | The group's avatar. An array of two elements: the file name and the file content in [Base64](../files/how-to-upload-files.md#how-to-encode-a-file-in-base64) format, for example `["avatar.png", "iVBORw0KGgo..."]`.

If `IMAGE_FILE_ID` is passed, the `IMAGE` parameter is ignored ||
|| **IMAGE_FILE_ID**
[`integer`](../data-types.md) | The file ID from Drive for setting the avatar.

The file ID can be obtained using the [disk.storage.getchildren](../disk/storage/disk-storage-get-children.md) and [disk.folder.getchildren](../disk/folder/disk-folder-get-children.md) methods.

If both `IMAGE_FILE_ID` and `IMAGE` are provided, `IMAGE_FILE_ID` takes precedence ||
|| **SITE_ID**
[`array`](../data-types.md) | A list of site IDs to which the group is linked.

An array of strings — site IDs, for example `["s1"]`. The current site of a group is returned in the `SITE_ID` field of the [sonet_group.get](./sonet-group-get.md) method.

Default — the current site ||
|| **SUBJECT_ID**
[`integer`](../data-types.md) | The identifier of the group's subject ||
|#

## Code examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"NAME":"New Project","PROJECT":"Y","VISIBLE":"Y","OPENED":"N","INITIATE_PERMS":"K","IMAGE":["avatar.png","iVBORw0KGgoAAAANSUhEUgAA..."]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sonet_group.create
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"NAME":"New Project","PROJECT":"Y","VISIBLE":"Y","OPENED":"N","INITIATE_PERMS":"K","IMAGE":["avatar.png","iVBORw0KGgoAAAANSUhEUgAA..."],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sonet_group.create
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
        method: 'sonet_group.create',
        params: {
          NAME: 'New project',
          PROJECT: 'Y',
          VISIBLE: 'Y',
          OPENED: 'N',
          INITIATE_PERMS: 'K',
          IMAGE: [
            'avatar.png',
            'iVBORw0KGgoAAAANSUhEUgAA...',
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created group or project ID:', result)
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
      async function createGroup() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sonet_group.create',
            params: {
              NAME: 'New project',
              PROJECT: 'Y',
              VISIBLE: 'Y',
              OPENED: 'N',
              INITIATE_PERMS: 'K',
              IMAGE: [
                'avatar.png',
                'iVBORw0KGgoAAAANSUhEUgAA...',
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Created group or project ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', createGroup)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sonet_group.create(
            name="New project",
            project=True,
            visible=True,
            opened=False,
            initiate_perms="K",
            image=[
                "avatar.png",
                "iVBORw0KGgoAAAANSUhEUgAA...",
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
                'sonet_group.create',
                [
                    'NAME' => 'New Project',
                    'PROJECT' => 'Y',
                    'VISIBLE' => 'Y',
                    'OPENED' => 'N',
                    'INITIATE_PERMS' => 'K',
                    'IMAGE' => [
                        'avatar.png',
                        'iVBORw0KGgoAAAANSUhEUgAA...'
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error creating group: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sonet_group.create',
        {
            NAME: 'New Project',
            PROJECT: 'Y',
            VISIBLE: 'Y',
            OPENED: 'N',
            INITIATE_PERMS: 'K',
            IMAGE: [
                'avatar.png',
                'iVBORw0KGgoAAAANSUhEUgAA...'
            ]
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
        'sonet_group.create',
        [
            'NAME' => 'New Project',
            'PROJECT' => 'Y',
            'VISIBLE' => 'Y',
            'OPENED' => 'N',
            'INITIATE_PERMS' => 'K',
            'IMAGE' => [
                'avatar.png',
                'iVBORw0KGgoAAAANSUhEUgAA...'
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sonet_group.create", b24.Params{
    	"NAME":           "New Project",
    	"PROJECT":        "Y",
    	"VISIBLE":        "Y",
    	"OPENED":         "N",
    	"INITIATE_PERMS": "K",
    	"IMAGE":          []string{"avatar.png", "iVBORw0KGgoAAAANSUhEUgAA..."},
    })
    if err != nil {
    	return fmt.Errorf("sonet_group.create: %w", err)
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
    let params = json!({
        "NAME": "New Project",
        "PROJECT": "Y",
        "VISIBLE": "Y",
        "OPENED": "N",
        "INITIATE_PERMS": "K",
        "IMAGE": ["avatar.png", std::env::var("B24_FILE_BASE64")?]
    });
    let result: Value = client.call_json("sonet_group.create", &params).await?;
    ```

{% endlist %}

## Response handling

HTTP status: **200**

```json
{
    "result": 77,
    "time": {
        "start": 1773921687,
        "finish": 1773921688.071989,
        "duration": 1.0719890594482422,
        "processing": 1,
        "date_start": "2026-03-19T15:01:27+02:00",
        "date_finish": "2026-03-19T15:01:28+02:00",
        "operating_reset_at": 1773922287,
        "operating": 0.9421911239624023
    }
}
```

### Returned data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../data-types.md) | The identifier of the created group or project ||
|| **time**
[`time`](../data-types.md#time) | Information about the execution time of the request ||
|#

## Error handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "Cannot create group"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible error codes

#|
|| **Code** | **Description** | **Value** ||
|| — | `Incorrect input data` | Incorrect format of parameters provided ||
|| — | `You have no permissions to create a group` | Insufficient rights to create a group or project ||
|| — | `Cannot create group` | Failed to create a group or project ||
|| `ERROR_IMAGE_ID` | `Image is incorrect: Invalid file type` | An incorrect `IMAGE` was provided ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue learning

- [{#T}](./sonet-group-update.md)
- [{#T}](./socialnetwork-api-workgroup-get.md)
- [{#T}](./socialnetwork-api-workgroup-list.md)
- [{#T}](./sonet-group-get.md)
- [{#T}](./sonet-group-delete.md)