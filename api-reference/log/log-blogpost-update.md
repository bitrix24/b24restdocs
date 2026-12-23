# Update News Feed Message log.blogpost.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`log`](../scopes/permissions.md)
>
> Who can execute the method: the message author or an administrator. If the message was sent to a workgroup, a user with permission to moderate the group's posts can also edit it. In the on-premise version, a user with the "full access" permission to the "Blog" module can also edit the message

The method `log.blogpost.update` updates a message in the News Feed.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **POST_ID***
[`integer`](../data-types.md) | Identifier of the message.

You can retrieve the identifier with the [log.blogpost.get](./log-blogpost-get.md) method. ||
|| **POST_MESSAGE**
[`string`](../data-types.md) | New text of the message. An empty string does not clear the text ||
|| **POST_TITLE**
[`string`](../data-types.md) | New title of the message.

{% note info "" %}

To retain the title, pass `POST_TITLE` in every call, even if you change only the text, files, or recipients. If you pass only `POST_MESSAGE`, the previous title is lost. If neither `POST_TITLE` nor `POST_MESSAGE` is passed, the method returns the `EMPTY_TITLE` error

{% endnote %} ||
|| **DEST**
[`array`](../data-types.md) | New list of recipients who will have the right to view the message. It replaces the previous list: recipients not included in the new list lose access to the message. To add recipients and keep the existing ones, use the [log.blogpost.share](./log-blogpost-share.md) method. An empty array does not change the recipients.

Possible values:

- `SG<X>` — workgroups and projects with the identifier `X`. You can retrieve the identifier using the [sonet_group.get](../sonet-group/sonet-group-get.md) method
- `U<X>` — users with the identifier `X`. You can retrieve the identifier using the [user.get](../user/user-get.md) method
- `UA` — all authorized users
- `DR<X>` — company departments with the identifier `X`. You can retrieve the identifier using the [department.get](../departments/department-get.md) method
||
|| **SPERM**
[`array`](../data-types.md) | Deprecated equivalent of `DEST`. The method skips it when editing a message. To change the recipients, pass `DEST` ||
|| **FILES**
[`array`](../data-types.md) \| [`object`](../data-types.md) | Array of files in the format described in [working with files](../files/how-to-upload-files.md).

To delete a file, pass the object `{"<ID>": "del"}`, where `<ID>` is the file attachment ID, for example, `{"505": "del"}`.

The [log.blogpost.get](./log-blogpost-get.md) method returns attachment IDs in the `UF_BLOG_POST_FILE.VALUE` field ||
|| **IMPORTANT**
[`string`](../data-types.md) | Indicator of an important message.

Possible values:

- `Y` — important message
- `N` — regular message ||
|| **IMPORTANT_DATE_END**
[`string`](../data-types.md) | Date and time in ISO 8601 format until which the message is considered important. The date is stored only if `IMPORTANT` = `Y` ||
|| **SITE_ID**
[`string`](../data-types.md) | Identifier of the site. ||
|| **USER_ID**
[`integer`](../data-types.md) | Identifier of the user on behalf of whom the message is edited. Available only to administrators.

The identifier can be obtained using the [user.get](../user/user-get.md) method.

By default, it is the user who calls the method ||
|| **TAGS**
[`string`](../data-types.md) | Comma-separated message tags, for example, `regulation,approval`. The passed tags replace the current ones.

The method adds hashtags from the previous text to the tags: hashtags from the new `POST_MESSAGE` become tags on the next edit. If `TAGS` is not passed, the tags change only if the previous text contains hashtags ||
|| **PARSE_PREVIEW**
[`string`](../data-types.md) | Automatic addition of a link preview from the message text.

Possible values:

- `Y` — attempt to generate a link preview from `POST_MESSAGE`
- `N` — do not generate a preview ||
|| **GRATITUDE_MEDAL**
[`string`](../data-types.md) | Code of the medal the author uses to show appreciation to employees in the message.

Possible values: `thumbsup`, `gift`, `cup`, `money`, `crown`, `drink`, `cake`, `thefirst`, `flag`, `star`, `heart`, `beer`, `flowers`, `smile`.

