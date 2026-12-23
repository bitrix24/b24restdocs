# Retrieve a List of Department Member Fields humanresources.node.member.field.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `humanresources.node.member.field.list` returns a list of available fields for a department or team member.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | List of description fields to return in the response, for example `["name","type"]`. If the parameter is not passed, all description fields are returned.

Available fields:

- `name` — field name
- `type` — data type
- `title` — title
- `description` — description
- `validationRules` — validation rules
- `requiredGroups` — required groups
- `filterable` — filter availability indicator
- `sortable` — sort availability indicator
- `editable` — editability indicator
- `editableGroups` — editability groups
- `multiple` — multiple value indicator
- `elementType` — element type for composite fields ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

```text
https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.member.field.list
```

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","title","description","filterable","sortable"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.member.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","title","description","filterable","sortable"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.member.field.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldItem = {
      description: string | null
      filterable: boolean
      name: string
      sortable: boolean
      title: string
      type: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeMemberFieldListResult = {
      items: FieldItem[]
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeMemberFieldListResult>({
        method: 'humanresources.node.member.field.list',
        params: {
          select: [
            'name',
            'type',
            'title',
            'description',
            'filterable',
            'sortable',
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Field list count:', result.items.length, result.items)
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
      async function getNodeMemberFieldList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.member.field.list',
            params: {
              select: [
                'name',
                'type',
                'title',
                'description',
                'filterable',
                'sortable',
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
          console.info('Field list count:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getNodeMemberFieldList)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.member.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": [
                    "name",
                    "type",
                    "title",
                    "description",
                    "filterable",
                    "sortable",
                ],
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
                'humanresources.node.member.field.list',
                [
                    'select' => [
                        'name',
                        'type',
                        'title',
                        'description',
                        'filterable',
                        'sortable',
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
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'humanresources.node.member.field.list',
        {
            select: [
                'name',
                'type',
                'title',
                'description',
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
        'humanresources.node.member.field.list',
        [
            'select' => [
                'name',
                'type',
                'title',
                'description',
                'filterable',
                'sortable',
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
    res, err := client.Core().Call(ctx, "humanresources.node.member.field.list", b24.Params{
    	"select": []string{"name", "type", "title", "description", "filterable", "sortable"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.node.member.field.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	Filterable bool   `json:"filterable"`
    	Name       string `json:"name"`
    	Sortable   bool   `json:"sortable"`
    	Title      string `json:"title"`
    	Type       string `json:"type"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Filterable)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "select": [
            "name",
            "type",
            "title",
            "description",
            "filterable",
            "sortable"
        ]
    });
    let result: Value = client.call_json("humanresources.node.member.field.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "name": "userId",
                "type": "int",
                "title": "userId",
                "description": null,
                "validationRules": [],
                "requiredGroups": null,
                "filterable": false,
                "sortable": false,
                "editable": false,
                "editableGroups": null,
                "multiple": false,
                "elementType": null
            },
            {
                "name": "name",
                "type": "string",
                "title": "name",
                "description": null,
                "validationRules": [],
                "requiredGroups": null,
                "filterable": false,
                "sortable": false,
                "editable": false,
                "editableGroups": null,
                "multiple": false,
                "elementType": null
            },
            {
                "name": "workPosition",
                "type": "string",
                "title": "workPosition",
                "description": null,
                "validationRules": [],
                "requiredGroups": null,
                "filterable": false,
                "sortable": false,
                "editable": false,
                "editableGroups": null,
                "multiple": false,
                "elementType": null
            },
            {
                "name": "role",
                "type": "string",
                "title": "role",
                "description": null,
                "validationRules": [],
                "requiredGroups": null,
                "filterable": false,
                "sortable": false,
                "editable": false,
                "editableGroups": null,
                "multiple": false,
                "elementType": null
            },
            {
                "name": "avatar",
                "type": "string",
                "title": "avatar",
                "description": null,
                "validationRules": [],
                "requiredGroups": null,
                "filterable": false,
                "sortable": false,
                "editable": false,
                "editableGroups": null,
                "multiple": false,
                "elementType": null
            },
            {
                "name": "url",
                "type": "string",
                "title": "url",
                "description": null,
                "validationRules": [],
                "requiredGroups": null,
                "filterable": false,
                "sortable": false,
                "editable": false,
                "editableGroups": null,
                "multiple": false,
                "elementType": null
            }
        ]
    },
    "time": {
        "start": 1795686063,
        "finish": 1795686063.709102,
        "duration": 0.7091019153594971,
        "processing": 0,
        "date_start": "2026-11-26T10:41:03+01:00",
        "date_finish": "2026-11-26T10:41:03+01:00",
        "operating_reset_at": 1795686660,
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
|| **items**
[`array`](../../data-types.md) | Array of objects with participant field descriptions. [Object Description](#field) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Field Description Object {#field}

The object keys depend on `select`.

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | Name of the participant field, for example `userId` ||
|| **type**
[`string`](../../data-types.md) | Data type of the field, for example `int` or `string` ||
|| **title**
[`string`](../../data-types.md) | Field title. For participant fields, it matches the field name ||
|| **description**
[`string`](../../data-types.md) | Field description. For participant fields, `null` is returned ||
|| **validationRules**
[`array`](../../data-types.md) | Value validation rules. For participant fields, an empty array is returned ||
|| **requiredGroups**
[`array`](../../data-types.md) | Groups in which the field is required. For participant fields, `null` is returned ||
|| **filterable**
[`boolean`](../../data-types.md) | Whether the field can be used in a filter ||
|| **sortable**
[`boolean`](../../data-types.md) | Whether the field can be used for sorting ||
|| **editable**
[`boolean`](../../data-types.md) | Whether the field value can be changed ||
|| **editableGroups**
[`array`](../../data-types.md) | Groups in which the field can be changed. For participant fields, `null` is returned ||
|| **multiple**
[`boolean`](../../data-types.md) | Whether the field is multiple ||
|| **elementType**
[`string`](../../data-types.md) | Element type for composite fields. For participant fields, `null` is returned ||
|#

#### Participant Fields {#member-fields}

These fields are returned in the `members` array of the [humanresources.node.get](../node/humanresources-node-get.md) method. None of them can be used in a filter or for sorting, or changed: `filterable`, `sortable`, and `editable` are `false` for all of them.

#|
|| **Name**
`type` | **Description** ||
|| **userId**
[`integer`](../../data-types.md) | User identifier ||
|| **name**
[`string`](../../data-types.md) | Participant name ||
|| **workPosition**
[`string`](../../data-types.md) | Position ||
|| **role**
[`string`](../../data-types.md) | Participant role code, for example `MEMBER_HEAD`. [Role Codes](./index.md#roles) ||
|| **avatar**
[`string`](../../data-types.md) | Avatar link ||
|| **url**
[`string`](../../data-types.md) | User profile link ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Unknown field \"foo\" found in entity \"DtoFieldDto\"."
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Errors in the `select` Parameter

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field "foo" found in entity "DtoFieldDto" | Provide only description fields from the list of the `select` parameter. A number in `select`, for example `[1]`, also returns this error ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Invalid field in "select": `["name"]` | A `select` element is passed as an array or an object. Provide `select` as an array of strings, for example `["name","type"]` ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Insufficient access permissions: required scope is missing | Add the `humanresources` scope to the webhook or application ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-node-member-field-get.md)
- [{#T}](./humanresources-node-member-add.md)
- [{#T}](./index.md)

<!-- Generated by skill-1-gen-docs from source: C:\Users\g.m.tagirova\github\b24-rest-docs\api-reference\rest-v3\OpenAPI.md; C:\Users\g.m.tagirova\original-bitrix\modules\humanresources\lib\Rest\Dto\NodeMemberDto.php -->
<!-- Generated: 2026-06-25 -->
