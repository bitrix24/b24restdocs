# Convert a Lead v 3.0 crm.lead.convert

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view and edit the lead and to add deals, contacts, or companies

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.lead.convert` method converts a lead: creates a deal, contact, or company from it, or binds an existing contact and company. The method works the same way as conversion in the lead card and returns the created and bound items.

After conversion, the lead moves to the successful stage: `stageId` is `CONVERTED`, `stageSemanticId` is `S`. It cannot be converted again: the method returns the [Lead Already Converted](#already-converted) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Lead ID.

Lead IDs can be retrieved with the [crm.lead.list](./crm-entity-list-rest-v3.md) method ||
|| **entityTypeIds**
[`integer[]`](../../../data-types.md) | What to convert the lead to — an array of object type IDs.

Possible values:

- `2` — deal
- `3` — contact
- `4` — company

For example, `[2, 3]` creates a deal and a contact. If the parameter is not passed, the method converts the lead according to the scheme from the CRM conversion settings ||
|| **categoryId**
[`integer`](../../../data-types.md) | ID of the pipeline of the new deal. Pipeline IDs can be retrieved with the [crm.deal.category.list](../categories/crm-entity-category-list-rest-v3.md) method ||
|| **contactId**
[`integer`](../../../data-types.md) | ID of an existing contact to bind instead of creating a new one. Contact IDs can be retrieved with the [crm.contact.list](./crm-entity-list-rest-v3.md) method ||
|| **companyId**
[`integer`](../../../data-types.md) | ID of an existing company to bind instead of creating a new one. Company IDs can be retrieved with the [crm.company.list](./crm-entity-list-rest-v3.md) method ||
|| **fields**
[`object`](../../../data-types.md) | Field values of the new items. [Parameter description](#fields) ||
|| **userFieldsSync**
[`string`](../../../data-types.md) | What to do with the lead's custom fields that deals, contacts, or companies do not have.

Possible values:

- `create` — add the missing custom fields to the object type and transfer the lead values to them. The fields are added to all items of this type. Only a CRM administrator can pass this value
- `skip` — convert without the missing fields

If the parameter is not passed and the object type does not have all of the lead's custom fields, the method returns the [Custom Fields Not Synchronized](#userfields-not-synchronized) error and creates nothing ||
|#

### Parameter fields {#fields}

Pass the field values in the key of the corresponding object type: `deal`, `contact`, or `company`. They replace the values that the method transfers from the lead.

#|
|| **Name**
`type` | **Description** ||
|| **deal**
[`object`](../../../data-types.md) | Fields of the new deal, for example, `{"title": "Equipment supply"}`. Any fields accepted by the [crm.deal.add](./crm-entity-add-rest-v3.md) method are allowed. The list of fields is on the [Deal Fields in REST 3.0](./fields-deal.md) page ||
|| **contact**
[`object`](../../../data-types.md) | Fields of the new contact. The list of fields is on the [Contact Fields in REST 3.0](./fields-contact.md) page ||
|| **company**
[`object`](../../../data-types.md) | Fields of the new company. The list of fields is on the [Company Fields in REST 3.0](./fields-company.md) page ||
|#

Restrictions for `fields`:

- pass only simple fields and custom fields other than files. Related objects and lists, for example, observers `observers`, cause a validation error
- do not pass the client `contactId`, `contactsId`, `companyId`: the existing contact and company are set by the `contactId` and `companyId` parameters
- do not pass the deal pipeline `categoryId` in `fields.deal`: it is set by the `categoryId` parameter
- if the `contactId` parameter is passed, do not pass the `fields.contact` key, and if `companyId` is passed, do not pass the `fields.company` key

Required fields of the deal, contact, or company must be filled in after conversion. If a value is neither in the lead nor in `fields`, the method returns the [New Item Fields Not Filled In](#target-fields-invalid) error with the list of fields.

The method name is written in lowercase: `crm.lead.convert`. If the name is written as `crm.lead.Convert`, the method returns the [Method Not Found](#method-not-found) error.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.lead.convert`

{% endnote %}

