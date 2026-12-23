# Find Departments humanresources.node.search

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View Departments" or "View Teams" access permission.

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `humanresources.node.search` method searches for departments or teams by part of the name. The search is case-insensitive.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **type***
[`string`](../../data-types.md) | Type of the structure element.

Possible values:

- `DEPARTMENT` — department
- `TEAM` — team ||
|| **name***
[`string`](../../data-types.md) | Name of the department or team, or any part of it ||
|| **parentId**
[`integer`](../../data-types.md) | Identifier of the department or team to search in. Without it, the method searches the entire company structure. The search covers the department or team itself and its descendants at all levels. If there is no department or team with this `id`, the method returns an empty list.

The identifier can be obtained using the [humanresources.node.list](./humanresources-node-list.md) method ||
|| **pagination**
[`object`](../../data-types.md) | Limits the number of results. [Description of the object](#pagination) ||
|#

### Pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../data-types.md) | Number of records to return. The default is `50`; the maximum is `200` ||
|#

You cannot retrieve the next page: with the `page` and `offset` parameters, the method returns the same records.

If the number of records returned equals `limit`, there may be more results. Increase `limit` to `200`, refine `name`, or specify `parentId`.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.search`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"DEPARTMENT","name":"Sales","parentId":1,"pagination":{"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.search
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"DEPARTMENT","name":"Sales","parentId":1,"pagination":{"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.search
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeSearchResult = {
      items: NodeItem[]
    }
    type NodeItem = {
      id: number
      name: string
      type: string
      structureId: number
      parentId: number
      description: string
      accessCode: string
      userCount: number
      colorName: string | null
      xmlId: string | null
      createdAt: ISODate | null
      updatedAt: ISODate | null
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeSearchResult>({
        method: 'humanresources.node.search',
        params: {
          type: 'DEPARTMENT',
          name: 'Sales',
          parentId: 1,
          pagination: {
            limit: 20,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Found departments:', result.items.length, result.items)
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
      async function searchNodes() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.search',
            params: {
              type: 'DEPARTMENT',
              name: 'Sales',
              parentId: 1,
              pagination: {
                limit: 20,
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
          console.info('Found departments:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', searchNodes)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    pagination = {
        "limit": 20,
    }

    try:
        bitrix_response = client.humanresources.node.search(
            type='DEPARTMENT',
            name='Sales',
            parent_id=1,
            pagination=pagination,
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'humanresources.node.search',
                [
                    'type' => 'DEPARTMENT',
                    'name' => 'Sales',
                    'parentId' => 1,
                    'pagination' => [
                        'limit' => 20,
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
        echo 'Error searching departments: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'humanresources.node.search',
        {
            type: 'DEPARTMENT',
            name: 'Sales',
            parentId: 1,
            pagination: {
                limit: 20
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
        'humanresources.node.search',
        [
            'type' => 'DEPARTMENT',
            'name' => 'Sales',
            'parentId' => 1,
            'pagination' => [
                'limit' => 20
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
    res, err := client.Core().Call(ctx, "humanresources.node.search", b24.Params{
    	"type":     "DEPARTMENT",
    	"name":     "Sales",
    	"parentId": 1,
    	"pagination": b24.Params{
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.node.search: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID          b24.ID `json:"id"`
    	Name        string `json:"name"`
    	Type        string `json:"type"`
    	StructureID b24.ID `json:"structureId"`
    	ParentID    b24.ID `json:"parentId"`
    	Description string `json:"description"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "type": "DEPARTMENT",
        "name": "Sales",
        "parentId": 1,
        "pagination": {"limit": 20}
    });
    let result: Value = client.call_json("humanresources.node.search", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 12,
                "name": "B2B Sales",
                "type": "DEPARTMENT",
                "structureId": 1,
                "parentId": 1,
                "description": "Working with corporate clients",
                "accessCode": "SN12",
                "userCount": 9,
                "colorName": null,
                "xmlId": null,
                "createdAt": null,
                "updatedAt": null
            }
        ]
    },
    "time": {
        "start": 1780399800,
        "finish": 1780399800.314519,
        "duration": 0.31451892852783203,
        "processing": 0.2811400890350342,
        "date_start": "2026-06-02T14:30:00+02:00",
        "date_finish": "2026-06-02T14:30:00+02:00",
        "operating_reset_at": 1780400400,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object containing response data ||
|| **items**
[`array`](../../data-types.md) | Departments or teams that match the search and that the user can view [(detailed description)](#items). If nothing is found, the value is `[]` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Items Array Element {#items}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the department or team ||
|| **name**
[`string`](../../data-types.md) | Name of the department or team ||
|| **type**
[`string`](../../data-types.md) | Type of the structure element: `DEPARTMENT` — department, `TEAM` — team ||
|| **structureId**
[`integer`](../../data-types.md) | Identifier of the company structure ||
|| **parentId**
[`integer`](../../data-types.md) | Identifier of the parent department or team. For the root department, the value is `0` ||
|| **description**
[`string`](../../data-types.md) | Description of the department or team. If not specified, the value is an empty string ||
|| **accessCode**
[`string`](../../data-types.md) | Code that identifies the department or team when access permissions are assigned, for example, `D1` or `SN12` ||
|| **userCount**
[`integer`](../../data-types.md) | Number of users in the department or team, excluding users in child departments and teams ||
|| **colorName**
[`string`](../../data-types.md) | Team color. If not specified, the value is `null` ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier. The method always returns `null` ||
|| **createdAt**
[`datetime`](../../data-types.md) | Date and time of creation. The method always returns `null` ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Date and time of the last update. The method always returns `null` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating the request object",
        "validation": [
            {
                "message": "Parameter \"name\" is required.",
                "field": "MISSING_NAME"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

The `field` key of the `validation` object contains a reason code, not the parameter name.

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `MISSING_NAME` | Parameter "name" is required. | Pass a non-empty string in `name` ||
|| `MISSING_TYPE` | Parameter "type" is required. | Pass `type` with the value `DEPARTMENT` or `TEAM` ||
|| `INVALID_TYPE` | Invalid "type" value. Allowed: DEPARTMENT, TEAM. | Use `DEPARTMENT` for a department or `TEAM` for a team ||
|#

#### Pagination Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `limit` | Incorrect `pagination` parameter value: `#PAGE#` | Pass a number from `1` to `200` in `limit` ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Insufficient access rights: required scope is missing | Check the `humanresources` scope ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-node-list.md)
- [{#T}](./humanresources-node-children.md)
- [{#T}](./index.md)
