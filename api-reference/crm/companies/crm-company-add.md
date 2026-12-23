# Create a New Company crm.company.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Add|Import" access permission for companies

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.company.add](../rest-v3/items/crm-entity-add-rest-v3.md).

{% endnote %}

The method `crm.company.add` creates a new company.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Object format:

```text
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

where:
- `field_n` — field name
- `value_n` — field value

The list of available fields is described [below](#parameter-fields); the full list can be retrieved using the method [crm.company.fields](crm-company-fields.md).

An incorrect field in `fields` will be ignored ||
|| **params**
[`object`](../../data-types.md) | Additional parameters [(detailed description)](#parameter-params) ||
|##

### Parameter fields {#parameter-fields}

#|
|| **Name**
`type` | **Description** ||
|| **TITLE**
[`string`](../../data-types.md) | Company name. If omitted, the company is created with the name `Company #<ID>` ||
|| **COMPANY_TYPE**
[`crm_status`](../data-types.md) | Company type.

The list of available types can be obtained using the method [crm.status.list](../status/crm-status-list.md) with the filter `{ ENTITY_ID: "COMPANY_TYPE" }`.

Default — the first available company type ||
|| **INDUSTRY**
[`crm_status`](../data-types.md) | Industry.

The list of available values can be obtained using the method [crm.status.list](../status/crm-status-list.md) with the filter `{ ENTITY_ID: "INDUSTRY" }`.

If the field is not passed or the value is not in the dictionary, the company is created with an empty industry ||
|| **EMPLOYEES**
[`crm_status`](../data-types.md) | Number of employees.

The list of available values can be obtained using the method [crm.status.list](../status/crm-status-list.md) with the filter `{ ENTITY_ID: "EMPLOYEES" }`.

Default — the first available value ||
|| **CURRENCY_ID**
[`crm_currency`](../data-types.md) | Currency.

The list of available currencies can be obtained using the method [crm.currency.list](../currency/crm-currency-list.md) ||
|| **REVENUE**
[`double`](../../data-types.md) | Annual revenue ||
|| **LOGO**
[`file`](../../data-types.md) | Company logo ||
|| **OPENED**
[`char`](../../data-types.md) | Is the company available to everyone? Possible values:
- `Y` — yes
- `N` — no

Default is `Y`. The default value can be changed in the CRM settings ||
|| **ASSIGNED_BY_ID**
[`user`](../../data-types.md) | Identifier of the user responsible for the element.

Default — the identifier of the user calling the method ||
|| **COMMENTS**
[`string`](../../data-types.md) | Comment ||
|| **PHONE**
[`crm_multifield[]`](../data-types.md) | Phone ||
|| **EMAIL**
[`crm_multifield[]`](../data-types.md) | E-mail ||
|| **WEB**
[`crm_multifield[]`](../data-types.md) | Website ||
|| **IM**
[`crm_multifield[]`](../data-types.md) | Messenger ||
|| **UTM_SOURCE**
[`string`](../../data-types.md) | Advertising system, e.g., Google Ads ||
|| **UTM_MEDIUM**
[`string`](../../data-types.md) | Traffic type. Possible values:
- `CPC` — ads
- `CPM` — banners ||
|| **UTM_CAMPAIGN**
[`string`](../../data-types.md) | Advertising campaign designation ||
|| **UTM_CONTENT**
[`string`](../../data-types.md) | Campaign content. For example, for contextual ads ||
|| **UTM_TERM**
[`string`](../../data-types.md) | Campaign search term. For example, keywords for contextual advertising ||
|| **IS_MY_COMPANY**
[`char`](../../data-types.md) | Is the company "my company"? Possible values:
- `Y` — yes
- `N` — no ||
||**UF_...**  | Custom fields. For example, `UF_CRM_25534736`.

Depending on the Bitrix24 settings, companies may have a set of custom fields of specific types.

You can add a custom field to a company using the method [crm.company.userfield.add](./userfields/crm-company-userfield-add.md) ||
||**PARENT_ID_...** | Relationship fields.

If there are smart processes related to companies in Bitrix24, there is a field for each such smart process that stores the relationship between this smart process and the company. The field itself stores the identifier of the element of that smart process ||
|#

**Fields for connections with external data sources**

