# Create Document note.document.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`note`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access to the Knowledge base module and "Edit" permissions for the required knowledge base

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `note.document.add` method creates a new document in the knowledge base and returns its object.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Object with the fields of the new document. [Object structure description](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **collectionId***
[`integer`](../../data-types.md) | Knowledge base identifier.

The identifier can be obtained using the [note.collection.list](../collection/note-collection-list.md) method. ||
|| **title***
[`string`](../../data-types.md) | Document title.

The document title must not exceed 255 characters. ||
|| **parentId**
[`integer`](../../data-types.md) | Parent document identifier.

The identifier can be obtained using the [note.document.tree.list](./note-document-tree-list.md) method.

Use this if you need to create a nested document. The parent document must belong to the same knowledge base as `collectionId`.

A document template and a knowledge base system document cannot be parents. Templates are not returned by [note.document.list](./note-document-list.md), [note.document.tree.list](./note-document-tree-list.md), and [note.document.get](./note-document-get.md): via REST, they behave as nonexistent documents ||
|| **markdown**
[`string`](../../data-types.md) | Initial document content in Markdown.

Maximum size: `1 048 576` bytes. ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/note.document.add`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"collectionId":42,"title":"Chapter 1","parentId":10,"markdown":"# Chapter 1\n\nDocument Text"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/note.document.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"collectionId":42,"title":"Chapter 1","parentId":10,"markdown":"# Chapter 1\n\nDocument Text"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/note.document.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type DocumentAddResult = {
      item: {
        id: number
        collectionId: number
        parentId: number | null
        title: string
        markdown: string
        position: number
        createdBy: number
        updatedBy: number
        createdAt: ISODate
        updatedAt: ISODate
        contentUpdatedAt: ISODate
        state: 'live' | 'archived' | 'trashed'
        isArchived: boolean
        isTrashed: boolean
        isOrphan: boolean
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<DocumentAddResult>({
        method: 'note.document.add',
        params: {
          fields: {
            collectionId: 42,
            title: 'Chapter 1',
            parentId: 10,
            markdown: '# Chapter 1\n\nDocument Text',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Document created:', result.item.id, result.item.title)
      }
    } catch (error) {
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function addDocument() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'note.document.add',
            params: {
              fields: {
                collectionId: 42,
                title: 'Chapter 1',
                parentId: 10,
                markdown: '# Chapter 1\n\nDocument Text',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Document created:', result.item.id, result.item.title)
        } catch (error) {
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addDocument)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "note.document.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "collectionId": 42,
                    "title": "Chapter 1",
                    "parentId": 10,
                    "markdown": "# Chapter 1\n\nDocument Text",
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'note.document.add',
                [
                    'fields' => [
                        'collectionId' => 42,
                        'title' => 'Chapter 1',
                        'parentId' => 10,
                        'markdown' => "# Chapter 1\n\nDocument Text",
                    ],
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error creating document: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'note.document.add',
        {
            fields: {
                collectionId: 42,
                title: 'Chapter 1',
                parentId: 10,
                markdown: '# Chapter 1\n\nDocument Text'
            }
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'note.document.add',
        [
            'fields' => [
                'collectionId' => 42,
                'title' => 'Chapter 1',
                'parentId' => 10,
                'markdown' => "# Chapter 1\n\nDocument Text"
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "note.document.add", b24.Params{
    	"fields": b24.Params{
    		"collectionId": 42,
    		"title":        "Chapter 1",
    		"parentId":     10,
            "markdown":     "# Chapter 1\n\nDocument Text",
    	},
    })
    if err != nil {
    	return fmt.Errorf("note.document.add: %w", err)
    }

    // The method wraps the response in an object with the "item" key.
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("no item key in the response")
    }

    var item struct {
    	ID           b24.ID `json:"id"`
    	CollectionID b24.ID `json:"collectionId"`
    	ParentID     b24.ID `json:"parentId"`
    	Title        string `json:"title"`
    	Markdown     string `json:"markdown"`
    	Position     int    `json:"position"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.CollectionID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "collectionId": 42,
            "title": "Chapter 1",
            "parentId": 10,
            "markdown": "# Chapter 1\n\nDocument Text"
        }
    });
    let result: Value = client.call_json("note.document.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 77,
            "collectionId": 42,
            "parentId": 10,
            "title": "Chapter 1",
            "markdown": "# Chapter 1\n\nText in Markdown...",
            "position": 5,
            "createdBy": 1,
            "updatedBy": 1,
            "createdAt": "2026-04-20T12:00:00Z",
            "updatedAt": "2026-04-20T12:00:00Z",
            "contentUpdatedAt": "2026-04-20T12:00:00Z",
            "state": "live",
            "isArchived": false,
            "isTrashed": false,
            "isOrphan": false
        }
    },
    "time": {
        "start": 1780390800,
        "finish": 1780390800.214321,
        "duration": 0.21432113647460938,
        "processing": 0.17321419715881348,
        "date_start": "2026-06-16T12:00:00+03:00",
        "date_finish": "2026-06-16T12:00:00+03:00",
        "operating_reset_at": 1780391400,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with the document creation result. ||
|| **result.item**
[`object`](../../data-types.md) | Created document object. ||
|| **result.item.id**
[`integer`](../../data-types.md) | Identifier of the created document ||
|| **result.item.collectionId**
[`integer`](../../data-types.md) | Knowledge base identifier ||
|| **result.item.parentId**
[`integer`](../../data-types.md) | Parent document identifier or `null` ||
|| **result.item.title**
[`string`](../../data-types.md) | Document title ||
|| **result.item.markdown**
[`string`](../../data-types.md) | Document content in Markdown ||
|| **result.item.position**
[`integer`](../../data-types.md) | Document position among neighboring pages ||
|| **result.item.createdBy**
[`integer`](../../data-types.md) | Document author identifier ||
|| **result.item.updatedBy**
[`integer`](../../data-types.md) | Identifier of the last document editor ||
|| **result.item.createdAt**
[`datetime`](../../data-types.md) | Document creation date and time in ISO 8601 format with a timezone offset ||
|| **result.item.updatedAt**
[`datetime`](../../data-types.md) | Last document modification date and time in ISO 8601 format with a timezone offset ||
|| **result.item.contentUpdatedAt**
[`datetime`](../../data-types.md) | Content modification date and time in ISO 8601 format with a timezone offset ||
|| **result.item.state**
[`string`](../../data-types.md) | Document state: `live` — active, `archived` — archived, `trashed` — in the Recycle Bin ||
|| **result.item.isArchived**
[`boolean`](../../data-types.md) | Deprecated field. Use `state`. Indicates whether the document is archived ||
|| **result.item.isTrashed**
[`boolean`](../../data-types.md) | Deprecated field. Use `state`. Indicates whether the document is in the Recycle Bin ||
|| **result.item.isOrphan**
[`boolean`](../../data-types.md) | Deprecated field. Indicates that the document is in the Recycle Bin and its knowledge base has been deleted ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION",
        "message": "Error validating object.",
        "validation": [
            {
                "message": "Required field \"title\" is empty.",
                "field": "title"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `fields` | Required field "fields" is missing | Add the `fields` object to the request body. ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `collectionId`
`title` | Required field `#FIELD#` is not filled. | Add the specified field to the `fields` object. ||
|| `collectionId`
`title`
`parentId`
`markdown` | The field `#FIELD#` requires data type `#TYPE#` for this request. | Ensure the provided value is of the correct type ||
|| `title` | Document title cannot be empty. | Pass a non-empty string in the `fields.title` field. ||
|| `title` | Document title must not exceed 255 characters. | Shorten the `fields.title` value. ||
|#

Error Code: `NOTE_MARKDOWN_TOO_LARGE`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `markdown` | Document content is too large. The maximum allowed size is `1 048 576` bytes. | Shorten the `fields.markdown` content. ||
|#

Error Code: `NOTE_INVALID_PARENT`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `parentId` | The parent document does not belong to the specified collection. | Specify the `fields.parentId` of the document from the same knowledge base as `fields.collectionId`, or do not pass `fields.parentId`. A template and a knowledge base system document cannot be a parent ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | The user does not have access to the Knowledge Base module or the permissions to create documents in the specified knowledge base. ||
|| `collectionId` | Access denied | The knowledge base is archived. Restore it from the archive using the [note.collection.unarchive](../collection/note-collection-unarchive.md) method ||
|#

#### Object Not Found Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `collectionId` | Entity with ID 42 was not found | The knowledge base does not exist, is not accessible to the user, or is in the Recycle Bin ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./note-document-update.md)
- [{#T}](./note-document-archive.md)
- [{#T}](./note-document-delete.md)
- [{#T}](./note-document-move.md)
- [{#T}](./index.md)
