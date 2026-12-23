# Get Contact Fields crm.contact.fields

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: a user with read permission for at least one CRM object type or SPA in a digital workplace

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.contact.field.list](../rest-v3/fields/crm-entity-field-list-rest-v3.md). The values of list fields are returned by the [crm.contact.field.custom.enum.list](../rest-v3/fields/crm-entity-field-custom-enum-list-rest-v3.md) method.

{% endnote %}

The `crm.contact.fields` method returns the description of contact fields, including custom fields.

## Method Parameters

No parameters are required.

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.contact.fields
    ```
  

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.contact.fields
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmContactFields = Record<string, CrmContactFieldDescription>

    type CrmContactFieldDescription = {
      type: string
      isRequired: boolean
      isReadOnly: boolean
      isImmutable: boolean
      isMultiple: boolean
      isDynamic: boolean
      title: string
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmContactFields>({
        method: 'crm.contact.fields',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Contact fields:', Object.keys(result))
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
      async function getContactFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.contact.fields',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Contact fields:', Object.keys(result))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getContactFields)
    </script>
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.contact.fields',
                []
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        if ($result->error()) {
            error_log($result->error());
            echo 'Error: ' . $result->error();
        } else {
            echo 'Contact Fields: ' . print_r($result->data(), true);
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching contact fields: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.contact.fields",
        {},
        (result) => {
            if(result.error())
                console.error(result.error());
            else
                console.info("Contact Fields", result.data());
        }
    );    
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.contact.fields',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.contact.fields", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.contact.fields: %w", err)
    }

    keys, ok := b24.Keys(res.Result)
    if !ok {
    	return fmt.Errorf("expected an object in the response")
    }
    fmt.Println("fields in response:", len(keys))
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("crm.contact.fields", &()).await?;
    ```

{% endlist %}

## Response Handling

