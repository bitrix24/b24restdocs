# Create a New Deal crm.deal.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
> 
> Who can execute the method: any user with "add" access permission for deals

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.deal.add](../rest-v3/items/crm-entity-add-rest-v3.md).

{% endnote %}

The method `crm.deal.add` creates a new deal.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **fields**
[`object`](../../data-types.md) | Object format:

```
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

The list of available fields is described [below](#fields)
||
|| **params**
[`object`](../../data-types.md) | Object containing an additional set of parameters ([detailed description](#params)) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **TITLE**
[`string`](../../data-types.md) | Deal title.

By default, it is generated using the template `Deal #{id}`, where `id` is the element identifier
||
|| **TYPE_ID**
[`crm_status`](../data-types.md) | String identifier of the deal type. 

The list of available deal types can be obtained using the method [crm.status.list](../status/crm-status-list.md) with the filter `{ ENTITY_ID: 'DEAL_TYPE' }`.

By default — the first available deal type
||
|| **CATEGORY_ID**
[`crm_category`](../data-types.md) | Funnel identifier. Must be greater than or equal to 0.

The list of available funnels can be obtained using the method [crm.category.list](../universal/category/crm-category-list.md) by passing `entityTypeId = 2`.

By default — the default funnel identifier
||
|| **STAGE_ID**
[`crm_status`](../data-types.md) | Deal stage. 

The list of available stages can be obtained using the method [crm.status.list](../status/crm-status-list.md) with the filter:
- `{ ENTITY_ID: "DEAL_STAGE" }` — if the deal is in the general funnel (direction)
- `{ ENTITY_ID: "DEAL_STAGE_{categoryId}" }` — if the deal is not in the general funnel, where `categoryId` is the identifier of the deal [funnel](../universal/category/index.md)  

By default — the first available stage relative to the funnel ||
|| **IS_RECURRING**
[`char`](../../data-types.md) | Indicates whether the deal is a template for a recurring deal. Possible values:
- `Y` — yes
- `N` — no

By default `N`
||
|| **IS_RETURN_CUSTOMER**
[`char`](../../data-types.md) | Indicates whether the deal is a repeat. Possible values:
- `Y` — yes
- `N` — no

By default `N`
||
|| **IS_REPEATED_APPROACH**
[`char`](../../data-types.md) | Indicates whether the deal is a repeated approach. Possible values:
- `Y` — yes
- `N` — no

