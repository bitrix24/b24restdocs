# Update Inventory Document v 3.0 catalog.document.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Create and edit" permission for the required document type and one of the permissions: "View and select warehouses" or "View product catalog"

{% note info "" %}

The method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `catalog.document.update` method updates the fields of an inventory document and returns the document after the update.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Document identifier.

The identifier can be retrieved using the [catalog.document.list](./catalog-document-list-rest-v3.md) method or from the [catalog.document.add](./catalog-document-add-rest-v3.md) response ||
|| **fields***
[`object`](../../data-types.md) | Object with the inventory document fields to update. [Field description](#fields)

The method changes only the passed fields, the others keep their previous values. The method accepts an empty object `{}` without an error and updates only the modification date `dateModify` ||
|#

A processed document cannot be updated. First cancel processing with the [catalog.document.cancel](./catalog-document-cancel-rest-v3.md) method.

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **responsibleId**
[`integer`](../../data-types.md) | Responsible user ID. The method does not check whether the user exists: a nonexistent ID is saved without an error.

The user identifier can be retrieved using the [user.get](../../user/user-get.md) method ||
|| **currency**
[`string`](../../data-types.md) | Document currency code, for example `EUR`. The method does not check whether the currency exists in Bitrix24.

Currency codes can be retrieved with the [crm.currency.list](../../crm/currency/crm-currency-list.md) method ||
|| **title**
[`string`](../../data-types.md) | Document name. An empty string is saved as is: the name is not regenerated from the type and number ||
|| **docNumber**
[`string`](../../data-types.md) | Incoming document number ||
|| **dateDocument**
[`datetime`](../../data-types.md) | Document date in ISO 8601 format with time, for example `2026-10-22T10:00:00+02:00`. A date without time causes a validation error ||
|| **total**
[`double`](../../data-types.md) | Document total ||
|| **commentary**
[`string`](../../data-types.md) | Comment ||
|| **statusBy**
[`integer`](../../data-types.md) | Identifier of the user who last changed the status ||
|| **modifiedBy**
[`integer`](../../data-types.md) | Identifier of the user who last modified the document. The value is saved only if the method is called by an administrator. Otherwise, the current user is set ||
|| **contractorId**
[`integer`](../../data-types.md) | Identifier of the vendor from the catalog directory. If vendors are managed in CRM in Bitrix24, the field is not saved. To bind a CRM vendor to the document, use the [catalog.document.contractor.add](../documentcontractor/catalog-documentcontractor-add-rest-v3.md) method ||
|| **siteId**
[`string`](../../data-types.md) | Site ID. The method does not check the value ||
|#

The `docType` document type cannot be changed: the method does not save the value from `fields` and does not return an error. The `id`, `dateCreate`, `dateModify`, `createdBy`, `status`, and `dateStatus` fields are filled in automatically. If you pass them in `fields`, the method returns an error.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/catalog.document.update`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":343,"fields":{"title":"Receipt from vendor Alpha GmbH","dateDocument":"2026-10-22T10:00:00+02:00","total":15000}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/catalog.document.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":343,"fields":{"title":"Receipt from vendor Alpha GmbH","dateDocument":"2026-10-22T10:00:00+02:00","total":15000},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/catalog.document.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type DocumentUpdateResult = {
      item: {
        id: number
        docType: string
        siteId: string
        responsibleId: number
        dateModify: ISODate
        dateCreate: ISODate
        createdBy: number
        modifiedBy: number
        currency: string
        status: boolean
        dateStatus: ISODate
        dateDocument: ISODate | null
        statusBy: number | null
        total: number | null
        commentary: string | null
        title: string
        docNumber: string | null
        contractorId: number | null
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<DocumentUpdateResult>({
        method: 'catalog.document.update',
        params: {
          id: 343,
          fields: {
            title: 'Receipt from vendor Alpha GmbH',
            dateDocument: '2026-10-22T10:00:00+02:00',
            total: 15000,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Document updated:', result.item.id, result.item.title)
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
      async function callDocumentUpdate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'catalog.document.update',
            params: {
              id: 343,
              fields: {
                title: 'Receipt from vendor Alpha GmbH',
                dateDocument: '2026-10-22T10:00:00+02:00',
                total: 15000,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Document updated:', result.item.id, result.item.title)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callDocumentUpdate)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "catalog.document.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 343,
                "fields": {
                    "title": "Receipt from vendor Alpha GmbH",
                    "dateDocument": "2026-10-22T10:00:00+02:00",
                    "total": 15000,
                },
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
                'catalog.document.update',
                [
                    'id' => 343,
                    'fields' => [
                        'title' => 'Receipt from vendor Alpha GmbH',
                        'dateDocument' => '2026-10-22T10:00:00+02:00',
                        'total' => 15000,
                    ],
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
        'catalog.document.update',
        {
            id: 343,
            fields: {
                title: 'Receipt from vendor Alpha GmbH',
                dateDocument: '2026-10-22T10:00:00+02:00',
                total: 15000,
            },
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
        'catalog.document.update',
        [
            'id' => 343,
            'fields' => [
                'title' => 'Receipt from vendor Alpha GmbH',
                'dateDocument' => '2026-10-22T10:00:00+02:00',
                'total' => 15000,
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
    res, err := client.Core().Call(ctx, "catalog.document.update", b24.Params{
    	"id":     343,
    	"fields": b24.Params{
    		"title":        "Receipt from vendor Alpha GmbH",
    		"dateDocument": "2026-10-22T10:00:00+02:00",
    		"total":        15000,
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.document.update: %w", err)
    }

    // The method wraps the response in an object with the "item" key.
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("no item key in the response")
    }

    var item struct {
    	ID       int     `json:"id"`
    	DocType  string  `json:"docType"`
    	Title    string  `json:"title"`
    	Status   bool    `json:"status"`
    	Total    float64 `json:"total"`
    	Currency string  `json:"currency"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Title, item.Status)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 343,
        "fields": {
            "title": "Receipt from vendor Alpha GmbH",
            "dateDocument": "2026-10-22T10:00:00+02:00",
            "total": 15000
        }
    });
    let result: Value = client.call_json("catalog.document.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 343,
            "docType": "A",
            "siteId": "s1",
            "responsibleId": 1,
            "dateModify": "2026-10-22T13:34:08+02:00",
            "dateCreate": "2026-10-22T13:34:07+02:00",
            "createdBy": 1,
            "modifiedBy": 1,
            "currency": "EUR",
            "status": false,
            "dateStatus": "2026-10-22T13:34:07+02:00",
            "dateDocument": "2026-10-22T10:00:00+02:00",
            "statusBy": null,
            "total": 15000,
            "commentary": "Delivery under invoice 15",
            "title": "Receipt from vendor Alpha GmbH",
            "docNumber": "IN-0015",
            "contractorId": null
        }
    },
    "time": {
        "start": 1792665248,
        "finish": 1792665248.332424,
        "duration": 0.3324239253997803,
        "processing": 0,
        "date_start": "2026-10-22T13:34:08+02:00",
        "date_finish": "2026-10-22T13:34:08+02:00",
        "operating_reset_at": 1792665840,
        "operating": 0.10437798500061035
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | An object with the response data ||
|| **result.item**
[`object`](../../data-types.md) | Document fields after the update. [Field description](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Item Object {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Document identifier ||
|| **docType**
[`string`](../../data-types.md) | Document type: `A` — receipt, `S` — stock adjustment, `M` — transfer, `R` — return, `D` — write-off ||
|| **siteId**
[`string`](../../data-types.md) | Site identifier, for example `s1` ||
|| **responsibleId**
[`integer`](../../data-types.md) | Identifier of the responsible person ||
|| **dateModify**
[`datetime`](../../data-types.md) | Date and time of the last change ||
|| **dateCreate**
[`datetime`](../../data-types.md) | Date and time of creation ||
|| **createdBy**
[`integer`](../../data-types.md) | Identifier of the user who created the document ||
|| **modifiedBy**
[`integer`](../../data-types.md) | Identifier of the user who last modified the document ||
|| **currency**
[`string`](../../data-types.md) | Document currency code, for example `EUR` ||
|| **status**
[`boolean`](../../data-types.md) | Processing status: `true` — the document is processed, `false` — not processed ||
|| **dateStatus**
[`datetime`](../../data-types.md) | Date and time of the last status change ||
|| **dateDocument**
[`datetime`](../../data-types.md) or `null` | Document date. `null` if the date is not set ||
|| **statusBy**
[`integer`](../../data-types.md) or `null` | Identifier of the user who last changed the status. `null` if the status has not changed ||
|| **total**
[`double`](../../data-types.md) or `null` | Document total. `null` if the total is not set ||
|| **commentary**
[`string`](../../data-types.md) or `null` | Comment. `null` if the comment is not set ||
|| **title**
[`string`](../../data-types.md) | Document title ||
|| **docNumber**
[`string`](../../data-types.md) or `null` | Incoming document number. `null` if the number is not set ||
|| **contractorId**
[`integer`](../../data-types.md) or `null` | Vendor ID from the catalog directory. `null` if the vendor is not specified or vendors are managed in CRM ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 999999 was not found."
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | At least one of the required fields must be not empty: id, filter. | Pass the document `id`. The error is also returned when `id` is `0`. A second message comes with this one: "Only one of the following values must be provided: id, filter" ||
|| `id` | Required field `id` is missing | `id` contains a non-numeric string, for example `"abc"`. Pass `id` as a number ||
|| `-` | Only one of the following values must be provided: id, filter | Both `id` and `filter` are passed. Remove `filter` ||
|| `fields` | Required field `fields` is missing | Pass the `fields` object ||
|| `dateDocument` | This request requires data type `DateTime` in field `dateDocument` | Pass a date with time in ISO 8601 format, for example `2026-10-22T10:00:00+02:00` ||
|| `total` | This request requires data type `float` in field `total` | Pass the total as a number. The same error with type `int` is returned for `responsibleId`, `contractorId`, `statusBy`, `modifiedBy` ||
|| `-` | Cannot modify processed item | Cancel processing with the [catalog.document.cancel](./catalog-document-cancel-rest-v3.md) method and repeat the update ||
|| `-` | Inventory Management is not available on your plan. | The method works only on plans with Inventory Management ||
|#

#### Object Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `dateCreate` | Field `dateCreate` is read-only | Remove the automatically filled fields from `fields`: `id`, `dateCreate`, `dateModify`, `createdBy`, `status`, `dateStatus`. The error text contains the name of the passed field ||
|#

#### Filter Format Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter` | Invalid filter `Unknown filter condition` | The method does not support `filter`. Pass the document `id` ||
|#

#### Object Not Found Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | Entity with ID `999999` was not found | There is no document with this ID. Check the ID with the [catalog.document.list](./catalog-document-list-rest-v3.md) method ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `DocumentDto` | Pass only the fields from the [Parameter fields](#fields) table in `fields`. Write field names in camelCase ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | Check that the user has the "Create and edit" permission for the document type and one of the permissions: "View and select warehouses" or "View product catalog". The error is also returned for a document with a warehouse the user has no access to. In this case, the document is not changed ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-document-add-rest-v3.md)
- [{#T}](./catalog-document-list-rest-v3.md)
- [{#T}](./catalog-document-get.md)
- [{#T}](./catalog-document-delete-rest-v3.md)
- [{#T}](./catalog-document-delete-list-rest-v3.md)
- [{#T}](./catalog-document-field-list.md)
- [{#T}](./catalog-document-field-get.md)
