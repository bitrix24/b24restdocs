# Create an Invoice or Estimate from a Deal v 3.0 crm.deal.convert

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view the deal and to add invoices or estimates

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.deal.convert` method creates an invoice or estimate based on a deal and returns the ID and link of the created document.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Deal ID. Deal IDs can be retrieved with the [crm.deal.list](./crm-entity-list-rest-v3.md) method ||
|| **entityTypeIds***
[`integer[]`](../../../data-types.md) | Array with one ID of the document type to create.

Possible values:

- `[31]` — invoice
- `[7]` — estimate

The method creates one document per call. To create both an invoice and an estimate from a deal, call the method twice ||
|| **fields**
[`object`](../../../data-types.md) | Field values of the document being created. For more details, see the [fields Parameter](#fields) section ||
|| **userFieldsSync**
[`string`](../../../data-types.md) | What to do with the deal's custom fields that the document does not have.

Possible values:

- `create` — add the missing custom fields to documents of this type and transfer the deal values to them. The fields are added to all documents of this type. Only a CRM administrator can pass this value. For an invoice, the plan limits on the number of fields also apply
- `skip` — create the document without the missing fields

If the parameter is not passed and the document does not have all of the deal's custom fields, the method returns an [error](#userfields-not-synchronized) with the list of missing fields and does not create the document ||
|#

### fields Parameter {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **smartInvoice**
[`object`](../../../data-types.md) | Invoice fields. Pass them if `entityTypeIds` is `[31]`.

Any fields accepted by the `crm.smartinvoice.add` method are allowed. The list of fields is on the [Invoice Fields in REST 3.0](./fields-smart-invoice.md) page ||
|| **quote**
[`object`](../../../data-types.md) | Estimate fields. Pass them if `entityTypeIds` is `[7]`.

Any fields accepted by the `crm.quote.add` method are allowed. The list of fields is on the [Estimate Fields in REST 3.0](./fields-quote.md) page ||
|#

The method creates a document the same way as the invoice or estimate creation button in the deal card. The deal's title, amount, currency, company, contacts, and products are transferred to the document, and the document itself is linked to the deal. Values from `fields` override the values transferred from the deal.

Restrictions for `fields`:

- the currency `currencyId` must match the deal currency. The method does not accept a different currency
- do not pass the link to the deal, `relatedDealId` for an invoice and `dealId` for an estimate: the deal is set by the `id` parameter
- do not pass the client `companyId`, `contactsId`, or my company `myCompanyId`: they are transferred from the deal. The method returns a separate validation error for each such field
- the method does not accept read-only fields, for example, `id`
- if the application or webhook has access only to specific fields, the fields from `fields` are checked against this list

The method does not check whether the deal has other invoices or estimates: each call creates a new document. Deal products that are already in another invoice of this deal are not transferred to the new invoice. The same applies to products in estimates. If all products are already in other documents, the new document is created without products and with the amount `0`.

The method name is written in lowercase: `crm.deal.convert`. If the name is written as `crm.deal.Convert`, the method returns the ["Method Not Found"](#method-not-found) error.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.convert`

{% endnote %}

