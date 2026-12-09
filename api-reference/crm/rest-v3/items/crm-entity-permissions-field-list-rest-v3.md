# Get a List of CRM Item Permission Fields v 3.0 crm.[type].permissions.field.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.permissions.field.list` method returns a list of the response fields of the [crm.&lt;type&gt;.permissions.get](./crm-entity-permissions-get-rest-v3.md) method, which returns the current user's permissions for a CRM item.

## Method Name for the Object Type

#|
|| **Object type** | **Method** ||
|| Deal | `crm.deal.permissions.field.list` ||
|| Lead | `crm.lead.permissions.field.list` ||
|| Contact | `crm.contact.permissions.field.list` ||
|| Company | `crm.company.permissions.field.list` ||
|| Vendor contact | `crm.contractorcontact.permissions.field.list` ||
|| Signing contact | `crm.documentcontact.permissions.field.list` ||
|| Vendor | `crm.contractorcompany.permissions.field.list` ||
|| Estimate | `crm.quote.permissions.field.list` ||
|| Invoice | `crm.smartinvoice.permissions.field.list` ||
|| SPA | `crm.smartprocess<entityTypeId>.permissions.field.list`, for example, `crm.smartprocess1038.permissions.field.list` ||
|#

For an SPA, the method name includes the type ID `entityTypeId`. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. My companies and CRM documents do not have this method.

The method name is written in lowercase: `crm.smartinvoice.permissions.field.list`, not `crm.smartInvoice.permissions.field.list`. If the name is written in a different case, the method returns the ["Method Not Found"](#method-not-found) error.

The set of fields and their attributes are the same for all object types: the `allowedStagesId` field is present even for types without stages, for example, a contact.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../../data-types.md) | List of description fields to return, for example, `["name", "type", "description"]`. [Description fields](#item).

By default, the method returns all description fields ||
|#

The method returns the full list of fields: it ignores the `filter`, `order`, and `pagination` parameters without an error.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.permissions.field.list`

{% endnote %}

The examples retrieve the names, types, and descriptions of deal permission fields. For a different object type, replace the method name according to the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","description"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.permissions.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","description"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.permissions.field.list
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
        description: string | null
      }>
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<FieldListResult>(
        'crm.deal.permissions.field.list',
        {
          select: ['name', 'type', 'description'],
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach((field) => console.info(field.name, field.type, field.description))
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
            'crm.deal.permissions.field.list',
            {
              select: ['name', 'type', 'description'],
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach((field) => console.info(field.name, field.type, field.description))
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

    method = "crm.deal.permissions.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["name", "type", "description"],
            },
            prefer_version=3,
        )
        result = response["result"]
        for field in result["items"]:
            print(field["name"], field["type"], field["description"])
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

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.deal.permissions.field.list',
                [
                    'select' => ['name', 'type', 'description'],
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

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'crm.deal.permissions.field.list',
        {
            select: ['name', 'type', 'description'],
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

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.permissions.field.list',
        [
            'select' => ['name', 'type', 'description'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.deal.permissions.field.list", b24.Params{
    	"select": []string{"name", "type", "description"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.permissions.field.list: %w", err)
    }

    var out struct {
    	Items []struct {
    		Name        string  `json:"name"`
    		Type        string  `json:"type"`
    		Description *string `json:"description"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, f := range out.Items {
    	fmt.Println(f.Name, f.Type, f.Description)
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
                "description": "ID of the item."
            },
            {
                "name": "canRead",
                "type": "bool",
                "description": "Whether the current user may read the item."
            },
            {
                "name": "canUpdate",
                "type": "bool",
                "description": "Whether the current user may update the item."
            },
            {
                "name": "canDelete",
                "type": "bool",
                "description": "Whether the current user may delete the item."
            },
            {
                "name": "allowedStagesId",
                "type": "array",
                "description": "IDs of the stages of the current pipeline the item can be moved to by update, current stage excluded."
            }
        ]
    },
    "time": {
        "start": 1796219144,
        "finish": 1796219144.596765,
        "duration": 0.5967650413513184,
        "processing": 0,
        "date_start": "2026-12-02T14:45:44+01:00",
        "date_finish": "2026-12-02T14:45:44+01:00",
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
[`object`](../../../data-types.md) | Object with the response data ||
|| **result.items**
[`object[]`](../../../data-types.md) | Array of permission field descriptions. [Description fields](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

The method returns five fields: `id`, `canRead`, `canUpdate`, `canDelete`, `allowedStagesId`. Their values are described in the [item object table](./crm-entity-permissions-get-rest-v3.md#item).

#### Description Fields {#item}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../../data-types.md) | Field name, for example, `canUpdate` ||
|| **type**
[`string`](../../../data-types.md) | Data type: `int`, `bool`, or `array` ||
|| **title**
[`string`](../../../data-types.md) | Field title. Matches `name` ||
|| **description**
[`string`](../../../data-types.md) | Field description in English ||
|| **validationRules**
[`array`](../../../data-types.md) | Value validation rules. For permission fields, an empty array ||
|| **requiredGroups**
[`array`](../../../data-types.md) | Methods that require this field. For permission fields, `null` ||
|| **filterable**
[`boolean`](../../../data-types.md) | Whether the field can be used for filtering. For permission fields, `false` ||
|| **sortable**
[`boolean`](../../../data-types.md) | Whether the field can be used for sorting. For permission fields, `false` ||
|| **editable**
[`boolean`](../../../data-types.md) | Whether the field can be edited. For permission fields, `false`: permissions are read-only ||
|| **editableGroups**
[`array`](../../../data-types.md) | Methods in which the field can be edited. For permission fields, `null` ||
|| **multiple**
[`boolean`](../../../data-types.md) | Whether the field accepts multiple values. For permission fields, `false` ||
|| **elementType**
[`string`](../../../data-types.md) | Element type for composite fields. For `allowedStagesId`, `object`; for other fields, `null` ||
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

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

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
|| `-` | Method `crm.smartInvoice.permissions.field.list` was not found | Check the method name: it is written in lowercase, for example, `crm.smartinvoice.permissions.field.list`. For an SPA, check `entityTypeId` with the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. My companies and CRM documents do not have this method ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-permissions-field-get-rest-v3.md)
- [{#T}](./crm-entity-permissions-get-rest-v3.md)
- [{#T}](../fields/crm-entity-field-list-rest-v3.md)
