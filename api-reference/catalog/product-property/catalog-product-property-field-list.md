# Get List of Product Property Fields v 3.0 catalog.product.property.field.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

The method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `catalog.product.property.field.list` method returns the list of available product property fields.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | An array of strings with the names of the description properties to return in the response.

Available fields:

- `name` — field name
- `type` — data type
- `title` — title
- `description` — description
- `validationRules` — validation rules
- `requiredGroups` — required operation groups
- `filterable` — filtering availability flag
- `sortable` — sorting availability flag
- `editable` — editability flag
- `editableGroups` — operation groups in which the field is editable
- `multiple` — multiple value flag
- `elementType` — element type for composite fields

Default: all description properties. An empty array `[]` also returns all properties ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/catalog.product.property.field.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","requiredGroups","editableGroups"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/catalog.product.property.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","requiredGroups","editableGroups"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/catalog.product.property.field.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ProductPropertyFieldListResult = {
      items: Array<{
        name?: string
        type?: string
        requiredGroups?: string[] | null
        editableGroups?: string[] | null
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<ProductPropertyFieldListResult>({
        method: 'catalog.product.property.field.list',
        params: {
          select: [
            'name',
            'type',
            'requiredGroups',
            'editableGroups',
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach(field => console.info(field.name, field.type))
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
      async function listProductPropertyFields() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'catalog.product.property.field.list',
            params: {
              select: [
                'name',
                'type',
                'requiredGroups',
                'editableGroups',
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach(field => console.info(field.name, field.type))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listProductPropertyFields)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "catalog.product.property.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["name", "type", "requiredGroups", "editableGroups"],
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
                'catalog.product.property.field.list',
                [
                    'select' => ['name', 'type', 'requiredGroups', 'editableGroups'],
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'catalog.product.property.field.list',
        {
            select: ['name', 'type', 'requiredGroups', 'editableGroups'],
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.product.property.field.list',
        [
            'select' => ['name', 'type', 'requiredGroups', 'editableGroups'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "catalog.product.property.field.list", b24.Params{
    	"select": []string{"name", "type", "requiredGroups", "editableGroups"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("catalog.product.property.field.list: %w", err)
    }

    var result struct {
    	Items []struct {
    		Name string `json:"name"`
    		Type string `json:"type"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, field := range result.Items {
    	fmt.Println(field.Name, field.Type)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"select": ["name", "type", "requiredGroups", "editableGroups"]});
    let result: Value = client.call_json("catalog.product.property.field.list", &params).await?;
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
                "requiredGroups": null,
                "editableGroups": null
            },
            {
                "name": "timestampX",
                "type": "object",
                "requiredGroups": null,
                "editableGroups": null
            },
            {
                "name": "iblockId",
                "type": "int",
                "requiredGroups": [
                    "add"
                ],
                "editableGroups": [
                    "add"
                ]
            },
            {
                "name": "name",
                "type": "string",
                "requiredGroups": [
                    "add"
                ],
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "active",
                "type": "bool",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "sort",
                "type": "int",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "code",
                "type": "string",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "defaultValue",
                "type": "string",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "propertyType",
                "type": "string",
                "requiredGroups": [
                    "add"
                ],
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "userType",
                "type": "string",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "userTypeSettings",
                "type": "array",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "rowCount",
                "type": "int",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "colCount",
                "type": "int",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "listType",
                "type": "string",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "multiple",
                "type": "bool",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "multipleCnt",
                "type": "int",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "xmlId",
                "type": "string",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "fileType",
                "type": "string",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "linkIblockId",
                "type": "int",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "withDescription",
                "type": "bool",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "searchable",
                "type": "bool",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "filtrable",
                "type": "bool",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "isRequired",
                "type": "bool",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "hint",
                "type": "string",
                "requiredGroups": null,
                "editableGroups": [
                    "add",
                    "update"
                ]
            },
            {
                "name": "controlId",
                "type": "string",
                "requiredGroups": null,
                "editableGroups": null
            }
        ]
    },
    "time": {
        "start": 1794922796,
        "finish": 1794922796.373659,
        "duration": 0.3736588954925537,
        "processing": 0,
        "date_start": "2026-11-17T16:39:56+02:00",
        "date_finish": "2026-11-17T16:39:56+02:00",
        "operating_reset_at": 1794923340,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | An object with the response data ||
|| **result.items**
[`array`](../../data-types.md) | An array of field descriptions. The properties of each description depend on `select`. [Element description](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Items Element {#item}

The table lists all properties that can be requested.

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | Field name: `id`, `timestampX`, `iblockId`, `name`, `active`, `sort`, `code`, `defaultValue`, `propertyType`, `userType`, `userTypeSettings`, `rowCount`, `colCount`, `listType`, `multiple`, `multipleCnt`, `xmlId`, `fileType`, `linkIblockId`, `withDescription`, `searchable`, `filtrable`, `isRequired`, `hint`, `controlId` ||
|| **type**
[`string`](../../data-types.md) | Type in the metadata: `int`, `string`, `bool`, `array`, or `object`. `object` for `timestampX`: the get and list methods return the date as a string in ISO 8601 format ||
|| **title**
[`string`](../../data-types.md) | Field title. Matches `name` ||
|| **description**
[`string`](../../data-types.md) or `null` | Field description. `null` for property fields ||
|| **validationRules**
[`array`](../../data-types.md) | Validation rules. An empty array for property fields ||
|| **requiredGroups**
[`array`](../../data-types.md) or `null` | Operations in which the field is required. `["add"]` for `iblockId`, `name`, and `propertyType`; `null` for the other fields ||
|| **filterable**
[`boolean`](../../data-types.md) | `true` — the field can be used for filtering in [catalog.product.property.list](./catalog-product-property-list-rest-v3.md) ||
|| **sortable**
[`boolean`](../../data-types.md) | `true` — the field can be used for sorting in [catalog.product.property.list](./catalog-product-property-list-rest-v3.md) ||
|| **editable**
[`boolean`](../../data-types.md) | `true` — the field can be passed in the operations from `editableGroups`. `false` for `id`, `timestampX`, and `controlId` ||
|| **editableGroups**
[`array`](../../data-types.md) or `null` | Operations in which the field can be set. `["add"]` for `iblockId`: the catalog of a property cannot be changed after creation. `null` for `id`, `timestampX`, and `controlId`; `["add","update"]` for the other fields ||
|| **multiple**
[`boolean`](../../data-types.md) | Multiple value flag. `false` for all fields ||
|| **elementType**
[`string`](../../data-types.md) or `null` | Element type of a composite field. `null` for all fields ||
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

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `select` | Unknown field `#FIELD#` found in entity `DtoFieldDto` | Specify in `select` only the properties from the `select` parameter description ||
|#

#### Select Format Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `select` | Invalid field in `select`: `#SELECT#` | Pass `select` as an array of strings, for example `["name","type"]` ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | Make sure the app or webhook has the `catalog` scope ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-product-property-add-rest-v3.md)
- [{#T}](./catalog-product-property-field-get.md)
- [{#T}](./catalog-product-property-type-list.md)
