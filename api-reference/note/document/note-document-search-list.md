# Find Documents note.document.search.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`note`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access to the Knowledge base module

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `note.document.search.list` method searches for documents by heading and content using the full-text index. Found documents must contain all query words in any word form. The full-text engine determines the result order and text fragments in the `snippet` field.

{% note info "" %}

The response contains documents from Knowledge bases to which the user has access, as well as documents with direct access. Archived documents are not included in the results.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter***
[`array`](../../data-types.md) | Search conditions: an array of `["field", "value"]` pairs, for example `[["query", "borscht recipe"], ["collectionId", 123]]`. [Filter field description](#filter) ||
|| **pagination**
[`object`](../../data-types.md) | Pagination object. [Object structure description](#pagination) ||
|| **select**
[`array`](../../data-types.md) | List of fields of the found document to return in the response, for example `["documentId", "title"]`. Field names match the fields from the [Returned Data](#returned-data) section.

By default, all fields are returned ||
|| **query**
[`string`](../../data-types.md) | Deprecated parameter. A search query previously passed as a separate parameter. The method still accepts it so that existing integrations keep working, but the parameter will be removed. Pass the search string in `filter`, field `query`.

If both parameters are passed, the value from `filter` is used ||
|#

### Parameter Filter {#filter}

#|
|| **Field** | **Description** ||
|| **query***
[`string`](../../data-types.md) | Search query.

Minimum length: `3` characters

Maximum length: `200` characters ||
|| **collectionId**
[`integer`](../../data-types.md) | Identifier of the knowledge base to search in. If the user does not have access to the knowledge base, the method returns an empty list.

You can get the identifier using the [note.collection.list](../collection/note-collection-list.md) method.

By default, the search covers all available knowledge bases ||
|#

### Parameter Pagination {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../data-types.md) | Page size.

Allowed values: from `1` to `200`

Default: `50` ||
|| **offset**
[`integer`](../../data-types.md) | Number of the most relevant matches to skip from the beginning of the results. A negative value is treated as `0`.

Maximum value: `10000`

Default: `0` ||
|#

{% note info "" %}

Results are sorted by relevance. To retrieve the next page, pass the same `limit` and increase `offset` by `limit`. The `hasMore` field in the response indicates whether there are matches beyond the current page. If the match you need is deeper than `10000`, refine the search query.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{install_address}/rest/api/{user_id}/{webhook_token}/note.document.search.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["query","borscht recipe"]],"pagination":{"limit":50}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/note.document.search.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["query","borscht recipe"]],"pagination":{"limit":50},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/note.document.search.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type DocumentSearchListResult = {
      items: Array<{
        documentId: number
        collectionId: number | null
        title: string
        score: number
        snippet: string
        sharedAccess: boolean
      }>
      hasMore: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<DocumentSearchListResult>({
        method: 'note.document.search.list',
        params: {
          filter: [['query', 'borscht recipe']],
          pagination: {
            limit: 50,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Found documents:', result.items.length, result.hasMore)
      }
    } catch (error) {
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function searchDocuments() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'note.document.search.list',
            params: {
              filter: [['query', 'borscht recipe']],
              pagination: {
                limit: 50,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Found documents:', result.items.length, result.hasMore)
        } catch (error) {
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', searchDocuments)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "note.document.search.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["query", "borscht recipe"],
                ],
                "pagination": {
                    "limit": 50,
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
                'note.document.search.list',
                [
                    'filter' => [['query', 'borscht recipe']],
                    'pagination' => [
                        'limit' => 50,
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
        echo 'Error searching documents: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'note.document.search.list',
        {
            filter: [['query', 'borscht recipe']],
            pagination: {
                limit: 50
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
        'note.document.search.list',
        [
            'filter' => [['query', 'borscht recipe']],
            'pagination' => [
                'limit' => 50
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
    res, err := client.Core().Call(ctx, "note.document.search.list", b24.Params{
    	"filter": []any{[]any{"query", "borscht recipe"}},
    	"pagination": b24.Params{
    		"limit": 50,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("note.document.search.list: %w", err)
    }

    type SearchItem struct {
        DocumentID   int     `json:"documentId"`
        CollectionID *int    `json:"collectionId"`
        Title        string  `json:"title"`
        Score        float64 `json:"score"`
        Snippet      string  `json:"snippet"`
        SharedAccess bool    `json:"sharedAccess"`
    }
    var result struct {
        Items   []SearchItem `json:"items"`
        HasMore bool         `json:"hasMore"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, item := range result.Items {
        fmt.Println(item.DocumentID, item.Title)
    }
    fmt.Println("More results:", result.HasMore)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [["query", "borscht recipe"]],
        "pagination": {"limit": 50}
    });
    let result: Value = client.call_json("note.document.search.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "documentId": 42,
                "collectionId": 123,
                "title": "Traditional recipe",
                "score": 0.853,
                "snippet": "...classic <mark>borscht</mark> <mark>recipe</mark>...",
                "sharedAccess": false
            },
            {
                "documentId": 43,
                "collectionId": null,
                "title": "Publicly available recipe",
                "score": 0.791,
                "snippet": "...quick <mark>recipe</mark>...",
                "sharedAccess": true
            }
        ],
        "hasMore": true
    },
    "time": {
        "start": 1780640100,
        "finish": 1780640100.286773,
        "duration": 0.2867729663848877,
        "processing": 0.24144291877746582,
        "date_start": "2026-06-19T10:15:00+03:00",
        "date_finish": "2026-06-19T10:15:00+03:00",
        "operating_reset_at": 1780640700,
        "operating": 0
    }
}
```

### Returned Data {#returned-data}

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with search results ||
|| **result.items**
[`array`](../../data-types.md) | List of found documents ||
|| **result.items[]**
[`object`](../../data-types.md) | Found document object ||
|| **result.items[].documentId**
[`integer`](../../data-types.md) | Found document identifier ||
|| **result.items[].collectionId**
[`integer`](../../data-types.md) | Knowledge base identifier or `null` if the document is available via direct access to the document ||
|| **result.items[].title**
[`string`](../../data-types.md) | Document title ||
|| **result.items[].score**
[`double`](../../data-types.md) | Relative relevance of the match ||
|| **result.items[].snippet**
[`string`](../../data-types.md) | HTML fragment with highlighted matches: matching words are wrapped in the `<mark>` tag ||
|| **result.items[].sharedAccess**
[`boolean`](../../data-types.md) | Flag for direct access to the document without access to the entire knowledge base.

Possible values:

- `true` — document is available via direct access
- `false` — document is available via knowledge base access ||
|| **result.hasMore**
[`boolean`](../../data-types.md) | `true` value if there are more results beyond the current page ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "NOTE_SEARCH_QUERY_TOO_SHORT",
        "message": "Your search text is too short (minimum length is 3 characters)."
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter` | The search string is required: pass filter.query. | Pass the search query in `filter`, for example `[["query", "borscht recipe"]]` ||
|| `query` | This request requires data type "string" in field "query" | Pass the search query as a string ||
|| `pagination` | The offset of the search may not exceed 10000: narrow the question instead of walking deeper. | Pass a `pagination.offset` value no greater than `10000` or refine the search query ||
|#

Error Code: `NOTE_SEARCH_QUERY_TOO_SHORT`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `query` | Your search text is too short (minimum length is 3 characters) | Provide a string at least `3` characters long ||
|#

Error Code: `NOTE_SEARCH_QUERY_TOO_LONG`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `query` | Your search text is too long (maximum length is 200 characters) | Shorten the string to `200` characters ||
|#

#### Filter Format Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter` | Invalid filter "Unknown filter condition" | Pass `filter` as an array of pairs, for example `[["query", "borscht recipe"]]` ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `select`
`filter` | Unknown field "foo" found in entity "SearchResultItemDto" | In `select`, specify only fields from the [Returned Data](#returned-data) section; in `filter`, only the `query` and `collectionId` fields ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | User does not have access to the Knowledge Base module ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./note-document-tree-list.md)
- [{#T}](./note-document-get.md)
- [{#T}](./note-document-list.md)
- [{#T}](./index.md)
