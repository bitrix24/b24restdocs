# Get a List of Document Fields note.document.field.list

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

The `note.document.field.list` method returns a list of available document fields.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | An array of description property names to return in the response.

By default, all description properties are returned. An empty array `[]` also returns all properties. `["*"]` is not supported.

Available fields:

- `name` — field name
- `type` — data type
- `title` — header
- `description` — description
- `validationRules` — validation rules
- `requiredGroups` — mandatory groups
- `filterable` — filter availability flag
- `sortable` — sorting availability flag
- `editable` — editability flag
- `editableGroups` — groups of operations in which the field is editable
- `multiple` — multiple value flag
- `elementType` — item type for composite fields ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/note.document.field.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","title","filterable","sortable"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/note.document.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","title","filterable","sortable"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/note.document.field.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type DocumentFieldItem = {
      name: string
      type: string
      title: string
      filterable: boolean
      sortable: boolean
    }

    type DocumentFieldListResult = {
      items: DocumentFieldItem[]
    }

    try {
      const response = await $b24.actions.v3.call.make<DocumentFieldListResult>({
        method: 'note.document.field.list',
        params: {
          select: [
            'name',
            'type',
            'title',
            'filterable',
            'sortable',
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Document fields:', result.items)
      }
    } catch (error) {
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function listDocumentFields() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'note.document.field.list',
            params: {
              select: [
                'name',
                'type',
                'title',
                'filterable',
                'sortable',
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Document fields:', result.items)
        } catch (error) {
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listDocumentFields)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "note.document.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["name", "type", "title", "filterable", "sortable"],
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
                'note.document.field.list',
                [
                    'select' => [
                        'name',
                        'type',
                        'title',
                        'filterable',
                        'sortable'
                    ]
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'note.document.field.list',
        {
            select: [
                'name',
                'type',
                'title',
                'filterable',
                'sortable'
            ]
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
        'note.document.field.list',
        [
            'select' => [
                'name',
                'type',
                'title',
                'filterable',
                'sortable'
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
    res, err := client.Core().Call(ctx, "note.document.field.list", b24.Params{
    	"select": []string{"name", "type", "title", "filterable", "sortable"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("note.document.field.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	Name       string `json:"name"`
    	Type       string `json:"type"`
    	Title      string `json:"title"`
    	Filterable bool   `json:"filterable"`
    	Sortable   bool   `json:"sortable"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Name)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"select": ["name", "type", "title", "filterable", "sortable"]});
    let result: Value = client.call_json("note.document.field.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "name": "id",
                "type": "int",
                "title": "id",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "collectionId",
                "type": "int",
                "title": "collectionId",
                "filterable": true,
                "sortable": false
            },
            {
                "name": "parentId",
                "type": "int",
                "title": "parentId",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "title",
                "type": "string",
                "title": "title",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "markdown",
                "type": "string",
                "title": "markdown",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "position",
                "type": "int",
                "title": "position",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "createdBy",
                "type": "int",
                "title": "createdBy",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "updatedBy",
                "type": "int",
                "title": "updatedBy",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "createdAt",
                "type": "object",
                "title": "createdAt",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "updatedAt",
                "type": "object",
                "title": "updatedAt",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "contentUpdatedAt",
                "type": "object",
                "title": "contentUpdatedAt",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "state",
                "type": "string",
                "title": "state",
                "filterable": true,
                "sortable": false
            },
            {
                "name": "isArchived",
                "type": "bool",
                "title": "isArchived",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "isTrashed",
                "type": "bool",
                "title": "isTrashed",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "isOrphan",
                "type": "bool",
                "title": "isOrphan",
                "filterable": false,
                "sortable": false
            }
        ]
    },
    "time": {
        "start": 1791205956,
        "finish": 1791205956.065195,
        "duration": 0.06519508361816406,
        "processing": 0,
        "date_start": "2026-10-05T16:12:36+03:00",
        "date_finish": "2026-10-05T16:12:36+03:00",
        "operating_reset_at": 1791206556,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with response data ||
|| **result.items**
[`array`](../../data-types.md) | Field descriptions in `result.items`. [Properties of each element](#items) depend on `select` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Items Array Element {#items}

The description depends on `select`. The table lists all properties that can be requested.

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | Field name: `id`, `collectionId`, `parentId`, `title`, `markdown`, `position`, `createdBy`, `updatedBy`, `createdAt`, `updatedAt`, `contentUpdatedAt`, `state`, `isArchived`, `isTrashed`, `isOrphan` ||
|| **type**
[`string`](../../data-types.md) | Metadata type: `int`, `string`, `object`, `bool`. Date fields return `object`, although method responses contain ISO 8601 strings ||
|| **title**
[`string`](../../data-types.md) | Field title. Matches `name` ||
|| **description**
[`string`](../../data-types.md) or `null` | Field description. `null` for these fields ||
|| **validationRules**
[`array`](../../data-types.md) | Array of validation rule objects. For `title`, two objects `[{}, {}]` are returned; for other fields, `[]`. Rule parameters are not serialized. Title and Markdown constraints are described in [note.document.add](./note-document-add.md) ||
|| **requiredGroups**
[`array`](../../data-types.md) or `null` | Array of operation names for which the field is required. For `collectionId` and `title`, `["add"]`; for other fields, `null` ||
|| **filterable**
[`boolean`](../../data-types.md) | `true` if filtering is supported; `false` otherwise. For all fields, `false` ||
|| **sortable**
[`boolean`](../../data-types.md) | `true` if sorting is supported; `false` otherwise. `false` for all fields ||
|| **editable**
[`boolean`](../../data-types.md) | `true` if the field can be passed in operations from `editableGroups`; `false` otherwise. Does not replace a user permission check ||
|| **editableGroups**
[`array`](../../data-types.md) or `null` | Array of operation names in which the field can be set. For `collectionId` and `parentId`, `["add"]`; for `title` and `markdown`, `["add", "update"]`; for other fields, `null` ||
|| **multiple**
[`boolean`](../../data-types.md) | `true` for multiple values; `false` for a single value. For all fields, `false` ||
|| **elementType**
[`string`](../../data-types.md) or `null` | Type of an element in a composite field. For all fields, `null` ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Unknown field \"unknownField\" found in entity \"DtoFieldDto\"."
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | Check user permissions and scope `note` ||
|#

#### Errors in the `select` Parameter

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `select` | Unknown field "#FIELD#" found in entity "DtoFieldDto" | Only pass fields from the list: `name`, `type`, `title`, `description`, `validationRules`, `requiredGroups`, `filterable`, `sortable`, `editable`, `editableGroups`, `multiple`, `elementType` ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `select` | Invalid field in "select": #SELECT# | Pass `select` as an array of strings, e.g., `["name","type"]` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./note-document-field-get.md)
- [{#T}](./note-document-get.md)
- [{#T}](./index.md)