#|
|| **Name**
`type` | **Description** ||
|| **ORIGINATOR_ID**
[`string`](../../data-types.md) | Identifier of the external system that is the source of data about this company ||
|| **ORIGIN_ID**
[`string`](../../data-types.md) | Identifier of the company in the external system ||
|| **ORIGIN_VERSION**
[`string`](../../data-types.md) | Version of the data in the external system. Used to protect data from accidental overwriting ||
|#

**Import**

These fields are available for filling when import mode is enabled.

#|
|| **Name**
`type` | **Description** ||
|| **DATE_CREATE**
[`datetime`](../../data-types.md) | Creation date ||
|| **DATE_MODIFY**
[`datetime`](../../data-types.md) | Modification date ||
|| **CREATED_BY_ID**
[`user`](../../data-types.md) | Created by ||
|| **MODIFY_BY_ID**
[`user`](../../data-types.md) | Modified by ||
|#

{% note info " " %}

To add the company's address and banking details, use the methods from [requisites](../requisites/index.md).

{% endnote %}

### Parameter params {#parameter-params}

#|
|| **Name**
`type` | **Description** ||
|| **REGISTER_SONET_EVENT**
[`boolean`](../../data-types.md) | Register the company creation event. Pass `Y` to enable registration; registration is disabled by default ||
|| **IMPORT**
[`boolean`](../../data-types.md) | Import mode. Disabled by default. Pass `Y` to enable it, `0` or an empty string to disable it. The string `N` also enables import mode ||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"TITLE":"John Doe LLC","COMPANY_TYPE":"CUSTOMER","INDUSTRY":"MANUFACTURING","EMPLOYEES":"EMPLOYEES_2","CURRENCY_ID":"USD","REVENUE":3000000,"OPENED":"Y","ASSIGNED_BY_ID":1,"PHONE":[{"VALUE":"555888","VALUE_TYPE":"WORK"}]},"params":{"REGISTER_SONET_EVENT":"Y"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.company.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"TITLE":"John Doe LLC","COMPANY_TYPE":"CUSTOMER","INDUSTRY":"MANUFACTURING","EMPLOYEES":"EMPLOYEES_2","CURRENCY_ID":"USD","REVENUE":3000000,"OPENED":"Y","ASSIGNED_BY_ID":1,"PHONE":[{"VALUE":"555888","VALUE_TYPE":"WORK"}]},"params":{"REGISTER_SONET_EVENT":"Y"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.company.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'crm.company.add',
        params: {
          fields: {
            TITLE: 'John Doe LLC',
            COMPANY_TYPE: 'CUSTOMER',
            INDUSTRY: 'MANUFACTURING',
            EMPLOYEES: 'EMPLOYEES_2',
            CURRENCY_ID: 'USD',
            REVENUE: 3000000,
            LOGO: { fileData: document.getElementById('logo') },
            OPENED: 'Y',
            ASSIGNED_BY_ID: 1,
            PHONE: [{ VALUE: '555888', VALUE_TYPE: 'WORK' }],
          },
          params: { REGISTER_SONET_EVENT: 'Y' },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created company id:', result)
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
      async function addCompany() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.company.add',
            params: {
              fields: {
                TITLE: 'John Doe LLC',
                COMPANY_TYPE: 'CUSTOMER',
                INDUSTRY: 'MANUFACTURING',
                EMPLOYEES: 'EMPLOYEES_2',
                CURRENCY_ID: 'USD',
                REVENUE: 3000000,
                LOGO: { fileData: document.getElementById('logo') },
                OPENED: 'Y',
                ASSIGNED_BY_ID: 1,
                PHONE: [{ VALUE: '555888', VALUE_TYPE: 'WORK' }],
              },
              params: { REGISTER_SONET_EVENT: 'Y' },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Created company id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addCompany)
    </script>
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.company.add',
                [
                    'fields' => [
                        'TITLE'         => 'John Doe LLC',
                        'COMPANY_TYPE'  => 'CUSTOMER',
                        'INDUSTRY'      => 'MANUFACTURING',
                        'EMPLOYEES'     => 'EMPLOYEES_2',
                        'CURRENCY_ID'   => 'USD',
                        'REVENUE'       => 3000000,
                        'LOGO'          => ['fileData' => $_POST['logo']],
                        'OPENED'        => 'Y',
                        'ASSIGNED_BY_ID' => 1,
                        'PHONE'         => [['VALUE' => '555888', 'VALUE_TYPE' => 'WORK']],
                    ],
                    'params' => ['REGISTER_SONET_EVENT' => 'Y'],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Company created with ID ' . $result;
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error creating company: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.company.add",
        {
            fields:
            {
                "TITLE": "John Doe LLC",
                "COMPANY_TYPE": "CUSTOMER",
                "INDUSTRY": "MANUFACTURING",
                "EMPLOYEES": "EMPLOYEES_2",
                "CURRENCY_ID": "USD",
                "REVENUE" : 3000000,
                "LOGO": { "fileData": document.getElementById('logo') },
                "OPENED": "Y",
                "ASSIGNED_BY_ID": 1,
                "PHONE": [ { "VALUE": "555888", "VALUE_TYPE": "WORK" } ]     
            },
            params: { "REGISTER_SONET_EVENT": "Y" }        
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.info("Company created with ID " + result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.company.add',
        [
            'fields' => [
                'TITLE' => 'John Doe LLC',
                'COMPANY_TYPE' => 'CUSTOMER',
                'INDUSTRY' => 'MANUFACTURING',
                'EMPLOYEES' => 'EMPLOYEES_2',
                'CURRENCY_ID' => 'USD',
                'REVENUE' => 3000000,
                'OPENED' => 'Y',
                'ASSIGNED_BY_ID' => 1,
                'PHONE' => [['VALUE' => '555888', 'VALUE_TYPE' => 'WORK']],
            ],
            'params' => ['REGISTER_SONET_EVENT' => 'Y'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.company.add", b24.Params{
    	"fields": b24.Params{
    		"TITLE":          "John Doe LLC",
    		"COMPANY_TYPE":   "CUSTOMER",
    		"INDUSTRY":       "MANUFACTURING",
    		"EMPLOYEES":      "EMPLOYEES_2",
    		"CURRENCY_ID":    "EUR",
    		"REVENUE":        3000000,
    		"OPENED":         "Y",
    		"ASSIGNED_BY_ID": 1,
    		"PHONE": []b24.Params{
    			{
    				"VALUE":      "555888",
    				"VALUE_TYPE": "WORK",
    			},
    		},
    	},
    	"params": b24.Params{
    		"REGISTER_SONET_EVENT": "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.company.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "TITLE": "John Doe LLC",
            "COMPANY_TYPE": "CUSTOMER",
            "INDUSTRY": "MANUFACTURING",
            "EMPLOYEES": "EMPLOYEES_2",
            "CURRENCY_ID": "USD",
            "REVENUE": 3000000,
            "OPENED": "Y",
            "ASSIGNED_BY_ID": 1,
            "PHONE": [{"VALUE": "555888", "VALUE_TYPE": "WORK"}]
        },
        "params": {"REGISTER_SONET_EVENT": "Y"}
    });
    let result: Value = client.call_json("crm.company.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 2921,
    "time": {
        "start": 1769500710,
        "finish": 1769500711.551784,
        "duration": 1.5517840385437012,
        "processing": 1,
        "date_start": "2026-01-27T10:58:30+01:00",
        "date_finish": "2026-01-27T10:58:31+01:00",
        "operating_reset_at": 1769501310,
        "operating": 0.6509370803833008
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Root element of the response, contains the identifier of the created company ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "Parameter 'fields' must be array."
}
```

{% include notitle [Error Handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `Parameter 'fields' must be array.` | The `fields` parameter is not an object ||
|| `400` | Empty value | `Parameter 'params' must be array.` | The `params` parameter is not an object ||
|| `400` | Empty value | `Access denied.` | The user does not have permission to add companies or, in import mode, to import companies ||
|| `400` | Empty value | `Disk quota exceeded.` | Disk quota exceeded ||
|| `400` | Empty value | `The value of "Date created" cannot be less than that of any other items` | In import mode, the creation date passed is too early ||
|| `400` | `ERROR_CORE` | `The field "Work E-mail" contains an incorrect address.<br>` | An incorrect address is passed in `EMAIL` ||
|#

{% include [System Errors](./../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-company-update.md)
- [{#T}](./crm-company-get.md)
- [{#T}](./crm-company-list.md)
- [{#T}](./crm-company-delete.md)
- [{#T}](./crm-company-fields.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-company.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-company-with-requisite.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-deal-with-choice-of-requisite.md)