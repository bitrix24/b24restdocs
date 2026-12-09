# Get a List of SMS Fields v 3.0 crm.[type].activity.sms.field.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 Overview](../../../rest-v3.md).

{% endnote %}

Returns the list of SMS fields of a CRM item with their flags: which fields are required when sending and saving, which can be passed, and which can be used for filtering and sorting.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.activity.sms.field.list` ||
|| Lead | `crm.lead.activity.sms.field.list` ||
|| Contact | `crm.contact.activity.sms.field.list` ||
|| Company | `crm.company.activity.sms.field.list` ||
|| Vendor Contact | `crm.contractorcontact.activity.sms.field.list` ||
|| Signing Contact | `crm.documentcontact.activity.sms.field.list` ||
|| Vendor | `crm.contractorcompany.activity.sms.field.list` ||
|| Estimate | `crm.quote.activity.sms.field.list` ||
|| Invoice | `crm.smartinvoice.activity.sms.field.list` ||
|| CRM Document | `crm.smartdocument.activity.sms.field.list` ||
|| SPA | `crm.smartprocess<entityTypeId>.activity.sms.field.list`, for example `crm.smartprocess1038.activity.sms.field.list` ||
|#

For an SPA, substitute its type ID `entityTypeId` in the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. My company does not have this method.

The method name is written in lowercase: `crm.smartinvoice.activity.sms.field.list`, rather than `crm.smartInvoice.activity.Sms.field.list`. A name with different capitalization returns the [Method Not Found](#method-not-found) error.

The set of fields and their flags are the same for all object types.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../../data-types.md) | List of description fields to return, for example, `["name", "requiredGroups", "editable"]`. [Description Fields](#item).

By default, the method returns all description fields ||
|#

The method returns the full list of fields: it ignores the `filter`, `order`, and `pagination` parameters without an error.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.activity.sms.field.list`

{% endnote %}

