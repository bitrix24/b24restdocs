# Create a Knowledge Base note.collection.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`note`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access to the Knowledge base module and the "Create Knowledge Bases" permission

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `note.collection.add` method creates a new Knowledge base and returns its object.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Object with the fields of the new knowledge base. [Object structure description](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../data-types.md) | Knowledge base name.

The knowledge base name must not exceed 255 characters ||
|| **position**
[`integer`](../../data-types.md) | Knowledge base position in the general list.

Default: `0` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/note.collection.add`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Product documentation","position":100}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/note.collection.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Product documentation","position":100},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/note.collection.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CollectionAddResult = {
      item: {
        id: number
        name: string
        position: number
        policyLevel: string
        accessLevel: string
        state: 'live' | 'archived' | 'trashed'
        isArchived: boolean
        markdownDescription: string | null
        createdBy: number
        updatedBy: number
        createdAt: ISODate
        updatedAt: ISODate
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<CollectionAddResult>({
        method: 'note.collection.add',
        params: {
          fields: {
            name: 'Product documentation',
            position: 100,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Collection created:', result.item.id, result.item.name)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function addCollection() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'note.collection.add',
            params: {
              fields: {
                name: 'Product documentation',
                position: 100,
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
          console.info('Collection created:', result.item.id, result.item.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addCollection)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "note.collection.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "name": "Product documentation",
                    "position": 100,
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
                'note.collection.add',
                [
                    'fields' => [
                        'name' => 'Product documentation',
                        'position' => 100,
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
        echo 'Error creating collection: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'note.collection.add',
        {
            fields: {
                name: 'Product documentation',
                position: 100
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
        'note.collection.add',
        [
            'fields' => [
                'name' => 'Product documentation',
                'position' => 100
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
    res, err := client.Core().Call(ctx, "note.collection.add", b24.Params{
    	"fields": b24.Params{
    		"name":     "Product documentation",
    		"position": 100,
    	},
    })
    if err != nil {
    	return fmt.Errorf("note.collection.add: %w", err)
    }

    // The method wraps the response in an object with the "item" key.
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("no item key in the response")
    }

    var item struct {
    	ID          b24.ID `json:"id"`
    	Name        string `json:"name"`
    	Position    int    `json:"position"`
    	PolicyLevel string `json:"policyLevel"`
    	CreatedBy   int    `json:"createdBy"`
    	CreatedAt   string `json:"createdAt"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"fields": {"name": "Product documentation", "position": 100}});
    let result: Value = client.call_json("note.collection.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 42,
            "name": "Product documentation",
            "position": 100,
            "policyLevel": "private",
            "createdBy": 1,
            "createdAt": "2026-04-20T12:00:00Z",
            "updatedBy": 1,
            "updatedAt": "2026-04-20T12:00:00Z",
            "accessLevel": "full",
            "state": "live",
            "isArchived": false,
            "markdownDescription": null
        }
    },
    "time": {
        "start": 1780388120,
        "finish": 1780388120.245321,
        "duration": 0.24532103538513184,
        "processing": 0.1812450885772705,
        "date_start": "2026-06-16T11:15:20+03:00",
        "date_finish": "2026-06-16T11:15:20+03:00",
        "operating_reset_at": 1780388720,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with the result of knowledge base creation ||
|| **result.item**
[`object`](../../data-types.md) | Created knowledge base object ||
|| **result.item.id**
[`integer`](../../data-types.md) | Identifier of the created knowledge base ||
|| **result.item.name**
[`string`](../../data-types.md) | Knowledge base name ||
|| **result.item.position**
[`integer`](../../data-types.md) | Knowledge base position in the general list ||
|| **result.item.policyLevel**
[`string`](../../data-types.md) | Knowledge base access policy code, such as `private` or `portal` ||
|| **result.item.accessLevel**
[`string`](../../data-types.md) | Current user's access level code, such as `full` ||
|| **result.item.state**
[`string`](../../data-types.md) | Knowledge base state: `live` — active, `archived` — archived, `trashed` — in the Recycle Bin ||
|| **result.item.isArchived**
[`boolean`](../../data-types.md) | Indicates whether the knowledge base is archived ||
|| **result.item.markdownDescription**
[`string`](../../data-types.md) or `null` | Additional Markdown description. Can be `null` ||
|| **result.item.createdBy**
[`integer`](../../data-types.md) | Identifier of the knowledge base author ||
|| **result.item.createdAt**
[`datetime`](../../data-types.md) | Knowledge base creation date and time in ISO 8601 format with a timezone offset ||
|| **result.item.updatedBy**
[`integer`](../../data-types.md) | Identifier of the last knowledge base editor ||
|| **result.item.updatedAt**
[`datetime`](../../data-types.md) | Knowledge base last modification date and time in ISO 8601 format with a timezone offset ||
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
                "message": "Required field \"name\" is empty.",
                "field": "name"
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
|| `fields` | Required field "fields" is missing | Add object `fields` to the request body ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `name` | Mandatory field `name` is not filled | Add `fields.name` to the request body ||
|| `name`
`position` | Field `#FIELD#` requires data type `#TYPE#` for such a request | Ensure the provided value is of the correct type ||
|| `name` | Knowledge base name cannot be empty | Pass a non-empty string in the `fields.name` field ||
|| `name` | Knowledge base name must not exceed 255 characters | Shorten the value of `fields.name` ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | The user does not have access to the Knowledge Base module or the permissions to create knowledge bases ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./note-collection-update.md)
- [{#T}](./note-collection-archive.md)
- [{#T}](./note-collection-delete.md)
- [{#T}](./note-collection-move.md)
- [{#T}](./index.md)