The examples convert lead `1001627` into the "Equipment supply" deal in pipeline `0` and bind the existing contact `5057` to it.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1001627,"entityTypeIds":[2],"categoryId":0,"contactId":5057,"fields":{"deal":{"title":"Equipment supply"}}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.lead.convert
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1001627,"entityTypeIds":[2],"categoryId":0,"contactId":5057,"fields":{"deal":{"title":"Equipment supply"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.lead.convert
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type LeadConvertResult = {
      leadId: number
      entities: {
        entityTypeId: number
        id: number
        action: string
        url: string | null
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<LeadConvertResult>({
        method: 'crm.lead.convert',
        params: {
          id: 1001627,
          entityTypeIds: [2],
          categoryId: 0,
          contactId: 5057,
          fields: {
            deal: {
              title: 'Equipment supply',
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.entities.forEach(entity => console.info(entity.entityTypeId, entity.id, entity.action))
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
      async function convertLead() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.lead.convert',
            params: {
              id: 1001627,
              entityTypeIds: [2],
              categoryId: 0,
              contactId: 5057,
              fields: {
                deal: {
                  title: 'Equipment supply',
                },
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.entities.forEach(entity => console.info(entity.entityTypeId, entity.id, entity.action))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', convertLead)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.lead.convert"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 1001627,
                "entityTypeIds": [2],
                "categoryId": 0,
                "contactId": 5057,
                "fields": {
                    "deal": {
                        "title": "Equipment supply",
                    },
                },
            },
            prefer_version=3,
        )
        for entity in response["result"]["entities"]:
            print(entity["entityTypeId"], entity["id"], entity["action"])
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
                'crm.lead.convert',
                [
                    'id' => 1001627,
                    'entityTypeIds' => [2],
                    'categoryId' => 0,
                    'contactId' => 5057,
                    'fields' => [
                        'deal' => [
                            'title' => 'Equipment supply',
                        ],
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```js
    BX24.callMethod(
        'crm.lead.convert',
        {
            id: 1001627,
            entityTypeIds: [2],
            categoryId: 0,
            contactId: 5057,
            fields: {
                deal: {
                    title: 'Equipment supply',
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.lead.convert',
        [
            'id' => 1001627,
            'entityTypeIds' => [2],
            'categoryId' => 0,
            'contactId' => 5057,
            'fields' => [
                'deal' => [
                    'title' => 'Equipment supply',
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
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.lead.convert", b24.Params{
    	"id":            1001627,
    	"entityTypeIds": []int{2},
    	"categoryId":    0,
    	"contactId":     5057,
    	"fields": b24.Params{
    		"deal": b24.Params{
    			"title": "Equipment supply",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.lead.convert: %w", err)
    }

    var result struct {
    	LeadID   int `json:"leadId"`
    	Entities []struct {
    		EntityTypeID int     `json:"entityTypeId"`
    		ID           int     `json:"id"`
    		Action       string  `json:"action"`
    		URL          *string `json:"url"`
    	} `json:"entities"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    for _, e := range result.Entities {
    	fmt.Println(e.EntityTypeID, e.ID, e.Action)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 1001627,
        "entityTypeIds": [2],
        "categoryId": 0,
        "contactId": 5057,
        "fields": {"deal": {"title": "Equipment supply"}}
    });
    let result: Value = client.call_json("crm.lead.convert", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "leadId": 1001627,
        "entities": [
            {
                "entityTypeId": 3,
                "id": 5057,
                "action": "linked",
                "url": "https://example.bitrix24.com/crm/contact/details/5057/"
            },
            {
                "entityTypeId": 2,
                "id": 10229,
                "action": "created",
                "url": "https://example.bitrix24.com/crm/deal/details/10229/"
            }
        ]
    },
    "time": {
        "start": 1797332181.374299,
        "finish": 1797332182.138906,
        "duration": 0.7646069526672363,
        "processing": 0.7496898174285889,
        "date_start": "2026-12-15T13:56:21+03:00",
        "date_finish": "2026-12-15T13:56:22+03:00",
        "operating_reset_at": 1797332580,
        "operating": 4.412466287612915
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Response data object ||
|| **result.leadId**
[`integer`](../../../data-types.md) | ID of the converted lead ||
|| **result.entities**
[`object[]`](../../../data-types.md) | Created and bound items. For more details, see the [Item Object](#entity) section ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

#### Item Object {#entity}

#|
|| **Name**
`type` | **Description** ||
|| **entityTypeId**
[`integer`](../../../data-types.md) | Object type ID:

- `2` — deal
- `3` — contact
- `4` — company ||
|| **id**
[`integer`](../../../data-types.md) | Item ID. Item data is returned by the [crm.&lt;type&gt;.get](./crm-entity-get-rest-v3.md) method ||
|| **action**
[`string`](../../../data-types.md) | What the method did with the item:

- `created` — created it
- `linked` — bound an existing item ||
|| **url**
[`string`](../../../data-types.md) | URL of the item card in Bitrix24 ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_TARGETFIELDSINVALIDEXCEPTION",
        "message": "Could not convert the lead: deal, contact or company fields are empty or invalid.",
        "details": {
            "fields": [
                {
                    "entityTypeId": 3,
                    "field": "UF_CRM_LCC_REQ_0804",
                    "title": "Live check required string 2026-08-04",
                    "message": "The required field Live check required string 2026-08-04 is missing."
                }
            ]
        }
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Lead Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `999999999` was not found | Check the lead ID. There is no lead with this `id`, or it has been deleted ||
|#

#### New Item Fields Not Filled In {#target-fields-invalid}

Error Code: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_TARGETFIELDSINVALIDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Could not convert the lead: deal, contact or company fields are empty or invalid | Pass the values of the fields from `error.details.fields` in `fields.deal`, `fields.contact`, or `fields.company` and repeat the call ||
|#

In `error.details.fields`, the method lists the fields with errors: the object type `entityTypeId`, the field code `field`, the name `title`, and the error text `message`. Most often, these are required custom fields that the lead does not have.

#### Custom Fields Not Synchronized {#userfields-not-synchronized}

Error Code: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_USERFIELDSNOTSYNCHRONIZEDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Lead was not converted because some lead custom fields are missing from deals, contacts or companies. Set "userFieldsSync" to "create" to create those fields, or to "skip" to convert as is | Pass `userFieldsSync`: `create` to add the fields to the object type, `skip` to convert without them ||
|#

The method returns the list of missing fields in `error.details.fields`:

```json
{
    "error": {
        "code": "BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_USERFIELDSNOTSYNCHRONIZEDEXCEPTION",
        "message": "Lead was not converted because some lead custom fields are missing from deals, contacts or companies. Set \"userFieldsSync\" to \"create\" to create those fields, or to \"skip\" to convert as is.",
        "details": {
            "fields": [
                {
                    "entityTypeId": 4,
                    "field": "UF_CRM_1708410155",
                    "title": "Number1",
                    "message": "Field was not found in companies."
                }
            ]
        }
    }
}
```

#### Lead Already Converted {#already-converted}

Error Code: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_LEADALREADYCONVERTEDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | This lead has already been converted | Do not repeat the call. The method returns the items created from the lead in `error.details.entities` in the same format as the [item object](#entity) ||
|#

#### Contact or Company Not Found

Error Code: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_LINKEDENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Contact or company to associate was not found, or you do not have permission to modify it | Check `contactId` and `companyId`. The item does not exist, or the user does not have permission to edit it ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the lead `id` ||
|| `entityTypeIds` | A lead can only be converted to a deal (2), a contact (3) or a company (4) | Pass the numbers `2`, `3`, or `4` in the array, not strings ||
|| `entityTypeIds` | Specify the destination entity for conversion: deal (2), contact (3) or company (4) | Pass a non-empty array or do not pass the parameter ||
|| `entityTypeIds` | This request requires data type `array` in field `entityTypeIds` | Pass the type IDs in an array: `[2]`, not `2` ||
|| `categoryId` | Pipeline ID cannot be negative | Pass a deal pipeline ID starting from `0` ||
|| `contactId` | Contact ID must be a positive integer | Pass the ID of an existing contact ||
|| `companyId` | Company ID must be a positive integer | Pass the ID of an existing company ||
|| `userFieldsSync` | Specify "create" to create the missing custom fields, or "skip" to convert as is | Pass `create` or `skip` ||
|| `fields.quote` | Field values can only be specified for deals (deal), contacts (contact) and companies (company) | Pass the fields in the `deal`, `contact`, or `company` keys ||
|| `fields.deal` | Pass field values as an object with field codes as keys | Pass the fields as an object, for example, `{"title": "Equipment supply"}` ||
|| `fields.deal.categoryId` | Pass the deal pipeline ID in the "categoryId" parameter, not in deal fields | Move the pipeline to the `categoryId` parameter ||
|| `fields.deal.contactsId` | Customer associations are created during conversion. Pass the IDs of the existing contact and company in the "contactId" and "companyId" parameters | Remove the field from `fields`, pass the contact in `contactId` and the company in `companyId` ||
|| `fields.deal.observers` | This field cannot be set during conversion. Only simple fields and custom fields other than file fields are accepted | Remove the field from `fields` and set it after conversion with the [crm.deal.update](./crm-entity-update-rest-v3.md) method ||
|| `fields.contact` | The contact already exists and is associated by "contactId". Contact field values are not accepted | Remove `fields.contact` or the `contactId` parameter ||
|#

In `field`, the method specifies the path to the field with the error, for example, `fields.deal.categoryId` or `fields.company`.

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `EntityTypeDealDto` | Remove the field that the object type does not have. Field names are on the [Deal Fields](./fields-deal.md), [Contact Fields](./fields-contact.md), and [Company Fields](./fields-company.md) pages ||
|#

#### Other Conversion Refusals {#conversion-refusals}

The method returns these errors when the lead cannot be converted because of user permissions, CRM settings, or a failure at one of the steps. All codes start with `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_`. Details are returned in `error.details`: fields with errors in `fields`, created items in `entities`.

Error texts are returned in the response language; the table shows the English version.

#|
|| **Code** | **HTTP Status** | **Error Description** | **How to Fix** ||
|| `..._LEADACCESSDENIEDEXCEPTION` | 403 | Insufficient permissions to view or edit the lead | Call the method on behalf of a user with permission to view and edit the lead ||
|| `..._LEADSTATUSACCESSDENIEDEXCEPTION` | 403 | Insufficient permissions to set the lead status to "Converted" | Call the method on behalf of a user with permission to move the lead to the `CONVERTED` stage ||
|| `..._TARGETCREATEACCESSDENIEDEXCEPTION` | 403 | Could not convert the lead due to insufficient permissions to create deals, contacts or companies | Call the method on behalf of a user with permission to add items of this type, in this pipeline and stage ||
|| `..._USERFIELDSSYNCACCESSDENIEDEXCEPTION` | 403 | Only a CRM administrator can create missing custom fields during conversion | Pass `skip` or call the method on behalf of a CRM administrator: only they can pass `create` ||
|| `..._LEADSDISABLEDEXCEPTION` | 400 | Could not convert lead because leads are disabled in the CRM settings. Only a CRM administrator can enable them | Enable leads with the [crm.lead.enable](../lead-mode/crm-lead-enable-rest-v3.md) method ||
|| `..._AUTOCREATIONDISABLEDEXCEPTION` | 400 | Could not convert lead because creating contacts, companies and deals without user input is disabled in the CRM settings | Enable automatic creation of items during conversion in the CRM settings ||
|| `..._LEADREQUIREDFIELDSEXCEPTION` | 400 | Could not convert lead because required fields are empty | Fill in the required lead fields with the [crm.lead.update](./crm-entity-update-rest-v3.md) method ||
|| `..._TARGETNOTSUPPORTEDEXCEPTION` | 400 | Could not convert the lead because it cannot be converted to the requested items, or no items are specified. A repeat lead can only be converted to a deal | Convert a repeat lead only to a deal: `entityTypeIds` — `[2]` ||
|| `..._LINKEDENTITYCONFLICTEXCEPTION` | 400 | Lead not converted because a contact, a company or a deal has already been created from this lead. Existing items cannot be replaced with or associated with the specified items | Do not pass `contactId` or `companyId`: another item has already been created from the lead ||
|| `..._CONVERSIONINPROGRESSEXCEPTION` | 409 | This lead is already being converted in another request. Try again later | Repeat the call later ||
|| `..._CONVERSIONPARTIALLYAPPLIEDEXCEPTION` | 400 | The lead was only partially converted because one of the steps failed. The created items were not deleted. Trying to convert again with these items as destination will not create duplicates | Check the items from `error.details.entities` and repeat the call, passing them in `contactId` and `companyId` ||
|| `..._CONVERSIONFAILEDEXCEPTION` | 400 | Could not convert lead. Nothing was created, and the lead was not modified | Check the lead and the request parameters and repeat the call ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.lead.Convert` was not found | Write the method name in lowercase: `crm.lead.convert` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./fields-lead.md)
- [{#T}](./fields-deal.md)
- [{#T}](./crm-deal-convert-rest-v3.md)
- [{#T}](./crm-quote-convert-rest-v3.md)
- [{#T}](../lead-mode/index.md)
