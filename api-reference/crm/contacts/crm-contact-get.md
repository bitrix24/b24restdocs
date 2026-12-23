# Get Contact by ID crm.contact.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to read contacts

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.contact.get](../rest-v3/items/crm-entity-get-rest-v3.md).

{% endnote %}

The method `crm.contact.get` returns a contact by its identifier.

The method returns only contacts from the general category. It does not find a contact from another category, such as "Vendor Contacts", and returns the `Not found` error. Retrieve such contacts using [crm.item.get](../universal/crm-item-get.md) with `entityTypeId=3`.

To retrieve a list of companies associated with the contact, use the method [`crm.contact.company.items.get`](company/crm-contact-company-items-get.md).

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the contact. Can be obtained using the methods [`crm.contact.list`](crm-contact-list.md) or [`crm.contact.add`](crm-contact-add.md) ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

Get contact with `id = 23`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":23}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.contact.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":23,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.contact.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmContactResult = {
      ID: string
      NAME: string
      LAST_NAME: string | null
      TYPE_ID: string
      SOURCE_ID: string
      COMPANY_ID: string | null
      ASSIGNED_BY_ID: string
      OPENED: string
      BIRTHDATE: ISODate | '' | null
      DATE_CREATE: ISODate | null
      DATE_MODIFY: ISODate | null
      LAST_ACTIVITY_TIME: ISODate | null
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmContactResult>({
        method: 'crm.contact.get',
        params: {
          id: 23,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Contact:', result.ID, result.NAME, result.LAST_NAME)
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
      async function getContact() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.contact.get',
            params: {
              id: 23,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Contact:', result.ID, result.NAME, result.LAST_NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getContact)
    </script>
    ```

- PHP

    ```php        
    try {
        $contactId = 23; // Example contact ID
        $contactResult = $serviceBuilder
            ->getCRMScope()
            ->contact()
            ->get($contactId);
        $itemResult = $contactResult->contact();
        print("ID: " . $itemResult->ID . PHP_EOL);
        print("Name: " . $itemResult->NAME . PHP_EOL);
        print("Last Name: " . $itemResult->LAST_NAME . PHP_EOL);
        print("Birthday: " . $itemResult->BIRTHDATE?->format(DATE_ATOM) . PHP_EOL);
        print("Created Date: " . $itemResult->DATE_CREATE->format(DATE_ATOM) . PHP_EOL);
        print("Modified Date: " . $itemResult->DATE_MODIFY->format(DATE_ATOM) . PHP_EOL);
    } catch (Throwable $e) {
        print("Error: " . $e->getMessage() . PHP_EOL);
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.contact.get',
        {
            id: 23,
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.contact.get',
        [
            'id' => 23
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.contact.get", b24.Params{
    	"id": 23,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.contact.get: %w", err)
    }

    var item struct {
    	ID         b24.ID `json:"ID"`
    	Post       string `json:"POST"`
    	Comments   string `json:"COMMENTS"`
    	Honorific  string `json:"HONORIFIC"`
    	Name       string `json:"NAME"`
    	SecondName string `json:"SECOND_NAME"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Post)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 23});
    let result: Value = client.call_json("crm.contact.get", &params).await?;
    ```

{% endlist %}

## Response Handling

Keys and values of system fields hidden from the user by [system field visibility settings](../index.md#system-field-visibility) are not returned. Visibility is determined by the pipeline or category of the item.

HTTP Status: **200**

```json
{
    "result": {
        "ID": "23",
        "POST": "Administrator",
        "COMMENTS": "\nExample comment within the contact\n\n[B]Bold text[\/B]\n[I]Italic[\/I]\n[U]Underlined[\/U]\n[S]Strikethrough[\/S]\n[B][I][U][S]Mix[\/S][\/U][\/I][\/B]\n\n[LIST]\n[*]List item #1\n[*]List item #2\n[*]List item #3\n[\/LIST]\n\n[LIST=1]\n[*]Numbered list item #1\n[*]Numbered list item #2\n[*]Numbered list item #3\n[\/LIST]\n",
        "HONORIFIC": "HNR_RU_1",
        "NAME": "John",
        "SECOND_NAME": "Doe",
        "LAST_NAME": "Smith",
        "PHOTO": null,
        "LEAD_ID": null,
        "TYPE_ID": "PARTNER",
        "SOURCE_ID": "WEB",
        "SOURCE_DESCRIPTION": "*Additional information about the source*",
        "COMPANY_ID": "12",
        "BIRTHDATE": "2001-11-11T02:00:00+02:00",
        "EXPORT": "N",
        "HAS_PHONE": "Y",
        "HAS_EMAIL": "Y",
        "HAS_IMOL": "N",
        "DATE_CREATE": "2024-08-15T10:38:21+02:00",
        "DATE_MODIFY": "2024-08-15T10:38:21+02:00",
        "ASSIGNED_BY_ID": "6",
        "CREATED_BY_ID": "1",
        "MODIFY_BY_ID": "1",
        "OPENED": "Y",
        "ORIGINATOR_ID": null,
        "ORIGIN_ID": null,
        "ORIGIN_VERSION": null,
        "LAST_ACTIVITY_TIME": "2024-08-15T10:38:21+02:00",
        "ADDRESS": null,
        "ADDRESS_2": null,
        "ADDRESS_CITY": null,
        "ADDRESS_POSTAL_CODE": null,
        "ADDRESS_REGION": null,
        "ADDRESS_PROVINCE": null,
        "ADDRESS_COUNTRY": null,
        "ADDRESS_LOC_ADDR_ID": null,
        "UTM_SOURCE": "google",
        "UTM_MEDIUM": "CPC",
        "UTM_CAMPAIGN": "summer_sale",
        "UTM_CONTENT": "header_banner",
        "UTM_TERM": "discount",
        "PARENT_ID_1224": "12",
        "LAST_ACTIVITY_BY": "1",
        "UF_CRM_1720697698689": "Example value of a custom field with type \u0022String\u0022",
        "PHONE": [
        {
            "ID": "156",
            "VALUE_TYPE": "WORK",
            "VALUE": "+13333333555",
            "TYPE_ID": "PHONE"
        },
        {
            "ID": "157",
            "VALUE_TYPE": "HOME",
            "VALUE": "+15599888666",
            "TYPE_ID": "PHONE"
        }
        ],
        "EMAIL": [
        {
            "ID": "158",
            "VALUE_TYPE": "MAILING",
            "VALUE": "johnsmith@example.mailing",
            "TYPE_ID": "EMAIL"
        },
        {
            "ID": "159",
            "VALUE_TYPE": "WORK",
            "VALUE": "johnsmith@example.work",
            "TYPE_ID": "EMAIL"
        }
        ]
    },
    "time": {
        "start": 1723736139.883652,
        "finish": 1723736140.299369,
        "duration": 0.41571712493896484,
        "processing": 0.14158892631530762,
        "date_start": "2024-08-15T17:35:39+02:00",
        "date_finish": "2024-08-15T17:35:40+02:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`contact`](#contact) | Root element of the response. Contains information about the contact fields. The structure is described [below](#contact) ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

#### contact Object {#contact}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../data-types.md) | Identifier of the contact ||
|| **POST**
[`string`](../../data-types.md) | Position ||
|| **COMMENTS**
[`text`](../../data-types.md) | Comment ||
|| **HONORIFIC**
[`crm_status`](../data-types.md) | Salutation ||
|| **NAME**
[`string`](../../data-types.md) | First name ||
|| **SECOND_NAME**
[`string`](../../data-types.md) | Middle name ||
|| **LAST_NAME**
[`string`](../../data-types.md) | Last name ||
|| **PHOTO**
[`file`](../../data-types.md) | Photo. An object with the fields `id` — file identifier, `showUrl` — preview URL, and `downloadUrl` — download URL. `null` if there is no photo ||
|| **LEAD_ID**
[`crm_lead`](../data-types.md) | Identifier of the lead from which the contact was created ||
|| **TYPE_ID**
[`crm_status`](../data-types.md) | Type of contact ||
|| **SOURCE_ID**
[`crm_status`](../data-types.md) | Source ||
|| **SOURCE_DESCRIPTION**
[`text`](../../data-types.md) | Additional information about the source ||
|| **COMPANY_ID**
[`crm_company`](../data-types.md) | Identifier of the main company. Deprecated field: a contact can be linked to multiple companies. Use [crm.contact.company.items.get](./company/crm-contact-company-items-get.md) to retrieve their list ||
|| **BIRTHDATE**
[`date`](../../data-types.md) | Date of birth. Returned as a string with the date, time, and time zone, for example `2001-11-11T03:00:00+03:00`. An empty string if no date is set ||
|| **EXPORT**
[`char`](../../data-types.md) | Whether the contact is included in exports. Possible values:
- `Y` — yes
- `N` — no ||
|| **HAS_PHONE**
[`char`](../../data-types.md) | Whether a phone number is provided. Possible values:
- `Y` — yes
- `N` — no ||
|| **HAS_EMAIL**
[`char`](../../data-types.md) | Whether an e-mail is provided. Possible values:
- `Y` — yes
- `N` — no ||
|| **HAS_IMOL**
[`char`](../../data-types.md) | Whether an open line is provided. Possible values:
- `Y` — yes
- `N` — no ||
|| **DATE_CREATE**
[`datetime`](../../data-types.md) | Creation date ||
|| **DATE_MODIFY**
[`datetime`](../../data-types.md) | Modification date ||
|| **ASSIGNED_BY_ID**
[`user`](../../data-types.md) | Responsible person ||
|| **CREATED_BY_ID**
[`user`](../../data-types.md) | Created by ||
|| **MODIFY_BY_ID**
[`user`](../../data-types.md) | Modified by ||
|| **OPENED**
[`char`](../../data-types.md) | Whether the contact is available to everyone. Possible values:
- `Y` — yes
- `N` — no ||
|| **LAST_ACTIVITY_TIME**
[`datetime`](../../data-types.md) | Last activity ||
|| **LAST_ACTIVITY_BY**
[`user`](../../data-types.md) | Author of the last activity in the timeline ||
|| **LAST_COMMUNICATION_TIME**
[`string`](../../data-types.md) | Date and time of the last communication with the contact. Returned as a string in the Bitrix24 date format rather than ISO 8601, for example `09/23/2026 06:27:48 pm`. `null` if there have been no communications ||
|| **UTM_SOURCE**
[`string`](../../data-types.md) | Advertising system (Google Ads, etc.) ||
|| **UTM_MEDIUM**
[`string`](../../data-types.md) | Type of traffic. For example, `CPC` — ads, `CPM` — banners ||
|| **UTM_CAMPAIGN**
[`string`](../../data-types.md) | Identifier of the advertising campaign ||
|| **UTM_CONTENT**
[`string`](../../data-types.md) | Content of the campaign. For example, for contextual ads ||
|| **UTM_TERM**
[`string`](../../data-types.md) | Search condition of the campaign. For example, keywords for contextual advertising ||
|| **PHONE**
[`crm_multifield[]`](../data-types.md) | Phone ||
|| **EMAIL**
[`crm_multifield[]`](../data-types.md) | E-mail ||
|| **WEB**
[`crm_multifield[]`](../data-types.md) | Website ||
|| **IM**
[`crm_multifield[]`](../data-types.md) | Messenger ||
|| **LINK**
[`crm_multifield[]`](../data-types.md) | Links. Service field ||
|#

**Fields for external data source connections**

These fields are populated if the contact was created by an external system.

#|
|| **Name**
`type` | **Description** ||
|| **ORIGINATOR_ID**
[`string`](../../data-types.md) | Identifier of the external system ||
|| **ORIGIN_ID**
[`string`](../../data-types.md) | Identifier of the contact in the external system ||
|| **ORIGIN_VERSION**
[`string`](../../data-types.md) | Version of the contact data in the external system ||
|| **PARENT_ID_...**
[`crm_entity`](../data-types.md) | Identifier of the parent SPA item. For example, `PARENT_ID_153` is an item of the SPA with `entityTypeId=153`. The field is returned if the SPA is linked to contacts as a parent ||
|#

**Deprecated Fields**

Address fields in the contact are deprecated and are only used for compatibility. To work with addresses, use [requisites](../requisites/index.md).

#|
|| **Name**
`type` | **Description** ||
|| **ADDRESS**
[`string`](../../data-types.md) | Address ||
|| **ADDRESS_2**
[`string`](../../data-types.md) | Second line of the address ||
|| **ADDRESS_CITY**
[`string`](../../data-types.md) | City ||
|| **ADDRESS_POSTAL_CODE**
[`string`](../../data-types.md) | Postal code ||
|| **ADDRESS_REGION**
[`string`](../../data-types.md) | District ||
|| **ADDRESS_PROVINCE**
[`string`](../../data-types.md) | Region ||
|| **ADDRESS_COUNTRY**
[`string`](../../data-types.md) | Country ||
|| **ADDRESS_LOC_ADDR_ID**
[`integer`](../../data-types.md) | Identifier of the location address ||
|#

The response may contain custom contact fields, such as `UF_CRM_1720697698689`. Their set depends on the Bitrix24 settings. Use [crm.contact.fields](crm-contact-fields.md) to retrieve descriptions of the available fields.

#### crm_multifield Item {#crm_multifield}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Identifier of the multiple field value ||
|| **VALUE_TYPE**
[`string`](../../data-types.md) | Value kind, for example `WORK` — work ||
|| **VALUE**
[`string`](../../data-types.md) | Value: phone number, e-mail, website address, or messenger ||
|| **TYPE_ID**
[`string`](../../data-types.md) | Field type: `PHONE`, `EMAIL`, `WEB`, `IM`, or `LINK` ||
|#

{% note tip "Fields of type `crm_multifield`" %}

The `PHONE`, `EMAIL`, `WEB`, `IM`, and `LINK` fields are included in the response if there are values for the corresponding type.

{% endnote %}

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "ID is not defined or invalid."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `ID is not defined or invalid.` | The `id` parameter is not provided, or its value is not greater than 0 after conversion to an integer ||
|| `400` | Empty value | `Access denied.` | The user does not have permission to read the contact ||
|| `400` | Empty value | `Not found` | The contact with the provided `id` was not found or does not belong to the general category ||
|#

{% include [system errors](./../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-contact-add.md)
- [{#T}](./crm-contact-update.md)
- [{#T}](./crm-contact-list.md)
- [{#T}](./crm-contact-delete.md)
- [{#T}](./crm-contact-fields.md)
- [{#T}](../../../tutorials/crm/how-to-edit-crm-objects/how-to-change-email-or-phone.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-activity-to-contact.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-send-email.md)
