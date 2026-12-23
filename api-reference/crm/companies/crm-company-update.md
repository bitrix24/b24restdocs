# Update Existing Company crm.company.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: user with "Edit" access permission for companies

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.company.update](../rest-v3/items/crm-entity-update-rest-v3.md).

{% endnote %}

The method `crm.company.update` updates an existing company.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Company identifier ||
|| **fields**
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
- `value_n` — new field value

The list of available fields is described [below](#parameter-fields); the full list can be retrieved using the method [crm.company.fields](crm-company-fields.md).

An incorrect field in `fields` will be ignored.

If `fields` is not passed, the method returns `true` and does not change the company fields
||
|| **params**
[`object`](../../data-types.md) | Object containing a set of additional parameters. The structure and possible values are described [below](#parameter-params) ||
|#

### Parameter fields {#parameter-fields}

Pass `PHONE`, `EMAIL`, `WEB`, and `IM` as an array of objects. To change an existing value, specify its `ID`, the new `VALUE`, and `VALUE_TYPE`; to add a value, specify `VALUE` and `VALUE_TYPE` without `ID`. Values that are not passed are retained. For details, see [crm_multifield](../data-types.md#crm_multifield).

#|
|| **Name**
`type` | **Description** ||
|| **TITLE**
[`string`](../../data-types.md) | Company name ||
|| **COMPANY_TYPE**
[`crm_status`](../data-types.md) | Company type. Values can be obtained using the method [crm.status.list](../status/crm-status-list.md) with a filter for `ENTITY_ID=COMPANY_TYPE` ||
|| **LOGO**
[`file`](../../data-types.md) | Logo ||
|| **INDUSTRY**
[`crm_status`](../data-types.md) | Industry. Values can be obtained using the method [crm.status.list](../status/crm-status-list.md) with a filter for `ENTITY_ID=INDUSTRY` ||
|| **EMPLOYEES**
[`crm_status`](../data-types.md) | Number of employees. Values can be obtained using the method [crm.status.list](../status/crm-status-list.md) with a filter for `ENTITY_ID=EMPLOYEES` ||
|| **CURRENCY_ID**
[`crm_currency`](../data-types.md) | Currency ||
|| **REVENUE**
[`double`](../../data-types.md) | Annual revenue ||
|| **OPENED**
[`char`](../../data-types.md) | Is the company available to everyone? Possible values:
- `Y` — yes
- `N` — no ||
|| **COMMENTS**
[`string`](../../data-types.md) | Comment ||
|| **ASSIGNED_BY_ID**
[`user`](../../data-types.md) | Responsible person ||
|| **CONTACT_ID**
[`crm_contact[]`](../data-types.md) | Array of identifiers of linked contacts, for example `[13, 15]`. The passed array replaces the current set of links; an empty array unlinks all contacts ||
|| **ORIGINATOR_ID**
[`string`](../../data-types.md) | Identifier of the data source. Used only for linking to an external source ||
|| **ORIGIN_ID**
[`string`](../../data-types.md) | Identifier of the element in the data source. Used only for linking to an external source ||
|| **ORIGIN_VERSION**
[`string`](../../data-types.md) | Original version. Used to protect data from accidental overwriting by an external system ||
|| **UTM_SOURCE**
[`string`](../../data-types.md) | Advertising system. Google Ads, Microsoft Advertising, and others ||
|| **UTM_MEDIUM**
[`string`](../../data-types.md) | Type of traffic. Possible values:
- `CPC` — ads
- `CPM` — banners ||
|| **UTM_CAMPAIGN**
[`string`](../../data-types.md) | Advertising campaign designation ||
|| **UTM_CONTENT**
[`string`](../../data-types.md) | Content of the campaign. For example, for contextual ads ||
|| **UTM_TERM**
[`string`](../../data-types.md) | Search condition of the campaign. For example, keywords for contextual advertising ||
||**PARENT_ID_...** | Relationship fields.

If there are SPAs related to companies in Bitrix24, there is a field for each such SPA that stores the relationship between this SPA and the company. The field itself stores the identifier of the SPA element ||
|| **PHONE**
[`crm_multifield[]`](../data-types.md) | Phone. Multiple ||
|| **EMAIL**
[`crm_multifield[]`](../data-types.md) | E-mail. Multiple ||
|| **WEB**
[`crm_multifield[]`](../data-types.md) | Website. Multiple ||
|| **IM**
[`crm_multifield[]`](../data-types.md) | Messenger. Multiple ||
|| **LINK**
[`crm_multifield[]`](../data-types.md) | LINK. Multiple ||
||**UF_...**  | Custom fields. For example, `UF_CRM_25534736`.

Depending on the Bitrix24 settings, companies may have a set of custom fields of specific types.

You can add a custom field to a company using the method [crm.company.userfield.add](./userfields/crm-company-userfield-add.md) ||
|#

{% note info " " %}

To change the address and banking details of the company, use the methods for [requisites](../requisites/index.md)

{% endnote %}

### Parameter params {#parameter-params}

#|
|| **Name**
`type` | **Description** ||
|| **REGISTER_SONET_EVENT**
[`boolean`](../../data-types.md) | Register a notification when the responsible user changes. Possible values:
- `Y` — yes
- `N` — no

Default is `N` ||
|| **REGISTER_HISTORY_EVENT**
[`boolean`](../../data-types.md) | Whether to record the company update in the history. Possible values:
- `Y` — yes
- `N` — no

Default is `Y` ||
|#

## Code Examples

{% include [Example Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":43,"fields":{"CURRENCY_ID":"EUR","REVENUE":500000,"EMPLOYEES":"EMPLOYEES_3"},"params":{"REGISTER_SONET_EVENT":"Y","REGISTER_HISTORY_EVENT":"Y"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.company.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":43,"fields":{"CURRENCY_ID":"EUR","REVENUE":500000,"EMPLOYEES":"EMPLOYEES_3"},"params":{"REGISTER_SONET_EVENT":"Y","REGISTER_HISTORY_EVENT":"Y"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.company.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'crm.company.update',
        params: {
          id: 43,
          fields: {
            CURRENCY_ID: 'USD',
            REVENUE: 500000,
            EMPLOYEES: 'EMPLOYEES_3',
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
        console.info('Company updated:', result)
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
      async function updateCompany() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.company.update',
            params: {
              id: 43,
              fields: {
                CURRENCY_ID: 'USD',
                REVENUE: 500000,
                EMPLOYEES: 'EMPLOYEES_3',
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
          console.info('Company updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateCompany)
    </script>
    ```

- PHP

    ```php
    $id = readline("Enter ID");
    
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.company.update',
                [
                    'id' => $id,
                    'fields' => [
                        'CURRENCY_ID' => 'EUR',
                        'REVENUE' => 500000,
                        'EMPLOYEES' => 'EMPLOYEES_3',
                    ],
                    'params' => ['REGISTER_SONET_EVENT' => 'Y'],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        if ($result->error()) {
            error_log($result->error());
        } else {
            echo 'Success: ' . print_r($result->data(), true);
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating company: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    var id = prompt("Enter ID");
    BX24.callMethod(
        "crm.company.update",
        {
            id: id,
            fields:
            {
                "CURRENCY_ID": "EUR",
                "REVENUE" : 500000,
                "EMPLOYEES": "EMPLOYEES_3"
            },
            params: { "REGISTER_SONET_EVENT": "Y" }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
            {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.company.update',
        [
            'id' => 43,
            'fields' => [
                'CURRENCY_ID' => 'EUR',
                'REVENUE' => 500000,
                'EMPLOYEES' => 'EMPLOYEES_3',
            ],
            'params' => [
                'REGISTER_SONET_EVENT' => 'Y',
                'REGISTER_HISTORY_EVENT' => 'Y',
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
    res, err := client.Core().Call(ctx, "crm.company.update", b24.Params{
    	"id": 43,
    	"fields": b24.Params{
    		"CURRENCY_ID": "EUR",
    		"REVENUE":     500000,
    		"EMPLOYEES":   "EMPLOYEES_3",
    	},
    	"params": b24.Params{
    		"REGISTER_SONET_EVENT":   "Y",
    		"REGISTER_HISTORY_EVENT": "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.company.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 43,
        "fields": {
            "CURRENCY_ID": "EUR",
            "REVENUE": 500000,
            "EMPLOYEES": "EMPLOYEES_3"
        },
        "params": {"REGISTER_SONET_EVENT": "Y", "REGISTER_HISTORY_EVENT": "Y"}
    });
    let result: Value = client.call_json("crm.company.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1769499930,
        "finish": 1769499931.074515,
        "duration": 1.0745151042938232,
        "processing": 1,
        "date_start": "2026-01-27T10:45:30+01:00",
        "date_finish": "2026-01-27T10:45:31+01:00",
        "operating_reset_at": 1769500530,
        "operating": 0.2604348659515381
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Root element of the response, returns `true` on success ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "Company is not found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `ID is not defined or invalid.` | The company identifier is not passed or is invalid ||
|| `400` | Empty value | `Company is not found` | The company was not found ||
|| `400` | Empty value | `Parameter 'fields' must be array.` | The `fields` parameter is not an object ||
|| `400` | Empty value | `Parameter 'params' must be array.` | The `params` parameter is not an object ||
|| `400` | Empty value | `Access denied.` | The user does not have "Edit" access permission for companies ||
|| `400` | Empty value | `Disk quota exceeded.` | Not enough free space to update the company ||
|| `400` | `ERROR_CORE` | `The field "Work E-mail" contains an incorrect address.<br>` | An invalid email address is passed ||
|#

{% include [system errors](./../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-company-add.md)
- [{#T}](./crm-company-get.md)
- [{#T}](./crm-company-list.md)
- [{#T}](./crm-company-delete.md)
- [{#T}](./crm-company-fields.md)
- [{#T}](../../../tutorials/crm/how-to-edit-crm-objects/how-to-change-email-or-phone.md)
