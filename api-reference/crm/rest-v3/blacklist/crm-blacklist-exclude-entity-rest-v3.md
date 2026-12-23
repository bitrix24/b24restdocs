# Add the Phone Numbers and Email Addresses of an Item to the CRM Exceptions List v 3.0 crm.blacklist.excludeEntity

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view the item and the "Edit" permission for exceptions. For a lead and a deal, also permission to delete the item. The permissions are described in the [overview of methods](./index.md#permissions)

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.blacklist.excludeEntity` method adds the phone numbers and email addresses of a lead, deal, contact, company, or estimate to the CRM exceptions list.

{% note warning "" %}

The method deletes a lead or deal from CRM after adding its phone numbers and email addresses to the exceptions list. Together with a deal, it can delete the deal's contact and company: [what is deleted together with a deal](#what-is-deleted).

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **entityTypeId***
[`integer`](../../../data-types.md) | ID of the [CRM object type](../../data-types.md#object_type).

Possible values:

- `1` — lead
- `2` — deal
- `3` — contact
- `4` — company
- `7` — estimate

Invoices and SPA items cannot be added to the exceptions list ||
|| **id***
[`integer`](../../../data-types.md) | ID of the item.

The ID can be retrieved with the [crm.&lt;type&gt;.list](../items/crm-entity-list-rest-v3.md) method ||
|#

The method name is written with a capital E: `crm.blacklist.excludeEntity`. If called as `crm.blacklist.excludeentity`, the method returns the ["Method Not Found"](#method-not-found) error.

### What Is Added to the Exceptions List and What Is Deleted {#what-is-deleted}

All phone numbers and email addresses of the item that the user can see are added to the exceptions list. For a deal, an estimate, and a repeat lead, these are the phone numbers and email addresses of their primary contact and company. A repeat lead is a lead linked to a contact or company that already exists in CRM. New entries have an empty comment. Values that are already in the exceptions list are not duplicated.

What happens to the item:

- **Contact, company, estimate** remain in CRM
- **Lead** is deleted
- **Deal** is deleted together with some of the linked items:
  - the deal's contact — if it has no other deals and no other companies
  - the deal's company — if it has no other deals and no other contacts

The method deletes the deal's contact and company only if the user has permission to delete them.

Deleted items go to the [CRM Recycle Bin](../recyclebin/index.md) if it is enabled.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.blacklist.excludeEntity`

{% endnote %}

The examples add the phone numbers and email addresses of the deal with ID `4521` to the exceptions list. The deal is deleted, and its contact and company may be deleted together with it.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":2,"id":4521}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.blacklist.excludeEntity
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":2,"id":4521,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.blacklist.excludeEntity
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ExcludeEntityResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<ExcludeEntityResult>({
        method: 'crm.blacklist.excludeEntity',
        params: {
          entityTypeId: 2,
          id: 4521,
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Excluded:', result.result)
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
      async function excludeEntity() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.blacklist.excludeEntity',
            params: {
              entityTypeId: 2,
              id: 4521,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Excluded:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', excludeEntity)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.blacklist.excludeEntity"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "entityTypeId": 2,
                "id": 4521,
            },
            prefer_version=3,
        )
        result = response["result"]
        print("Excluded:", result["result"])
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

    The SDK does not support this method yet: it converts the method name to lowercase, `crm.blacklist.excludeentity`, and Bitrix24 returns the ["Method Not Found"](#method-not-found) error. Use a direct HTTP request, for example via cURL.

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.blacklist.excludeEntity',
                [
                    'entityTypeId' => 2,
                    'id' => 4521,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'crm.blacklist.excludeEntity',
        {
            entityTypeId: 2,
            id: 4521,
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
        'crm.blacklist.excludeEntity',
        [
            'entityTypeId' => 2,
            'id' => 4521,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.blacklist.excludeEntity", b24.Params{
    	"entityTypeId": 2,
    	"id": 4521,
    })
    if err != nil {
    	return fmt.Errorf("crm.blacklist.excludeEntity: %w", err)
    }

    var out struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("Excluded:", out.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"entityTypeId": 2, "id": 4521});
    let result: Value = client.call_json("crm.blacklist.excludeEntity", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1797507346.017346,
        "finish": 1797507346.675325,
        "duration": 0.6579790115356445,
        "processing": 0.6330878734588623,
        "date_start": "2026-12-17T12:35:46+01:00",
        "date_finish": "2026-12-17T12:35:46+01:00",
        "operating_reset_at": 1797507900,
        "operating": 0.6327328681945801
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data ||
|| **result.result**
[`boolean`](../../../data-types.md) | `true` — the phone numbers and email addresses are added to the exceptions list. For a lead and a deal, the item is also deleted ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

To check which values were added to the exceptions list, use the [crm.blacklist.list](./crm-blacklist-list-rest-v3.md) method with a filter by `createdTime`.

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "The entity has no available phone or e-mail addresses to exclude.",
                "field": "id"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `entityTypeId` | Required field `entityTypeId` is missing | Pass `entityTypeId` ||
|| `id` | Required field `id` is missing | Pass the item `id` ||
|| `id` | This request requires data type `int` in field `id` | Pass `id` as a number, not as a string. If `entityTypeId` is passed as a string, the error is the same, with its name ||
|| `entityTypeId`, `id` | Field value must be 1 or greater | Pass positive values ||
|| `entityTypeId` | This entity type cannot be excluded. | Pass an object type from the list: `1`, `2`, `3`, `4`, or `7` ||
|| `id` | The entity has no available phone or e-mail addresses to exclude. | The item has no phone numbers or email addresses, or the user cannot see them. Add a phone number or email address to the item, or call the method on behalf of a user who can see them. The item is not deleted ||
|#

Before adding the phone numbers and email addresses of a lead, the method checks whether the lead can be deleted. If it cannot, the method returns an error for the `id` field with the reason in the message text. The lead remains in CRM, and its phone numbers and email addresses are not added to the exceptions list.

#### Item Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `4521` was not found | The item does not exist, or the user has no permission to view it. Check `id` with the [crm.&lt;type&gt;.list](../items/crm-entity-list-rest-v3.md) method ||
|#

#### Access Denied

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | The user has no "Edit" permission for exceptions or, for a lead and a deal, no permission to delete the item. Call the method on behalf of a user with these permissions ||
|#

#### Item Not Deleted {#delete-failed}

Error Code: `CRM_BLACKLIST_ENTITY_DELETE_FAILED`, HTTP status: **500**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | The phones and e-mails of the item may already be in the stop list, but deleting the item or its linked contact or company failed. | The phone numbers and email addresses may already have been added to the exceptions list, but the item, its contact, or its company could not be deleted. Check the exceptions list with the [crm.blacklist.list](./crm-blacklist-list-rest-v3.md) method and delete the item with the [crm.&lt;type&gt;.delete](../items/crm-entity-delete-rest-v3.md) method ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.blacklist.excludeentity` was not found | Write the method name with a capital E: `crm.blacklist.excludeEntity` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-blacklist-list-rest-v3.md)
- [{#T}](./crm-blacklist-add-rest-v3.md)
- [{#T}](../recyclebin/crm-recyclebin-restore-rest-v3.md)
- [{#T}](./crm-blacklist-field-list-rest-v3.md)
- [{#T}](./crm-blacklist-field-get-rest-v3.md)
