# Update Deal crm.deal.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
> 
> Who can execute the method: any user with "edit" access permission for deals

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.deal.update](../rest-v3/items/crm-entity-update-rest-v3.md).

{% endnote %}

The method `crm.deal.update` updates an existing deal.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | The identifier of the deal.

The identifier can be obtained using the methods [crm.deal.list](./crm-deal-list.md) or [crm.deal.add](./crm-deal-add.md) ||
|| **fields**
[`object`](../../data-types.md) | An object in the following format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

where:
- `field_n` — the name of the field
- `value_n` — the new value of the field

The list of available fields is described [below](#fields).

An incorrect field in `fields` will be ignored.

Only those fields that need to be changed should be passed in `fields`.
||
|| **params** 
[`object`](../../data-types.md)| A set of additional parameters ([detailed description](#params)) ||
|#

### Fields Parameter {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **TITLE**
[`string`](../../data-types.md) | The title of the deal ||
|| **TYPE_ID**
[`crm_status`](../data-types.md) | The string identifier of the deal type.

The list of available deal types can be found using the method [crm.status.list](../status/crm-status-list.md) with the filter `{ ENTITY_ID: 'DEAL_TYPE' }` ||
|| **STAGE_ID**
[`crm_status`](../data-types.md) | The stage of the deal.

The list of available stages can be found using the method [crm.status.list](../status/crm-status-list.md) with the filter:
- `{ ENTITY_ID: "DEAL_STAGE" }` — if the deal is in the general Sales Funnel
- `{ ENTITY_ID: "DEAL_STAGE_{categoryId}" }` — if the deal is not in the general Sales Funnel, where `categoryId` is the identifier of the [Sales Funnel](../universal/category/index.md) and equals the `CATEGORY_ID` of the deal.
  
The method does not move the deal to another Sales Funnel. It ignores the `CATEGORY_ID` field and does not write a stage from another Sales Funnel to `STAGE_ID`. In both cases, the method returns `true`, and the deal stays in the same Sales Funnel at the same stage.

To move a deal to another Sales Funnel, use the REST 3.0 method [crm.deal.update](../rest-v3/items/crm-entity-update-rest-v3.md) and pass the `categoryId` and `stageId` of the new Sales Funnel in a single request.
||
|| **IS_RECURRING**
[`char`](../../data-types.md) | Indicates whether the deal is a template for a recurring deal. Possible values:
- `Y` — yes
- `N` — no ||
|| **IS_RETURN_CUSTOMER**
[`char`](../../data-types.md) | Indicates whether the deal is a repeat. Possible values:
- `Y` — yes
- `N` — no ||
|| **IS_REPEATED_APPROACH**
[`char`](../../data-types.md) | Indicates whether the deal is a repeated approach. Possible values:
- `Y` — yes
- `N` — no
||
|| **PROBABILITY**
[`integer`](../../data-types.md) | Probability, % ||
|| **CURRENCY_ID**
[`crm_currency`](../data-types.md#crm_currency) | Currency.

The list of available currencies can be found using the method [crm.currency.list](../currency/crm-currency-list.md)
||
|| **OPPORTUNITY**
[`double`](../../data-types.md) | Amount ||
|| **IS_MANUAL_OPPORTUNITY**
[`char`](../../data-types.md) | Indicates whether manual calculation of the amount is enabled. Possible values:
- `Y` — yes
- `N` — no ||
|| **TAX_VALUE**
[`double`](../../data-types.md) | Tax amount ||
|| **COMPANY_ID**
[`crm_company`](../data-types.md) | The identifier of the company associated with the deal.

The list of companies can be found using the method [crm.item.list](../universal/crm-item-list.md) by passing `entityTypeId = 4`
||
|| **CONTACT_ID**
[`crm_contact`](../data-types.md) | Contact. Deprecated ||
|| **CONTACT_IDS**
[`crm_contact[]`](../data-types.md) | A list of contacts associated with the deal. The field is completely replaced.

To change individual related contacts, use the methods [crm.deal.contact.items.*](./contacts/index.md).
||
|| **BEGINDATE**
[`date`](../../data-types.md) | Start date ||
|| **CLOSEDATE**
[`date`](../../data-types.md) | End date ||
|| **OPENED**
[`char`](../../data-types.md) | Is the deal available to everyone? Possible values:
- `Y` — yes
- `N` — no ||
|| **CLOSED**
[`char`](../../data-types.md) | Is the deal closed? Possible values:
- `Y` — yes
- `N` — no ||
|| **COMMENTS**
[`string`](../../data-types.md) | Comment. Supports BB codes ||
|| **ASSIGNED_BY_ID**
[`user`](../../data-types.md) | Responsible person ||
|| **SOURCE_ID**
[`crm_status`](../data-types.md) | The string identifier of the source type.

The list of available sources can be found using the method [crm.status.list](../status/crm-status-list.md) with the filter `{ ENTITY_ID: "SOURCE" }` ||
|| **SOURCE_DESCRIPTION**
[`string`](../../data-types.md) | Additional information about the source ||
|| **ADDITIONAL_INFO**
[`string`](../../data-types.md) | Additional information ||
|| **LOCATION_ID**
[`location`](../data-types.md) | Client's location. System field ||
|| **ORIGINATOR_ID**
[`string`](../../data-types.md) | Identifier of the data source.

Used only for linking to an external source
||
|| **ORIGIN_ID**
[`string`](../../data-types.md) | Identifier of the element in the data source.

Used only for linking to an external source
||
|| **UTM_SOURCE**
[`string`](../../data-types.md) | Advertising system (Google-Adwords and others) ||
|| **UTM_MEDIUM**
[`string`](../../data-types.md) | Type of traffic. Possible values:
- `CPC` — ads
- `CPM` — banners
||
|| **UTM_CAMPAIGN**
[`string`](../../data-types.md) | Advertising campaign designation ||
|| **UTM_CONTENT**
[`string`](../../data-types.md) | Content of the campaign. For example, for contextual ads ||
|| **UTM_TERM**
[`string`](../../data-types.md) | Search term of the campaign. For example, keywords for contextual advertising ||
|| **UF_CRM_...** | Custom fields. For example, `UF_CRM_25534736`. 

Depending on the portal settings, deals may have a set of custom fields of specific types. 

Values of multiple fields are passed as an array.
  
To change file fields, it is recommended to use the method [crm.item.update](../universal/crm-item-update.md).

You can add a custom field to a deal using the method [crm.deal.userfield.add](./user-defined-fields/crm-deal-userfield-add.md) ||
|| **PARENT_ID_...**
[`crm_entity`](../data-types.md) | Relationship fields. 

If there are smart processes associated with deals on the portal, there is a field for each such smart process that stores the link between this smart process and the deal. The field itself stores the identifier of the element of that smart process. 

For example, the field `PARENT_ID_153` — link to the smart process `entityTypeId=153`, stores the identifier of the element of this smart process associated with the current deal ||
|#

### Params Parameter {#params}

#|
|| **Name**
`type` | **Description** ||
|| **REGISTER_SONET_EVENT**
[`boolean`](../../data-types.md) | Should the event of the deal change be registered in the live feed? Possible values:
- `Y` — yes
- `N` — no ||
|| **REGISTER_HISTORY_EVENT**
[`boolean`](../../data-types.md) | Should a record be created in the history? Possible values:
- `Y` — yes
- `N` — no ||
|#

{% note tip "Related Methods and Topics" %}

[{#T}](./recurring-deals/crm-deal-recurring-update.md)

{% endnote %}

## Code Examples

{% include [Example Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":123,"FIELDS":{"TITLE":"New Deal Title!","TYPE_ID":"GOODS","STAGE_ID":"WON","IS_RECCURING":"Y","IS_RETURN_CUSTOMER":"Y","OPPORTUNITY":9999.99,"IS_MANUAL_OPPORTUNITY":"Y","ASSIGNED_BY_ID":1,"UF_CRM_1725365197310":"String","PARENT_ID_1032":1},"PARAMS":{"REGISTER_SONET_EVENT":"N","REGISTER_HISTORY_EVENT":"N"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":123,"FIELDS":{"TITLE":"New Deal Title!","TYPE_ID":"GOODS","STAGE_ID":"WON","IS_RECCURING":"Y","IS_RETURN_CUSTOMER":"Y","OPPORTUNITY":9999.99,"IS_MANUAL_OPPORTUNITY":"Y","ASSIGNED_BY_ID":1,"UF_CRM_1725365197310":"String","PARENT_ID_1032":1},"PARAMS":{"REGISTER_SONET_EVENT":"N","REGISTER_HISTORY_EVENT":"N"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.update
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
        method: 'crm.deal.update',
        params: {
          id: 123,
          fields: {
            TITLE: 'New deal title!',
            TYPE_ID: 'GOODS',
            STAGE_ID: 'WON',
            IS_RECCURING: 'Y',
            IS_RETURN_CUSTOMER: 'Y',
            OPPORTUNITY: 9999.99,
            IS_MANUAL_OPPORTUNITY: 'Y',
            ASSIGNED_BY_ID: 1,
            UF_CRM_1725365197310: 'String',
            PARENT_ID_1032: 1,
          },
          params: {
            REGISTER_SONET_EVENT: 'N',
            REGISTER_HISTORY_EVENT: 'N',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Deal updated:', result)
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
      async function updateDeal() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.update',
            params: {
              id: 123,
              fields: {
                TITLE: 'New deal title!',
                TYPE_ID: 'GOODS',
                STAGE_ID: 'WON',
                IS_RECCURING: 'Y',
                IS_RETURN_CUSTOMER: 'Y',
                OPPORTUNITY: 9999.99,
                IS_MANUAL_OPPORTUNITY: 'Y',
                ASSIGNED_BY_ID: 1,
                UF_CRM_1725365197310: 'String',
                PARENT_ID_1032: 1,
              },
              params: {
                REGISTER_SONET_EVENT: 'N',
                REGISTER_HISTORY_EVENT: 'N',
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
          console.info('Deal updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateDeal)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.update(
            bitrix_id=123,
            fields={
                "TITLE": "Enterprise License Renewal - Negotiation",
                "STAGE_ID": "PREPARATION",
                "OPPORTUNITY": 28000,
                "COMMENTS": "Updated after discovery call",
                "ASSIGNED_BY_ID": 1,
            },
            params={"REGISTER_SONET_EVENT": "Y", "REGISTER_HISTORY_EVENT": "Y"},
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
                'crm.deal.update',
                [
                    'id' => 123,
                    'fields' => [
                        'TITLE'              => "New Deal Title!",
                        'TYPE_ID'            => "GOODS",
                        'STAGE_ID'           => "WON",
                        'IS_RECCURING'       => "Y",
                        'IS_RETURN_CUSTOMER' => "Y",
                        'OPPORTUNITY'        => 9999.99,
                        'IS_MANUAL_OPPORTUNITY' => "Y",
                        'ASSIGNED_BY_ID'     => 1,
                        'UF_CRM_1725365197310' => "String",
                        'PARENT_ID_1032'     => 1,
                    ],
                    'params' => [
                        'REGISTER_SONET_EVENT'   => "N",
                        'REGISTER_HISTORY_EVENT' => "N",
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        if ($response->getError()) {
            echo 'Error: ' . $response->getError();
        } else {
            echo 'Success: ' . print_r($result, true);
            // Your logic for processing data
            processData($result);
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating deal: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.deal.update',
        {
            id: 123,
            fields: {
                TITLE: "New Deal Title!",
                TYPE_ID: "GOODS",
                STAGE_ID: "WON",
                IS_RECCURING: "Y",
                IS_RETURN_CUSTOMER: "Y",
                OPPORTUNITY: 9999.99,
                IS_MANUAL_OPPORTUNITY: "Y",
                ASSIGNED_BY_ID: 1,
                UF_CRM_1725365197310: "String",
                PARENT_ID_1032: 1,
            },
            params: {
                REGISTER_SONET_EVENT: "N",
                REGISTER_HISTORY_EVENT: "N",
            },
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
        'crm.deal.update',
        [
            'ID' => 123,
            'FIELDS' => [
                'TITLE' => 'New Deal Title!',
                'TYPE_ID' => 'GOODS',
                'STAGE_ID' => 'WON',
                'IS_RECCURING' => 'Y',
                'IS_RETURN_CUSTOMER' => 'Y',
                'OPPORTUNITY' => 9999.99,
                'IS_MANUAL_OPPORTUNITY' => 'Y',
                'ASSIGNED_BY_ID' => 1,
                'UF_CRM_1725365197310' => 'String',
                'PARENT_ID_1032' => 1,
            ],
            'PARAMS' => [
                'REGISTER_SONET_EVENT' => 'N',
                'REGISTER_HISTORY_EVENT' => 'N',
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
    res, err := client.Core().Call(ctx, "crm.deal.update", b24.Params{
    	"id": 123,
    	"fields": b24.Params{
    		"TITLE":                 "New Deal Title!",
    		"TYPE_ID":               "GOODS",
    		"STAGE_ID":              "WON",
    		"IS_RECCURING":          "Y",
    		"IS_RETURN_CUSTOMER":    "Y",
    		"OPPORTUNITY":           9999.99,
    		"IS_MANUAL_OPPORTUNITY": "Y",
    		"ASSIGNED_BY_ID":        1,
    		"UF_CRM_1725365197310":  "String",
    		"PARENT_ID_1032":        1,
    	},
    	"params": b24.Params{
    		"REGISTER_SONET_EVENT":   "N",
    		"REGISTER_HISTORY_EVENT": "N",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.update: %w", err)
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
        "ID": 123,
        "FIELDS": {
            "TITLE": "New Deal Title!",
            "TYPE_ID": "GOODS",
            "STAGE_ID": "WON",
            "IS_RECCURING": "Y",
            "IS_RETURN_CUSTOMER": "Y",
            "OPPORTUNITY": 9999.99,
            "IS_MANUAL_OPPORTUNITY": "Y",
            "ASSIGNED_BY_ID": 1,
            "UF_CRM_1725365197310": "String",
            "PARENT_ID_1032": 1
        },
        "PARAMS": {"REGISTER_SONET_EVENT": "N", "REGISTER_HISTORY_EVENT": "N"}
    });
    let result: Value = client.call_json("crm.deal.update", &params).await?;
    ```

{% endlist %}

### Method Explanation

For managing deal contacts, it is not recommended to use the fields `CONTACT_IDS` and `CONTACT_ID`. 

Use the methods [crm.deal.contact.*](./contacts/index.md) for working with a single contact, and the methods [crm.deal.contact.items.*](./contacts/index.md) for working with a group of deal contacts.

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1725365418.056843,
        "finish": 1725365419.671506,
        "duration": 1.6146628856658936,
        "processing": 1.3475170135498047,
        "date_start": "2024-09-03T14:10:18+02:00",
        "date_finish": "2024-09-03T14:10:19+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | The root element of the response, contains `true` in case of success ||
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

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| Empty value | `ID is not defined or invalid` | The parameter `id` is not a positive integer ||
|| Empty value | `Not found` | The deal with the provided `id` does not exist ||
|| Empty value | `Parameter 'fields' must be array` | The parameter `fields` is not an object ||
|| Empty value | `Parameter 'params' must be array` | The parameter `params` is not an object ||
|| Empty value | `Access denied` | The user does not have permission to "edit" deals ||
|| Empty value | Disk resource exhausted |> ||
|| Empty value | Invalid value for the "Currency" field |> ||
|#

{% include [system errors](./../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-deal-add.md)
- [{#T}](./crm-deal-get.md)
- [{#T}](./crm-deal-list.md)
- [{#T}](./crm-deal-delete.md)
- [{#T}](./crm-deal-fields.md)
- [{#T}](../universal/crm-item-update.md)
- [{#T}](../../../tutorials/crm/how-to-edit-crm-objects/how-to-set-paid-date-to-deal.md)