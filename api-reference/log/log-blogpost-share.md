# Add Recipients to News Feed Message log.blogpost.share

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`log`](../scopes/permissions.md)
>
> Who can execute the method: the message author, its recipients, or an administrator. If the message reached the user through a workgroup, the user needs permission to write posts in that group. In the on-premise version, a user with the "full access" permission to the "Blog" module can also add recipients

The method `log.blogpost.share` adds new recipients to a news feed message.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **POST_ID***
[`integer`](../data-types.md) | Identifier of the message.

You can retrieve the identifier with the [log.blogpost.get](./log-blogpost-get.md) method ||
|| **DEST***
[`array`](../data-types.md) \| [`string`](../data-types.md) | New message recipients — an array of codes or a single code as a string. Existing recipients keep their access. The method skips recipients in an unsupported format without an error.

Possible values:

- `SG<X>` — workgroups and projects with the identifier `X`. You can retrieve the identifier using the [sonet_group.get](../sonet-group/sonet-group-get.md) method
- `U<X>` — users with the identifier `X`. You can retrieve the identifier using the [user.get](../user/user-get.md) method
- `UA` — all authorized users
- `DR<X>` — company departments with the identifier `X`. You can retrieve the identifier using the [department.get](../departments/department-get.md) method

The `UA` code works only if sending messages to all users is allowed in Bitrix24. The method skips `DR<X>` codes if it is called by an extranet user
||
|| **USER_ID**
[`integer`](../data-types.md) | Identifier of the user on behalf of whom the recipients are added. Available only to administrators.

The identifier can be obtained using the [user.get](../user/user-get.md) method.

By default, it is the user who calls the method ||
|| **SITE_ID**
[`string`](../data-types.md) | Site identifier, for example, `s1`.

By default, it is the current site ||
|| **BLOG_ID**
[`integer`](../data-types.md) | Identifier of the blog where the message is published. The identifier is specified in the `BLOG_ID` field of a result element of the [log.blogpost.get](./log-blogpost-get.md) method.

By default, it is the blog of the message from `POST_ID` ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_ID":217,"DEST":["SG69","DR4"]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/log.blogpost.share
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_ID":217,"DEST":["SG69","DR4"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/log.blogpost.share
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
        method: 'log.blogpost.share',
        params: {
          POST_ID: 217,
          DEST: ['SG69', 'DR4'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Recipients added:', result)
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
      async function shareBlogPost() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'log.blogpost.share',
            params: {
              POST_ID: 217,
              DEST: ['SG69', 'DR4'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Recipients added:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', shareBlogPost)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.log.blogpost.share(
            post_id=217,
            dest=[
                "SG69",
                "DR4",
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
                'log.blogpost.share',
                [
                    'POST_ID' => 217,
                    'DEST' => ['SG69', 'DR4']
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error sharing blog post: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'log.blogpost.share',
        {
            POST_ID: 217,
            DEST: ['SG69', 'DR4']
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
        'log.blogpost.share',
        [
            'POST_ID' => 217,
            'DEST' => ['SG69', 'DR4']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "log.blogpost.share", b24.Params{
    	"POST_ID": 217,
    	"DEST":    []string{"SG69", "DR4"},
    })
    if err != nil {
    	return fmt.Errorf("log.blogpost.share: %w", err)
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
    let params = json!({"POST_ID": 217, "DEST": ["SG69", "DR4"]});
    let result: Value = client.call_json("log.blogpost.share", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773814878,
        "finish": 1773814878.602921,
        "duration": 0.6029210090637207,
        "processing": 0,
        "date_start": "2026-03-18T09:21:18+02:00",
        "date_finish": "2026-03-18T09:21:18+02:00",
        "operating_reset_at": 1773815478,
        "operating": 0.284437894821167
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../data-types.md) | `true` if the request completed without an error.

If all recipients from `DEST` already receive the message, the method adds no one but still returns `true`. An administrator receives `true` even for a nonexistent `POST_ID`.

To check that a recipient was added, call the [log.blogpost.get](./log-blogpost-get.md) method without `POST_ID`: pass the recipient code in the `LOG_RIGHTS` parameter, for example, `["U1"]`, and the message should appear in the list. For `UA`, pass `G2` instead of `UA` ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "Wrong destinations"
}
```

{% include notitle [Error Handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | Wrong post ID | `POST_ID` is not passed or is not greater than zero ||
|| `400` | Empty value | Wrong destinations | `DEST` is not passed or contains no recipients in a supported format ||
|| `400` | Empty value | No read perms | The user is neither the author nor a recipient of the message, or received it through a workgroup without permission to write posts there ||
|| `400` | Empty value | No permissions to share by this user (ID =`<ID>`) | `DEST` contains exactly one workgroup, and the user's posts in it are published only after moderator approval ||
|| `400` | Empty value | Access to one or more message recipients was denied | The user has no permission to post in a workgroup from `DEST`, or `DEST` contains an inaccessible extranet user — an external user, such as a client or partner of the company. The error text is returned in the language of the Bitrix24 account ||
|#

{% include [System Errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./log-blogpost-add.md)
- [{#T}](./log-blogpost-update.md)
- [{#T}](./log-blogpost-get.md)
- [{#T}](./log-blogpost-delete.md)
- [{#T}](./log-blogpost-getusers-important.md)
