# Get an SMS Field Description v 3.0 crm.[type].activity.sms.field.get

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

Returns the description of an SMS field of a CRM item by name.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.activity.sms.field.get` ||
|| Lead | `crm.lead.activity.sms.field.get` ||
|| Contact | `crm.contact.activity.sms.field.get` ||
|| Company | `crm.company.activity.sms.field.get` ||
|| Vendor Contact | `crm.contractorcontact.activity.sms.field.get` ||
|| Signing Contact | `crm.documentcontact.activity.sms.field.get` ||
|| Vendor | `crm.contractorcompany.activity.sms.field.get` ||
|| Estimate | `crm.quote.activity.sms.field.get` ||
|| Invoice | `crm.smartinvoice.activity.sms.field.get` ||
|| CRM Document | `crm.smartdocument.activity.sms.field.get` ||
|| SPA | `crm.smartprocess<entityTypeId>.activity.sms.field.get`, for example `crm.smartprocess1038.activity.sms.field.get` ||
|#

For an SPA, substitute its type ID `entityTypeId` in the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. My company does not have this method.

The method name is written in lowercase: `crm.smartinvoice.activity.sms.field.get`, rather than `crm.smartInvoice.activity.Sms.field.get`. A name with different capitalization returns the [Method Not Found](#method-not-found) error.

The set of fields and their flags are the same for all object types.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../data-types.md) | SMS field name in camelCase, for example, `body` or `deliveryStatus`. The method does not find general activity fields that SMS messages do not have, such as `subject`. The list of names is returned by the [crm.&lt;type&gt;.activity.sms.field.list](./crm-entity-activity-sms-field-list-rest-v3.md) method ||
|| **select**
[`array`](../../../data-types.md) | List of description fields to return, for example, `["name", "requiredGroups", "editable"]`. [Description Fields](./crm-entity-activity-sms-field-list-rest-v3.md#item).

By default, the method returns all description fields ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.activity.sms.field.get`

{% endnote %}

The examples retrieve the description of the `senderId` field of a deal SMS. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"senderId"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.sms.field.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"senderId","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.sms.field.get
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldGetResult = {
      item: {
        name: string
        requiredGroups: string[] | null
        editable: boolean
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<FieldGetResult>(
        'crm.deal.activity.sms.field.get',
        {
          name: 'senderId',
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.item.name, result.item.requiredGroups, result.item.editable)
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
      async function getField() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.activity.sms.field.get',
            {
              name: 'senderId',
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.item.name, result.item.requiredGroups, result.item.editable)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getField)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.sms.field.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "name": "senderId",
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result["item"])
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
                'crm.deal.activity.sms.field.get',
                [
                    'name' => 'senderId',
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
        'crm.deal.activity.sms.field.get',
        {
            name: 'senderId',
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
        'crm.deal.activity.sms.field.get',
        [
            'name' => 'senderId',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx have already been created — see the "SDK for Go" section
    res, err := client.Core().Call(ctx, "crm.deal.activity.sms.field.get", b24.Params{
    	"name": "senderId",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.sms.field.get: %w", err)
    }

    var out struct {
    	Item struct {
    		Name           string   `json:"name"`
    		RequiredGroups []string `json:"requiredGroups"`
    		Editable       bool     `json:"editable"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(out.Item.Name, out.Item.RequiredGroups, out.Item.Editable)
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "name": "senderId",
            "type": "string",
            "title": "senderId",
            "description": null,
            "validationRules": [],
            "requiredGroups": [
                "send"
            ],
            "filterable": false,
            "sortable": false,
            "editable": true,
            "editableGroups": [],
            "multiple": false,
            "elementType": null
        }
    },
    "time": {
        "start": 1796219142,
        "finish": 1796219143.017124,
        "duration": 1.0171239376068115,
        "processing": 0,
        "date_start": "2026-12-02T14:45:42+01:00",
        "date_finish": "2026-12-02T14:45:43+01:00",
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
|| **result.item**
[`object`](../../../data-types.md) | Field description with the fields from `select`; without `select`, with all fields. [Description Fields](./crm-entity-activity-sms-field-list-rest-v3.md#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **404**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_REALISATION_EXCEPTION_FIELDNOTFOUNDEXCEPTION",
        "message": "Field \"subject\" was not found."
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `name` | Required field `name` is missing | Pass `name` ||
|| `name` | This request requires data type `string` in field `name` | Pass a single field name as a string, not as an array ||
|#

#### Field Not Found

Error code: `BITRIX_REST_V3_REALISATION_EXCEPTION_FIELDNOTFOUNDEXCEPTION`, HTTP status **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Field `subject` was not found | Check the field name with the [crm.&lt;type&gt;.activity.sms.field.list](./crm-entity-activity-sms-field-list-rest-v3.md) method. General activity fields, such as `subject`, are returned by the [crm.&lt;type&gt;.activity.get](./crm-entity-activity-get-rest-v3.md) method ||
|#

#### Unknown Field Error

Error code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `DtoFieldDto` | Check the names in `select` against the [Description Fields table](./crm-entity-activity-sms-field-list-rest-v3.md#item) ||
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
|| `-` | Method `crm.deal.activity.Sms.field.get` was not found | Check the method name: it is written in lowercase, for example, `crm.deal.activity.sms.field.get`. For an SPA, check `entityTypeId` with the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. My company does not have this method ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Exploring

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-sms-field-list-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-send-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-get-rest-v3.md)
