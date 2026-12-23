# Access Available User Messages from the News Feed log.blogpost.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`log`](../scopes/permissions.md)
>
> Who can execute the method: any user

The method `log.blogpost.get` returns messages from the News Feed that are accessible to the current user.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **POST_ID**
[`integer`](../data-types.md) | Filter by message ID.

The ID is specified in the `ID` field of a method result item.

If this parameter is passed, filtering by `LOG_RIGHTS` is ignored ||
|| **LOG_RIGHTS**
[`array`](../data-types.md) | Filter by recipients who have the right to view the message.

Possible values:

- `SG<X>` — workgroups and projects with the identifier `X`. You can retrieve the identifier using the [sonet_group.get](../sonet-group/sonet-group-get.md) method
- `U<X>` — users with the identifier `X`. You can retrieve the identifier using the [user.get](../user/user-get.md) method
- `UA` — all authorized users
- `DR<X>` — company departments with the identifier `X`. You can retrieve the identifier using the [department.get](../departments/department-get.md) method

This parameter is applied only when `POST_ID` is not passed. If neither parameter is passed, the method returns all posts available to the current user
||
|| **LOG_DATE_FROM**
[`string`](../data-types.md) | Lower boundary of the post publication period in ISO 8601 format. Specified in the user's time zone. If `LOG_DATE_FROM` and `LOG_DATE_TO` are specified, the `LOG_DATE_FROM` value must not be later than `LOG_DATE_TO`. An empty string does not limit the result set ||
|| **LOG_DATE_TO**
[`string`](../data-types.md) | Upper boundary of the post publication period in ISO 8601 format. Specified in the user's time zone. If the value is not specified or an empty string is passed, the upper boundary of the period is not applied ||
|| **FIRST_ID**
[`integer`](../data-types.md) | News Feed entry identifier for cursor-based forward navigation. The method returns posts with identifiers greater than the specified value. If `FIRST_ID` and `LAST_ID` are passed, `FIRST_ID` is applied. A value of `0` or an empty string starts the result set from the edge of the list ||
|| **LAST_ID**
[`integer`](../data-types.md) | News Feed entry identifier for cursor-based backward navigation. The method returns posts with identifiers less than the specified value. A value of `0` or an empty string starts the result set from the edge of the list ||
|| **LIMIT**
[`integer`](../data-types.md) | Page size in cursor mode. The default value is `50`. A non-positive or non-numeric value is replaced with the default value. The maximum value is `200` ||
|| **start**
[`integer`](../data-types.md) | This parameter is used for pagination control.

The page size of results is always static — 50 records.

To select the second page of results, you need to pass the value `50`. To select the third page of results — the value `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N - 1) * 50`, where `N` is the desired page number. ||
|#

{% note info "" %}

Pass `FIRST_ID` or `LAST_ID` to enable cursor mode. In this mode, the `start` parameter is ignored and `LIMIT` sets the page size. The method sorts records by ID and does not count their total number, so traversing a large feed does not slow down toward its end due to the offset. Without cursor parameters, the method uses pagination through `start`, with 50 records per page, and sorts records by update date.

`LOG_DATE_FROM` and `LOG_DATE_TO` limit the result set in both modes.

{% endnote %}

## Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_ID":217}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/log.blogpost.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"POST_ID":217,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/log.blogpost.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each BlogPostItem returned in result[]
    type BlogPostItem = {
      ID: string
      BLOG_ID: string
      PUBLISH_STATUS: string
      TITLE: string
      AUTHOR_ID: string
      ENABLE_COMMENTS: string
      NUM_COMMENTS: string
      CODE: string | null
      MICRO: string
      DETAIL_TEXT: string
      DATE_PUBLISH: ISODate | null
      CATEGORY_ID: string
      HAS_SOCNET_ALL: string
      HAS_TAGS: string
      HAS_IMAGES: string
      HAS_PROPS: string
      HAS_COMMENT_IMAGES: string | null
      FILES: number[]
    }

    try {
      // log.blogpost.get returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<BlogPostItem[]>({
        method: 'log.blogpost.get',
        params: {
          POST_ID: 217,
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Blog posts count:', result.length, 'First post title:', result[0]?.TITLE)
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
      async function getBlogPosts() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // log.blogpost.get returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'log.blogpost.get',
            params: {
              POST_ID: 217,
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Blog posts count:', result.length, 'First post title:', result[0]?.TITLE)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getBlogPosts)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.log.blogpost.get(
            post_id=217,
            start=0,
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
                'log.blogpost.get',
                [
                    'POST_ID' => 217
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error retrieving blog post: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'log.blogpost.get',
        {
            POST_ID: 217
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
        'log.blogpost.get',
        [
            'POST_ID' => 217
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "log.blogpost.get", b24.Params{
    	"POST_ID": 217,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("log.blogpost.get: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"POST_ID": 217});
    let result: Value = client.call_json("log.blogpost.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

Example response without a cursor:

```json
{
    "result": [
        {
        "ID": "217",
        "BLOG_ID": "299",
        "PUBLISH_STATUS": "P",
        "TITLE": "New Regulations",
        "AUTHOR_ID": "1269",
        "ENABLE_COMMENTS": "Y",
        "NUM_COMMENTS": "0",
        "CODE": null,
        "MICRO": "N",
        "DETAIL_TEXT": "The approval process will be updated starting November 1.",
        "DATE_PUBLISH": "2026-03-17T15:29:15+01:00",
        "CATEGORY_ID": "9,11,13",
        "HAS_SOCNET_ALL": "N",
        "HAS_TAGS": "Y",
        "HAS_IMAGES": "N",
        "HAS_PROPS": "Y",
        "HAS_COMMENT_IMAGES": null,
        "UF_BLOG_POST_DOC": {
            "ID": "1",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_BLOG_POST_DOC",
            "USER_TYPE_ID": "file",
            "XML_ID": "UF_BLOG_POST_DOC",
            "SORT": "100",
            "MULTIPLE": "Y",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "Y",
            "SETTINGS": {
            "SIZE": 20,
            "LIST_WIDTH": 0,
            "LIST_HEIGHT": 0,
            "MAX_SHOW_SIZE": 0,
            "MAX_ALLOWED_SIZE": 0,
            "EXTENSIONS": [],
            "TARGET_BLANK": "Y",
            "DEFAULT_VIEW": null
            },
            "EDIT_FORM_LABEL": null,
            "LIST_COLUMN_LABEL": null,
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "file",
            "CLASS_NAME": "Bitrix\\Main\\UserField\\Types\\FileType",
            "EDIT_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\FileType", "renderEdit"],
            "VIEW_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\FileType", "renderView"],
            "USE_FIELD_COMPONENT": true,
            "DESCRIPTION": "File",
            "BASE_TYPE": "file"
            },
            "VALUE": false,
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "UF_BLOG_POST_URL_PRV": {
            "ID": "5",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_BLOG_POST_URL_PRV",
            "USER_TYPE_ID": "url_preview",
            "XML_ID": "UF_BLOG_POST_URL_PRV",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "Y",
            "SETTINGS": [],
            "EDIT_FORM_LABEL": null,
            "LIST_COLUMN_LABEL": null,
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "url_preview",
            "CLASS_NAME": "Bitrix\\Main\\UrlPreview\\UrlPreviewUserType",
            "DESCRIPTION": "Link preview content",
            "BASE_TYPE": "int"
            },
            "VALUE": null,
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "UF_GRATITUDE": {
            "ID": "9",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_GRATITUDE",
            "USER_TYPE_ID": "integer",
            "XML_ID": "UF_GRATITUDE",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": {
            "SIZE": 20,
            "MIN_VALUE": 0,
            "MAX_VALUE": 0,
            "DEFAULT_VALUE": null
            },
            "EDIT_FORM_LABEL": null,
            "LIST_COLUMN_LABEL": null,
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "integer",
            "CLASS_NAME": "Bitrix\\Main\\UserField\\Types\\IntegerType",
            "EDIT_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\IntegerType", "renderEdit"],
            "VIEW_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\IntegerType", "renderView"],
            "USE_FIELD_COMPONENT": true,
            "DESCRIPTION": "Integer",
            "BASE_TYPE": "int"
            },
            "VALUE": null,
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "UF_BLOG_POST_FILE": {
            "ID": "19",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_BLOG_POST_FILE",
            "USER_TYPE_ID": "disk_file",
            "XML_ID": "UF_BLOG_POST_FILE",
            "SORT": "100",
            "MULTIPLE": "Y",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "Y",
            "SETTINGS": {
            "IBLOCK_ID": null,
            "SECTION_ID": null,
            "UF_TO_SAVE_ALLOW_EDIT": false
            },
            "EDIT_FORM_LABEL": null,
            "LIST_COLUMN_LABEL": null,
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "disk_file",
            "CLASS_NAME": "Bitrix\\Disk\\Uf\\FileUserType",
            "DESCRIPTION": "File (Drive)",
            "BASE_TYPE": "int",
            "TAG": ["DISK FILE ID", "DOCUMENT ID"]
            },
            "VALUE": [505],
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": "a:1:{i:0;i:505;}",
            "CUSTOM_DATA": {
            "PHOTO_TEMPLATE": "gallery"
            }
        },
        "UF_BLOG_POST_IMPRTNT": {
            "ID": "83",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_BLOG_POST_IMPRTNT",
            "USER_TYPE_ID": "integer",
            "XML_ID": "UF_BLOG_POST_IMPRTNT",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "Y",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": {
            "SIZE": 20,
            "MIN_VALUE": 0,
            "MAX_VALUE": 0,
            "DEFAULT_VALUE": null
            },
            "EDIT_FORM_LABEL": "Important Message",
            "LIST_COLUMN_LABEL": "Important",
            "LIST_FILTER_LABEL": "Important",
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "integer",
            "CLASS_NAME": "Bitrix\\Main\\UserField\\Types\\IntegerType",
            "EDIT_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\IntegerType", "renderEdit"],
            "VIEW_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\IntegerType", "renderView"],
            "USE_FIELD_COMPONENT": true,
            "DESCRIPTION": "Integer",
            "BASE_TYPE": "int"
            },
            "VALUE": null,
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "UF_IMPRTANT_DATE_END": {
            "ID": "85",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_IMPRTANT_DATE_END",
            "USER_TYPE_ID": "datetime",
            "XML_ID": "UF_IMPRTANT_DATE_END",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": {
            "DEFAULT_VALUE": {
                "TYPE": "NONE",
                "VALUE": ""
            },
            "USE_SECOND": "Y",
            "USE_TIMEZONE": "N"
            },
            "EDIT_FORM_LABEL": "Expiration Date",
            "LIST_COLUMN_LABEL": "Expiration",
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "datetime",
            "CLASS_NAME": "Bitrix\\Main\\UserField\\Types\\DateTimeType",
            "EDIT_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\DateTimeType", "renderEdit"],
            "VIEW_CALLBACK": ["Bitrix\\Main\\UserField\\Types\\DateTimeType", "renderView"],
            "USE_FIELD_COMPONENT": true,
            "DESCRIPTION": "Date with time",
            "BASE_TYPE": "datetime"
            },
            "VALUE": "",
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "UF_BLOG_POST_VOTE": {
            "ID": "131",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_BLOG_POST_VOTE",
            "USER_TYPE_ID": "vote",
            "XML_ID": "UF_BLOG_POST_VOTE",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "Y",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": {
            "CHANNEL_ID": 1,
            "UNIQUE": 8,
            "UNIQUE_IP_DELAY": {
                "DELAY": "10",
                "DELAY_TYPE": "D"
            },
            "NOTIFY": "I"
            },
            "EDIT_FORM_LABEL": null,
            "LIST_COLUMN_LABEL": null,
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "vote",
            "CLASS_NAME": "Bitrix\\Vote\\Uf\\VoteUserType",
            "DESCRIPTION": "Poll",
            "BASE_TYPE": "int"
            },
            "VALUE": null,
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "UF_MAIL_MESSAGE": {
            "ID": "439",
            "ENTITY_ID": "BLOG_POST",
            "FIELD_NAME": "UF_MAIL_MESSAGE",
            "USER_TYPE_ID": "mail_message",
            "XML_ID": "",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": null,
            "EDIT_FORM_LABEL": null,
            "LIST_COLUMN_LABEL": null,
            "LIST_FILTER_LABEL": null,
            "ERROR_MESSAGE": null,
            "HELP_MESSAGE": null,
            "USER_TYPE": {
            "USER_TYPE_ID": "mail_message",
            "CLASS_NAME": "Bitrix\\Mail\\MessageUserType",
            "DESCRIPTION": "Email",
            "BASE_TYPE": "int",
            "VIEW_CALLBACK": ["Bitrix\\Mail\\MessageUserType", "getPublicView"],
            "EDIT_CALLBACK": ["Bitrix\\Mail\\MessageUserType", "getPublicEdit"],
            "onBeforeSave": ["Bitrix\\Mail\\MessageUserType", "onBeforeSave"],
            "onDelete": ["Bitrix\\Mail\\MessageUserType", "onDelete"]
            },
            "VALUE": null,
            "ENTITY_VALUE_ID": 217,
            "VALUE_EXISTS": true,
            "VALUE_RAW": null,
            "CUSTOM_DATA": []
        },
        "FILES": [505]
        }
    ],
    "total": 1,
    "time": {
        "start": 1773754540,
        "finish": 1773754540.902101,
        "duration": 0.9021010398864746,
        "processing": 0,
        "date_start": "2026-03-17T16:35:40+01:00",
        "date_finish": "2026-03-17T16:35:40+01:00",
        "operating_reset_at": 1773755140,
        "operating": 0
    }
}
```

When `FIRST_ID` or `LAST_ID` is passed, the response shape changes. The `result` field contains an object with posts under sequential numeric keys and the `next` field. The `next` field contains the ID of the last read feed record, not the `ID` value of the post itself. Pass this value in the same cursor parameter for the next request. The `total` field is absent in cursor mode.

Abbreviated example of a response with a cursor — the remaining post fields and the service field `time` are omitted:

```json
{
    "result": {
        "0": {
            "ID": "217",
            "TITLE": "New Policy"
        },
        "next": 305
    }
}
```

If feed records were read, `next` is returned even for an incomplete page or an empty list of posts. The traversal is complete when `next` is absent. In this case, `result` is an empty array.

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object[]`](../data-types.md), [`object`](../data-types.md) | List of News Feed posts. Without a cursor, an array is returned. When `FIRST_ID` or `LAST_ID` is passed, an object is returned with posts under numeric keys and the `next` field. The fields of each post are listed in the following table rows.

Without a cursor, an empty array means there are no records that meet the filter criteria. In cursor mode, an empty array without `next` means the end of the traversal ||
|| **ID**
[`integer`](../data-types.md) | Message ID. ||
|| **BLOG_ID**
[`integer`](../data-types.md) | ID of the blog to which the message belongs. ||
|| **PUBLISH_STATUS**
[`string`](../data-types.md) | Publication status of the message. ||
|| **TITLE**
[`string`](../data-types.md) | Title of the message. ||
|| **AUTHOR_ID**
[`integer`](../data-types.md) | ID of the message author. ||
|| **ENABLE_COMMENTS**
[`string`](../data-types.md) | Are comments allowed? ||
|| **NUM_COMMENTS**
[`integer`](../data-types.md) | Number of comments. ||
|| **CODE**
[`string`](../data-types.md) | Symbolic code of the message. ||
|| **MICRO**
[`string`](../data-types.md) | Indicator of a micro-message. ||
|| **DETAIL_TEXT**
[`string`](../data-types.md) | Text of the message. ||
|| **DATE_PUBLISH**
[`datetime`](../data-types.md#standart-types) | Date and time of publication. ||
|| **CATEGORY_ID**
[`string`](../data-types.md) | Comma-separated IDs of tags (categories). ||
|| **HAS_SOCNET_ALL**
[`string`](../data-types.md) | Indicator of publication for all authorized users. ||
|| **HAS_TAGS**
[`string`](../data-types.md) | Indicator of the presence of tags. ||
|| **HAS_IMAGES**
[`string`](../data-types.md) | Indicator of the presence of images. ||
|| **HAS_PROPS**
[`string`](../data-types.md) | Indicator of the presence of custom fields. ||
|| **HAS_COMMENT_IMAGES**
[`string`](../data-types.md) | Indicator of the presence of images in comments. ||
|| **UF_\***
[`object`](../data-types.md) | Custom fields of the message. The set of fields depends on the account settings. The format of each field is described [below](#result-uf-object). ||
|| **UF_BLOG_POST_DOC**
[`object`](../data-types.md) | Additional field with files. ||
|| **UF_BLOG_POST_URL_PRV**
[`object`](../data-types.md) | Link preview data from the message text, if the preview was successfully generated. ||
|| **UF_GRATITUDE**
[`object`](../data-types.md) | Service field for the Gratitude functionality. ||
|| **UF_BLOG_POST_FILE**
[`object`](../data-types.md) | Drive files attached to the message. ||
|| **UF_BLOG_POST_IMPRTNT**
[`object`](../data-types.md) | Indicator of an important message. ||
|| **UF_IMPRTANT_DATE_END**
[`object`](../data-types.md) | Date and time until which the message is considered important. ||
|| **UF_BLOG_POST_VOTE**
[`object`](../data-types.md) | Poll data if a poll is attached to the message. ||
|| **UF_MAIL_MESSAGE**
[`object`](../data-types.md) | Connection of the message with email. ||
|| **FILES**
[`array`](../data-types.md) | Array of file IDs from `UF_BLOG_POST_FILE`. ||
|| **next**
[`integer`](../data-types.md) | Without a cursor — a top-level response value for pagination, present if there is a next page. In cursor mode — a field inside `result` with the ID of the last read feed record. The absence of the field means the end of the traversal ||
|| **total**
[`integer`](../data-types.md) | Total number of found items. Returned only without a cursor ||
|| **time**
[`time`](../data-types.md#time) | Information about the execution time of the request. ||
|#

#### Object UF_* {#result-uf-object}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | ID of the custom field. ||
|| **ENTITY_ID**
[`string`](../data-types.md) | Object of the field. ||
|| **FIELD_NAME**
[`string`](../data-types.md) | Code of the custom field. ||
|| **USER_TYPE_ID**
[`string`](../data-types.md) | Type of the custom field. ||
|| **XML_ID**
[`string`](../data-types.md) | External code of the field. ||
|| **SORT**
[`integer`](../data-types.md) | Sort order of the field. ||
|| **MULTIPLE**
[`string`](../data-types.md) | Indicator of a multiple field. ||
|| **MANDATORY**
[`string`](../data-types.md) | Indicator of mandatory. ||
|| **SHOW_FILTER**
[`string`](../data-types.md) | Indicator of displaying the field in the filter. ||
|| **SHOW_IN_LIST**
[`string`](../data-types.md) | Indicator of displaying the field in lists. ||
|| **EDIT_IN_LIST**
[`string`](../data-types.md) | Indicator of editing the field in lists. ||
|| **IS_SEARCHABLE**
[`string`](../data-types.md) | Indicator of the field's participation in search. ||
|| **SETTINGS**
[`object`](../data-types.md) | Field settings depending on the type. ||
|| **EDIT_FORM_LABEL**
[`string`](../data-types.md) | Label of the field in the edit form. ||
|| **LIST_COLUMN_LABEL**
[`string`](../data-types.md) | Label of the field in list columns. ||
|| **LIST_FILTER_LABEL**
[`string`](../data-types.md) | Label of the field in the filter. ||
|| **ERROR_MESSAGE**
[`string`](../data-types.md) | Error message of the field. ||
|| **HELP_MESSAGE**
[`string`](../data-types.md) | Help message for the field. ||
|| **USER_TYPE**
[`object`](../data-types.md) | Description of the [custom field type](#result-uf-user-type). ||
|| **VALUE**
[`string`](../data-types.md) | Value of the field. ||
|| **ENTITY_VALUE_ID**
[`integer`](../data-types.md) | ID of the message to which the field value belongs. ||
|| **VALUE_EXISTS**
[`boolean`](../data-types.md) | Indicator of the presence of the field value. ||
|| **VALUE_RAW**
[`string`](../data-types.md) | Raw value of the field. ||
|| **CUSTOM_DATA**
[`object`](../data-types.md) | Additional data of the field. ||
|#

#### Object USER_TYPE {#result-uf-user-type}

#|
|| **Name**
`type` | **Description** ||
|| **USER_TYPE_ID**
[`string`](../data-types.md) | Identifier of the custom field type. ||
|| **CLASS_NAME**
[`string`](../data-types.md) | PHP class of the field type handler. ||
|| **EDIT_CALLBACK**
[`array`](../data-types.md) | Handler that forms the edit interface of the field. ||
|| **VIEW_CALLBACK**
[`array`](../data-types.md) | Handler that forms the display of the field in the view interface. ||
|| **USE_FIELD_COMPONENT**
[`boolean`](../data-types.md) | Indicator of using the standard field component. ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Name of the field type. ||
|| **BASE_TYPE**
[`string`](../data-types.md) | Base type of the value. ||
|| **TAG**
[`array`](../data-types.md) | Additional tags of the field type. ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ERROR_ARGUMENT",
    "error_description": "Wrong date format in LOG_DATE_FROM"
}
```

{% include notitle [Error Handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `ERROR_ARGUMENT` | `Wrong date format in LOG_DATE_FROM` | An invalid date format was passed in `LOG_DATE_FROM` ||
|| `ERROR_ARGUMENT` | `Wrong date format in LOG_DATE_TO` | An invalid date format was passed in `LOG_DATE_TO` ||
|| `ERROR_ARGUMENT` | `LOG_DATE_FROM is later than LOG_DATE_TO` | The lower boundary `LOG_DATE_FROM` is later than the upper boundary `LOG_DATE_TO` ||
|| `ERROR_ARGUMENT` | `Wrong FIRST_ID value` | A negative or non-numeric value was passed in `FIRST_ID` ||
|| `ERROR_ARGUMENT` | `Wrong LAST_ID value` | A negative or non-numeric value was passed in `LAST_ID` ||
|#

{% include [System Errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./log-blogpost-add.md)
- [{#T}](./log-blogpost-update.md)
- [{#T}](./log-blogpost-delete.md)
- [{#T}](./log-blogpost-share.md)
- [{#T}](./log-blogpost-getusers-important.md)
