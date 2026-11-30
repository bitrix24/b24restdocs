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
[`string`](../data-types.md) | Message title ||
|| **DEST**
[`array`](../data-types.md) | List of recipients who will have permission to view the message. Each recipient must be a string. Nested arrays are not supported: the method returns the `Wrong destinations` error.

Possible values:

- `SG<X>` — workgroups and projects with the identifier `X`. You can retrieve the identifier using the [sonet_group.get](../sonet-group/sonet-group-get.md) method
- `U<X>` — users with the identifier `X`. You can retrieve the identifier using the [user.get](../user/user-get.md) method
- `UA` — all authorized users
- `DR<X>` — company departments with the identifier `X`. You can retrieve the identifier using the [department.get](../departments/department-get.md) method

Default — `UA`
||
|| **SPERM**
[`array`](../data-types.md) | Deprecated equivalent of `DEST` ||
|| **FILES**
[`array`](../data-types.md) | Array of files in the format described in [working with files](../files/how-to-upload-files.md).

Files will be uploaded to the author's Drive and linked to the message ||
|| **IMPORTANT**
[`string`](../data-types.md) | Indicator of an important message.

Possible values:

- `Y` — message is important
- `N` — message is not important

Default — `N` ||
|| **IMPORTANT_DATE_END**
[`string`](../data-types.md) | Date and time in ISO 8601 format until which the message will be considered important ||
|| **SITE_ID**
[`string`](../data-types.md) | Site identifier.

Default — current site ||
|| **USER_ID**
[`integer`](../data-types.md) | Identifier of the user on behalf of whom the message is published. Available only to administrators.

The identifier can be obtained using the [user.get](../user/user-get.md) method.

Default — current user who initiated the method call ||
|| **TAGS**
[`string`](../data-types.md) | Message tags ||
|| **BACKGROUND_CODE**
[`string`](../data-types.md) | Background code of the message ||
|| **PARSE_PREVIEW**
[`string`](../data-types.md) | Automatic addition of a link preview from the message text.

Possible values:
- `Y` — attempt to generate a link preview from `POST_MESSAGE`
- `N` — do not generate a preview

Default — `N` ||
|| **UF_\***
[`any`](../data-types.md) | Custom fields. A specific [set of fields](#uf-fields) is supported, depending on the account settings ||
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

When specifying `FILES`, the `UF_BLOG_POST_FILE` parameter is ignored.

{% endnote %}  ||
|| **UF_BLOG_POST_IMPRTNT**
[`integer`](../data-types.md) | Indicator of an important message.

Automatically filled when `IMPORTANT = 'Y'` ||
|| **UF_IMPRTANT_DATE_END**
[`datetime`](../data-types.md#standart-types) | Expiration date of the important message.

Automatically filled when `IMPORTANT_DATE_END` is provided ||
|| **UF_BLOG_POST_URL_PRV**
[`integer`](../data-types.md) | Link preview from the message text.

Automatically filled when `PARSE_PREVIEW = 'Y'`, if the preview was successfully generated ||
|| **UF_GRATITUDE**
[`integer`](../data-types.md) | Data for the Gratitude functionality in the format:

```js
 GRATITUDE_MEDAL: '<XML_ID_medal>',
 GRATITUDE_EMPLOYEES: [<user_ID>]
```
||
|| **UF_BLOG_POST_VOTE**
[`integer`](../data-types.md) | Survey data in the format:

```js
UF_BLOG_POST_VOTE: 'n<ID_survey>',
'UF_BLOG_POST_VOTE_n<ID_survey>_DATA': {
    QUESTIONS: [
        {
            QUESTION: 'Question',
            FIELD_TYPE: 0, // Selection type: 0 — one option, 1 — multiple options
            ANSWERS: [
                { MESSAGE: 'Answer 1' },
                { MESSAGE: 'Answer 2' }
            ]
        }
    ],
    ANONYMITY: 0, // Voting anonymity: 0 — no, 1 — yes
    OPTIONS: 0 // Re-voting: 0 — prohibited, 1 — allowed
}
```
When creating a new survey, use a random identifier with the prefix `n` ||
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
|| **Code** | **Description** | **Value** ||
|| `SONET_CONTROLLER_LIVEFEED_BLOGPOST_ADD_ERROR` | `Blog post hasn't been added` | General error saving the message, for example, when `POST_MESSAGE` is empty ||
|| `SONET_CONTROLLER_LIVEFEED_BLOGPOST_ADD_ERROR` | `No destination specified` | Failed to determine the message recipients ||
|| — | `Access to one or more message recipients was denied` | `DEST` contains an external user who is not accessible to the current user. The error can occur if the `extranet` module is installed. Portal administrators and department employees are always valid recipients ||
|| `SONET_CONTROLLER_LIVEFEED_BLOGPOST_MODULE_BLOG_NOT_INSTALLED` | `Blog module is not installed` | The `blog` module is not installed ||
|| `SONET_CONTROLLER_LIVEFEED_BLOG_NOT_FOUND` | `Blog not found` | Failed to retrieve the blog to which the message belongs ||
|| `ERROR_ARGUMENT` | `Wrong destinations` | `DEST` contains a nested array instead of a string with a recipient code ||
|| — | `Cannot add blog post` | Internal error when creating the message ||
|#

{% include [System Errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./log-blogpost-update.md)
- [{#T}](./log-blogpost-get.md)
- [{#T}](./log-blogpost-delete.md)
- [{#T}](./log-blogpost-share.md)
- [{#T}](./log-blogpost-getusers-important.md)