A medal together with `GRATITUDE_EMPLOYEES` replaces the previous appreciation. To remove the appreciation, pass `GRATITUDE_MEDAL` as an empty string. A medal without `GRATITUDE_EMPLOYEES` also removes the appreciation ||
|| **GRATITUDE_EMPLOYEES**
[`integer[]`](../data-types.md) | IDs of the employees who receive the appreciation in the message.

You can retrieve the identifier with the [user.get](../user/user-get.md) method ||
|| **UF_\***
[`any`](../data-types.md) | Custom fields from the [list](#uf-fields). Which fields are available depends on the Bitrix24 settings ||
|#

### Custom Fields {#uf-fields}

#|
|| **Name**
`type` | **Description** ||
|| **UF_BLOG_POST_FILE**
[`array`](../data-types.md) | Alternative to `FILES`.

Pass a list of Drive file identifiers in the format `['n<ID_drive_file>']`.

You can obtain the identifier using the [disk.storage.getchildren](../disk/storage/disk-storage-get-children.md) and [disk.folder.getchildren](../disk/folder/disk-folder-get-children.md) methods.

The passed files are added to the already attached ones. To clear the list of files from the message, pass `['empty']`. The files will not be physically deleted from the Drive; only the attachment to the message will be removed.

{% note info "" %}

If a non-empty `FILES` is passed, the method does not attach files from `UF_BLOG_POST_FILE`

{% endnote %} ||
|| **UF_BLOG_POST_IMPRTNT**
[`integer`](../data-types.md) | Indicator of an important message.

Filled automatically if `IMPORTANT` = `Y` ||
|| **UF_IMPRTANT_DATE_END**
[`datetime`](../data-types.md#standart-types) | Expiration date of the important message.

Filled automatically if `IMPORTANT` = `Y` and `IMPORTANT_DATE_END` is passed ||
|| **UF_BLOG_POST_URL_PRV**
[`integer`](../data-types.md) | Preview link from the message text.

Filled automatically if `PARSE_PREVIEW` = `Y` and the preview was generated ||
|| **UF_GRATITUDE**
[`integer`](../data-types.md) | Appreciation ID.

Filled automatically if `GRATITUDE_MEDAL` and `GRATITUDE_EMPLOYEES` are passed. The method does not store a value passed in `UF_GRATITUDE` ||
|| **UF_BLOG_POST_VOTE**
[`string`](../data-types.md) | ID of the new poll — any string with the `n` prefix, for example, `n1`. The new poll replaces the previous one.

Pass the questions and answer options in a separate parameter with the poll ID in its name, for example, `UF_BLOG_POST_VOTE_n1_DATA` for `n1`.

You cannot change the questions of an existing poll with this method: with its ID from `UF_BLOG_POST_VOTE.VALUE`, the method returns the `100` error.

To remove the poll, pass `UF_BLOG_POST_VOTE` as an empty string. A poll ID without `UF_BLOG_POST_VOTE_<poll_ID>_DATA` also removes the poll ||
|| **UF_BLOG_POST_VOTE_&lt;poll_ID&gt;_DATA**
[`object`](../data-types.md) | Poll data [(detailed description)](#vote-data) ||
|#

### Parameter UF_BLOG_POST_VOTE_&lt;poll_ID&gt;_DATA {#vote-data}

#|
|| **Name**
`type` | **Description** ||
|| **QUESTIONS***
[`object[]`](../data-types.md) | Poll questions [(detailed description)](#vote-question).

The method skips answer options without text and questions that have neither text nor options. If a remaining question has no text or no answer options, the method returns the `ERROR_CORE` error ||
|| **ANONYMITY**
[`integer`](../data-types.md) | Vote visibility.

Possible values:

- `1` — votes are visible to everyone
- `2` — anonymous voting
- `0` — not set, votes are visible as with `1` ||
|| **OPTIONS**
[`integer`](../data-types.md) | Poll settings. To enable several settings, pass the sum of their values.

Possible values:

- `0` — no settings
- `1` — voters can change their vote
- `2` — only the poll author can see the results

For example, `3` means voters can change their vote, and only the author can see the results ||
|#

#### QUESTIONS Array Element {#vote-question}

#|
|| **Name**
`type` | **Description** ||
|| **QUESTION***
[`string`](../data-types.md) | Question text ||
|| **FIELD_TYPE**
[`integer`](../data-types.md) | How many options can be selected.

Possible values:

- `0` — one option
- `1` — multiple options ||
|| **ANSWERS***
[`object[]`](../data-types.md) | Answer options [(detailed description)](#vote-answer) ||
|#

#### ANSWERS Array Element {#vote-answer}

#|
|| **Name**
`type` | **Description** ||
|| **MESSAGE***
[`string`](../data-types.md) | Answer option text ||
|#

## Code Examples

{% include [Footnote on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_ID":217,"POST_TITLE":"New Message Title","FILES":{"505":"del"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/log.blogpost.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_ID":217,"POST_TITLE":"New Message Title","FILES":{"505":"del"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/log.blogpost.update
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
        method: 'log.blogpost.update',
        params: {
          POST_ID: 217,
          POST_TITLE: 'New post title',
          FILES: {
            505: 'del',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated post ID:', result)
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
      async function updateBlogPost() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'log.blogpost.update',
            params: {
              POST_ID: 217,
              POST_TITLE: 'New post title',
              FILES: {
                505: 'del',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Updated post ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateBlogPost)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.log.blogpost.update(
            post_id=217,
            post_title="New post title",
            files={
                505: "del",
            },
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
                'log.blogpost.update',
                [
                    'POST_ID' => 217,
                    'POST_TITLE' => 'New Message Title',
                    'FILES' => [
                        505 => 'del'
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
        echo 'Error updating blog post: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'log.blogpost.update',
        {
            POST_ID: 217,
            POST_TITLE: 'New Message Title',
            FILES: {
                505: 'del'
            }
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
        'log.blogpost.update',
        [
            'POST_ID' => 217,
            'POST_TITLE' => 'New Message Title',
            'FILES' => [
                505 => 'del'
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
    res, err := client.Core().Call(ctx, "log.blogpost.update", b24.Params{
    	"POST_ID":    217,
    	"POST_TITLE": "New Message Title",
    	"FILES": b24.Params{
    		"505": "del",
    	},
    })
    if err != nil {
    	return fmt.Errorf("log.blogpost.update: %w", err)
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
        "POST_ID": 217,
        "POST_TITLE": "New Message Title",
        "FILES": {"505": "del"}
    });
    let result: Value = client.call_json("log.blogpost.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 217,
    "time": {
        "start": 1773817731,
        "finish": 1773817731.902982,
        "duration": 0.9029819965362549,
        "processing": 0,
        "date_start": "2026-03-18T10:08:51+01:00",
        "date_finish": "2026-03-18T10:08:51+01:00",
        "operating_reset_at": 1773818331,
        "operating": 0.704833984375
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../data-types.md) | Identifier of the updated message. ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time. ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "SONET_CONTROLLER_LIVEFEED_BLOGPOST_UPDATE_ERROR",
    "error_description": "No post found"
}
```

{% include notitle [Error Handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `SONET_CONTROLLER_LIVEFEED_BLOGPOST_UPDATE_ERROR` | Wrong post ID | `POST_ID` is not passed or is not greater than zero ||
|| `400` | `SONET_CONTROLLER_LIVEFEED_BLOGPOST_UPDATE_ERROR` | No post found | There is no message with this `POST_ID` ||
|| `400` | `SONET_CONTROLLER_LIVEFEED_BLOGPOST_UPDATE_ERROR` | No write perms | The user is not the message author and has no permission to edit it ||
|| `400` | `EMPTY_TITLE` | The message title is not specified | Neither `POST_TITLE` nor `POST_MESSAGE` is passed. The error text is returned in the language of the Bitrix24 account ||
|| `400` | `SONET_CONTROLLER_LIVEFEED_BLOGPOST_UPDATE_ERROR` | Access to one or more message recipients was denied | The user has no permission to post in a workgroup from `DEST`, or `DEST` contains an inaccessible extranet user — an external user, such as a client or partner of the company. The error text is returned in the language of the Bitrix24 account ||
|#

{% include [System Errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./log-blogpost-add.md)
- [{#T}](./log-blogpost-get.md)
- [{#T}](./log-blogpost-delete.md)
- [{#T}](./log-blogpost-share.md)
- [{#T}](./log-blogpost-getusers-important.md)
- [{#T}](./events/on-live-feed-post-update.md)
