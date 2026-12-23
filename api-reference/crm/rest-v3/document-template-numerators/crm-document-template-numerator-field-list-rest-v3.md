# Get a List of Fields of a Numerator v 3.0 crm.document.template.numerator.field.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify document generator templates

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.document.template.numerator.field.list` method returns descriptions of the numerator fields: the type, whether the field is required, and whether it can be used for filtering and sorting.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../../data-types.md) | List of description fields to return, for example, `["name", "type"]`. [Description fields](#item).

By default, the method returns all description fields ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.document.template.numerator.field.list`

{% endnote %}

The examples retrieve descriptions of the numerator fields.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.document.template.numerator.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.document.template.numerator.field.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldListResult = {
      items: Array<{
        name: string
        type: string
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<FieldListResult>({
        method: 'crm.document.template.numerator.field.list',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach((field) => console.info(field.name, field.type))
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
      async function listFields() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.document.template.numerator.field.list',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach((field) => console.info(field.name, field.type))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listFields)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    bitrix_token = client.get_token()

    method = "crm.document.template.numerator.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={},
            prefer_version=3,
        )
        result = response["result"]
        for field in result["items"]:
            print(field["name"], field["type"])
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
                'crm.document.template.numerator.field.list',
                [],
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'crm.document.template.numerator.field.list',
        {},
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.document.template.numerator.field.list',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.document.template.numerator.field.list", b24.Params{}, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.document.template.numerator.field.list: %w", err)
    }

    var out struct {
    	Items []struct {
    		Name string `json:"name"`
    		Type string `json:"type"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, f := range out.Items {
    	fmt.Println(f.Name, f.Type)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let result: Value = client.call_json("crm.document.template.numerator.field.list", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

The example shows some of the fields from the `items` array.

```json
{
    "result": {
        "items": [
            {
                "name": "id",
                "type": "int",
                "title": "id",
                "description": null,
                "validationRules": [],
                "requiredGroups": null,
                "filterable": true,
                "sortable": true,
                "editable": false,
                "editableGroups": null,
                "multiple": false,
                "elementType": null
            },
            {
                "name": "name",
                "type": "string",
                "title": "Automatic numbering template name",
                "description": null,
                "validationRules": [
                    {}
                ],
                "requiredGroups": [
                    "add"
                ],
                "filterable": true,
                "sortable": true,
                "editable": true,
                "editableGroups": [],
                "multiple": false,
                "elementType": null
            },
            {
                "name": "template",
                "type": "string",
                "title": "Number format",
                "description": null,
                "validationRules": [
                    {}
                ],
                "requiredGroups": [
                    "add"
                ],
                "filterable": true,
                "sortable": true,
                "editable": true,
                "editableGroups": [],
                "multiple": false,
                "elementType": null
            }
        ]
    },
    "time": {
        "start": 1797548712.568966,
        "finish": 1797548712.592337,
        "duration": 0.023370981216430664,
        "processing": 0.008697032928466797,
        "date_start": "2026-12-18T02:05:12+03:00",
        "date_finish": "2026-12-18T02:05:12+03:00",
        "operating_reset_at": 1797549300,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data ||
|| **result.items**
[`object[]`](../../../data-types.md) | Array of numerator field descriptions. [Description fields](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Description Fields {#item}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../../data-types.md) | Field name, for example, `name` ||
|| **type**
[`string`](../../../data-types.md) | Data type: `int`, `string`, or `object` ||
|| **title**
[`string`](../../../data-types.md) | Field title, for example, `Automatic numbering template name` for `name` ||
|| **description**
[`string`](../../../data-types.md) / `null` | Field description. For numerator fields, `null` ||
|| **validationRules**
[`array`](../../../data-types.md) | Value validation rules. In the response: `[]`, `[{}]` ||
|| **requiredGroups**
[`array`](../../../data-types.md) / `null` | Methods that require this field. In the response: `null`, `["add"]` ||
|| **filterable**
[`boolean`](../../../data-types.md) | Whether the field can be used in a filter ||
|| **sortable**
[`boolean`](../../../data-types.md) | Whether the field can be used for sorting ||
|| **editable**
[`boolean`](../../../data-types.md) | Whether the field value can be set ||
|| **editableGroups**
[`array`](../../../data-types.md) / `null` | Methods in which the field value can be set. In the response: `null`, `[]` ||
|| **multiple**
[`boolean`](../../../data-types.md) | Whether the field is multiple. For numerator fields, `false` ||
|| **elementType**
[`string`](../../../data-types.md) / `null` | Element type for composite fields. In the response: `null` ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Unknown field \"nameX\" found in entity \"DtoFieldDto\"."
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `nameX` found in entity `DtoFieldDto` | Check the names in `select` against the [description fields table](#item) ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.Document.template.numerator.field.list` was not found | Write the method name in lowercase: `crm.document.template.numerator.field.list` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-document-template-numerator-field-get-rest-v3.md)
- [{#T}](./crm-document-template-numerator-list-rest-v3.md)
- [{#T}](./crm-document-template-numerator-get-rest-v3.md)
