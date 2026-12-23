# Get the list of employee fields humanresources.employee.field.list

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

The method `humanresources.employee.field.list` returns descriptions of the available employee fields: the name, type, and flags of each field. For example, the `workPosition` field has the `string` type.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | Which properties of the field description to return in the response. If `select` is not passed, the method returns all properties.

Available properties:

- `name` — field name
- `type` — data type
- `title` — title
- `description` — description
- `validationRules` — validation rules
- `requiredGroups` — operations in which the field is required
- `filterable` — whether the field is available in the filter
- `sortable` — whether the field is available for sorting
- `editable` — whether the field can be changed
- `editableGroups` — operations in which the field can be set
- `multiple` — whether the field supports multiple values or a single value
- `elementType` — element type for composite fields ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.employee.field.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","title","description","validationRules","requiredGroups","filterable","sortable","editable","multiple","elementType"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.employee.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","title","description","validationRules","requiredGroups","filterable","sortable","editable","multiple","elementType"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.employee.field.list
    ```


- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldItem = {
      name: string
      type: string
      title: string
      description: string | null
      validationRules: unknown[]
      requiredGroups: unknown | null
      filterable: boolean
      sortable: boolean
      editable: boolean
      multiple: boolean
      elementType: string | null
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type EmployeeFieldListResult = {
      items: FieldItem[]
    }

    try {
      const response = await $b24.actions.v3.call.make<EmployeeFieldListResult>({
        method: 'humanresources.employee.field.list',
        params: {
          select: [
            'name',
            'type',
            'title',
            'description',
            'validationRules',
            'requiredGroups',
            'filterable',
            'sortable',
            'editable',
            'multiple',
            'elementType',
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Employee fields count:', result.items.length, result.items)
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
      async function getEmployeeFieldList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.employee.field.list',
            params: {
              select: [
                'name',
                'type',
                'title',
                'description',
                'validationRules',
                'requiredGroups',
                'filterable',
                'sortable',
                'editable',
                'multiple',
                'elementType',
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
          console.info('Employee fields count:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getEmployeeFieldList)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.employee.field.list"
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
                    "validationRules",
                    "requiredGroups",
                    "filterable",
                    "sortable",
                    "editable",
                    "multiple",
                    "elementType",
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
                'humanresources.employee.field.list',
                [
                    'select' => [
                        'name',
                        'type',
                        'title',
                        'description',
                        'validationRules',
                        'requiredGroups',
                        'filterable',
                        'sortable',
                        'editable',
                        'multiple',
                        'elementType',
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

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'humanresources.employee.field.list',
        {
            select: [
                'name',
                'type',
                'title',
                'description',
                'validationRules',
                'requiredGroups',
                'filterable',
                'sortable',
                'editable',
                'multiple',
                'elementType'
            ]
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.employee.field.list',
        [
            'select' => [
                'name',
                'type',
                'title',
                'description',
                'validationRules',
                'requiredGroups',
                'filterable',
                'sortable',
                'editable',
                'multiple',
                'elementType',
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.employee.field.list", b24.Params{
    	"select": []string{"name", "type", "title", "description", "validationRules", "requiredGroups", "filterable", "sortable", "editable", "multiple", "elementType"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.employee.field.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	Editable   bool   `json:"editable"`
    	Filterable bool   `json:"filterable"`
    	Multiple   bool   `json:"multiple"`
    	Name       string `json:"name"`
    	Sortable   bool   `json:"sortable"`
    	Title      string `json:"title"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Editable)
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
            "validationRules",
            "requiredGroups",
            "filterable",
            "sortable",
            "editable",
            "multiple",
            "elementType"
        ]
    });
    let result: Value = client.call_json("humanresources.employee.field.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "items": [
            {
                "description": null,
                "editable": false,
                "elementType": null,
                "filterable": false,
                "multiple": false,
                "name": "userId",
                "requiredGroups": null,
                "sortable": false,
                "title": "userId",
                "type": "int",
                "validationRules": []
            },
            {
                "description": null,
                "editable": false,
                "elementType": null,
                "filterable": false,
                "multiple": false,
                "name": "name",
                "requiredGroups": null,
                "sortable": false,
                "title": "name",
                "type": "string",
                "validationRules": []
            },
            {
                "description": null,
                "editable": false,
                "elementType": null,
                "filterable": false,
                "multiple": false,
                "name": "workPosition",
                "requiredGroups": null,
                "sortable": false,
                "title": "workPosition",
                "type": "string",
                "validationRules": []
            },
            {
                "description": null,
                "editable": false,
                "elementType": null,
                "filterable": false,
                "multiple": false,
                "name": "avatar",
                "requiredGroups": null,
                "sortable": false,
                "title": "avatar",
                "type": "string",
                "validationRules": []
            },
            {
                "description": null,
                "editable": false,
                "elementType": null,
                "filterable": false,
                "multiple": false,
                "name": "url",
                "requiredGroups": null,
                "sortable": false,
                "title": "url",
                "type": "string",
                "validationRules": []
            },
            {
                "description": null,
                "editable": false,
                "elementType": null,
                "filterable": false,
                "multiple": false,
                "name": "departments",
                "requiredGroups": null,
                "sortable": false,
                "title": "departments",
                "type": "array",
                "validationRules": []
            },
            {
                "description": null,
                "editable": false,
                "elementType": null,
                "filterable": false,
                "multiple": false,
                "name": "teams",
                "requiredGroups": null,
                "sortable": false,
                "title": "teams",
                "type": "array",
                "validationRules": []
            }
        ]
    },
    "time": {
        "start": 1780407800,
        "finish": 1780407800.071511,
        "duration": 0.07151103019714355,
        "processing": 0,
        "date_start": "2026-06-02T16:43:20+02:00",
        "date_finish": "2026-06-02T16:43:20+02:00",
        "operating_reset_at": 1780408400,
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
[`array`](../../data-types.md) | Descriptions of the employee fields. The [properties of each element](#items) depend on `select` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Items Array Element {#items}

The description contents depend on `select`; the table lists all properties that can be requested. Employee fields are read-only, so the flags are the same for all fields: for example, `editable` is `false` for all fields.

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | Field name: `userId`, `name`, `workPosition`, `avatar`, `url`, `departments`, `teams` ||
|| **type**
[`string`](../../data-types.md) | Field type: `int` for `userId`, `array` for `departments` and `teams`, `string` for the other fields ||
|| **title**
[`string`](../../data-types.md) | Field title. Matches `name` ||
|| **description**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Field description. `null` for all fields ||
|| **validationRules**
[`array`](../../data-types.md) | Validation rules. An empty array `[]` for all fields ||
|| **requiredGroups**
[`array`](../../data-types.md) \| [`null`](../../data-types.md) | Operations in which the field is required. `null` for all fields ||
|| **filterable**
[`boolean`](../../data-types.md) | `true` — the field is available in the filter, `false` — it is not. `false` for all fields ||
|| **sortable**
[`boolean`](../../data-types.md) | `true` — the field is available for sorting, `false` — it is not. `false` for all fields ||
|| **editable**
[`boolean`](../../data-types.md) | `true` — the field can be changed, `false` — it cannot. `false` for all fields ||
|| **editableGroups**
[`array`](../../data-types.md) \| [`null`](../../data-types.md) | Operations in which the field can be set. `null` for all fields ||
|| **multiple**
[`boolean`](../../data-types.md) | `true` — the field supports multiple values, `false` — a single value. `false` for all fields ||
|| **elementType**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Element type of a composite field. `null` for all fields ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Unknown field \"foo\" found in entity \"DtoFieldDto\"."
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Errors in the `select` parameter

Error code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `select` | Unknown field `#FIELD#` found in entity `DtoFieldDto` | Pass in `select` only the properties listed in the parameter description ||
|#

Error code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `select` | Unable to recognize select expression `#SELECT#` | Pass `select` as an array of strings ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-employee-field-get.md)
- [{#T}](./index.md)
