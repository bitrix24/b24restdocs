# Add a Message to the News Feed log.blogpost.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`log`](../scopes/permissions.md)
>
> Who can execute the method: any user

The method `log.blogpost.add` adds a message to the News Feed.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **POST_MESSAGE***
[`string`](../data-types.md) | Message text ||
|| **POST_TITLE**
[`string`](../data-types.md) | Message title.

If the parameter is not passed, the title is the message text without BB codes and line breaks ||
|| **DEST**
[`array`](../data-types.md) | List of recipients who will have permission to view the message. Each recipient is a separate string in the array, for example, `["UA"]`.

Possible values:

- `SG<X>` — workgroups and projects with the identifier `X`. You can retrieve the identifier using the [sonet_group.get](../sonet-group/sonet-group-get.md) method
- `U<X>` — users with the identifier `X`. You can retrieve the identifier using the [user.get](../user/user-get.md) method
- `UA` — all authorized users
- `DR<X>` — company departments with the identifier `X`. You can retrieve the identifier using the [department.get](../departments/department-get.md) method

Default — `UA` if the method is called by a company employee and sending messages to all users is allowed in Bitrix24. In other cases, `DEST` is required
||
|| **SPERM**
[`array`](../data-types.md) | Deprecated equivalent of `DEST` ||
|| **FILES**
[`array`](../data-types.md) | Array of files in the format described in [working with files](../files/how-to-upload-files.md).

Files will be uploaded to the author's Drive and linked to the message ||
|| **IMPORTANT**
[`string`](../data-types.md) | Indicator of an important message.

Possible values:

- `Y` — important message
- `N` — regular message

Default — `N` ||
|| **IMPORTANT_DATE_END**
[`string`](../data-types.md) | Date and time in ISO 8601 format until which the message is considered important. The date is stored only if `IMPORTANT` = `Y` ||
|| **SITE_ID**
[`string`](../data-types.md) | Site identifier.

Default — current site ||
|| **USER_ID**
[`integer`](../data-types.md) | Identifier of the user on behalf of whom the message is published. Available only to administrators.

The identifier can be obtained using the [user.get](../user/user-get.md) method.

Default — the user who calls the method ||
|| **TAGS**
[`string`](../data-types.md) | Comma-separated message tags, for example, `regulation,approval` ||
|| **BACKGROUND_CODE**
[`string`](../data-types.md) | Background code of the message ||
|| **PARSE_PREVIEW**
[`string`](../data-types.md) | Automatic addition of a link preview from the message text.

Possible values:

- `Y` — attempt to generate a link preview from `POST_MESSAGE`
- `N` — do not generate a preview

Default — `N` ||
|| **GRATITUDE_MEDAL**
[`string`](../data-types.md) | Code of the medal the author uses to show appreciation to employees in the message.

Possible values: `thumbsup`, `gift`, `cup`, `money`, `crown`, `drink`, `cake`, `thefirst`, `flag`, `star`, `heart`, `beer`, `flowers`, `smile`.

Without `GRATITUDE_EMPLOYEES`, the appreciation is not added. If you pass a code that is not in the list, the message is published without an appreciation ||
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

The identifier can be obtained using the [disk.storage.getchildren](../disk/storage/disk-storage-get-children.md) and [disk.folder.getchildren](../disk/folder/disk-folder-get-children.md) methods.

{% note info "" %}

If `FILES` is passed, even as an empty array, the method does not attach files from `UF_BLOG_POST_FILE`

{% endnote %} ||
|| **UF_BLOG_POST_IMPRTNT**
[`integer`](../data-types.md) | Indicator of an important message.