The examples create an invoice titled "Invoice for the supply agreement" from deal `9787`, without the custom fields that invoices do not have.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":9787,"entityTypeIds":[31],"userFieldsSync":"skip","fields":{"smartInvoice":{"title":"Invoice for the supply agreement"}}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.convert
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":9787,"entityTypeIds":[31],"userFieldsSync":"skip","fields":{"smartInvoice":{"title":"Invoice for the supply agreement"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.convert
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ConvertResult = {
      dealId: number
      entities: {
        entityTypeId: number
        id: number
        action: string
        url: string
      }[]
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<ConvertResult>(
        'crm.deal.convert',
        {
          id: 9787,
          entityTypeIds: [31],
          userFieldsSync: 'skip',
          fields: {
            smartInvoice: {
              title: 'Invoice for the supply agreement',
            },
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.entities.forEach((entity) => {
          console.info('Created:', entity.entityTypeId, entity.id, entity.url)
        })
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
      async function convertDeal() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.convert',
            {
              id: 9787,
              entityTypeIds: [31],
              userFieldsSync: 'skip',
              fields: {
                smartInvoice: {
                  title: 'Invoice for the supply agreement',
                },
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.entities.forEach((entity) => {
            console.info('Created:', entity.entityTypeId, entity.id, entity.url)
          })
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', convertDeal)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.convert"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 9787,
                "entityTypeIds": [31],
                "userFieldsSync": "skip",
                "fields": {
                    "smartInvoice": {
                        "title": "Invoice for the supply agreement",
                    },
                },
            },
            prefer_version=3,
        )
        for entity in response["result"]["entities"]:
            print(entity["entityTypeId"], entity["id"], entity["url"])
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
                'crm.deal.convert',
                [
                    'id' => 9787,
                    'entityTypeIds' => [31],
                    'userFieldsSync' => 'skip',
                    'fields' => [
                        'smartInvoice' => [
                            'title' => 'Invoice for the supply agreement',
                        ],
                    ],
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
        'crm.deal.convert',
        {
            id: 9787,
            entityTypeIds: [31],
            userFieldsSync: 'skip',
            fields: {
                smartInvoice: {
                    title: 'Invoice for the supply agreement',
                },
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.convert',
        [
            'id' => 9787,
            'entityTypeIds' => [31],
            'userFieldsSync' => 'skip',
            'fields' => [
                'smartInvoice' => [
                    'title' => 'Invoice for the supply agreement',
                ],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.deal.convert", b24.Params{
    	"id":             9787,
    	"entityTypeIds":  []int{31},
    	"userFieldsSync": "skip",
    	"fields": map[string]any{
    		"smartInvoice": map[string]any{
    			"title": "Invoice for the supply agreement",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.convert: %w", err)
    }

    var result struct {
    	DealID   int `json:"dealId"`
    	Entities []struct {
    		EntityTypeID int    `json:"entityTypeId"`
    		ID           int    `json:"id"`
    		Action       string `json:"action"`
    		URL          string `json:"url"`
    	} `json:"entities"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, entity := range result.Entities {
    	fmt.Println(entity.EntityTypeID, entity.ID, entity.URL)
    }
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "dealId": 9787,
        "entities": [
            {
                "entityTypeId": 31,
                "id": 165,
                "action": "created",
                "url": "https://example.bitrix24.com/crm/type/31/details/165/"
            }
        ]
    },
    "time": {
        "start": 1796210436,
        "finish": 1796210436.603966,
        "duration": 0.6039659976959229,
        "processing": 0,
        "date_start": "2026-12-02T12:20:36+01:00",
        "date_finish": "2026-12-02T12:20:36+01:00",
        "operating_reset_at": 1796211000,
        "operating": 0.3754749298095703
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data ||
|| **result.dealId**
[`integer`](../../../data-types.md) | ID of the deal from which the document was created ||
|| **result.entities**
[`object[]`](../../../data-types.md) | Array of created documents. For more details, see the [Document Object](#entity) section ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Document Object {#entity}

#|
|| **Name**
`type` | **Description** ||
|| **entityTypeId**
[`integer`](../../../data-types.md) | Document type ID:

- `31` — invoice
- `7` — estimate ||
|| **id**
[`integer`](../../../data-types.md) | Document ID. Invoice data is returned by the [crm.smartinvoice.get](./crm-entity-get-rest-v3.md) method, and estimate data by the [crm.quote.get](./crm-entity-get-rest-v3.md) method ||
|| **action**
[`string`](../../../data-types.md) | What the method did with the document. The method always returns `created` — the document was created ||
|| **url**
[`string`](../../../data-types.md) | URL of the document card in Bitrix24 ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Pass [31] for a smart invoice or [7] for an estimate in entityTypeIds",
                "field": "entityTypeIds"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Deal Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `99999999` was not found | Check the deal ID. There is no deal with this `id`, it has been deleted, or the user has no permission to view it ||
|#

#### Custom Fields Not Synchronized {#userfields-not-synchronized}

Error Code: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_USERFIELDSNOTSYNCHRONIZEDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | This document type is missing some custom fields from the deal. Set userFieldsSync to create to add them to the document type or to skip to leave them out | The document does not have some of the deal's custom fields. Pass `userFieldsSync`: `create` to add the fields to the document, or `skip` to create the document without them ||
|#

The method returns the list of missing fields in `error.details.fields`. Each field includes the document type `entityTypeId`, the field code `field`, the name `title`, and the text `message`:

```json
{
    "error": {
        "code": "BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_USERFIELDSNOTSYNCHRONIZEDEXCEPTION",
        "message": "This document type is missing some custom fields from the deal. Set userFieldsSync to create to add them to the document type or to skip to leave them out",
        "details": {
            "fields": [
                {
                    "entityTypeId": 31,
                    "field": "UF_CRM_1740471712",
                    "title": "Advance payment",
                    "message": "The field is missing or invalid"
                }
            ]
        }
    }
}
```

The document's custom fields can be retrieved with the [crm.&lt;type&gt;.field.custom.list](../fields/crm-entity-field-custom-list-rest-v3.md) method.

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the deal `id` ||
|| `id` | This request requires data type `int` in field `id` | Pass the ID as a number ||
|| `id` | Field value must be 1 or greater | Pass a positive ID ||
|| `entityTypeIds` | Pass a list with one document type ID in entityTypeIds | The parameter is not passed, the array is empty, or it contains more than one value. Pass an array with one value: `[31]` or `[7]` ||
|| `entityTypeIds` | Pass [31] for a smart invoice or [7] for an estimate in entityTypeIds | The method creates only an invoice or an estimate. Pass `[31]` or `[7]` as a number, not a string ||
|| `entityTypeIds` | This request requires data type `array` in field `entityTypeIds` | Pass the type ID in an array: `[31]`, not `31` ||
|| `userFieldsSync` | Set userFieldsSync to create to add the missing custom fields to the document type, or to skip to leave them out | Pass `create` or `skip` ||
|| `fields` | This request requires data type `array` in field `fields` | Pass `fields` as an object ||
|| `fields.quote` | Pass fields for the document type specified in entityTypeIds. Use fields.smartInvoice for a smart invoice or fields.quote for an estimate | The key in `fields` does not match the document type. Pass `fields.smartInvoice` for an invoice and `fields.quote` for an estimate ||
|| `fields.smartInvoice.currencyId` | Use the same currency as the deal or omit the currency field | Pass the deal currency or do not pass `currencyId`. The deal currency is returned by the [crm.deal.get](./crm-entity-get-rest-v3.md) method ||
|| `fields.smartInvoice.relatedDealId` | Pass the source deal ID in id. Remove the deal reference from fields | Remove the link to the deal from `fields`: the deal is set by the `id` parameter ||
|| `fields.smartInvoice.id` | Field `id` is read-only | Remove the read-only field from `fields` ||
|#

In `field`, the method specifies the path to the field with the error: `fields.quote.currencyId` for an estimate, `fields.smartInvoice.currencyId` for an invoice.

#### Unknown Field

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `unknownField` found in entity `EntityTypeSmartInvoiceDto` | A field that the document does not have was passed in `fields.smartInvoice` or `fields.quote`. Check the field name on the [Invoice Fields in REST 3.0](./fields-smart-invoice.md) or [Estimate Fields in REST 3.0](./fields-quote.md) page ||
|#

#### Conversion Refusals {#conversion-refusals}

The method returns these errors when the document cannot be created because of user permissions, Bitrix24 settings, or a failure during creation. All codes start with `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_`. Error details are returned in `error.details`: fields with errors in `fields`, created documents in `entities`, and the step at which the failure occurred in `failedStep`.

#|
|| **Code** | **HTTP status** | **Error description** | **How to Fix** ||
|| `..._DEALACCESSDENIEDEXCEPTION` | 403 | You don't have permission to view this deal | Call the method on behalf of a user with permission to view the deal ||
|| `..._TARGETCREATEACCESSDENIEDEXCEPTION` | 403 | You don't have permission to create a document from this deal | Call the method on behalf of a user with permission to add invoices or estimates ||
|| `..._USERFIELDSSYNCACCESSDENIEDEXCEPTION` | 403 | Only a CRM administrator can create the missing custom fields | Only a CRM administrator can pass the `create` value in `userFieldsSync`. Pass `skip` or call the method on behalf of an administrator ||
|| `..._SMARTINVOICESDISABLEDEXCEPTION` | 400 | Smart invoices are disabled in the CRM settings | Enable invoices in the CRM settings or create an estimate: `entityTypeIds` — `[7]` ||
|| `..._AUTOCREATIONDISABLEDEXCEPTION` | 400 | Automatic creation of documents from deals is disabled | Enable creating documents from a deal in the CRM settings ||
|| `..._TARGETNOTSUPPORTEDEXCEPTION` | 400 | You cannot create a document of the specified type from this deal | The deal is a recurring deal template, or an estimate has already been created from it. Create documents from a regular deal ||
|| `..._TARGETFIELDSINVALIDEXCEPTION` | 400 | Check the document fields in the error list. Pass the corrected values in fields.smartInvoice for a smart invoice or fields.quote for an estimate | Fix the fields from `error.details.fields` and repeat the call ||
|| `..._CONVERSIONINPROGRESSEXCEPTION` | 409 | This deal is already being converted to this document type. Try again later | Repeat the call later ||
|| `..._CONVERSIONPARTIALLYAPPLIEDEXCEPTION` | 400 | The document was created, but one step failed. Open the document and check its details | The document was created, its data is in `error.details.entities`. Do not repeat the call: it creates another document ||
|| `..._CONVERSIONOUTCOMEUNKNOWNEXCEPTION` | 500 | We couldn't verify whether the document was created. Check the deal documents. Don't resend the request because it could create a duplicate | Before repeating the call, find the deal documents with the [crm.smartinvoice.list](./crm-entity-list-rest-v3.md) method by the `relatedDealId` field or the [crm.quote.list](./crm-entity-list-rest-v3.md) method by the `dealId` field ||
|| `..._CONVERSIONFAILEDEXCEPTION` | 400 | Couldn't create a document from the deal | Check the deal and the request parameters and repeat the call ||
|#

Example response when there is no permission for the deal:

```json
{
    "error": {
        "code": "BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_DEALACCESSDENIEDEXCEPTION",
        "message": "You don't have permission to view this deal"
    }
}
```

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.deal.Convert` was not found | Write the method name in lowercase: `crm.deal.convert` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./fields-deal.md)
- [{#T}](./fields-smart-invoice.md)
- [{#T}](./fields-quote.md)
- [{#T}](./crm-quote-convert-rest-v3.md)
- [{#T}](../product-rows/crm-entity-product-row-list-rest-v3.md)