The description of a system field is not returned if the field is hidden from the user by [system field visibility settings](../index.md#system-field-visibility) in at least one pipeline or category of the object type.

The example is shortened. The set of fields and their properties depend on the Bitrix24 settings.

HTTP Status: **200**

```json
{
    "result": {
        "ID": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "ID"
        },
        "HONORIFIC": {
            "type": "crm_status",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "statusType": "HONORIFIC",
            "title": "Salutation"
        },
        "NAME": {
            "type": "string",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "First Name"
        },
        "SECOND_NAME": {
            "type": "string",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Middle Name"
        },
        "LAST_NAME": {
            "type": "string",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Last Name"
        },
        "PHOTO": {
            "type": "file",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Photo"
        },
        "BIRTHDATE": {
            "type": "date",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Birthdate"
        },
        "TYPE_ID": {
            "type": "crm_status",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "statusType": "CONTACT_TYPE",
            "title": "Contact Type"
        },
        "SOURCE_ID": {
            "type": "crm_status",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "statusType": "SOURCE",
            "title": "Source"
        },
        "SOURCE_DESCRIPTION": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Additional Source Information"
        },
        "POST": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Position"
        },
        "ADDRESS": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Address"
        },
        "ADDRESS_2": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Address (Line 2)"
        },
        "ADDRESS_CITY": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "City"
        },
        "ADDRESS_POSTAL_CODE": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Postal Code"
        },
        "ADDRESS_REGION": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Region"
        },
        "ADDRESS_PROVINCE": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Province"
        },
        "ADDRESS_COUNTRY": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Country"
        },
        "ADDRESS_COUNTRY_CODE": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Country Code"
        },
        "ADDRESS_LOC_ADDR_ID": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Location Address ID"
        },
        "COMMENTS": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Comment"
        },
        "OPENED": {
            "type": "char",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Available to All"
        },
        "EXPORT": {
            "type": "char",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Participates in Contact Export"
        },
        "HAS_PHONE": {
            "type": "char",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Phone Set"
        },
        "HAS_EMAIL": {
            "type": "char",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "E-mail Set"
        },
        "HAS_IMOL": {
            "type": "char",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Open Line Set"
        },
        "ASSIGNED_BY_ID": {
            "type": "user",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Responsible Person"
        },
        "CREATED_BY_ID": {
            "type": "user",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Created By"
        },
        "MODIFY_BY_ID": {
            "type": "user",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Modified By"
        },
        "DATE_CREATE": {
            "type": "datetime",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Creation Date"
        },
        "DATE_MODIFY": {
            "type": "datetime",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Modification Date"
        },
        "COMPANY_ID": {
            "type": "crm_company",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "isDeprecated": true,
            "title": "Company"
        },
        "COMPANY_IDS": {
            "type": "crm_company",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": true,
            "isDynamic": false,
            "title": "COMPANY_IDS"
        },
        "LEAD_ID": {
            "type": "crm_lead",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Lead",
            "settings": {
                "parentEntityTypeId": 1
            }
        },
        "ORIGINATOR_ID": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "External Source"
        },
        "ORIGIN_ID": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Identifier in External Source"
        },
        "ORIGIN_VERSION": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Original Version"
        },
        "UTM_SOURCE": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Advertising System"
        },
        "UTM_MEDIUM": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Traffic Type"
        },
        "UTM_CAMPAIGN": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Campaign Identifier"
        },
        "UTM_CONTENT": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Campaign Content"
        },
        "UTM_TERM": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Campaign Search Condition"
        },
        "LAST_ACTIVITY_TIME": {
            "type": "datetime",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Last Activity"
        },
        "LAST_ACTIVITY_BY": {
            "type": "user",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Last Activity By"
        },
        "PHONE": {
            "type": "crm_multifield",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": true,
            "isDynamic": false,
            "title": "Phone"
        },
        "EMAIL": {
            "type": "crm_multifield",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": true,
            "isDynamic": false,
            "title": "E-mail"
        },
        "WEB": {
            "type": "crm_multifield",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": true,
            "isDynamic": false,
            "title": "Website"
        },
        "IM": {
            "type": "crm_multifield",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": true,
            "isDynamic": false,
            "title": "Messenger"
        },
        "LINK": {
            "type": "crm_multifield",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": true,
            "isDynamic": false,
            "title": "LINK"
        },
        "UF_CRM_64A29A1CC5CCF": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": true,
            "title": "UF_CRM_64A29A1CC5CCF",
            "listLabel": "New field",
            "formLabel": "New field",
            "filterLabel": "New field",
            "settings": {
                "SIZE": 20,
                "ROWS": 1,
                "REGEXP": "",
                "MIN_LENGTH": 0,
                "MAX_LENGTH": 0,
                "DEFAULT_VALUE": ""
            }
        },
        "UF_CRM_1689930044129": {
            "type": "enumeration",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": true,
            "items": [
                {
                    "ID": "3211",
                    "VALUE": "Africa"
                },
                {
                    "ID": "3213",
                    "VALUE": "Europe"
                },
                {
                    "ID": "3215",
                    "VALUE": "South"
                },
                {
                    "ID": "3217",
                    "VALUE": "East"
                }
            ],
            "title": "UF_CRM_1689930044129",
            "listLabel": "List",
            "formLabel": "List",
            "filterLabel": "List",
            "settings": {
                "DISPLAY": "UI",
                "LIST_HEIGHT": 1,
                "CAPTION_NO_VALUE": "",
                "SHOW_NO_VALUE": "Y"
            }
        }
    },
    "time": {
        "start": 1715004755.782705,
        "finish": 1715004756.118899,
        "duration": 0.3361940383911133,
        "processing": 0.10344505310058594,
        "date_start": "2024-05-06T17:12:35+02:00",
        "date_finish": "2024-05-06T17:12:36+02:00",
        "operating": 0
    }
}
```

### Returned Data

The `result` object contains contact field codes as keys and field descriptions as values.

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Contact field descriptions ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

#### Field Description

For the `is...` flags, `false` means the flag is disabled.

#|
|| **Name**
`type` | **Description** ||
|| **type**
[`string`](../../data-types.md) | Field type. See the [general types](../../data-types.md) and [CRM types](../data-types.md) reference guides ||
|| **isRequired**
[`boolean`](../../data-types.md) | `true` — the field is required ||
|| **isReadOnly**
[`boolean`](../../data-types.md) | `true` — the field is read-only ||
|| **isImmutable**
[`boolean`](../../data-types.md) | `true` — the value can be set only when creating the contact ||
|| **isMultiple**
[`boolean`](../../data-types.md) | `true` — the field is multiple ||
|| **isDynamic**
[`boolean`](../../data-types.md) | `true` — the field is a custom field ||
|| **title**
[`string`](../../data-types.md) | Field name ||
|| **statusType**
[`string`](../../data-types.md) | Directory identifier for the `crm_status` type ||
|| **items**
[`object[]`](../../data-types.md) | List options for the `enumeration` type: `ID` is the identifier and `VALUE` is the name ||
|| **settings**
[`object`](../../data-types.md) | Field settings, if defined. The structure depends on the field and its type ||
|| **listLabel**, **formLabel**, **filterLabel**
[`string`](../../data-types.md) | Custom field labels for the list, form, and filter, if defined ||
|| **isDeprecated**
[`boolean`](../../data-types.md) | `true` — the field is deprecated. Returned only for deprecated fields ||
|#

#### Contact Fields

#|
|| **Name**
`type` | **Description** ||
||**ID**
[`integer`](../../data-types.md) | Identifier of the contact. Read-only ||
||**HONORIFIC**
[`crm_status`](../data-types.md) | Salutation.

You can get the values from the directory using the method [crm.status.list](../status/crm-status-list.md) with the filter `ENTITY_ID=HONORIFIC` ||
||**NAME**
[`string`](../../data-types.md) | First Name ||
||**SECOND_NAME**
[`string`](../../data-types.md) | Middle Name ||
||**LAST_NAME**
[`string`](../../data-types.md) | Last Name ||
||**PHOTO**
[`file`](../../data-types.md) | Photo ||
||**BIRTHDATE**
[`date`](../../data-types.md) | Birthdate ||
||**TYPE_ID**
[`crm_status`](../data-types.md)| Contact Type.

You can get the values from the directory using the method [crm.status.list](../status/crm-status-list.md) with the filter `ENTITY_ID=CONTACT_TYPE` ||
||**SOURCE_ID**
[`crm_status`](../data-types.md) | Source.

You can get the values from the directory using the method [crm.status.list](../status/crm-status-list.md) with the filter `ENTITY_ID=SOURCE`||
||**SOURCE_DESCRIPTION**
[`string`](../../data-types.md) | Additional Source Information ||
||**POST**
[`string`](../../data-types.md) | Position ||
||**COMMENTS**
[`string`](../../data-types.md) | Comment. Supports BB codes ||
||**OPENED**
[`char`](../../data-types.md) | Available to all. Possible values:
- `Y` — yes
- `N` — no 

Considered in access permission for roles with "All Open" access level ||
||**EXPORT**
[`char`](../../data-types.md) | Participates in contact export. Possible values:
- `Y` — yes
- `N` — no ||
||**HAS_PHONE**
[`char`](../../data-types.md) | Is phone set. Possible values:
- `Y` — yes
- `N` — no

Read-only ||
||**HAS_EMAIL**
[`char`](../../data-types.md) | Is e-mail set. Possible values:
- `Y` — yes
- `N` — no

Read-only  ||
||**HAS_IMOL**
[`char`](../../data-types.md) | Is open line set. Possible values:
- `Y` — yes
- `N` — no

Read-only ||
||**ASSIGNED_BY_ID**
[`user`](../../data-types.md) | Responsible Person ||
||**CREATED_BY_ID**
[`user`](../../data-types.md) | Created By. Read-only ||
||**MODIFY_BY_ID**
[`user`](../../data-types.md) | Modified By. Read-only ||
||**DATE_CREATE**
[`datetime`](../../data-types.md) | Creation Date. Read-only ||
||**DATE_MODIFY**
[`datetime`](../../data-types.md) | Modification Date. Read-only ||
||**COMPANY_ID**
[`crm_company`](../data-types.md) | Main company of the contact. Deprecated field. Its description includes `isDeprecated: true`. Use `COMPANY_IDS` to link the contact to multiple companies ||
||**COMPANY_IDS**
[`crm_company`](../data-types.md) | Contact's association with companies. Multiple.

In the methods [`crm.contact.update`](./crm-contact-update.md) and [`crm.contact.add`](./crm-contact-add.md), it accepts an array of company identifiers.

In the methods [`crm.contact.list`](./crm-contact-list.md) and [`crm.contact.get`](./crm-contact-get.md), this field is absent: use [`crm.contact.company.items.get`](./company/crm-contact-company-items-get.md) to get the list of companies  ||
||**LEAD_ID**
[`crm_lead`](../data-types.md) | Identifier of the lead associated with the contact. Read-only ||
||**UTM_SOURCE**
[`string`](../../data-types.md) | Advertising system (Google Ads, Microsoft Advertising, etc.) ||
||**UTM_MEDIUM**
[`string`](../../data-types.md) | Traffic type. For example, `CPC` — ads, `CPM` — banners  ||
||**UTM_CAMPAIGN**
[`string`](../../data-types.md) | Campaign identifier ||
||**UTM_CONTENT**
[`string`](../../data-types.md) | Campaign content. For example, for contextual ads ||
||**UTM_TERM**
[`string`](../../data-types.md) | Campaign search condition. For example, keywords for contextual advertising ||
||**LAST_ACTIVITY_TIME**
[`datetime`](../../data-types.md) | Date of last activity in the timeline ||
||**LAST_ACTIVITY_BY**
[`user`](../../data-types.md) | Author of the last activity in the timeline ||
||**LAST_COMMUNICATION_TIME**
[`string`](../../data-types.md) | Date and time of the last communication with the contact. Returned as a string in the Bitrix24 date format rather than ISO 8601, for example `09/23/2026 06:27:48 pm`. Read-only ||
||**PHONE**
[`crm_multifield`](../data-types.md) | Phones. Multiple ||
||**EMAIL**
[`crm_multifield`](../data-types.md) | E-mail. Multiple ||
||**WEB**
[`crm_multifield`](../data-types.md) | Websites. Multiple ||
||**IM**
[`crm_multifield`](../data-types.md) | Messengers. Multiple ||
||**LINK**
[`crm_multifield`](../data-types.md) | Links. Multiple. Service field ||
||**UF_...**
[`any`](../../data-types.md) | Custom fields. For example, `UF_CRM_25534736`.

Depending on the Bitrix24 settings, contacts may have a set of custom fields of specific types.

You can add a custom field to a contact using the method [crm.contact.userfield.add](./userfield/crm-contact-userfield-add.md)  ||
||**PARENT_ID_...**
[`crm_entity`](../data-types.md) | Relationship fields.

If an SPA is linked to contacts as a parent, the `PARENT_ID_...` field stores its item identifier. For example, `PARENT_ID_153` is the identifier of an item of the parent SPA with `entityTypeId=153` ||
|#

**Fields for External Data Sources**

These fields are populated if the contact was created by an external system.

#|
|| **Name**
`type` | **Description** ||
||**ORIGINATOR_ID**
[`string`](../../data-types.md) | Identifier of the external system that is the source of data about this contact ||
||**ORIGIN_ID**
[`string`](../../data-types.md) | Identifier of the contact in the external system ||
||**ORIGIN_VERSION**
[`string`](../../data-types.md) | Version of the contact data in the external system.

Prevents accidental overwriting: if the contact was imported and has not changed in the external system, it can be edited in CRM without the next export overwriting those changes ||
|#

**Deprecated Fields**

Address fields in the contact are deprecated and are only used for compatibility mode. For working with addresses, use [requisites](../requisites/index.md).

#|
|| **Name**
`type` | **Description** ||
||**ADDRESS**
[`string`](../../data-types.md) | Address ||
||**ADDRESS_2**
[`string`](../../data-types.md) | Second line of the address ||
||**ADDRESS_CITY**
[`string`](../../data-types.md) | City ||
||**ADDRESS_POSTAL_CODE**
[`string`](../../data-types.md) | Postal Code ||
||**ADDRESS_REGION**
[`string`](../../data-types.md) | Region ||
||**ADDRESS_PROVINCE**
[`string`](../../data-types.md) | Province ||
||**ADDRESS_COUNTRY**
[`string`](../../data-types.md) | Country ||
||**ADDRESS_COUNTRY_CODE**
[`string`](../../data-types.md) | Country Code ||
||**ADDRESS_LOC_ADDR_ID**
[`integer`](../../data-types.md) | Location Address ID ||
|#

## Error Handling

HTTP status: **400**

Example error when the user does not have read permission for any CRM object type or SPA in a digital workplace:

```json
{
    "error": "",
    "error_description": "Access denied."
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `Access denied.` | The user does not have read permission for any CRM object type or SPA in a digital workplace ||
|#

{% include [system errors](./../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-contact-add.md)
- [{#T}](./crm-contact-update.md)
- [{#T}](./crm-contact-get.md)
- [{#T}](./crm-contact-list.md)
- [{#T}](./crm-contact-delete.md)
