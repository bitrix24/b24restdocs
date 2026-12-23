# Create Inventory Document v 3.0 catalog.document.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Create and edit" permission for the required document type

{% note info "" %}

The method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `catalog.document.add` method creates an inventory document and returns its fields.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | An object with the fields of the new inventory document. [Field description](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **docType***
[`string`](../../data-types.md) | Document type. The type cannot be changed after creation. Pass the value in uppercase: `a` causes an error.

Possible values:

- `A` — receipt of goods to a warehouse
- `S` — stock adjustment
- `M` — transfer of goods between warehouses
- `R` — return of goods
- `D` — write-off of goods

The list of types and their names is returned by the [catalog.document.type.list](./catalog-document-type-list.md) method ||
|| **currency***
[`string`](../../data-types.md) | Document currency code, for example `EUR`. The method does not check whether the currency exists in Bitrix24: a nonexistent code is saved without an error.

Currency codes can be retrieved with the [crm.currency.list](../../crm/currency/crm-currency-list.md) method ||
|| **responsibleId***
[`integer`](../../data-types.md) | Responsible user ID. The method does not check whether the user exists: a nonexistent ID is saved without an error.

The user identifier can be retrieved using the [user.get](../../user/user-get.md) method ||
|| **title**
[`string`](../../data-types.md) | Document name. If not passed, Bitrix24 generates a name from the type and the sequence number of the document of this type, for example "Shipping manifest #44". The number in the name does not match `id` ||
|| **docNumber**
[`string`](../../data-types.md) | Incoming document number ||
|| **dateDocument**
[`datetime`](../../data-types.md) | Document date in ISO 8601 format with time, for example `2026-10-22T10:00:00+02:00`. A date without time causes a validation error ||
|| **total**
[`double`](../../data-types.md) | Document total ||
|| **commentary**
[`string`](../../data-types.md) | Comment ||
|| **siteId**
[`string`](../../data-types.md) | Site ID. The method does not check the value.

Default: `s1` ||
|| **statusBy**
[`integer`](../../data-types.md) | Identifier of the user who last changed the status ||
|| **modifiedBy**
[`integer`](../../data-types.md) | Identifier of the user who last modified the document. The value is saved only if the method is called by an administrator. Otherwise, the current user is set ||
|| **contractorId**
[`integer`](../../data-types.md) | Identifier of the vendor from the catalog directory. If vendors are managed in CRM in Bitrix24, the field is not saved. To bind a CRM vendor to the document, use the [catalog.document.contractor.add](../documentcontractor/catalog-documentcontractor-add-rest-v3.md) method ||
|#

The `id`, `dateCreate`, `dateModify`, `createdBy`, `status`, and `dateStatus` fields are filled in automatically. If you pass them in `fields`, the method returns an error. A new document is always created unprocessed, you can process it with the [catalog.document.conduct](./catalog-document-conduct-rest-v3.md) method.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/catalog.document.add`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"docType":"A","currency":"EUR","responsibleId":1,"title":"Receipt from vendor","docNumber":"IN-0015","commentary":"Delivery under invoice 15"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/catalog.document.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"docType":"A","currency":"EUR","responsibleId":1,"title":"Receipt from vendor","docNumber":"IN-0015","commentary":"Delivery under invoice 15"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/catalog.document.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type DocumentAddResult = {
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
      const response = await $b24.actions.v3.call.make<DocumentAddResult>({
        method: 'catalog.document.add',
        params: {
          fields: {
            docType: 'A',
            currency: 'EUR',
            responsibleId: 1,
            title: 'Receipt from vendor',
            docNumber: 'IN-0015',
            commentary: 'Delivery under invoice 15',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Document created:', result.item.id)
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
      async function callDocumentAdd() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'catalog.document.add',
            params: {
              fields: {
                docType: 'A',
                currency: 'EUR',
                responsibleId: 1,
                title: 'Receipt from vendor',
                docNumber: 'IN-0015',
                commentary: 'Delivery under invoice 15',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Document created:', result.item.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callDocumentAdd)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "catalog.document.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "docType": "A",
                    "currency": "EUR",
                    "responsibleId": 1,
                    "title": "Receipt from vendor",
                    "docNumber": "IN-0015",
                    "commentary": "Delivery under invoice 15",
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
                'catalog.document.add',
                [
                    'fields' => [
                        'docType' => 'A',
                        'currency' => 'EUR',
                        'responsibleId' => 1,
                        'title' => 'Receipt from vendor',
                        'docNumber' => 'IN-0015',
                        'commentary' => 'Delivery under invoice 15',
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
        'catalog.document.add',
        {
            fields: {
                docType: 'A',
                currency: 'EUR',
                responsibleId: 1,
                title: 'Receipt from vendor',
                docNumber: 'IN-0015',
                commentary: 'Delivery under invoice 15',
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
        'catalog.document.add',
        [
            'fields' => [
                'docType' => 'A',
                'currency' => 'EUR',
                'responsibleId' => 1,
                'title' => 'Receipt from vendor',
                'docNumber' => 'IN-0015',
                'commentary' => 'Delivery under invoice 15',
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
    res, err := client.Core().Call(ctx, "catalog.document.add", b24.Params{
    	"fields": b24.Params{
    		"docType":       "A",
    		"currency":      "EUR",
    		"responsibleId": 1,
    		"title":         "Receipt from vendor",
    		"docNumber":     "IN-0015",
    		"commentary":    "Delivery under invoice 15",
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.document.add: %w", err)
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
        "fields": {
            "docType": "A",
            "currency": "EUR",
            "responsibleId": 1,
            "title": "Receipt from vendor",
            "docNumber": "IN-0015",
            "commentary": "Delivery under invoice 15"
        }
    });
    let result: Value = client.call_json("catalog.document.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 383,
            "docType": "A",
            "siteId": "s1",
            "responsibleId": 1,
            "dateModify": "2026-11-05T15:59:36+03:00",
            "dateCreate": "2026-11-05T15:59:36+03:00",
            "createdBy": 1269,
            "modifiedBy": 1269,
            "currency": "EUR",
            "status": false,
            "dateStatus": "2026-11-05T15:59:36+03:00",
            "dateDocument": null,
            "statusBy": null,
            "total": null,
            "commentary": "Delivery under invoice 15",
            "title": "Receipt from vendor",
            "docNumber": "IN-0015",
            "contractorId": null
        }
    },
    "time": {
        "start": 1793883576,
        "finish": 1793883577.199771,
        "duration": 1.1997709274291992,
        "processing": 1,
        "date_start": "2026-11-05T15:59:36+03:00",
        "date_finish": "2026-11-05T15:59:37+03:00",
        "operating_reset_at": 1793884140,
        "operating": 0.2661781311035156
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
[`object`](../../data-types.md) | Fields of the created document. [Field description](#item) ||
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
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION",
        "message": "Error validating object.",
        "validation": [
            {
                "message": "Required field \"responsibleId\" is empty.",
                "field": "responsibleId"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Object Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `docType` | Required field `docType` is empty | Pass `docType` in `fields` ||
|| `currency` | Required field `currency` is empty | Pass `currency` in `fields` ||
|| `responsibleId` | Required field `responsibleId` is empty | Pass `responsibleId` in `fields` ||
|| `id` | Field `id` is read-only | Remove the automatically filled fields from `fields`: `id`, `dateCreate`, `dateModify`, `createdBy`, `status`, `dateStatus`. The error text contains the name of the passed field ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `fields` | Required field `fields` is missing | Pass the `fields` object ||
|| `responsibleId` | This request requires data type `int` in field `responsibleId` | Pass an integer ||
|| `dateDocument` | This request requires data type `DateTime` in field `dateDocument` | Pass a date with time in ISO 8601 format, for example `2026-10-22T10:00:00+02:00` ||
|| `total` | This request requires data type `float` in field `total` | Pass the total as a number. The same error with type `int` is returned for `contractorId`, `statusBy`, `modifiedBy` ||
|| `status` | This request requires data type `bool` in field `status` | Remove `status` from `fields`: the status is changed by the [catalog.document.conduct](./catalog-document-conduct-rest-v3.md) and [catalog.document.cancel](./catalog-document-cancel-rest-v3.md) methods ||
|| `-` | DOC_TYPE isn't available | Pass one of the types `A`, `S`, `M`, `R`, `D` in uppercase in `docType` ||
|| `-` | Inventory Management is not available on your plan. | The method works only on plans with Inventory Management ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `DocumentDto` | Pass only the fields from the [Parameter fields](#fields) table in `fields`. Write field names in camelCase: `DOC_TYPE` also causes this error ||
|| `-` | Unknown field `0` found in entity `DocumentDto` | `fields` contains a string or an array instead of an object. Pass `fields` as an object ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | Make sure the user has the "Create and edit" permission for this document type ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-document-update-rest-v3.md)
- [{#T}](./catalog-document-list-rest-v3.md)
- [{#T}](./catalog-document-get.md)
- [{#T}](./catalog-document-delete-rest-v3.md)
- [{#T}](./catalog-document-delete-list-rest-v3.md)
- [{#T}](./catalog-document-field-list.md)
- [{#T}](./catalog-document-field-get.md)
- [{#T}](./document-element/catalog-document-element-add-rest-v3.md)
