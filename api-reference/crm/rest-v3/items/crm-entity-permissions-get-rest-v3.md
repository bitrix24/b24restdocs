# Get User Permissions for a CRM Item v 3.0 crm.[type].permissions.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view the item

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.permissions.get` method returns the current user's permissions for a CRM item: whether the user can update and delete the item and which stages they can move it to.

## Method Name for the Object Type

#|
|| **Object type** | **Method** ||
|| Deal | `crm.deal.permissions.get` ||
|| Lead | `crm.lead.permissions.get` ||
|| Contact | `crm.contact.permissions.get` ||
|| Company | `crm.company.permissions.get` ||
|| Vendor contact | `crm.contractorcontact.permissions.get` ||
|| Signing contact | `crm.documentcontact.permissions.get` ||
|| Vendor | `crm.contractorcompany.permissions.get` ||
|| Estimate | `crm.quote.permissions.get` ||
|| Invoice | `crm.smartinvoice.permissions.get` ||
|| SPA | `crm.smartprocess<entityTypeId>.permissions.get`, for example, `crm.smartprocess1038.permissions.get` ||
|#

For an SPA, the method name includes the type ID `entityTypeId`. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.permissions.get`, not `crm.smartInvoice.permissions.get`. If the name is written in a different case, the method returns the ["Method Not Found"](#method-not-found) error.

My companies and CRM documents do not have this method. A my company is not found through `crm.company.permissions.get` either: the method returns the "not found" error, just like [crm.company.get](./crm-entity-get-rest-v3.md).

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Item ID.

IDs of items can be retrieved with the [crm.&lt;type&gt;.list](./crm-entity-list-rest-v3.md) method ||
|| **select**
[`array`](../../../data-types.md) | List of fields to return in the response, for example, `["id","canUpdate"]`. Available fields: `id`, `canRead`, `canUpdate`, `canDelete`, `allowedStagesId`. The fields are described in the [item object](#item) table.

Default: all fields ||
|#

The method checks the permissions of the user on whose behalf the request is made: the webhook owner or the user who authorized the application. Call the method before [crm.&lt;type&gt;.update](./crm-entity-update-rest-v3.md) or [crm.&lt;type&gt;.delete](./crm-entity-delete-rest-v3.md) to avoid an access error, and before changing the stage to offer the user only the available stages.

If the item does not exist or the user has no permission to view it, the method returns the same "not found" error. This way, the method does not reveal whether an item the user cannot see exists.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.permissions.get`

{% endnote %}

The examples retrieve the current user's permissions for a deal. For a different object type, replace the method name according to the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":741}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.permissions.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":741,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.permissions.get
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type PermissionsGetResult = {
      item: {
        id: number
        canRead: boolean
        canUpdate: boolean
        canDelete: boolean
        allowedStagesId: string[]
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<PermissionsGetResult>(
        'crm.deal.permissions.get',
        {
          id: 741,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info(item.canUpdate, item.canDelete, item.allowedStagesId)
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
      async function getPermissions() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.permissions.get',
            {
              id: 741,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info(item.canUpdate, item.canDelete, item.allowedStagesId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getPermissions)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.permissions.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 741,
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item)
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
                'crm.deal.permissions.get',
                [
                    'id' => 741,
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
        'crm.deal.permissions.get',
        {
            id: 741,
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
        'crm.deal.permissions.get',
        [
            'id' => 741,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.deal.permissions.get", b24.Params{
    	"id": 741,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.permissions.get: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("no item in response")
    }

    var item struct {
    	ID              int      `json:"id"`
    	CanRead         bool     `json:"canRead"`
    	CanUpdate       bool     `json:"canUpdate"`
    	CanDelete       bool     `json:"canDelete"`
    	AllowedStagesID []string `json:"allowedStagesId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.CanUpdate, item.CanDelete, item.AllowedStagesID)
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

The user can update and delete the deal and move it to any stage of the pipeline:

```json
{
    "result": {
        "item": {
            "id": 741,
            "canRead": true,
            "canUpdate": true,
            "canDelete": true,
            "allowedStagesId": [
                "PREPARATION",
                "PREPAYMENT_INVOICE",
                "EXECUTING",
                "FINAL_INVOICE",
                "WON",
                "LOSE",
                "APOLOGY"
            ]
        }
    },
    "time": {
        "start": 1796210157,
        "finish": 1796210157.179089,
        "duration": 0.17908906936645508,
        "processing": 0,
        "date_start": "2026-12-02T12:15:57+01:00",
        "date_finish": "2026-12-02T12:15:57+01:00",
        "operating_reset_at": 1796210700,
        "operating": 0
    }
}
```

The user can see the deal but cannot update or delete it. In this case, the list of stages is empty:

```json
{
    "result": {
        "item": {
            "id": 743,
            "canRead": true,
            "canUpdate": false,
            "canDelete": false,
            "allowedStagesId": []
        }
    },
    "time": {
        "start": 1796210214,
        "finish": 1796210214.291427,
        "duration": 0.2914268970489502,
        "processing": 0,
        "date_start": "2026-12-02T12:16:54+01:00",
        "date_finish": "2026-12-02T12:16:54+01:00",
        "operating_reset_at": 1796210760,
        "operating": 0.11574101448059082
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with the response data ||
|| **result.item**
[`object`](../../../data-types.md) | User permissions for the item. Contains the fields from `select`, or all fields if `select` is not passed. [Field description](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### The item Object {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Item ID ||
|| **canRead**
[`boolean`](../../../data-types.md) | Indicates the permission to view the item. Always `true` in a successful response: if there is no permission to view, the method returns the "not found" error ||
|| **canUpdate**
[`boolean`](../../../data-types.md) | Indicates the permission to update the item.

Possible values:

- `true` — the user can update the item
- `false` — the user cannot ||
|| **canDelete**
[`boolean`](../../../data-types.md) | Indicates the permission to delete the item.

Possible values:

- `true` — the user can delete the item
- `false` — the user cannot ||
|| **allowedStagesId**
[`string[]`](../../../data-types.md) | IDs of the stages to which the user can move the item, in the order of the pipeline stages. The list contains the stages of the item's current pipeline, except the current stage. Stages of other pipelines are not included.

The list is empty if:

- the user has no permission to update the item
- the object type has no stages, for example, a contact or a company
- stages are disabled for the SPA

The stages of a deal or SPA pipeline with their names are returned by the [crm.&lt;type&gt;.category.stage.list](../categories/crm-entity-category-stage-list-rest-v3.md) method, and estimate stages by the [crm.quote.stage.list](../categories/crm-quote-stage-list-rest-v3.md) method ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 745 was not found."
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Item Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `745` was not found | This object type has no item with this `id`, the item has been deleted, or the user has no permission to view it. Check `id` with the [crm.&lt;type&gt;.list](./crm-entity-list-rest-v3.md) method and check the method name ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the item `id` ||
|| `id` | Field value must be 1 or greater | Pass a positive ID ||
|| `id` | This request requires data type `int` in field `id` | Pass `id` as a number ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `stageId` found in entity `ItemPermissionsDto` | Pass only `id`, `canRead`, `canUpdate`, `canDelete`, `allowedStagesId` in `select`. The asterisk `*` is not supported ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.smartInvoice.permissions.get` was not found | Check the method name: it is written in lowercase, for example, `crm.smartinvoice.permissions.get`. For an SPA, check `entityTypeId` with the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. My companies and CRM documents do not have this method ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-get-rest-v3.md)
- [{#T}](./crm-entity-update-rest-v3.md)
- [{#T}](./crm-entity-delete-rest-v3.md)
- [{#T}](../categories/crm-entity-category-stage-list-rest-v3.md)
- [{#T}](./crm-entity-permissions-field-list-rest-v3.md)