The examples retrieve the field names of a deal SMS, the methods that require each field, and whether the field can be passed. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","requiredGroups","editable"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.sms.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","requiredGroups","editable"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.sms.field.list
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
        requiredGroups: string[] | null
        editable: boolean
      }>
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<FieldListResult>(
        'crm.deal.activity.sms.field.list',
        {
          select: ['name', 'requiredGroups', 'editable'],
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach((field) => console.info(field.name, field.requiredGroups, field.editable))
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
            'crm.deal.activity.sms.field.list',
            {
              select: ['name', 'requiredGroups', 'editable'],
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach((field) => console.info(field.name, field.requiredGroups, field.editable))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listFields)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.sms.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["name", "requiredGroups", "editable"],
            },
            prefer_version=3,
        )
        result = response["result"]
        for field in result["items"]:
            print(field["name"], field["requiredGroups"], field["editable"])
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.deal.activity.sms.field.list',
                [
                    'select' => ['name', 'requiredGroups', 'editable'],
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```js
    BX24.callMethod(
        'crm.deal.activity.sms.field.list',
        {
            select: ['name', 'requiredGroups', 'editable'],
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.activity.sms.field.list',
        [
            'select' => ['name', 'requiredGroups', 'editable'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx have already been created — see the "SDK for Go" section
    res, err := client.Core().Call(ctx, "crm.deal.activity.sms.field.list", b24.Params{
    	"select": []string{"name", "requiredGroups", "editable"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.sms.field.list: %w", err)
    }

    var out struct {
    	Items []struct {
    		Name           string   `json:"name"`
    		RequiredGroups []string `json:"requiredGroups"`
    		Editable       bool     `json:"editable"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    for _, f := range out.Items {
    	fmt.Println(f.Name, f.RequiredGroups, f.Editable)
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
                "name": "direction",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "communications",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "body",
                "requiredGroups": [
                    "send",
                    "add"
                ],
                "editable": true
            },
            {
                "name": "to",
                "requiredGroups": [
                    "send",
                    "add"
                ],
                "editable": true
            },
            {
                "name": "senderId",
                "requiredGroups": [
                    "send"
                ],
                "editable": true
            },
            {
                "name": "from",
                "requiredGroups": [
                    "send"
                ],
                "editable": true
            },
            {
                "name": "messageId",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "deliveryStatus",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "ownerId",
                "requiredGroups": [
                    "send",
                    "add"
                ],
                "editable": true
            },
            {
                "name": "toEntityTypeId",
                "requiredGroups": null,
                "editable": true
            },
            {
                "name": "toEntityId",
                "requiredGroups": null,
                "editable": true
            },
            {
                "name": "id",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "providerId",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "isCompleted",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "assignedById",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "assignedBy",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "authorId",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "author",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "editorId",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "editor",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "createdTime",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "updatedTime",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "startTime",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "endTime",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "deadlineTime",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "bindings",
                "requiredGroups": null,
                "editable": false
            }
        ]
    },
    "time": {
        "start": 1796219141,
        "finish": 1796219141.461572,
        "duration": 0.46157193183898926,
        "processing": 0,
        "date_start": "2026-12-02T14:45:41+01:00",
        "date_finish": "2026-12-02T14:45:41+01:00",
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
[`object`](../../../data-types.md) | Response data object ||
|| **result.items**
[`object[]`](../../../data-types.md) | Array of SMS field descriptions. [Description Fields](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

The method returns 26 fields. The values of the fields returned in an SMS are described in the [Item Object table](./crm-entity-activity-sms-get-rest-v3.md#item), and the request fields in the [fields parameter of the crm.&lt;type&gt;.activity.sms.send method](./crm-entity-activity-sms-send-rest-v3.md#fields). What the flags show:

- `body`, `to`, and `ownerId` are required in the `send` and `add` methods, while `senderId` and `from` are required only in `send`
- `body`, `to`, `senderId`, `from`, `ownerId`, `toEntityTypeId`, and `toEntityId` can be passed. The `ownerId`, `toEntityTypeId`, and `toEntityId` fields exist only in the request; SMS method responses do not contain them
- filtering is available by `direction`, `id`, `providerId`, `isCompleted`, `assignedById`, `createdTime`, `updatedTime`, `startTime`, and `deadlineTime`. The `filterable` flag of `ownerId` is `false`, but the `ownerId` condition is required in `filter` of the [crm.&lt;type&gt;.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md#filter) method
- sorting is available by `id`, `createdTime`, `updatedTime`, `startTime`, `endTime`, and `deadlineTime`

#### Description Fields {#item}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../../data-types.md) | Field name, for example, `body` ||
|| **type**
[`string`](../../../data-types.md) | Data type: `int`, `string`, `bool`, or `object` ||
|| **title**
[`string`](../../../data-types.md) | Field title. Matches `name` ||
|| **description**
[`string`](../../../data-types.md) | Field description. For SMS fields, `null` ||
|| **validationRules**
[`array`](../../../data-types.md) | Value validation rules. For `ownerId`, `toEntityTypeId`, and `toEntityId`, `[{}]`: the value must be a positive number, and the rule parameters are not returned. For other fields, an empty array ||
|| **requiredGroups**
[`array`](../../../data-types.md) | Methods that require this field: `send` — [crm.&lt;type&gt;.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md), `add` — [crm.&lt;type&gt;.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md). If the field is not required, `null` ||
|| **filterable**
[`boolean`](../../../data-types.md) | Whether the field can be used for filtering in the [crm.&lt;type&gt;.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md) method ||
|| **sortable**
[`boolean`](../../../data-types.md) | Whether the field can be used for sorting in the [crm.&lt;type&gt;.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md) method ||
|| **editable**
[`boolean`](../../../data-types.md) | Whether the field can be passed in the [crm.&lt;type&gt;.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md) and [crm.&lt;type&gt;.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md) methods ||
|| **editableGroups**
[`array`](../../../data-types.md) | Methods in which the field can be edited. For fields that can be passed, an empty array; for other fields, `null` ||
|| **multiple**
[`boolean`](../../../data-types.md) | Whether the field accepts multiple values. For SMS fields, `false` ||
|| **elementType**
[`string`](../../../data-types.md) | Element type for composite fields. For `communications`, `assignedBy`, `author`, `editor`, and `bindings`, `object`; for other fields, `null` ||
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

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Unknown Field Error

Error code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `DtoFieldDto` | Check the names in `select` against the [Description Fields table](#item) ||
|#

#### Access Error

Error code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | REST 3.0 activity methods are not available in this Bitrix24 ||
|#

#### Method Not Found {#method-not-found}

Error code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.activity.Sms.field.list` was not found | Check the method name: it is written in lowercase, for example, `crm.deal.activity.sms.field.list`. For an SPA, check `entityTypeId` with the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. My company does not have this method ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Exploring

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-sms-field-get-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-send-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-add-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-list-rest-v3.md)
