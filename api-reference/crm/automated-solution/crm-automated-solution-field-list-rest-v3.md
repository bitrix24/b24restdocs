# Get Digital Workspace Field Descriptions v 3.0 crm.automatedsolution.field.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `crm.automatedsolution.field.list` method returns a list of digital workspace fields with their attributes: which fields can be used to filter and sort the list of workspaces.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | List of description fields to return, for example, `["name", "type", "filterable"]`. [Description fields](#item).

By default, the method returns all description fields ||
|#

The method returns the full list of fields: it ignores the `filter`, `order`, and `pagination` parameters without returning an error.

Field descriptions in the format of the previous API version, with the `typeIds` field, are returned by the previous version method [crm.automatedsolution.fields](./crm-automated-solution-fields.md).

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.automatedsolution.field.list`

{% endnote %}

The examples retrieve the field names, types, and descriptions, and the attributes that show whether a field can be used for filtering and sorting.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","description","filterable","sortable"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","description","filterable","sortable"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.automatedsolution.field.list
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldListResult = {
      items: Array<{
        name: string
        type: string
        filterable: boolean
        sortable: boolean
      }>
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<FieldListResult>(
        'crm.automatedsolution.field.list',
        {
          select: ['name', 'type', 'description', 'filterable', 'sortable'],
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach((field) => console.info(field.name, field.type, field.filterable, field.sortable))
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function listFields() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.automatedsolution.field.list',
            {
              select: ['name', 'type', 'description', 'filterable', 'sortable'],
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach((field) => console.info(field.name, field.type, field.filterable, field.sortable))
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

    method = "crm.automatedsolution.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["name", "type", "description", "filterable", "sortable"],
            },
            prefer_version=3,
        )
        result = response["result"]
        for field in result["items"]:
            print(field["name"], field["type"], field["filterable"], field["sortable"])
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.automatedsolution.field.list',
                [
                    'select' => ['name', 'type', 'description', 'filterable', 'sortable'],
                ]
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
        'crm.automatedsolution.field.list',
        {
            select: ['name', 'type', 'description', 'filterable', 'sortable'],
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.automatedsolution.field.list',
        [
            'select' => ['name', 'type', 'description', 'filterable', 'sortable'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.automatedsolution.field.list", b24.Params{
    	"select": []string{"name", "type", "description", "filterable", "sortable"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.automatedsolution.field.list: %w", err)
    }

    var out struct {
    	Items []struct {
    		Name       string `json:"name"`
    		Type       string `json:"type"`
    		Filterable bool   `json:"filterable"`
    		Sortable   bool   `json:"sortable"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, f := range out.Items {
    	fmt.Println(f.Name, f.Type, f.Filterable, f.Sortable)
    }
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
                "description": "CRM automated solution ID.",
                "filterable": true,
                "sortable": true
            },
            {
                "name": "title",
                "type": "string",
                "description": "Automated solution title.",
                "filterable": true,
                "sortable": true
            },
            {
                "name": "description",
                "type": "string",
                "description": "Automated solution description. Can be null.",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "primarySmartProcessTypeIds",
                "type": "array",
                "description": "Entity type IDs (entityTypeId) of smart processes primarily bound to this automated solution.",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "additionalSmartProcessTypeIds",
                "type": "array",
                "description": "Entity type IDs (entityTypeId) of smart processes additionally bound to this automated solution.",
                "filterable": false,
                "sortable": false
            }
        ]
    },
    "time": {
        "start": 1796219138,
        "finish": 1796219138.465059,
        "duration": 0.4650590419769287,
        "processing": 0,
        "date_start": "2026-12-02T14:45:38+01:00",
        "date_finish": "2026-12-02T14:45:38+01:00",
        "operating_reset_at": 1796219700,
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
[`object[]`](../../data-types.md) | Array of digital workspace field descriptions. [Description fields](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

The method returns five fields: `id`, `title`, `description`, `primarySmartProcessTypeIds`, `additionalSmartProcessTypeIds`. Their values are described in the [digital workspace fields table](./crm-automated-solution-get-rest-v3.md#item).

#### Description Fields {#item}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | Field name, for example, `title` ||
|| **type**
[`string`](../../data-types.md) | Data type: `int`, `string`, or `array` ||
|| **title**
[`string`](../../data-types.md) | Field title. Matches `name` ||
|| **description**
[`string`](../../data-types.md) | Field description in English ||
|| **validationRules**
[`array`](../../data-types.md) | Value validation rules. For digital workspace fields, an empty array ||
|| **requiredGroups**
[`array`](../../data-types.md) | Methods that require this field. For digital workspace fields, `null` ||
|| **filterable**
[`boolean`](../../data-types.md) | Whether the field can be used in a filter of the [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) method. Allowed for `id` and `title` ||
|| **sortable**
[`boolean`](../../data-types.md) | Whether the field can be used for sorting in the [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) method. Allowed for `id` and `title` ||
|| **editable**
[`boolean`](../../data-types.md) | Whether the field can be edited. For digital workspace fields, `false` ||
|| **editableGroups**
[`array`](../../data-types.md) | Methods in which the field can be edited. For digital workspace fields, `null` ||
|| **multiple**
[`boolean`](../../data-types.md) | Whether the field is multiple. For digital workspace fields, `false` ||
|| **elementType**
[`string`](../../data-types.md) | Element type for composite fields. For `primarySmartProcessTypeIds` and `additionalSmartProcessTypeIds`, `object`; for other fields, `null` ||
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
|| `-` | Unknown field `foo` found in entity `DtoFieldDto` | Check the names in `select` against the [description fields table](#item) ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.automatedSolution.field.list` was not found | Write the method name in lowercase: `crm.automatedsolution.field.list` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-field-get-rest-v3.md)
- [{#T}](./crm-automated-solution-list-rest-v3.md)
- [{#T}](./crm-automated-solution-get-rest-v3.md)
- [{#T}](./crm-automated-solution-fields.md)