Filled automatically if `IMPORTANT` = `Y` ||
|| **UF_IMPRTANT_DATE_END**
[`datetime`](../data-types.md#standart-types) | Expiration date of the important message.

Filled automatically if `IMPORTANT` = `Y` and `IMPORTANT_DATE_END` is passed ||
|| **UF_BLOG_POST_URL_PRV**
[`integer`](../data-types.md) | Link preview from the message text.

Filled automatically if `PARSE_PREVIEW` = `Y` and the preview was generated ||
|| **UF_GRATITUDE**
[`integer`](../data-types.md) | Appreciation ID.

Filled automatically if `GRATITUDE_MEDAL` and `GRATITUDE_EMPLOYEES` are passed. The method does not store a value passed in `UF_GRATITUDE` ||
|| **UF_BLOG_POST_VOTE**
[`string`](../data-types.md) | ID of the new poll — any string with the `n` prefix, for example, `n1`.

Pass the questions and answer options in a separate parameter with the poll ID in its name, for example, `UF_BLOG_POST_VOTE_n1_DATA` for `n1`. Without this parameter, the poll is not created ||
|| **UF_BLOG_POST_VOTE_&lt;poll_ID&gt;_DATA**
[`object`](../data-types.md) | Poll data [(detailed description)](#vote-data) ||
|#

### Parameter UF_BLOG_POST_VOTE_&lt;poll_ID&gt;_DATA {#vote-data}

#|
|| **Name**
`type` | **Description** ||
|| **QUESTIONS***
[`object[]`](../data-types.md) | Poll questions [(detailed description)](#vote-question).

The method skips answer options without text and questions that have neither text nor options. If a remaining question has no text or no answer options, the message is not saved: the method returns the `Blog post hasn't been added` error ||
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

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_TITLE":"New Regulation","POST_MESSAGE":"From November 1, the approval process is updated.","DEST":["UA"],"TAGS":"regulation,approval,update","IMPORTANT":"Y","FILES":[["first-image.jpg","iVBORw0KGgoAAAANSUhEUgAAAAUA..."],["second-image.jpg","iVBORw0KGgoAAAANSUhEUgAAAAUA..."]]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/log.blogpost.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_TITLE":"New Regulation","POST_MESSAGE":"From November 1, the approval process is updated.","DEST":["UA"],"TAGS":"regulation,approval,update","IMPORTANT":"Y","FILES":[["first-image.jpg","iVBORw0KGgoAAAANSUhEUgAAAAUA..."],["second-image.jpg","iVBORw0KGgoAAAANSUhEUgAAAAUA..."]],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/log.blogpost.add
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
        method: 'log.blogpost.add',
        params: {
          POST_TITLE: 'New regulation',
          POST_MESSAGE: 'As of November 1, the approval process is being updated.',
          DEST: ['UA'],
          TAGS: 'regulation,approval,update',
          IMPORTANT: 'Y',
          FILES: [
            ['first-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
            ['second-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created blog post with ID:', result)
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
      async function addBlogpost() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'log.blogpost.add',
            params: {
              POST_TITLE: 'New regulation',
              POST_MESSAGE: 'As of November 1, the approval process is being updated.',
              DEST: ['UA'],
              TAGS: 'regulation,approval,update',
              IMPORTANT: 'Y',
              FILES: [
                ['first-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
                ['second-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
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
          console.info('Created blog post with ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addBlogpost)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.log.blogpost.add(
            post_title="New regulation",
            post_message="As of November 1, the approval process is being updated.",
            dest=[
                "UA",
            ],
            tags="regulation,approval,update",
            important="Y",
            files=[
                [
                    "first-image.jpg",
                    "iVBORw0KGgoAAAANSUhEUgAAAAUA...",
                ],
                [
                    "second-image.jpg",
                    "iVBORw0KGgoAAAANSUhEUgAAAAUA...",
                ],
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
                'log.blogpost.add',
                [
                    'POST_TITLE' => 'New Regulation',
                    'POST_MESSAGE' => 'From November 1, the approval process is updated.',
                    'DEST' => ['UA'],
                    'TAGS' => 'regulation,approval,update',
                    'IMPORTANT' => 'Y',
                    'FILES' => [
                        ['first-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
                        ['second-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...']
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
        echo 'Error adding blog post: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'log.blogpost.add',
        {
            POST_TITLE: 'New Regulation',
            POST_MESSAGE: 'From November 1, the approval process is updated.',
            DEST: ['UA'],
            TAGS: 'regulation,approval,update',
            IMPORTANT: 'Y',
            FILES: [
                ['first-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
                ['second-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...']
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
        'log.blogpost.add',
        [
            'POST_TITLE' => 'New Regulation',
            'POST_MESSAGE' => 'From November 1, the approval process is updated.',
            'DEST' => ['UA'],
            'TAGS' => 'regulation,approval,update',
            'IMPORTANT' => 'Y',
            'FILES' => [
                ['first-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...'],
                ['second-image.jpg', 'iVBORw0KGgoAAAANSUhEUgAAAAUA...']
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
    res, err := client.Core().Call(ctx, "log.blogpost.add", b24.Params{
    	"POST_TITLE":   "New Regulation",
    	"POST_MESSAGE": "From November 1, the approval process is updated.",
    	"DEST":         []string{"UA"},
    	"TAGS":         "regulation,approval,update",
    	"IMPORTANT":    "Y",
    	"FILES": []any{
    		[]string{"first-image.jpg", "iVBORw0KGgoAAAANSUhEUgAAAAUA..."},
    		[]string{"second-image.jpg", "iVBORw0KGgoAAAANSUhEUgAAAAUA..."},
    	},
    })
    if err != nil {
    	return fmt.Errorf("log.blogpost.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "POST_TITLE": "New Regulation",
        "POST_MESSAGE": "From November 1, the approval process is updated.",
        "DEST": ["UA"],
        "TAGS": "regulation,approval,update",
        "IMPORTANT": "Y",
        "FILES": [
            ["first-image.jpg", std::env::var("B24_FILE_BASE64")?],
            ["second-image.jpg", std::env::var("B24_FILE_BASE64")?]
        ]
    });
    let result: Value = client.call_json("log.blogpost.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 217,
    "time": {
        "start": 1773750554,
        "finish": 1773750555.955794,
        "duration": 1.955794095993042,
        "processing": 1,
        "date_start": "2026-03-17T15:29:14+01:00",
        "date_finish": "2026-03-17T15:29:15+01:00",
        "operating_reset_at": 1773751154,
        "operating": 0.9908020496368408
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../data-types.md) | Identifier of the created message ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "SONET_CONTROLLER_LIVEFEED_BLOGPOST_ADD_ERROR",
    "error_description": "Blog post hasn't been added"
}
```

{% include notitle [Error Handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `SONET_CONTROLLER_LIVEFEED_BLOGPOST_ADD_ERROR` | Blog post hasn't been added | The message was not saved, for example, `POST_MESSAGE` was not passed ||
|| `400` | `SONET_CONTROLLER_LIVEFEED_BLOGPOST_ADD_ERROR` | No destination specified | The message recipients could not be determined. Pass them in `DEST` ||
|| `400` | `ERROR_ARGUMENT` | Wrong destinations | `DEST` contains a nested array instead of a string with a recipient code ||
|| `400` | `ERROR_CORE` | Access to one or more message recipients was denied | The user has no permission to post in a workgroup from `DEST`, or `DEST` contains an inaccessible extranet user — an external user, such as a client or partner of the company. The error text is returned in the language of the Bitrix24 account ||
|#

{% include [System Errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./log-blogpost-update.md)
- [{#T}](./log-blogpost-get.md)
- [{#T}](./log-blogpost-delete.md)
- [{#T}](./log-blogpost-share.md)
- [{#T}](./log-blogpost-getusers-important.md)
- [{#T}](./events/on-live-feed-post-add.md)
