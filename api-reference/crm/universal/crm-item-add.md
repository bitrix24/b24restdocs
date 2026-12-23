# Create a New CRM Item crm.item.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
> 
> Who can execute the method: any user with "add" permissions for the CRM object item

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.&lt;type&gt;.add](../rest-v3/items/crm-entity-add-rest-v3.md). REST 3.0 has no equivalent for CRM documents and B2E documents yet, so use this method for them.

{% endnote %}

The `crm.item.add` method creates a CRM object item: a lead, deal, contact, company, estimate, invoice, document, or SPA item. The object type is set by the `entityTypeId` parameter.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type`          | **Description**                                                                                                                        ||
|| **entityTypeId***
[`integer`](../../data-types.md) | [System](../data-types.md#object_type) or [custom type](./user-defined-object-types/index.md) identifier of the item we want to create.

Supported system types: lead — `1`, deal — `2`, contact — `3`, company — `4`, estimate — `7`, invoice — `31`, CRM document — `36`, B2E document — `39`. For other types, such as the old invoice `5`, the method returns the `ENTITY_TYPE_NOT_SUPPORTED` error. All types are listed in the [CRM object type directory](../data-types.md#object_type). The SPA `entityTypeId` can be found using the [crm.type.list](./user-defined-object-types/crm-type-list.md) method ||
|| **fields***
[`object`](../../data-types.md)  | Format object.

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

where
- `field_n` — field name
- `value_n` — field value

Each CRM object type has its own set of fields: lead fields are not suitable for a contact or SPA.

Fields for each type are described [below](#parameter-fields), and the [crm.item.fields](./crm-item-fields.md) method returns the full list of fields for a specific type.

An unknown field in `fields` is ignored without an error
||
|| **useOriginalUfNames**
[`char`](../../data-types.md) | Parameter to control the format of custom field names in the request and response.   
Possible values:

- `Y` — original names of custom fields, e.g., `UF_CRM_2_1639669411830`
- `N` — custom field names in camelCase, e.g., `ufCrm2_1639669411830`

Default is `N` ||
|#

{% note info "" %}

When an item is created:

- access permissions are checked
- required fields, including stage-dependent ones, are checked for values
- field values are validated
- default values are assigned to empty fields
- automation rules run after saving

{% endnote %}

### Parameter fields

{% include [Note on required parameters](../../../_includes/required.md) %}

{% list tabs %}

- Lead

  CRM object identifier **entityTypeId:** `1`

  #|
  || **Name**
  `type` | **Description** ||
  || **title**
  [`string`](../../data-types.md) | Item name.

  By default, it is generated according to the template `{entityTypeName} #{id}`, where
  - `entityTypeName` — object type name
  - `id` — item identifier
  
  For example, for a lead with `id = 13` — 'Lead #13' 
  ||
  || **honorific**
  [`crm_status`](../data-types.md) | String identifier of the lead inquiry (for example `'HNR_DE_1' = 'Mr.'`).

  The list of available inquiries can be found using [`crm.status.list`](../status/crm-status-list.md) by applying the `{ ENTITY_ID: "HONOFIRIC" }` filter.

  Default — `null` ||
  || **name**
  [`string`](../../data-types.md) | First Name.

  Default — `null` ||
  || **secondName**
  [`string`](../../data-types.md) | Middle Name.

  Default — `null` ||
  || **lastName**
  [`string`](../../data-types.md) | Last Name.

  Default — `null` ||
  || **birthdate**
  [`date`](../../data-types.md) | Date of birth.

  Default — `null` ||
  || **companyTitle**
  [`string`](../../data-types.md) | Company name.

  Default — `null` ||
  || **sourceId**
  [`crm_status`](../data-types.md) | String identifier of the source.
  
  For example `'CALL' = 'Call'`.
  
  The list of available sources can be found using [`crm.status.list`](../status/crm-status-list.md) by applying the `{ ENTITY_ID: "SOURCE" }` filter.

  Defaults to the value of the first available source  ||
  || **sourceDescription**
  [`text`](../../data-types.md) | Additional information about the source.

  Default — `null` ||
  || **stageId**
  [`crm_status`](../data-types.md) | String identifier of the item stage.
  
  For example `'NEW' = 'Unprocessed'`.

  The list of available stages can be found using [`crm.status.list`](../status/crm-status-list.md) by applying the `{ ENTITY_ID: "STATUS" }` filter.

  Defaults to the value of the first available stage  ||
  || **statusDescription**
  [`text`](../../data-types.md) | Additional information about the stage.

  Default — `null` ||
  || **post**
  [`string`](../../data-types.md) | Job title.

  Default — `null` ||
  || **currencyId**
  [`crm_currency`](../data-types.md) | Item currency identifier.

  Defaults to the default currency value  ||
  || **isManualOpportunity**
  [`boolean`](../../data-types.md) | Amount calculation mode. Possible values:

  - `Y` — manual
  - `N` — automatic

  Default — `N` ||
  || **opportunity**
  [`double`](../../data-types.md) | Amount.

  Default — `null` ||
  || **opened**
  [`boolean`](../../data-types.md) | Whether the item is available to everyone. Possible values:

  - `Y` — yes
  - `N` — no

  Default — `Y`. The default value can be changed in the CRM settings  ||
  || **comments**
  [`text`](../../data-types.md) | Comment.

  Default — `null` ||
  || **assignedById**
  [`user`](../../data-types.md) | Identifier of the person responsible for the item.

  By default, this is the identifier of the user calling the method  ||
  || **companyId**
  [`crm_company`](../data-types.md) | Company identifier linked to the item.

  The list of companies can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 4`.

  Default — `null` ||
  || **contactId**
  [`crm_contact`](../data-types.md) | Contact identifier linked to the item.

  The list of contacts can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 3`.

  Default — `null` ||
  || **contactIds**
  [`crm_contact[]`](../data-types.md) | List of contact identifiers linked to the item.

  The list of contacts can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 3`.

  Default — `null` ||
  || **originatorId**
  [`string`](../../data-types.md) | External source.

  Default — `null` ||
  || **originId**
  [`string`](../../data-types.md) | Item identifier in the external source.

  Default — `null` ||
  || **webformId**
  [`integer`](../../data-types.md) | CRM Form identifier.

  Default — `null` ||
  || **observers**
  [`user[]`](../../data-types.md) | Array of user identifiers who will be Observers in the item.

  Default — `null` ||
  || **utmSource**
  [`string`](../../data-types.md) | Advertising system — an arbitrary string, for example `google`.

  Default — `null` ||
  || **utmMedium**
  [`string`](../../data-types.md) | Traffic type. Possible values:
  
  - CPC — ads
  - CPM — banners

  Default — `null` ||
  || **utmCampaign**
  [`string`](../../data-types.md) | Advertising campaign designation.

  Default — `null` ||
  || **utmContent**
  [`string`](../../data-types.md) | Campaign contents. For example, for contextual ads.

  Default — `null` ||
  || **utmTerm**
  [`string`](../../data-types.md) | Campaign search condition. For example, contextual advertising keywords.

  Default is `null` ||
  || **ufCrm...**
  [`crm_userfield`](../data-types.md) | Custom field. 
  
  Read the [{#T}](./user-defined-fields/index.md) section for information about custom fields.
  
  Values for multiple fields are passed as an array.
  
  To upload a file, you must pass an array as the custom field value, where the first item is the filename and the second is the file content encoded in [base64](../../files/how-to-upload-files.md)
  ||
  || **parentId...**
  [`crm_entity`](../data-types.md) | Parent field. An item of another CRM object type that is linked to this item.

  Each such field has a code `parentId + {parentEntityTypeId}`
  ||
  || **fm**
  [`crm_multifield[]`](../data-types.md#crm_multifield) | Multi-field array.

  You can read more about multi-fields in the [{#T}](../data-types.md#crm_multifield) section.

  Multi-field structure:

    - `typeId` — Multi-field type
    - `valueType` — Value type
    - `value` — Value

  Example:

    ```bash
    fm: [
      {
        "valueType": "WORK",
        "value": "+499999999",
        "typeId": "PHONE"
      },
      {
        "valueType": "WORK",
        "value": "bitrix@bitrix.com",
        "typeId": "EMAIL"
      }
    ]
    ```
  Default — `null`
  ||
  |#

- Deal

  CRM object identifier **entityTypeId:** `2`

  #|
  || **Name**
  `type` | **Description** ||
  || **title**
  [`string`](../../data-types.md) | Item name.

  By default, it is generated according to the template `{entityTypeName} #{id}`, where:
  - `entityTypeName` — object type name
  - `id` — item identifier
  For example, for a deal with `id = 13` => 'Deal #13' ||
  || **typeId**
  [`crm_status`](../data-types.md) | String identifier of the item type.

  For example, for a deal: `'SALE' = 'Sale'`

  You can find the list of available types using [`crm.status.list`](../status/crm-status-list.md) by applying the `{ ENTITY_ID: "DEAL_TYPE" }` filter.

  Default — the first available type ||
  || **categoryId**
  [`integer`](../../data-types.md) | Identifier of the deal [pipeline](./category/index.md).

  Default — `0` (general) ||
  || **stageId**
  [`crm_status`](../data-types.md) | String identifier of the item stage. 
  
  For example, `'NEW' = 'Unprocessed'`.

  You can find the list of available stages using [`crm.status.list`](../status/crm-status-list.md) by applying the following filter:
    - if the deal is in the general pipeline — `{ ENTITY_ID: "DEAL_STAGE" }`
    - if the deal is in another pipeline — `{ ENTITY_ID: "DEAL_STAGE_{categoryId}" }`, where `categoryId` is the identifier of the deal [pipeline](./category/index.md)

  Default — the first available stage relative to the pipeline ||
  || **isRecurring**
  [`boolean`](../../data-types.md) | Whether the deal is recurring. Possible values:

  - `Y` — yes
  - `N` — no

  Default — `N`||
  || **probability**
  [`integer`](../../data-types.md) | Probability %.

  Default — `null` ||
  || **currencyId**
  [`crm_currency`](../data-types.md) | Item currency identifier.

  Default — default currency ||
  || **isManualOpportunity**
  [`boolean`](../../data-types.md) | Amount calculation mode. Possible values:

  - `Y` — manual
  - `N` — automatic

  Default — `N` ||
  || **opportunity**
  [`double`](../../data-types.md) | Amount.

  Default — `null` ||
  || **taxValue**
  [`double`](../../data-types.md) | Tax amount.

  Default — `null` ||
  || **companyId**
  [`crm_company`](../data-types.md) | Company identifier linked to the item.

  The list of companies can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 4`.

  Default — `null` ||
  || **contactId**
  [`crm_contact`](../data-types.md) | Contact identifier linked to the item.

  The list of contacts can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 3`.

  Default — `null` ||
  || **contactIds**
  [`crm_contact[]`](../data-types.md) | List of contact identifiers linked to the item.

  The list of contacts can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 3`.

  Default — `null` ||
  || **quoteId**
  [`crm_quote`](../data-types.md) | Estimate identifier that will be linked to the deal ||
  || **begindate**
  [`date`](../../data-types.md) | Item start date.

  Default — Create date ||
  || **closedate**
  [`date`](../../data-types.md) | Item end date.

  Default — Create date item + 7 days ||
  || **opened**
  [`boolean`](../../data-types.md) | Whether the item is available to everyone. Possible values:

  - `Y` — yes
  - `N` — no

  Default — `Y`. The default value can be changed in CRM settings ||
  || **comments**
  [`text`](../../data-types.md) | Comment.

  Default — `null` ||
  || **assignedById**
  [`user`](../../data-types.md) | Identifier of the person responsible for the item.

  Default — the identifier of the user calling the method ||
  || **sourceId**
  [`crm_status`](../data-types.md) | String identifier of the source. 
  
  For example `'CALL' = 'Call'`.
  
  A list of available sources can be obtained using [`crm.status.list`](../status/crm-status-list.md) by applying the `{ ENTITY_ID: "SOURCE" }` filter.

  Default — First available source ||
  || **sourceDescription**
  [`text`](../../data-types.md) | Additional information about the source.

  Default — `null`||
  || **leadId**
  [`crm_lead`](../data-types.md) | Lead identifier, based on which the item is created.

  Default — `null`||
  || **additionalInfo**
  [`string`](../../data-types.md) | Additional information.

  Default — `null` ||
  || **originatorId**
  [`string`](../../data-types.md) | External source.

  Default — `null`||
  || **originId**
  [`string`](../../data-types.md) | Item identifier in the external source.

  Default — `null`||
  || **observers**
  [`user[]`](../../data-types.md) | Array of user identifiers who will be Observers in the item.

  Default — `null` ||
  || **locationId**
  [`location`](../data-types.md) | Location identifier. Service field.

  Default — `null` ||
  || **utmSource**
  [`string`](../../data-types.md) | Advertising system — an arbitrary string, for example `google`.

  Default — `null` ||
  || **utmMedium**
  [`string`](../../data-types.md) | Traffic type. Possible values:
  
  - CPC — ads
  - CPM — banners

  Default — `null` ||
  || **utmCampaign** [`string`](../../data-types.md) | Advertising campaign designation.

  Default — `null` ||
  || **utmContent**
  [`string`](../../data-types.md) | Campaign contents. For example, for contextual ads.

  Default — `null` ||
  || **utmTerm**
  [`string`](../../data-types.md) | Campaign search condition. For example, contextual advertising keywords.

  Default — `null` ||
  || **ufCrm...**
  [`crm_userfield`](../data-types.md) | Custom field. See section [{#T}](./user-defined-fields/index.md)

    - Values for multiple fields are passed as an array
    - To upload a file, you must pass an array as the custom field value, where the first item is the filename and the second is the file content encoded in [base64](../../files/how-to-upload-files.md)
  
  ||
  || **parentId...**
  [`crm_entity`](../data-types.md) | Parent field. An item of another CRM object type that is linked to this item.

  Each such field has a code `parentId + {parentEntityTypeId}` 
  ||
  |#

- Contact

  CRM object identifier **entityTypeId:** `3`

  #|
  || **Name**
  `type` | **Description** ||
  || **honorific**
  [`crm_status`](../data-types.md) | String identifier of the contact inquiry. 
  
  For example `'HNR_DE_1' = 'Mr.'`.

  A list of available inquiries can be obtained using [`crm.status.list`](../status/crm-status-list.md) by applying the `{ ENTITY_ID: "HONOFIRIC" }` filter.

  Default — `null` ||
  || **name**
  [`string`](../../data-types.md) | First Name.

  Default — `null` ||
  || **secondName**
  [`string`](../../data-types.md) | Middle Name.

  Default — `null` ||
  || **lastName**
  [`string`](../../data-types.md) | Last Name.

  Default — `null` ||
  || **photo**
  [`file`](../../data-types.md) | Photograph.

  Default — `null` ||
  || **birthdate**
  [`date`](../../data-types.md) | Date of birth.

  Default — `null` ||
  || **typeId**
  [`crm_status`](../data-types.md) | String identifier of the item type.
  
  For example, for a deal: `'SALE' = 'Sale'`.
  
  A list of available types can be obtained using [`crm.status.list`](../status/crm-status-list.md) by applying the `{ ENTITY_ID: "CONTACT_TYPE" }` filter.

  Default — first available type  ||
  || **sourceId**
  [`crm_status`](../data-types.md) | String identifier of the source.
  
  For example `'CALL' = 'Call'`.
  
  A list of available sources can be obtained using [`crm.status.list`](../status/crm-status-list.md) by applying the `{ ENTITY_ID: "SOURCE" }` filter.

  Default — first available source  ||
  || **sourceDescription**
  [`text`](../../data-types.md) | Additional information about the source.

  Default — `null` ||
  || **post**
  [`string`](../../data-types.md) | Job title.

  Default — `null` ||
  || **comments**
  [`text`](../../data-types.md) | Comment.

  Default — `null` ||
  || **opened**
  [`boolean`](../../data-types.md) | Whether the item is available to everyone. Possible values:

  - `Y` — yes
  - `N` — no

  Default — `Y`. The default value can be changed in the CRM settings  ||
  || **export**
  [`boolean`](../../data-types.md) | Whether the contact is included in the export.

  Default — `Y` ||
  || **assignedById**
  [`user`](../../data-types.md) | Identifier of the person responsible for the item.

  Default — the identifier of the user calling the method ||
  || **companyId**
  [`crm_company`](../data-types.md) | Company identifier linked to the item.

  A list of companies can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 4`.

  Default — `null` ||
  || **companyIds**
  [`crm_company`](../data-types.md)     | An array of company identifiers that will be linked to the item ||
  || **leadId**
  [`crm_lead`](../data-types.md) | Lead identifier on the basis of which the item is created.

  Default — `null` ||
  || **originatorId**
  [`string`](../../data-types.md) | External source.

  Default — `null` ||
  || **originId**
  [`string`](../../data-types.md) | Item identifier in the external source.

  Default — `null` ||
  || **originVersion**
  [`string`](../../data-types.md)          | Original version.

  Default — `null` ||
  || **observers**
  [`user[]`](../../data-types.md) | Array of user identifiers who will be Observers in the item.

  Default — `null` ||
  || **utmSource**
  [`string`](../../data-types.md) | Advertising system — an arbitrary string, for example `google`.

  Default — `null` ||
  || **utmMedium**
  [`string`](../../data-types.md) | Traffic type. Possible values:
  
  - CPC — ads
  - CPM — banners

  Default — `null` ||
  || **utmCampaign**
  [`string`](../../data-types.md) | Advertising campaign designation.

  Default — `null` ||
  || **utmContent**
  [`string`](../../data-types.md) | Campaign contents. For example, for contextual ads.

  Default — `null` ||
  || **utmTerm**
  [`string`](../../data-types.md) | Campaign search condition. For example, contextual advertising keywords.

  Default — `null` ||
  || **ufCrm...**
  [`crm_userfield`](../data-types.md) | Custom field. See section [{#T}](./user-defined-fields/index.md)

    - Values for multiple fields are passed as an array
    - To upload a file, you must pass an array as the custom field value, where the first item is the filename and the second is the file content encoded in [base64](../../files/how-to-upload-files.md)

  ||
  || **parentId...**
  [`crm_entity`](../data-types.md) | Parent field. An item of another CRM object type that is linked to this item.

  Each such field has a code `parentId + {parentEntityTypeId}`
  ||
  || **fm**
  [`crm_multifield[]`](../data-types.md#crm_multifield) | Multi-field array.

  You can read more about multi-fields in the [{#T}](../data-types.md#crm_multifield) section.

  Multi-field structure:

    - `typeId` — Multi-field type
    - `valueType` — Value type
    - `value` — Value

  Example:

    ```bash
    fm: [
      {
        "valueType": "WORK",
        "value": "+499999999",
        "typeId": "PHONE"
      },
      {
        "valueType": "WORK",
        "value": "bitrix@bitrix.com",
        "typeId": "EMAIL"
      }
    ]
    ```
  Default — `null`||
  |#

- Company

  CRM object identifier **entityTypeId:** `4`

  #|
  || **Name**
  `type` | **Description** ||
  || **title**
  [`string`](../../data-types.md) | Item name.

  By default, it is generated according to the template `{entityTypeName} #{id}`, where:
  
  - `entityTypeName` — object type name
  - `id` — item identifier
  
  For example, for a company with `id = 13` => 'Company #13' ||
  || **typeId**
  [`crm_status`](../data-types.md) | String identifier of the item type.
  
  For example, for a deal: `'SALE' = 'Sale'`.
  
  A list of available types can be found using [`crm.status.list`](../status/crm-status-list.md) by applying the `{ ENTITY_ID: "COMPANY_TYPE" }` filter.

  Default — the first available type ||
  || **logo**
  [`file`](../../data-types.md) | Logo.

  Default — `null` ||
  || **bankingDetails**
  [`string`](../../data-types.md) | Bank Company details.

  Default — `null` ||
  || **industry**
  [`crm_status`](../data-types.md) | String identifier of the industry type. 
  
  For example, `'IT' = 'Information Technology'`.
  
  A list of available industry types can be found using the [`crm.status.list`](../status/crm-status-list.md) method by applying the `{ ENTITY_ID: "INDUSTRY"}` filter.

  Default — the first available industry type ||
  || **employees**
  [`crm_status`](../data-types.md) | String identifier of the employee count type.
  
  The value is taken from the list of available ones, for example `'EMPLOYEES_1' = 'less than 50'`.

  A list of available employee count types can be found using the [`crm.status.list`](../status/crm-status-list.md) method by applying the `{ ENTITY_ID: "EMPLOYEES" }` filter.

  Default — the first available employee count type ||
  || **currencyId**
  [`crm_currency`](../data-types.md) | Item currency identifier.

  Default — default currency ||
  || **revenue**
  [`double`](../../data-types.md) | Annual turnover.

  Default — `0` ||
  || **opened**
  [`boolean`](../../data-types.md) | Whether the item is available to everyone. Possible values:

  - `Y` — yes
  - `N` — no

  Default — `Y`. The default value can be changed in the CRM settings ||
  || **comments**
  [`text`](../../data-types.md) | Comment.

  Default — `null` ||
  || **isMyCompany**
  [`boolean`](../../data-types.md) | Whether the company is my company.

  Default — `N` ||
  || **assignedById**
  [`user`](../../data-types.md) | Identifier of the person responsible for the item.

  Default — the identifier of the user calling the method ||
  || **contactIds**
  [`crm_contact[]`](../data-types.md) | List of contact identifiers linked to the item.

  A list of contacts can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 3`.

  Default — `null`||
  || **leadId**
  [`crm_lead`](../data-types.md) | Lead identifier, based on which the item is created.

  Default — `null`||
  || **originatorId**
  [`string`](../../data-types.md) | External source.

  Default — `null` ||
  || **originId**
  [`string`](../../data-types.md) | Item identifier in the external source.

  Default — `null` ||
  || **originVersion**
  [`string`](../../data-types.md) | Original version.

  Default — `null` ||
  || **observers**
  [`user[]`](../../data-types.md) | Array of user identifiers who will be Observers in the item.

  Default — `null` ||
  || **utmSource**
  [`string`](../../data-types.md) | Advertising system — an arbitrary string, for example `google`.

  Default — `null` ||
  || **utmMedium**
  [`string`](../../data-types.md) | Traffic type. Possible values:
  - CPC — ads
  - CPM — banners

  Default — `null` ||
  || **utmCampaign**
  [`string`](../../data-types.md) | Advertising campaign designation.

  Default — `null` ||
  || **utmContent**
  [`string`](../../data-types.md) | Campaign contents. For example, for contextual ads.

  Default — `null` ||
  || **utmTerm**
  [`string`](../../data-types.md) | Campaign search condition. For example, contextual advertising keywords.

  Default — `null` ||
  || **ufCrm...**
  [`crm_userfield`](../data-types.md) | Custom field. See section [{#T}](./user-defined-fields/index.md)

    - Values for multiple fields are passed as an array
    - To upload a file, you must pass an array as the custom field value, where the first item is the filename and the second is the file content encoded in [base64](../../files/how-to-upload-files.md)

  ||
  || **parentId...**
  [`crm_entity`](../data-types.md) | Parent field. An item of another CRM object type that is linked to this item.

  Each such field has a code `parentId + {parentEntityTypeId}`
  ||
  || **fm**
  [`crm_multifield[]`](../data-types.md#crm_multifield) | Multi-field array.

  For more details on multi-fields, see section [{#T}](../data-types.md#crm_multifield)

  Multi-field structure:

    - `typeId` — Multi-field type
    - `valueType` — Value type
    - `value` — Value

  Example:

    ```bash
    fm: [
      {
        "valueType": "WORK",
        "value": "+499999999",
        "typeId": "PHONE"
      },
      {
        "valueType": "WORK",
        "value": "bitrix@bitrix.com",
        "typeId": "EMAIL"
      }
    ]

    ```
  Default — `null`||
  |#

- Estimate

  CRM object identifier **entityTypeId:** `7`

  #|
  || **Name**
  `type` | **Description** ||
  || **title**
  [`string`](../../data-types.md) | Item name.

  By default, it is generated according to the template `{entityTypeName} #{id}`, where:
  - `entityTypeName` — object type name
  - `id` — item identifier
  
  For example, for an estimate with `id = 13` => 'Estimate #13' ||
  || **assignedById**
  [`user`](../../data-types.md) | Identifier of the person responsible for the item.

  Default — the identifier of the user calling the method ||
  || **opened**
  [`boolean`](../../data-types.md) | Whether the item is available to everyone. Possible values:

  - `Y` — yes
  - `N` — no

  Default — `Y`. The default value can be changed in the CRM settings ||
  || **content**
  [`text`](../../data-types.md) | Content.

  Default — `null` ||
  || **terms**
  [`text`](../../data-types.md) | Terms.

  Default — `null` ||
  || **comments**
  [`text`](../../data-types.md) | Comment.

  Default — `null` ||
  || **dealId**
  [`crm_deal`](../data-types.md)        | Identifier of the linked deal.

  Default — `null` ||
  || **leadId**
  [`crm_lead`](../data-types.md) | Lead identifier on the basis of which the item is created.

  Default — `null` ||
  || **storageTypeId**
  [`integer`](../../data-types.md) | Storage type identifier. Possible values:
  - `1` — file
  - `2` — WebDAV
  - `3` — Drive

  Default:
  1. If the `disk` module is installed -> Drive
  2. If the `webdav` module is installed -> WebDAV
  3. File 
  ||
  || **storageElementIds**
  [`integer`](../../data-types.md) | File array.

  Default — `null` ||
  || **webformId**
  [`integer`](../../data-types.md) | CRM Form identifier.

  Default — `null` ||
  || **companyId**
  [`crm_company`](../data-types.md) | Company identifier linked to the item.

  The list of companies can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 4`.

  Default — `null` ||
  || **contactId**
  [`crm_contact`](../data-types.md) | Contact identifier linked to the item.

  The list of contacts can be obtained using the [`crm.item.list`](crm-item-list.md) method via `entityTypeId = 3`

  Default — `null` ||
  || **contactIds**
  [`crm_contact[]`](../data-types.md) | List of contact identifiers linked to the item.

  The list of contacts can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 3`.

  Default — `null` ||
  || **locationId**
  [`location`](../data-types.md) | Location identifier. Service field.

  Default — `null` ||
  || **currencyId**
  [`crm_currency`](../data-types.md) | Item currency identifier.

  Default — default currency ||
  || **isManualOpportunity**
  [`boolean`](../../data-types.md) | Amount calculation mode.

  - `Y` — manual
  - `N` — automatic

  Default — `N` ||
  || **opportunity**
  [`double`](../../data-types.md) | Amount.

  Default — `null` ||
  || **taxValue**
  [`double`](../../data-types.md) | Tax amount.

  Default — `null` ||
  || **stageId**
  [`crm_status`](../data-types.md) | String identifier of the item stage. 
  
  For example, `'DRAFT' = 'New'`.

  The list of available stages can be found using [`crm.status.list`](../status/crm-status-list.md) by applying the `{ ENTITY_ID: "QUOTE_STATUS" }` filter.

  Default — the first available stage ||
  || **begindate**
  [`date`](../../data-types.md) | Item start date.

  Default — Item Create date ||
  || **closedate**
  [`date`](../../data-types.md) | Item end date.

  Default — Create date item + 7 days ||
  || **actualDate**
  [`date`](../../data-types.md) | Valid until.

  Default — Item Create date + 7 days ||
  || **mycompanyId**
  [`crm_company`](../data-types.md) | My company identifier.

  Default — identifier of the first available "my" company ||
  || **utmSource**
  [`string`](../../data-types.md) | Advertising system — an arbitrary string, for example `google`.

  Default — `null` ||
  || **utmMedium**
  [`string`](../../data-types.md) | Traffic type.
  
  - CPC — ads
  - CPM — banners

  Default — `null` ||
  || **utmCampaign**
  [`string`](../../data-types.md) | Advertising campaign designation.

  Default — `null` ||
  || **utmContent**
  [`string`](../../data-types.md) | Campaign contents. For example, for contextual ads.

  Default — `null` ||
  || **utmTerm**
  [`string`](../../data-types.md) | Campaign search condition. For example, contextual advertising keywords.

  Default — `null` ||
  || **ufCrm...**
  [`crm_userfield`](../data-types.md) | Custom field. See section [{#T}](./user-defined-fields/index.md).

  - Multiple field values are passed as an array
  - To upload a file, you must pass an array as the custom field value, where the first item is the filename and the second is the file content encoded in [base64](../../files/how-to-upload-files.md)

  ||
  || **parentId...**
  [`crm_entity`](../data-types.md) | Parent field. An item of another CRM object type that is linked to this item.

  Each such field has a code `parentId + {parentEntityTypeId}`
  ||
  |#

- Invoice

  CRM object identifier **entityTypeId:** `31`

  #|
  || **Name**
  `type` | **Description** ||
  || **title**
  [`string`](../../data-types.md) | Item name.

  By default, it is generated according to the template `{entityTypeName} #{id}`, where
  
  - `entityTypeName` — object type name
  - `id` — item identifier
  
  For example, for an invoice with `id = 13` => 'Invoice #13'
  ||
  || **xmlId**
  [`string`](../../data-types.md) | External code.

  Default — `null` ||
  || **assignedById**
  [`user`](../../data-types.md) | Identifier of the person responsible for the item.

  Default — the identifier of the user calling the method ||
  || **opened**
  [`boolean`](../../data-types.md) | Whether the item is available to everyone. Possible values:

  - `Y` — yes
  - `N` — no

  Default — `Y`. The default value can be changed in the CRM settings ||
  || **webformId**
  [`integer`](../../data-types.md) | CRM Form identifier.

  Default — `null` ||
  || **begindate**
  [`date`](../../data-types.md) | Item start date.

  Default — Item Create date ||
  || **closedate**
  [`date`](../../data-types.md) | Item end date.

  Default — Create date item + 7 days ||
  || **companyId**
  [`crm_company`](../data-types.md) | Company identifier linked to the item.

  The list of companies can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 4`.

  Default — `null` ||
  || **contactId**
  [`crm_contact`](../data-types.md) | Contact identifier linked to the item.

  The list of contacts can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 3`.

  Default — `null` ||
  || **contactIds**
  [`crm_contact[]`](../data-types.md) | List of contact identifiers linked to the item.

  The list of contacts can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 3`.

  Default — `null` ||
  || **observers**
  [`user[]`](../../data-types.md) | Array of user identifiers who will be Observers in the item.

  Default — `null` ||
  || **stageId**
  [`crm_status`](../data-types.md) | String identifier of the item stage. 
  
  For example, `'DT31_13:N' = 'New'`.

  You can find the list of available stages using [`crm.status.list`](../status/crm-status-list.md) by applying the filter: `{ ENTITY_ID: "SMART_INVOICE_STAGE_{categoryId}" }`, where
  `categoryId` — the identifier of the default invoice pipeline. It can be found using [`crm.category.list`](category/crm-category-list.md) by `entityTypeId = 31`.

  Default — the first available stage ||
  || **sourceId**
  [`crm_status`](../data-types.md) | String identifier of the source.
  
  For example, `'CALL' = 'Call'`.
  
  You can find the list of available sources using [`crm.status.list`](../status/crm-status-list.md) by applying the filter `{ ENTITY_ID: "SOURCE" }`.

  Default — the first available source ||
  || **sourceDescription**
  [`text`](../../data-types.md) | Additional information about the source.

  Default — `null` ||
  || **currencyId**
  [`crm_currency`](../data-types.md) | Item currency identifier.

  Default — default currency ||
  || **isManualOpportunity**
  [`boolean`](../../data-types.md) | Amount calculation mode. Possible values:

  - `Y` — manual
  - `N` — automatic

  Default — `N` ||
  || **opportunity**
  [`double`](../../data-types.md) | Amount.

  Default — `null` ||
  || **taxValue**
  [`double`](../../data-types.md) | Tax amount.

  Default — `null` ||
  || **mycompanyId**
  [`crm_company`](../data-types.md) | My company identifier.

  Default — identifier of the first available "my" company ||
  || **comments**
  [`text`](../../data-types.md) | Comment.

  Default — `null` ||
  || **locationId**
  [`location`](../data-types.md) | Location identifier. Service field.

  Default — `null` ||
  || **ufCrm...**
  [`crm_userfield`](../data-types.md) | Custom field. See section [{#T}](./user-defined-fields/index.md).

    - Multiple field values are passed as an array
    - To upload a file, you must pass an array as the custom field value, where the first item is the filename and the second is the file content encoded in [base64](../../files/how-to-upload-files.md)

  ||
  || **parentId...**
  [`crm_entity`](../data-types.md) | Parent field. An item of another CRM object type that is linked to this item.

  Each such field has a code `parentId + {parentEntityTypeId}`
  ||
  |#

- SPA

  CRM object identifier **entityTypeId:** can be retrieved via the [`crm.type.list`](user-defined-object-types/crm-type-list.md) method or created via the [`crm.type.add`](user-defined-object-types/crm-type-add.md) method

  #|
  || **Name**
  `type` | **Description** ||
  || **title**
  [`string`](../../data-types.md) | Item name.

  By default, it is generated according to the template `{entityTypeName} #{id}`, where
  - `entityTypeName` — SPA name
  - `id` — item identifier
  
  For example, for an SPA item "HR" with `id = 13` => 'HR #13'  ||
  || **xmlId**
  [`string`](../../data-types.md) | External code.

  Default — `null` ||
  || **assignedById**
  [`user`](../../data-types.md) | Identifier of the person responsible for the item.

  Default — the identifier of the user calling the method  ||
  || **opened**
  [`boolean`](../../data-types.md) | Whether the item is accessible to everyone.

  - `Y` — yes
  - `N` — no

  Default — `Y`. The default value can be changed in the CRM settings  ||
  || **webformId**
  [`integer`](../../data-types.md) | CRM Form identifier.

  Default — `null` ||
  || **begindate**
  [`date`](../../data-types.md) | Item start date.

  Only available if the `isBeginCloseDatesEnabled` setting is enabled for the corresponding SPA.

  Default — Item Create date  ||
  || **closedate**
  [`date`](../../data-types.md) | Item expiration date.

  Available only if the `isBeginCloseDatesEnabled` setting is enabled for the corresponding SPA.

  Default — Create date item + 7 days  ||
  || **companyId**
  [`crm_company`](../data-types.md) | Company identifier linked to the item.

  The company list can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 4`.

  Available only if the `isClientEnabled` setting is enabled for the corresponding SPA.

  Default — `null` ||
  || **contactId**
  [`crm_contact`](../data-types.md) | Contact identifier linked to the item.

  The contact list can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 3`.

  Available only if the `isClientEnabled` setting is enabled for the corresponding SPA.

  Default — `null` ||
  || **contactIds**
  [`crm_contact[]`](../data-types.md) | List of contact identifiers linked to the item.

  The contact list can be obtained using the [`crm.item.list`](crm-item-list.md) method by `entityTypeId = 3`.

  Available only if the `isClientEnabled` setting is enabled for the corresponding SPA.

  Default — `null` ||
  || **observers**
  [`user[]`](../../data-types.md) | Array of user identifiers who will be Observers in the item.

  Available only if the `isObserversEnabled` setting is enabled for the corresponding SPA.

  Default — `null` ||
  || **categoryId**
  [`crm_category`](../data-types.md) | SPA item pipeline identifier.

  The list of available pipelines can be found using [`crm.category.list`](category/crm-category-list.md) by applying the corresponding `entityTypeId` ||
  || **stageId**
  [`crm_status`](../data-types.md) | String identifier of the item stage. 
  
  For example `'DT1220_30:NEW' = 'Start'`.

  The list of available stages can be found using [`crm.status.list`](../status/crm-status-list.md) by applying the `{ ENTITY_ID: "DYNAMIC_{entityTypeId}_STAGE_{categoryId}" }` filter, where:
  - `entityTypeId` — SPA type identifier
  - `categoryId` — SPA item pipeline identifier

  [More details about pipelines](category/index.md).

  Available only if the `isStagesEnabled` setting is enabled for the corresponding SPA.

  Default — the first available stage relative to the pipeline  ||
  || **sourceId**
  [`crm_status`](../data-types.md) | String identifier of the source. (for example `'CALL' = 'Call'`).
  
  The list of available sources can be found using [`crm.status.list`](../status/crm-status-list.md) by applying the `{ ENTITY_ID: "SOURCE" }` filter.

  Available only if the `isSourceEnabled` setting is enabled for the corresponding SPA.

  Default — the first available source  ||
  || **sourceDescription**
  [`text`](../../data-types.md) | Additional information about the source.

  Available only if the `isSourceEnabled` setting is enabled for the corresponding SPA.

  Default — `null` ||
  || **currencyId**
  [`crm_currency`](../data-types.md) | Item currency identifier.

  Only available if the `isLinkWithProductsEnabled` setting is enabled for the corresponding SPA.

  Default — default currency  ||
  || **isManualOpportunity**
  [`boolean`](../../data-types.md) | Amount calculation mode. Possible values:

  - `Y` — manual
  - `N` — automatic

  Only available if the `isLinkWithProductsEnabled` setting is enabled for the corresponding SPA.

  Default — `N` ||
  || **opportunity**
  [`double`](../../data-types.md) | Amount.

  Only available if the `isLinkWithProductsEnabled` setting is enabled for the corresponding SPA.

  Default — `null` ||
  || **taxValue**
  [`double`](../../data-types.md) | Tax amount.

  Only available if the `isLinkWithProductsEnabled` setting is enabled for the corresponding SPA.

  Default — `null` ||
  || **mycompanyId**
  [`crm_company`](../data-types.md) | My company identifier.

  Only available if the `isMycompanyEnabled` setting is enabled for the corresponding SPA.

  Default — Identifier of the first available "my" company ||
  || **ufCrm...**
  [`crm_userfield`](../data-types.md) | Custom field. See section [{#T}](./user-defined-fields/index.md).

    - Multiple field values are passed as an array
    - To upload a file, you must pass an array as the custom field value, where the first item is the filename and the second is the file content encoded in [base64](../../files/how-to-upload-files.md)

  ||
  || **parentId...**
  [`crm_entity`](../data-types.md) | Parent field. An item of another CRM object type that is linked to this item.

  Each such field has a code `parentId + {parentEntityTypeId}`
  ||
  |#

  {% note info "SPA settings" %}

  SPA settings are managed by the [crm.type.*](./user-defined-object-types/index.md) methods

  {% endnote %}

{% endlist %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

1. Deal Creation Example

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"entityTypeId":2,"fields":{"title":"Warehouse equipment supply","typeId":"SERVICE","categoryId":9,"stageId":"C9:UC_KN8KFI","probability":50,"currencyId":"EUR","isManualOpportunity":"Y","opportunity":150000,"companyId":5,"contactId":4,"contactIds":[4,5],"quoteId":7,"begindate":"2026-12-01","closedate":"2026-12-25","opened":"N","comments":"The client requests delivery by December 20","assignedById":6,"sourceId":"WEB","sourceDescription":"Website request","leadId":102,"additionalInfo":"Payment after delivery","observers":[2,3],"utmSource":"google","utmMedium":"CPC","ufCrm_1721244707107":1111.1,"parentId1220":2}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.add
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"entityTypeId":2,"fields":{"title":"Warehouse equipment supply","typeId":"SERVICE","categoryId":9,"stageId":"C9:UC_KN8KFI","probability":50,"currencyId":"EUR","isManualOpportunity":"Y","opportunity":150000,"companyId":5,"contactId":4,"contactIds":[4,5],"quoteId":7,"begindate":"2026-12-01","closedate":"2026-12-25","opened":"N","comments":"The client requests delivery by December 20","assignedById":6,"sourceId":"WEB","sourceDescription":"Website request","leadId":102,"additionalInfo":"Payment after delivery","observers":[2,3],"utmSource":"google","utmMedium":"CPC","ufCrm_1721244707107":1111.1,"parentId1220":2},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.item.add
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        type CrmItem = {
          id: number
          title: string
        }

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type ItemAddResult = {
          item: CrmItem
        }


        try {
          const response = await $b24.actions.v2.call.make<ItemAddResult>({
            method: 'crm.item.add',
            params: {
              entityTypeId: 2,
              fields: {
                title: 'Warehouse equipment supply',
                typeId: 'SERVICE',
                categoryId: 9,
                stageId: 'C9:UC_KN8KFI',
                probability: 50,
                currencyId: 'EUR',
                isManualOpportunity: 'Y',
                opportunity: 150000,
                companyId: 5,
                contactId: 4,
                contactIds: [4, 5],
                quoteId: 7,
                begindate: '2026-12-01',
                closedate: '2026-12-25',
                opened: 'N',
                comments: 'The client requests delivery by December 20',
                assignedById: 6,
                sourceId: 'WEB',
                sourceDescription: 'Website request',
                leadId: 102,
                additionalInfo: 'Payment after delivery',
                observers: [2, 3],
                utmSource: 'google',
                utmMedium: 'CPC',
                ufCrm_1721244707107: 1111.1,
                parentId1220: 2,
              },
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info(`Created item #${result.item.id} (${result.item.title})`)
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
        ```

    - JS (UMD)

        ```html
        <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
        <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
        <script>
          async function addCrmItem() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()


              const response = await $b24.actions.v2.call.make({
                method: 'crm.item.add',
                params: {
                  entityTypeId: 2,
                  fields: {
                    title: 'Warehouse equipment supply',
                    typeId: 'SERVICE',
                    categoryId: 9,
                    stageId: 'C9:UC_KN8KFI',
                    probability: 50,
                    currencyId: 'EUR',
                    isManualOpportunity: 'Y',
                    opportunity: 150000,
                    companyId: 5,
                    contactId: 4,
                    contactIds: [4, 5],
                    quoteId: 7,
                    begindate: '2026-12-01',
                    closedate: '2026-12-25',
                    opened: 'N',
                    comments: 'The client requests delivery by December 20',
                    assignedById: 6,
                    sourceId: 'WEB',
                    sourceDescription: 'Website request',
                    leadId: 102,
                    additionalInfo: 'Payment after delivery',
                    observers: [2, 3],
                    utmSource: 'google',
                    utmMedium: 'CPC',
                    ufCrm_1721244707107: 1111.1,
                    parentId1220: 2,
                  },
                },
                requestId: B24Js.Text.getUuidRfc4122()
              })

              // The payload is available only on a successful response
              if (!response.isSuccess) {
                console.error(response.getErrorMessages().join('; '))
                return
              }

              const result = response.getData().result
              console.info(`Created item #${result.item.id} (${result.item.title})`)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', addCrmItem)
        </script>
        ```

    - Python

        ```python

        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.item.add(
                entity_type_id=2,
                fields={
                    "title": "Warehouse equipment supply",
                    "typeId": "SERVICE",
                    "categoryId": 9,
                    "stageId": "C9:UC_KN8KFI",
                    "probability": 50,
                    "currencyId": "EUR",
                    "isManualOpportunity": "Y",
                    "opportunity": 150000,
                    "companyId": 5,
                    "contactId": 4,
                    "contactIds": [4, 5],
                    "quoteId": 7,
                    "begindate": "2026-12-01",
                    "closedate": "2026-12-25",
                    "opened": "N",
                    "comments": "The client requests delivery by December 20",
                    "assignedById": 6,
                    "sourceId": "WEB",
                    "sourceDescription": "Website request",
                    "leadId": 102,
                    "additionalInfo": "Payment after delivery",
                    "observers": [2, 3],
                    "utmSource": "google",
                    "utmMedium": "CPC",
                    "ufCrm_1721244707107": 1111.1,
                    "parentId1220": 2,
                },
            ).response
            result = bitrix_response.result
            print(result)
        except BitrixAPIError as error:
            print(
                "Bitrix API error",
                f"error: {error.error}",
                f"error_description: {error.error_description}",
                sep="\n",
            )
        except BitrixSDKException as error:
            print(f"Bitrix SDK error: {error.message}")
        except Exception as error:
            print(f"Unexpected error: {error}")
        ```

    - PHP

        ```php
        try {
            $response = $b24Service
                ->core
                ->call(
                    'crm.item.add',
                    [
                        'entityTypeId' => 2,
                        'fields'       => [
                            'title'               => 'Warehouse equipment supply',
                            'typeId'              => 'SERVICE',
                            'categoryId'          => 9,
                            'stageId'             => 'C9:UC_KN8KFI',
                            'probability'         => 50,
                            'currencyId'          => 'EUR',
                            'isManualOpportunity' => 'Y',
                            'opportunity'         => 150000,
                            'companyId'           => 5,
                            'contactId'           => 4,
                            'contactIds'          => [4, 5],
                            'quoteId'             => 7,
                            'begindate'           => '2026-12-01',
                            'closedate'           => '2026-12-25',
                            'opened'              => 'N',
                            'comments'            => 'The client requests delivery by December 20',
                            'assignedById'        => 6,
                            'sourceId'            => 'WEB',
                            'sourceDescription'   => 'Website request',
                            'leadId'              => 102,
                            'additionalInfo'      => 'Payment after delivery',
                            'observers'           => [2, 3],
                            'utmSource'           => 'google',
                            'utmMedium'           => 'CPC',
                            'ufCrm_1721244707107' => 1111.1,
                            'parentId1220'        => 2,
                        ],
                    ]
                );

            $result = $response
                ->getResponseData()
                ->getResult();

            echo 'Created item ID: ' . $result['item']['id'];
        } catch (Throwable $e) {
            echo $e->getMessage();
        }
        ```

    - BX24.js

        ```js
        BX24.callMethod(
            'crm.item.add',
            {
                entityTypeId: 2,
                fields: {
                    title: 'Warehouse equipment supply',
                    typeId: 'SERVICE',
                    categoryId: 9,
                    stageId: 'C9:UC_KN8KFI',
                    probability: 50,
                    currencyId: 'EUR',
                    isManualOpportunity: 'Y',
                    opportunity: 150000,
                    companyId: 5,
                    contactId: 4,
                    contactIds: [4, 5],
                    quoteId: 7,
                    begindate: '2026-12-01',
                    closedate: '2026-12-25',
                    opened: 'N',
                    comments: 'The client requests delivery by December 20',
                    assignedById: 6,
                    sourceId: 'WEB',
                    sourceDescription: 'Website request',
                    leadId: 102,
                    additionalInfo: 'Payment after delivery',
                    observers: [2, 3],
                    utmSource: 'google',
                    utmMedium: 'CPC',
                    ufCrm_1721244707107: 1111.1,
                    parentId1220: 2,
                },
            },
            (result) => {
                if (result.error())
                {
                    console.error(result.error());

                    return;
                }

                console.info(result.data());
            },
        );
        ```

    - PHP CRest

        ```php
        require_once('crest.php');

        $result = CRest::call(
            'crm.item.add',
            [
                'entityTypeId' => 2,
                'fields' => [
                    'title' => 'Warehouse equipment supply',
                    'typeId' => 'SERVICE',
                    'categoryId' => 9,
                    'stageId' => 'C9:UC_KN8KFI',
                    'probability' => 50,
                    'currencyId' => 'EUR',
                    'isManualOpportunity' => 'Y',
                    'opportunity' => 150000,
                    'companyId' => 5,
                    'contactId' => 4,
                    'contactIds' => [4, 5],
                    'quoteId' => 7,
                    'begindate' => '2026-12-01',
                    'closedate' => '2026-12-25',
                    'opened' => 'N',
                    'comments' => 'The client requests delivery by December 20',
                    'assignedById' => 6,
                    'sourceId' => 'WEB',
                    'sourceDescription' => 'Website request',
                    'leadId' => 102,
                    'additionalInfo' => 'Payment after delivery',
                    'observers' => [2, 3],
                    'utmSource' => 'google',
                    'utmMedium' => 'CPC',
                    'ufCrm_1721244707107' => 1111.1,
                    'parentId1220' => 2,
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
        res, err := client.Core().Call(ctx, "crm.item.add", b24.Params{
        	"entityTypeId": 2,
        	"fields": b24.Params{
        		"title":               "Warehouse equipment supply",
        		"typeId":              "SERVICE",
        		"categoryId":          9,
        		"stageId":             "C9:UC_KN8KFI",
        		"probability":         50,
        		"currencyId":          "EUR",
        		"isManualOpportunity": "Y",
        		"opportunity":         150000,
        		"companyId":           5,
        		"contactId":           4,
        		"contactIds":          []int{4, 5},
        		"quoteId":             7,
        		"begindate":           "2026-12-01",
        		"closedate":           "2026-12-25",
        		"opened":              "N",
        		"comments":            "The client requests delivery by December 20",
        		"assignedById":        6,
        		"sourceId":            "WEB",
        		"sourceDescription":   "Website request",
        		"leadId":              102,
        		"additionalInfo":      "Payment after delivery",
        		"observers":           []int{2, 3},
        		"utmSource":           "google",
        		"utmMedium":           "CPC",
        		"ufCrm_1721244707107": 1111.1,
        		"parentId1220":        2,
        	},
        })
        if err != nil {
        	return fmt.Errorf("crm.item.add: %w", err)
        }

        // The response arrives as json.RawMessage — unmarshal it
        // into a struct matching the response shape shown below on this page.
        fmt.Printf("%s\n", res.Result)
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({
            "entityTypeId": 2,
            "fields": {
                "title": "Warehouse equipment supply",
                "typeId": "SERVICE",
                "categoryId": 9,
                "stageId": "C9:UC_KN8KFI",
                "probability": 50,
                "currencyId": "EUR",
                "isManualOpportunity": "Y",
                "opportunity": 150000,
                "companyId": 5,
                "contactId": 4,
                "contactIds": [4, 5],
                "quoteId": 7,
                "begindate": "2026-12-01",
                "closedate": "2026-12-25",
                "opened": "N",
                "comments": "The client requests delivery by December 20",
                "assignedById": 6,
                "sourceId": "WEB",
                "sourceDescription": "Website request",
                "leadId": 102,
                "additionalInfo": "Payment after delivery",
                "observers": [2, 3],
                "utmSource": "google",
                "utmMedium": "CPC",
                "ufCrm_1721244707107": 1111.1,
                "parentId1220": 2
            }
        });
        let result: Value = client.call_json("crm.item.add", &params).await?;
        ```

    {% endlist %}

2. Example of Creating an SPA Item with a Set of Custom Fields

    {% cut "Custom fields used in the example" %}

    ```json
    {
    "ufCrm44_1721812760630": {
        "type": "string",
        "isRequired": false,
        "isReadOnly": false,
        "isImmutable": false,
        "isMultiple": false,
        "isDynamic": true,
        "title": "Custom field (string)",
        "listLabel": "Custom field (string)",
        "formLabel": "Custom field (string)",
        "filterLabel": "Custom field (string)",
        "settings": {
        "SIZE": 20,
        "ROWS": 1,
        "REGEXP": "",
        "MIN_LENGTH": 0,
        "MAX_LENGTH": 0,
        "DEFAULT_VALUE": ""
        },
        "upperName": "UF_CRM_44_1721812760630"
    },
    "ufCrm44_1721812814433": {
        "type": "enumeration",
        "isRequired": false,
        "isReadOnly": false,
        "isImmutable": false,
        "isMultiple": false,
        "isDynamic": true,
        "items": [
        {
            "ID": "79",
            "VALUE": "List item #1"
        },
        {
            "ID": "80",
            "VALUE": "List item #2"
        },
        {
            "ID": "81",
            "VALUE": "List item #3"
        },
        {
            "ID": "82",
            "VALUE": "List item #4"
        }
        ],
        "title": "Custom field (list)",
        "listLabel": "Custom field (list)",
        "formLabel": "Custom field (list)",
        "filterLabel": "Custom field (list)",
        "settings": {
        "DISPLAY": "LIST",
        "LIST_HEIGHT": 1,
        "CAPTION_NO_VALUE": "",
        "SHOW_NO_VALUE": "Y"
        },
        "upperName": "UF_CRM_44_1721812814433"
    },
    "ufCrm44_1721812853419": {
        "type": "date",
        "isRequired": false,
        "isReadOnly": false,
        "isImmutable": false,
        "isMultiple": false,
        "isDynamic": true,
        "title": "Custom field (date)",
        "listLabel": "Custom field (date)",
        "formLabel": "Custom field (date)",
        "filterLabel": "Custom field (date)",
        "settings": {
        "DEFAULT_VALUE": {
            "TYPE": "NONE",
            "VALUE": ""
        }
        },
        "upperName": "UF_CRM_44_1721812853419"
    },
    "ufCrm44_1721812885588": {
        "type": "url",
        "isRequired": false,
        "isReadOnly": false,
        "isImmutable": false,
        "isMultiple": true,
        "isDynamic": true,
        "title": "Multiple custom field (link)",
        "listLabel": "Multiple custom field (link)",
        "formLabel": "Multiple custom field (link)",
        "filterLabel": "Multiple custom field (link)",
        "settings": {
        "POPUP": "Y",
        "SIZE": 20,
        "MIN_LENGTH": 0,
        "MAX_LENGTH": 0,
        "DEFAULT_VALUE": "",
        "ROWS": 1
        },
        "upperName": "UF_CRM_44_1721812885588"
    },
    "ufCrm44_1721812898903": {
        "type": "file",
        "isRequired": false,
        "isReadOnly": false,
        "isImmutable": false,
        "isMultiple": false,
        "isDynamic": true,
        "title": "Custom field (file)",
        "listLabel": "Custom field (file)",
        "formLabel": "Custom field (file)",
        "filterLabel": "Custom field (file)",
        "settings": {
        "SIZE": 20,
        "LIST_WIDTH": 0,
        "LIST_HEIGHT": 0,
        "MAX_SHOW_SIZE": 0,
        "MAX_ALLOWED_SIZE": 0,
        "EXTENSIONS": [],
        "TARGET_BLANK": "Y"
        },
        "upperName": "UF_CRM_44_1721812898903"
    },
    "ufCrm44_1721812915476": {
        "type": "money",
        "isRequired": false,
        "isReadOnly": false,
        "isImmutable": false,
        "isMultiple": false,
        "isDynamic": true,
        "title": "Custom field (money)",
        "listLabel": "Custom field (money)",
        "formLabel": "Custom field (money)",
        "filterLabel": "Custom field (money)",
        "settings": {
        "DEFAULT_VALUE": ""
        },
        "upperName": "UF_CRM_44_1721812915476"
    },
    "ufCrm44_1721812935209": {
        "type": "boolean",
        "isRequired": false,
        "isReadOnly": false,
        "isImmutable": false,
        "isMultiple": false,
        "isDynamic": true,
        "title": "Custom field (Yes/No)",
        "listLabel": "Custom field (Yes/No)",
        "formLabel": "Custom field (Yes/No)",
        "filterLabel": "Custom field (Yes/No)",
        "settings": {
        "DEFAULT_VALUE": 0,
        "DISPLAY": "CHECKBOX",
        "LABEL": [
            "",
            ""
        ],
        "LABEL_CHECKBOX": {
            "en": "Custom field (Yes/No)",
            "de": "Custom field (Yes/No)",
            "th": "Custom field (Yes/No)",
            "la": "Custom field (Yes/No)",
            "tc": "Custom field (Yes/No)",
            "sc": "Custom field (Yes/No)",
            "br": "Custom field (Yes/No)",
            "ar": "Custom field (Yes/No)",
            "fr": "Custom field (Yes/No)",
            "vn": "Custom field (Yes/No)",
            "pl": "Custom field (Yes/No)",
            "tr": "Custom field (Yes/No)",
            "ja": "Custom field (Yes/No)",
            "it": "Custom field (Yes/No)",
            "ms": "Custom field (Yes/No)",
            "id": "Custom field (Yes/No)"
        }
        },
        "upperName": "UF_CRM_44_1721812935209"
    },
    "ufCrm44_1721812948498": {
        "type": "double",
        "isRequired": false,
        "isReadOnly": false,
        "isImmutable": false,
        "isMultiple": false,
        "isDynamic": true,
        "title": "Custom field (number)",
        "listLabel": "Custom field (number)",
        "formLabel": "Custom field (number)",
        "filterLabel": "Custom field (number)",
        "settings": {
        "PRECISION": 2,
        "SIZE": 20,
        "MIN_VALUE": 0,
        "MAX_VALUE": 0,
        "DEFAULT_VALUE": null
        },
        "upperName": "UF_CRM_44_1721812948498"
    }
    }
    ```

    {% endcut %}

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{
            "entityTypeId": 1302,
            "fields": {
                "ufCrm44_1721812760630": "String for custom field of type String",
                "ufCrm44_1721812814433": 81,
                "ufCrm44_1721812853419": "'"$(date '+%Y-%m-%d')"'",
                "ufCrm44_1721812885588": [
                    "example.com",
                    "second-example.com"
                ],
                "ufCrm44_1721812898903": [
                    "green_pixel.png",
                    "iVBORw0KGgoAAAANSUhEUgAAAIAAAAAMCAYAAACqTLVoAAAALklEQVR42u3SAQEAAAQDsEsuOj3YMqwy6fBWCSCAAAIgAAIgAAIgAAIgAAJw3QLOrRH1U/gU4gAAAABJRU5ErkJggg=="
                ],
                "ufCrm44_1721812915476": "300|EUR",
                "ufCrm44_1721812935209": "Y",
                "ufCrm44_1721812948498": 9999.9
            }
        }' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.add
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{
            "entityTypeId": 1302,
            "fields": {
                "ufCrm44_1721812760630": "String for custom field of type String",
                "ufCrm44_1721812814433": 81,
                "ufCrm44_1721812853419": "'"$(date '+%Y-%m-%d')"'",
                "ufCrm44_1721812885588": [
                    "example.com",
                    "second-example.com"
                ],
                "ufCrm44_1721812898903": [
                    "green_pixel.png",
                    "iVBORw0KGgoAAAANSUhEUgAAAIAAAAAMCAYAAACqTLVoAAAALklEQVR42u3SAQEAAAQDsEsuOj3YMqwy6fBWCSCAAAIgAAIgAAIgAAIgAAJw3QLOrRH1U/gU4gAAAABJRU5ErkJggg=="
                ],
                "ufCrm44_1721812915476": "300|EUR",
                "ufCrm44_1721812935209": "Y",
                "ufCrm44_1721812948498": 9999.9
            },
            "auth": "**put_access_token_here**"
        }' \
        https://**put_your_bitrix24_address**/rest/crm.item.add
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        type CrmItem = {
          id: number
          title: string
        }

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type ItemAddResult = {
          item: CrmItem
        }

        const greenPixelInBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAIAAAAAMCAYAAACqTLVoAAAALklEQVR42u3SAQEAAAQDsEsuOj3YMqwy6fBWCSCAAAIgAAIgAAIgAAIgAAJw3QLOrRH1U/gU4gAAAABJRU5ErkJggg=='

        try {
          const response = await $b24.actions.v2.call.make<ItemAddResult>({
            method: 'crm.item.add',
            params: {
              entityTypeId: 1302,
              fields: {
                ufCrm44_1721812760630: 'String for custom field of type String',
                ufCrm44_1721812814433: 81,
                ufCrm44_1721812853419: new Date().toISOString().slice(0, 10),
                ufCrm44_1721812885588: [
                  'example.com',
                  'second-example.com',
                ],
                ufCrm44_1721812898903: [
                  'green_pixel.png',
                  greenPixelInBase64,
                ],
                ufCrm44_1721812915476: '300|EUR',
                ufCrm44_1721812935209: 'Y',
                ufCrm44_1721812948498: 9999.9,
              },
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info(`Created item #${result.item.id} (${result.item.title})`)
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
        ```

    - JS (UMD)

        ```html
        <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
        <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
        <script>
          async function addCrmItemWithCustomFields() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              const greenPixelInBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAIAAAAAMCAYAAACqTLVoAAAALklEQVR42u3SAQEAAAQDsEsuOj3YMqwy6fBWCSCAAAIgAAIgAAIgAAIgAAJw3QLOrRH1U/gU4gAAAABJRU5ErkJggg=='

              const response = await $b24.actions.v2.call.make({
                method: 'crm.item.add',
                params: {
                  entityTypeId: 1302,
                  fields: {
                    ufCrm44_1721812760630: 'String for custom field of type String',
                    ufCrm44_1721812814433: 81,
                    ufCrm44_1721812853419: new Date().toISOString().slice(0, 10),
                    ufCrm44_1721812885588: [
                      'example.com',
                      'second-example.com',
                    ],
                    ufCrm44_1721812898903: [
                      'green_pixel.png',
                      greenPixelInBase64,
                    ],
                    ufCrm44_1721812915476: '300|EUR',
                    ufCrm44_1721812935209: 'Y',
                    ufCrm44_1721812948498: 9999.9,
                  },
                },
                requestId: B24Js.Text.getUuidRfc4122()
              })

              // The payload is available only on a successful response
              if (!response.isSuccess) {
                console.error(response.getErrorMessages().join('; '))
                return
              }

              const result = response.getData().result
              console.info(`Created item #${result.item.id} (${result.item.title})`)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', addCrmItemWithCustomFields)
        </script>
        ```

    - Python

        ```python

        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.item.add(
                entity_type_id=1302,
                fields={
                    "ufCrm44_1721812760630": "String for a custom field of the String type",
                    "ufCrm44_1721812814433": 81,
                    "ufCrm44_1721812853419": "2024-08-21",
                    "ufCrm44_1721812885588": [
                        "example.com",
                        "second-example.com",
                    ],
                    "ufCrm44_1721812898903": [
                        "green_pixel.png",
                        "iVBORw0KGgoAAAANSUhEUgAAAIAAAAAMCAYAAACqTLVoAAAALklEQVR42u3SAQEAAAQDsEsuOj3YMqwy6fBWCSCAAAIgAAIgAAIgAAIgAAJw3QLOrRH1U/gU4gAAAABJRU5ErkJggg==",
                    ],
                    "ufCrm44_1721812915476": "300|EUR",
                    "ufCrm44_1721812935209": "Y",
                    "ufCrm44_1721812948498": 9999.9,
                },
            ).response
            result = bitrix_response.result
            print(result)
        except BitrixAPIError as error:
            print(
                "Bitrix API error",
                f"error: {error.error}",
                f"error_description: {error.error_description}",
                sep="\n",
            )
        except BitrixSDKException as error:
            print(f"Bitrix SDK error: {error.message}")
        except Exception as error:
            print(f"Unexpected error: {error}")
        ```

    - PHP

        ```php
        try {
            $response = $b24Service
                ->core
                ->call(
                    'crm.item.add',
                    [
                        'entityTypeId' => 1302,
                        'fields'       => [
                            'ufCrm44_1721812760630' => 'String for custom field of type String',
                            'ufCrm44_1721812814433' => 81,
                            'ufCrm44_1721812853419' => date('Y-m-d'),
                            'ufCrm44_1721812885588' => [
                                'example.com',
                                'second-example.com',
                            ],
                            'ufCrm44_1721812898903' => [
                                'green_pixel.png',
                                'iVBORw0KGgoAAAANSUhEUgAAAIAAAAAMCAYAAACqTLVoAAAALklEQVR42u3SAQEAAAQDsEsuOj3YMqwy6fBWCSCAAAIgAAIgAAIgAAIgAAJw3QLOrRH1U/gU4gAAAABJRU5ErkJggg==',
                            ],
                            'ufCrm44_1721812915476' => '300|EUR',
                            'ufCrm44_1721812935209' => 'Y',
                            'ufCrm44_1721812948498' => 9999.9,
                        ],
                    ]
                );

            $result = $response
                ->getResponseData()
                ->getResult();

            echo 'Created item ID: ' . $result['item']['id'];
        } catch (Throwable $e) {
            echo $e->getMessage();
        }
        ```

    - BX24.js

        ```js
        BX24.callMethod(
            'crm.item.add',
            {
                entityTypeId: 1302,
                fields: {
                    ufCrm44_1721812760630: 'String for custom field of type String',
                    ufCrm44_1721812814433: 81,
                    ufCrm44_1721812853419: new Date().toISOString().slice(0, 10),
                    ufCrm44_1721812885588: [
                        'example.com',
                        'second-example.com',
                    ],
                    ufCrm44_1721812898903: [
                        'green_pixel.png',
                        'iVBORw0KGgoAAAANSUhEUgAAAIAAAAAMCAYAAACqTLVoAAAALklEQVR42u3SAQEAAAQDsEsuOj3YMqwy6fBWCSCAAAIgAAIgAAIgAAIgAAJw3QLOrRH1U/gU4gAAAABJRU5ErkJggg==',
                    ],
                    ufCrm44_1721812915476: '300|EUR',
                    ufCrm44_1721812935209: 'Y',
                    ufCrm44_1721812948498: 9999.9,
                },
            },
            (result) => {
                if (result.error())
                {
                    console.error(result.error());

                    return;
                }

                console.info(result.data());
            },
        );
        ```

    - PHP CRest

        ```php
        require_once('crest.php');

        $result = CRest::call(
            'crm.item.add',
            [
                'entityTypeId' => 1302,
                'fields' => [
                    'ufCrm44_1721812760630' => "String for custom field of type String",
                    'ufCrm44_1721812814433' => 81,
                    'ufCrm44_1721812853419' => date('Y-m-d'),
                    'ufCrm44_1721812885588' => [
                        "example.com",
                        "second-example.com",
                    ],
                    'ufCrm44_1721812898903' => [
                        "green_pixel.png",
                        "iVBORw0KGgoAAAANSUhEUgAAAIAAAAAMCAYAAACqTLVoAAAALklEQVR42u3SAQEAAAQDsEsuOj3YMqwy6fBWCSCAAAIgAAIgAAIgAAIgAAJw3QLOrRH1U/gU4gAAAABJRU5ErkJggg==",
                    ],
                    'ufCrm44_1721812915476' => "300|EUR",
                    'ufCrm44_1721812935209' => "Y",
                    'ufCrm44_1721812948498' => 9999.9,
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
        res, err := client.Core().Call(ctx, "crm.item.add", b24.Params{
        	"entityTypeId": 1302,
        	"fields": b24.Params{
        		"ufCrm44_1721812760630": "String for custom field of type String",
        		"ufCrm44_1721812814433": 81,
        		"ufCrm44_1721812853419": time.Now().Format(time.RFC3339),
        		"ufCrm44_1721812885588": []string{"example.com", "second-example.com"},
        		"ufCrm44_1721812898903": []string{"green_pixel.png", "iVBORw0KGgoAAAANSUhEUgAAAIAAAAAMCAYAAACqTLVoAAAALklEQVR42u3SAQEAAAQDsEsuOj3YMqwy6fBWCSCAAAIgAAIgAAIgAAIgAAJw3QLOrRH1U/gU4gAAAABJRU5ErkJggg=="},
        		"ufCrm44_1721812915476": "300|EUR",
        		"ufCrm44_1721812935209": "Y",
        		"ufCrm44_1721812948498": 9999.9,
        	},
        })
        if err != nil {
        	return fmt.Errorf("crm.item.add: %w", err)
        }

        // The method wraps the response in an object with the "item" key.
        raw, ok := b24.Unwrap(res.Result, "item")
        if !ok {
        	return fmt.Errorf("no item key in the response")
        }

        var item struct {
        	ID           b24.ID `json:"id"`
        	CreatedTime  string `json:"createdTime"`
        	UpdatedTime  string `json:"updatedTime"`
        	CreatedBy    int    `json:"createdBy"`
        	UpdatedBy    int    `json:"updatedBy"`
        	AssignedByID b24.ID `json:"assignedById"`
        }
        if err := json.Unmarshal(raw, &item); err != nil {
        	return fmt.Errorf("parse response: %w", err)
        }
        fmt.Println(item.ID, item.CreatedTime)
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({
            "entityTypeId": 1302,
            "fields": {
                "ufCrm44_1721812760630": "String for custom field of type String",
                "ufCrm44_1721812814433": 81,
                "ufCrm44_1721812853419": "2030-03-01",
                "ufCrm44_1721812885588": ["example.com", "second-example.com"],
                "ufCrm44_1721812898903": [
                    "green_pixel.png",
                    "iVBORw0KGgoAAAANSUhEUgAAAIAAAAAMCAYAAACqTLVoAAAALklEQVR42u3SAQEAAAQDsEsuOj3YMqwy6fBWCSCAAAIgAAIgAAIgAAIgAAJw3QLOrRH1U/gU4gAAAABJRU5ErkJggg=="
                ],
                "ufCrm44_1721812915476": "300|EUR",
                "ufCrm44_1721812935209": "Y",
                "ufCrm44_1721812948498": 9999.9
            }
        });
        let result: Value = client.call_json("crm.item.add", &params).await?;
        ```

    {% endlist %}

3. Example of Creating an Invoice for a Deal

    The invoice is created with `entityTypeId = 31`. The `parentId2` field links it to the deal, and the `mycompanyId` field sets the seller details.

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"entityTypeId":31,"fields":{"title":"Invoice for equipment supply","parentId2":351,"mycompanyId":3,"isManualOpportunity":"Y","opportunity":15000,"currencyId":"EUR","begindate":"2026-12-03","closedate":"2026-12-17","comments":"Payment within 14 days"}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.add
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"entityTypeId":31,"fields":{"title":"Invoice for equipment supply","parentId2":351,"mycompanyId":3,"isManualOpportunity":"Y","opportunity":15000,"currencyId":"EUR","begindate":"2026-12-03","closedate":"2026-12-17","comments":"Payment within 14 days"},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.item.add
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        type CrmItem = {
          id: number
          title: string
          accountNumber: string
        }

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type ItemAddResult = {
          item: CrmItem
        }

        try {
          const response = await $b24.actions.v2.call.make<ItemAddResult>({
            method: 'crm.item.add',
            params: {
              entityTypeId: 31,
              fields: {
                title: 'Invoice for equipment supply',
                parentId2: 351,
                mycompanyId: 3,
                isManualOpportunity: 'Y',
                opportunity: 15000,
                currencyId: 'EUR',
                begindate: '2026-12-03',
                closedate: '2026-12-17',
                comments: 'Payment within 14 days',
              },
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info(`Created invoice #${result.item.id}, number ${result.item.accountNumber}`)
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
        ```

    - JS (UMD)

        ```html
        <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
        <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
        <script>
          async function addInvoice() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              const response = await $b24.actions.v2.call.make({
                method: 'crm.item.add',
                params: {
                  entityTypeId: 31,
                  fields: {
                    title: 'Invoice for equipment supply',
                    parentId2: 351,
                    mycompanyId: 3,
                    isManualOpportunity: 'Y',
                    opportunity: 15000,
                    currencyId: 'EUR',
                    begindate: '2026-12-03',
                    closedate: '2026-12-17',
                    comments: 'Payment within 14 days',
                  },
                },
                requestId: B24Js.Text.getUuidRfc4122()
              })

              // The payload is available only on a successful response
              if (!response.isSuccess) {
                console.error(response.getErrorMessages().join('; '))
                return
              }

              const result = response.getData().result
              console.info(`Created invoice #${result.item.id}, number ${result.item.accountNumber}`)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', addInvoice)
        </script>
        ```

    - Python

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.item.add(
                entity_type_id=31,
                fields={
                    "title": "Invoice for equipment supply",
                    "parentId2": 351,
                    "mycompanyId": 3,
                    "isManualOpportunity": "Y",
                    "opportunity": 15000,
                    "currencyId": "EUR",
                    "begindate": "2026-12-03",
                    "closedate": "2026-12-17",
                    "comments": "Payment within 14 days",
                },
            ).response
            result = bitrix_response.result
            print(result)
        except BitrixAPIError as error:
            print(
                "Bitrix API error",
                f"error: {error.error}",
                f"error_description: {error.error_description}",
                sep="\n",
            )
        except BitrixSDKException as error:
            print(f"Bitrix SDK error: {error.message}")
        except Exception as error:
            print(f"Unexpected error: {error}")
        ```

    - PHP

        ```php
        try {
            $response = $b24Service
                ->core
                ->call(
                    'crm.item.add',
                    [
                        'entityTypeId' => 31,
                        'fields'       => [
                            'title'               => 'Invoice for equipment supply',
                            'parentId2'           => 351,
                            'mycompanyId'         => 3,
                            'isManualOpportunity' => 'Y',
                            'opportunity'         => 15000,
                            'currencyId'          => 'EUR',
                            'begindate'           => '2026-12-03',
                            'closedate'           => '2026-12-17',
                            'comments'            => 'Payment within 14 days',
                        ],
                    ]
                );

            $result = $response
                ->getResponseData()
                ->getResult();

            echo 'Created invoice ID: ' . $result['item']['id'];
        } catch (Throwable $e) {
            echo $e->getMessage();
        }
        ```

    - BX24.js

        ```js
        BX24.callMethod(
            'crm.item.add',
            {
                entityTypeId: 31,
                fields: {
                    title: 'Invoice for equipment supply',
                    parentId2: 351,
                    mycompanyId: 3,
                    isManualOpportunity: 'Y',
                    opportunity: 15000,
                    currencyId: 'EUR',
                    begindate: '2026-12-03',
                    closedate: '2026-12-17',
                    comments: 'Payment within 14 days',
                },
            },
            (result) => {
                if (result.error())
                {
                    console.error(result.error());

                    return;
                }

                console.info(result.data());
            },
        );
        ```

    - PHP CRest

        ```php
        require_once('crest.php');

        $result = CRest::call(
            'crm.item.add',
            [
                'entityTypeId' => 31,
                'fields' => [
                    'title' => 'Invoice for equipment supply',
                    'parentId2' => 351,
                    'mycompanyId' => 3,
                    'isManualOpportunity' => 'Y',
                    'opportunity' => 15000,
                    'currencyId' => 'EUR',
                    'begindate' => '2026-12-03',
                    'closedate' => '2026-12-17',
                    'comments' => 'Payment within 14 days',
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
        res, err := client.Core().Call(ctx, "crm.item.add", b24.Params{
        	"entityTypeId": 31,
        	"fields": b24.Params{
        		"title":               "Invoice for equipment supply",
        		"parentId2":           351,
        		"mycompanyId":         3,
        		"isManualOpportunity": "Y",
        		"opportunity":         15000,
        		"currencyId":          "EUR",
        		"begindate":           "2026-12-03",
        		"closedate":           "2026-12-17",
        		"comments":            "Payment within 14 days",
        	},
        })
        if err != nil {
        	return fmt.Errorf("crm.item.add: %w", err)
        }

        // The method wraps the response in an object with the "item" key.
        raw, ok := b24.Unwrap(res.Result, "item")
        if !ok {
        	return fmt.Errorf("no item key in the response")
        }

        var item struct {
        	ID            b24.ID `json:"id"`
        	AccountNumber string `json:"accountNumber"`
        	StageID       string `json:"stageId"`
        	ParentID2     int    `json:"parentId2"`
        }
        if err := json.Unmarshal(raw, &item); err != nil {
        	return fmt.Errorf("parse response: %w", err)
        }
        fmt.Println(item.ID, item.AccountNumber, item.StageID)
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({
            "entityTypeId": 31,
            "fields": {
                "title": "Invoice for equipment supply",
                "parentId2": 351,
                "mycompanyId": 3,
                "isManualOpportunity": "Y",
                "opportunity": 15000,
                "currencyId": "EUR",
                "begindate": "2026-12-03",
                "closedate": "2026-12-17",
                "comments": "Payment within 14 days"
            }
        });
        let result: Value = client.call_json("crm.item.add", &params).await?;
        ```

    {% endlist %}

    {% cut "Example Response for Creating an Invoice" %}

    ```json
    {
        "result": {
            "item": {
                "id": 152,
                "xmlId": "",
                "title": "Invoice for equipment supply",
                "createdBy": 1,
                "updatedBy": 1,
                "movedBy": 1,
                "createdTime": "2026-12-03T13:12:15+01:00",
                "updatedTime": "2026-12-03T13:12:15+01:00",
                "movedTime": "2026-12-03T13:12:15+01:00",
                "categoryId": 5,
                "opened": "N",
                "stageId": "DT31_5:N",
                "previousStageId": "",
                "begindate": "2026-12-03T01:00:00+01:00",
                "closedate": "2026-12-17T01:00:00+01:00",
                "companyId": 0,
                "contactId": 0,
                "opportunity": 15000,
                "isManualOpportunity": "Y",
                "taxValue": 0,
                "currencyId": "EUR",
                "mycompanyId": 3,
                "sourceId": "CALL",
                "sourceDescription": "",
                "webformId": 0,
                "assignedById": 1,
                "comments": "Payment within 14 days",
                "accountNumber": "125",
                "locationId": "",
                "isRecurring": "N",
                "hasPhone": "N",
                "hasEmail": "N",
                "hasImol": "N",
                "lastName": null,
                "name": null,
                "secondName": null,
                "honorific": null,
                "birthdate": null,
                "birthdaySort": 1024,
                "lastActivityBy": 1,
                "lastActivityTime": "2026-12-03T13:12:15+01:00",
                "lastCommunicationTime": null,
                "lastCommunicationCallTime": null,
                "lastCommunicationEmailTime": null,
                "lastCommunicationImolTime": null,
                "lastCommunicationWebformTime": null,
                "parentId2": 351,
                "parentId7": null,
                "utmSource": null,
                "utmMedium": null,
                "utmCampaign": null,
                "utmContent": null,
                "utmTerm": null,
                "observers": [],
                "contactIds": [],
                "entityTypeId": 31
            }
        },
        "time": {
            "start": 1796299935,
            "finish": 1796299938.888545,
            "duration": 3.888545036315918,
            "processing": 3,
            "date_start": "2026-12-03T13:12:15+01:00",
            "date_finish": "2026-12-03T13:12:18+01:00",
            "operating_reset_at": 1796300460,
            "operating": 4.088863134384155
        }
    }
    ```

    Custom fields `ufCrm...` are removed from the example. The invoice number is returned in the `accountNumber` field. If `stageId` is not passed, the invoice gets the first stage of the default invoice pipeline.

    {% endcut %}

## Response Handling

HTTP status: **200**

{% note info %}

Disabled fields always return `null`.

{% endnote %}

```json
{
    "result": {
        "item": {
            "id": 342,
            "createdTime": "2024-07-18T14:00:14+02:00",
            "dateCreateShort": null,
            "updatedTime": "2024-07-18T14:00:14+02:00",
            "dateModifyShort": null,
            "createdBy": 1,
            "updatedBy": 1,
            "assignedById": 6,
            "opened": "N",
            "leadId": 102,
            "companyId": 5,
            "contactId": 4,
            "quoteId": 7,
            "title": "Warehouse equipment supply",
            "productId": null,
            "categoryId": 9,
            "stageId": "C9:UC_KN8KFI",
            "stageSemanticId": "P",
            "isNew": "N",
            "isRecurring": "N",
            "isReturnCustomer": "N",
            "isRepeatedApproach": "Y",
            "closed": "N",
            "typeId": "SERVICE",
            "opportunity": 150000,
            "isManualOpportunity": "Y",
            "taxValue": 0,
            "currencyId": "EUR",
            "probability": 50,
            "comments": "The client requests delivery by December 20",
            "begindate": "2026-12-01T01:00:00+01:00",
            "begindateShort": null,
            "closedate": "2026-12-25T01:00:00+01:00",
            "closedateShort": null,
            "eventDate": null,
            "eventDateShort": null,
            "eventId": null,
            "eventDescription": null,
            "locationId": null,
            "webformId": null,
            "sourceId": "WEB",
            "sourceDescription": "Website request",
            "originatorId": null,
            "originId": null,
            "additionalInfo": "Payment after delivery",
            "searchContent": null,
            "orderStage": null,
            "movedBy": 1,
            "movedTime": "2024-07-18T14:00:14+02:00",
            "lastActivityBy": 1,
            "lastActivityTime": "2024-07-18T14:00:14+02:00",
            "isWork": null,
            "isWon": null,
            "isLose": null,
            "receivedAmount": null,
            "lostAmount": null,
            "hasProducts": null,
            "ufCrm_1721244707107": 1111.1,
            "parentId1220": 2,
            "utmSource": "google",
            "utmMedium": "CPC",
            "utmCampaign": null,
            "utmContent": null,
            "utmTerm": null,
            "observers": [
                2,
                3
            ],
            "contactIds": [
                4,
                5
            ],
            "entityTypeId": 2
        }
    },
    "time": {
        "start": 1721304013.245896,
        "finish": 1721304015.555471,
        "duration": 2.309574842453003,
        "processing": 1.8328988552093506,
        "date_start": "2024-07-18T14:00:13+02:00",
        "date_finish": "2024-07-18T14:00:15+02:00",
        "operating": 1.8328571319580078
    }
}
```

{% note info " " %}

By default, custom field names are passed and returned in camelCase, for example `ufCrm2_1639669411830`.
If the `useOriginalUfNames` parameter is passed with the value `Y`, custom fields will be returned with their original names, for example `UF_CRM_2_1639669411830`.

{% endnote %}

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response, contains a single key `item` ||
|| **item**
[`item`](./object-fields.md) | Information about the created item, [field description](./object-fields.md) ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**, **403**

```json
{
    "error": "NOT_FOUND",
    "error_description": "Smart process not found"
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code**                           | **Description**                                                       | **Value**                                                                                    ||
|| `403`      | `allowed_only_intranet_user`      | Action is allowed only for intranet users                   | User is not an intranet user                                                 ||
|| `400`      | `ENTITY_TYPE_NOT_SUPPORTED` | CRM entity "Invoice (old version)" is not supported | The `entityTypeId` passed belongs to a type that the `crm.item.*` methods do not work with. The type name in the error text depends on `entityTypeId`; for a nonexistent type it is empty ||
|| `400`      | `NOT_FOUND`                       | Smart Process Automation was not found                                            | There is no SPA with the passed `entityTypeId`                                              ||
|| `400`      | `100` | Could not find value for parameter {fields} | The required `entityTypeId` or `fields` parameter is not passed. The parameter name is given in curly braces ||
|| `400`      | `ACCESS_DENIED`                   | Access denied                                                    | User does not have permission to add items of type `entityTypeId`                             ||
|| `400`      | `CRM_FIELD_ERROR_VALUE_NOT_VALID` | Invalid value for field "`field`"                                   | Incorrect value passed for field `field`                                                     ||
|| `400`      | `100`                             | Expected iterable value for multiple field, but got `type` instead | One of the multiple fields received a value of type `type`, while an iterable type was expected ||
|| `400`      | `CREATE_DYNAMIC_ITEM_RESTRICTED`  | You cannot create a new item due to your plan restrictions | Plan restrictions do not allow creating SPA items                              ||
|#

{% include [System errors](./../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](crm-item-update.md)
- [{#T}](crm-item-get.md)
- [{#T}](crm-item-list.md)
- [{#T}](crm-item-delete.md)
- [{#T}](crm-item-fields.md)
- [{#T}](./object-fields.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-contractor.md)