By default `N`
||
|| **PROBABILITY**
[`integer`](../../data-types.md) | Probability, % ||
|| **CURRENCY_ID**
[`crm_currency`](../data-types.md#crm_currency) | Currency. 

The list of available currencies can be obtained using the method [crm.currency.list](../currency/crm-currency-list.md)
||
|| **OPPORTUNITY**
[`double`](../../data-types.md) | Amount. 

By default `0.00` ||
|| **IS_MANUAL_OPPORTUNITY**
[`char`](../../data-types.md) | Indicates whether manual calculation of the amount is enabled. Possible values:
- `Y` — yes
- `N` — no

By default `N`
||
|| **TAX_VALUE**
[`double`](../../data-types.md) | Tax amount.

By default `0.00`
||
|| **COMPANY_ID**
[`crm_company`](../data-types.md) | Identifier of the company associated with the deal.

The list of companies can be obtained using the method [crm.item.list](../universal/crm-item-list.md) by passing `entityTypeId = 4`
||
|| **CONTACT_ID**
[`crm_contact`](../data-types.md) | Contact. Deprecated ||
|| **CONTACT_IDS**
[`crm_contact[]`](../data-types.md) | List of contacts associated with the deal.

The list of contacts can be obtained using the method [crm.item.list](../universal/crm-item-list.md) by passing `entityTypeId = 3`
||
|| **BEGINDATE**
[`date`](../../data-types.md) | Start date. 

By default — the date the deal is created ||
|| **CLOSEDATE**
[`date`](../../data-types.md) | Close date. 

By default — the date the deal is created plus 7 days
||
|| **OPENED**
[`char`](../../data-types.md) | Is the deal available to everyone? Possible values:
- `Y` — yes
- `N` — no

By default `Y`. The default value can be changed in the CRM settings
||
|| **CLOSED**
[`char`](../../data-types.md) | Is the deal closed? Possible values:
- `Y` — yes
- `N` — no

By default `N`
||
|| **COMMENTS**
[`string`](../../data-types.md) | Comment. Supports bb-codes ||
|| **ASSIGNED_BY_ID**
[`user`](../../data-types.md) | Responsible person. 

By default — the user calling this method
||
|| **SOURCE_ID**
[`crm_status`](../data-types.md) | String identifier of the source type. 

The list of available sources can be obtained using the method [crm.status.list](../status/crm-status-list.md) with the filter `{ ENTITY_ID: "SOURCE" }`.

By default — the first available source type
||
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
[`string`](../../data-types.md) | Traffic type. Possible values:
- `CPC` — ads
- `CPM` — banners 
||
|| **UTM_CAMPAIGN**
[`string`](../../data-types.md) | Advertising campaign designation ||
|| **UTM_CONTENT**
[`string`](../../data-types.md) | Campaign content. For example, for contextual ads ||
|| **UTM_TERM**
[`string`](../../data-types.md) | Campaign search term. For example, keywords for contextual advertising ||
|| **TRACE**
[`string`](../../data-types.md) | Information for Sales Intelligence — read more in the article [{#T}](../../../tutorials/crm/how-to-use-analitycs/info-to-analitics.md) ||
|| **UF_CRM_...** | Custom fields. For example, `UF_CRM_25534736`. 

Depending on the portal settings, deals may have a set of custom fields of specific types. 

You can add a custom field to a deal using the method [crm.deal.userfield.add](./user-defined-fields/crm-deal-userfield-add.md) ||
|| **PARENT_ID_...**
[`crm_entity`](../data-types.md) | Relationship fields. 

If there are smart processes related to deals on the portal, each such smart process has a field that stores the relationship between this smart process and the deal. The field itself stores the identifier of the element of that smart process. 

For example, the field `PARENT_ID_153` — relationship with the smart process `entityTypeId=153`, stores the identifier of the element of this smart process related to the current deal ||
|#

### Parameter params {#params}

#|
|| **Name**
`type` | **Description** ||
|| **REGISTER_SONET_EVENT** 
[`boolean`](../../data-types.md) | Should the event of adding a deal be registered in the activity stream? Possible values:
- `Y` — yes
- `N` — no

By default `Y` ||
|#

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"FIELDS":{"TITLE":"New Deal #1","TYPE_ID":"COMPLEX","CATEGORY_ID":0,"STAGE_ID":"PREPARATION","IS_RECURRING":"N","IS_RETURN_CUSTOMER":"Y","IS_REPEATED_APPROACH":"Y","PROBABILITY":99,"CURRENCY_ID":"EUR","OPPORTUNITY":1000000,"IS_MANUAL_OPPORTUNITY":"Y","TAX_VALUE":0.10,"COMPANY_ID":9,"CONTACT_IDS":[84,83],"BEGINDATE":"'"$(date --iso-8601=seconds)"'","CLOSEDATE":"'"$(date --iso-8601=seconds --date='+10 days')"'", "OPENED":"Y","CLOSED":"N","COMMENTS":"Example comment","SOURCE_ID":"CALLBACK","SOURCE_DESCRIPTION":"Additional information about the source","ADDITIONAL_INFO":"Additional information","UTM_SOURCE":"google","UTM_MEDIUM":"CPC","PARENT_ID_1220":22,"UF_CRM_1721244482250":"Hello World!"},"PARAMS":{"REGISTER_SONET_EVENT":"N"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"FIELDS":{"TITLE":"New Deal #1","TYPE_ID":"COMPLEX","CATEGORY_ID":0,"STAGE_ID":"PREPARATION","IS_RECURRING":"N","IS_RETURN_CUSTOMER":"Y","IS_REPEATED_APPROACH":"Y","PROBABILITY":99,"CURRENCY_ID":"EUR","OPPORTUNITY":1000000,"IS_MANUAL_OPPORTUNITY":"Y","TAX_VALUE":0.10,"COMPANY_ID":9,"CONTACT_IDS":[84,83],"BEGINDATE":"'"$(date --iso-8601=seconds)"'","CLOSEDATE":"'"$(date --iso-8601=seconds --date='+10 days')"'", "OPENED":"Y","CLOSED":"N","COMMENTS":"Example comment","SOURCE_ID":"CALLBACK","SOURCE_DESCRIPTION":"Additional information about the source","ADDITIONAL_INFO":"Additional information","UTM_SOURCE":"google","UTM_MEDIUM":"CPC","PARENT_ID_1220":22,"UF_CRM_1721244482250":"Hello World!"},"PARAMS":{"REGISTER_SONET_EVENT":"N"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    const day = 60 * 60 * 24 * 1000

    const now = new Date()
    const after10Days = new Date(now.getTime() + 10 * day)

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'crm.deal.add',
        params: {
          fields: {
            TITLE: 'New deal #1',
            TYPE_ID: 'COMPLEX',
            CATEGORY_ID: 0,
            STAGE_ID: 'PREPARATION',
            IS_RECURRING: 'N',
            IS_RETURN_CUSTOMER: 'Y',
            IS_REPEATED_APPROACH: 'Y',
            PROBABILITY: 99,
            CURRENCY_ID: 'EUR',
            OPPORTUNITY: 1000000,
            IS_MANUAL_OPPORTUNITY: 'Y',
            TAX_VALUE: 0.10,
            COMPANY_ID: 9,
            CONTACT_IDS: [84, 83],
            BEGINDATE: now.toISOString(),
            CLOSEDATE: after10Days.toISOString(),
            OPENED: 'Y',
            CLOSED: 'N',
            COMMENTS: '[B]Sample comment[/B]',
            SOURCE_ID: 'CALLBACK',
            SOURCE_DESCRIPTION: 'Additional information about the source',
            ADDITIONAL_INFO: 'Additional information',
            UTM_SOURCE: 'google',
            UTM_MEDIUM: 'CPC',
            PARENT_ID_1220: 22,
            UF_CRM_1721244482250: 'Hello world!',
          },
          params: {
            REGISTER_SONET_EVENT: 'N',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created deal id:', result)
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
      async function addDeal() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const day = 60 * 60 * 24 * 1000

          const now = new Date()
          const after10Days = new Date(now.getTime() + 10 * day)

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.add',
            params: {
              fields: {
                TITLE: 'New deal #1',
                TYPE_ID: 'COMPLEX',
                CATEGORY_ID: 0,
                STAGE_ID: 'PREPARATION',
                IS_RECURRING: 'N',
                IS_RETURN_CUSTOMER: 'Y',
                IS_REPEATED_APPROACH: 'Y',
                PROBABILITY: 99,
                CURRENCY_ID: 'EUR',
                OPPORTUNITY: 1000000,
                IS_MANUAL_OPPORTUNITY: 'Y',
                TAX_VALUE: 0.10,
                COMPANY_ID: 9,
                CONTACT_IDS: [84, 83],
                BEGINDATE: now.toISOString(),
                CLOSEDATE: after10Days.toISOString(),
                OPENED: 'Y',
                CLOSED: 'N',
                COMMENTS: '[B]Sample comment[/B]',
                SOURCE_ID: 'CALLBACK',
                SOURCE_DESCRIPTION: 'Additional information about the source',
                ADDITIONAL_INFO: 'Additional information',
                UTM_SOURCE: 'google',
                UTM_MEDIUM: 'CPC',
                PARENT_ID_1220: 22,
                UF_CRM_1721244482250: 'Hello world!',
              },
              params: {
                REGISTER_SONET_EVENT: 'N',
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
          console.info('Created deal id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addDeal)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.add(
            fields={
                "TITLE": "Enterprise License Renewal",
                "TYPE_ID": "SALE",
                "CATEGORY_ID": 0,
                "STAGE_ID": "NEW",
                "CURRENCY_ID": "USD",
                "OPPORTUNITY": 25000,
                "IS_MANUAL_OPPORTUNITY": "Y",
                "ASSIGNED_BY_ID": 1,
                "OPENED": "Y",
                "COMMENTS": "Renewal negotiation in progress",
                "SOURCE_ID": "WEB",
                "UTM_SOURCE": "google",
                "UTM_MEDIUM": "cpc",
                "UTM_CAMPAIGN": "q2_pipeline",
            },
            params={"REGISTER_SONET_EVENT": "Y"},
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
        $fields = [
            'TITLE' => 'New Deal',
            'TYPE_ID' => 'GIG',
            'CATEGORY_ID' => '1',
            'STAGE_ID' => 'C1:NEW',
            'CURRENCY_ID' => 'USD',
            'OPPORTUNITY' => '10000',
            'BEGINDATE' => (new DateTime())->format(DateTime::ATOM),
            'CLOSEDATE' => (new DateTime('+1 month'))->format(DateTime::ATOM),
            'COMMENTS' => 'This is a test deal.',
        ];
        $params = [
            'REGISTER_SONET_EVENT' => 'Y',
        ];
        $result = $serviceBuilder
            ->getCRMScope()
            ->deal()
            ->add($fields, $params);
        print($result->getId());
    } catch (Throwable $e) {
        print('Error: ' . $e->getMessage());
    }
    ```

- BX24.js

    ```js
    const day = 60 * 60 * 24 * 1000;
  
    const now = new Date();
    const after10Days = new Date(now.getTime() + 10 * day);

    BX24.callMethod(
        'crm.deal.add',
        {
            fields: {
                TITLE: "New Deal #1",
                TYPE_ID: "COMPLEX",
                CATEGORY_ID: 0,
                STAGE_ID: "PREPARATION",
                IS_RECURRING: "N",
                IS_RETURN_CUSTOMER: "Y",
                IS_REPEATED_APPROACH: "Y",
                PROBABILITY: 99,
                CURRENCY_ID: "EUR",
                OPPORTUNITY: 1000000,
                IS_MANUAL_OPPORTUNITY: "Y",
                TAX_VALUE: 0.10,
                COMPANY_ID: 9,
                CONTACT_IDS: [84, 83],
                BEGINDATE: now.toISOString(),
                CLOSEDATE: after10Days.toISOString(),
                OPENED: "Y",
                CLOSED: "N",
                COMMENTS: "[B]Example comment[/B]",
                SOURCE_ID: "CALLBACK",
                SOURCE_DESCRIPTION: "Additional information about the source",
                ADDITIONAL_INFO: "Additional information",
                UTM_SOURCE: "google",
                UTM_MEDIUM: "CPC",
                PARENT_ID_1220: 22,
                UF_CRM_1721244482250: "Hello World!",
            },
            params: {
                REGISTER_SONET_EVENT: "N",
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
        'crm.deal.add',
        [
            'FIELDS' => [
                'TITLE' => 'New Deal #1',
                'TYPE_ID' => 'COMPLEX',
                'CATEGORY_ID' => 0,
                'STAGE_ID' => 'PREPARATION',
                'IS_RECURRING' => 'N',
                'IS_RETURN_CUSTOMER' => 'Y',
                'IS_REPEATED_APPROACH' => 'Y',
                'PROBABILITY' => 99,
                'CURRENCY_ID' => 'EUR',
                'OPPORTUNITY' => 1000000,
                'IS_MANUAL_OPPORTUNITY' => 'Y',
                'TAX_VALUE' => 0.10,
                'COMPANY_ID' => 9,
                'CONTACT_IDS' => [84, 83],
                'BEGINDATE' => (new DateTime())->format(DateTime::ATOM),
                'CLOSEDATE' => (new DateTime('+10 days'))->format(DateTime::ATOM),
                'OPENED' => 'Y',
                'CLOSED' => 'N',
                'COMMENTS' => 'Example comment',
                'SOURCE_ID' => 'CALLBACK',
                'SOURCE_DESCRIPTION' => 'Additional information about the source',
                'ADDITIONAL_INFO' => 'Additional information',
                'UTM_SOURCE' => 'google',
                'UTM_MEDIUM' => 'CPC',
                'PARENT_ID_1220' => 22,
                'UF_CRM_1721244482250' => 'Hello World!',
            ],
            'PARAMS' => [
                'REGISTER_SONET_EVENT' => 'N',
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
    res, err := client.Core().Call(ctx, "crm.deal.add", b24.Params{
    	"fields": b24.Params{
    		"TITLE":                 "New Deal #1",
    		"TYPE_ID":               "COMPLEX",
    		"CATEGORY_ID":           0,
    		"STAGE_ID":              "PREPARATION",
    		"IS_RECURRING":          "N",
    		"IS_RETURN_CUSTOMER":    "Y",
    		"IS_REPEATED_APPROACH":  "Y",
    		"PROBABILITY":           99,
    		"CURRENCY_ID":           "EUR",
    		"OPPORTUNITY":           1000000,
    		"IS_MANUAL_OPPORTUNITY": "Y",
    		"TAX_VALUE":             0.10,
    		"COMPANY_ID":            9,
    		"CONTACT_IDS":           []int{84, 83},
    		"BEGINDATE":             time.Now().Format(time.RFC3339),
    		"CLOSEDATE":             time.Now().AddDate(0, 0, 10).Format(time.RFC3339),
    		"OPENED":                "Y",
    		"CLOSED":                "N",
    		"COMMENTS":              "Example comment",
    		"SOURCE_ID":             "CALLBACK",
    		"SOURCE_DESCRIPTION":    "Additional information about the source",
    		"ADDITIONAL_INFO":       "Additional information",
    		"UTM_SOURCE":            "google",
    		"UTM_MEDIUM":            "CPC",
    		"PARENT_ID_1220":        22,
    		"UF_CRM_1721244482250":  "Hello World!",
    	},
    	"params": b24.Params{
    		"REGISTER_SONET_EVENT": "N",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.add: %w", err)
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
        "FIELDS": {
            "TITLE": "New Deal #1",
            "TYPE_ID": "COMPLEX",
            "CATEGORY_ID": 0,
            "STAGE_ID": "PREPARATION",
            "IS_RECURRING": "N",
            "IS_RETURN_CUSTOMER": "Y",
            "IS_REPEATED_APPROACH": "Y",
            "PROBABILITY": 99,
            "CURRENCY_ID": "EUR",
            "OPPORTUNITY": 1000000,
            "IS_MANUAL_OPPORTUNITY": "Y",
            "TAX_VALUE": 0.1,
            "COMPANY_ID": 9,
            "CONTACT_IDS": [84, 83],
            "BEGINDATE": "2030-03-01T12:00:00+03:00",
            "CLOSEDATE": "2030-03-11T12:00:00+03:00",
            "OPENED": "Y",
            "CLOSED": "N",
            "COMMENTS": "Example comment",
            "SOURCE_ID": "CALLBACK",
            "SOURCE_DESCRIPTION": "Additional information about the source",
            "ADDITIONAL_INFO": "Additional information",
            "UTM_SOURCE": "google",
            "UTM_MEDIUM": "CPC",
            "PARENT_ID_1220": 22,
            "UF_CRM_1721244482250": "Hello World!"
        },
        "PARAMS": {"REGISTER_SONET_EVENT": "N"}
    });
    let result: Value = client.call_json("crm.deal.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 394,
    "time": {
        "start": 1725013197.635808,
        "finish": 1725013198.580873,
        "duration": 0.9450650215148926,
        "processing": 0.6822988986968994,
        "date_start": "2024-08-30T12:19:57+02:00",
        "date_finish": "2024-08-30T12:19:58+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Root element of the response, contains the identifier of the created deal ||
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
|| Empty value | `Parameter 'fields' must be array` | The parameter `fields` is not an object ||
|| Empty value | `Parameter 'params' must be array` | The parameter `params` is not an object ||
|| Empty value | `Access denied` | The user does not have permission to "add" deals ||
|| Empty value | Disk resource exhausted |> ||
|| Empty value | Invalid value for the "Currency" field |> ||
|#

{% include [system errors](./../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-deal-update.md)
- [{#T}](./crm-deal-get.md)
- [{#T}](./crm-deal-list.md)
- [{#T}](./crm-deal-delete.md)
- [{#T}](./crm-deal-fields.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-deal-with-choice-of-requisite.md)