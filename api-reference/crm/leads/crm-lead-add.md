# Create a New Lead crm.lead.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: any user with permission to create leads

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.lead.add](../rest-v3/items/crm-entity-add-rest-v3.md).

{% endnote %}

The method `crm.lead.add` creates a new lead.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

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
[`object`](../../data-types.md) | Optional array of options (`"optionName"=>"value"[, ...]`). The list of possible fields is described [below](#params) ||
|#

### Parameter fields {#fields}
#|
|| **Name**
`type` | **Description** ||
|| **ADDRESS**
[`string`](../../data-types.md) | Address ||
|| **ADDRESS_2**
[`string`](../../data-types.md) | Second line of the address. In some countries, it is customary to split the address into 2 parts ||
|| **ADDRESS_CITY**
[`string`](../../data-types.md) | City ||
|| **ADDRESS_COUNTRY**
[`string`](../../data-types.md) | Country ||
|| **ADDRESS_COUNTRY_CODE**
[`string`](../../data-types.md) | Country code ||
|| **ADDRESS_POSTAL_CODE**
[`string`](../../data-types.md) | Postal code ||
|| **ADDRESS_PROVINCE**
[`string`](../../data-types.md) | Province ||
|| **ADDRESS_REGION**
[`string`](../../data-types.md) | Region ||
|| **ASSIGNED_BY_ID**
[`user`](../../data-types.md) | Responsible person ||
|| **BIRTHDATE**
[`date`](../../data-types.md) | Birthdate ||
|| **COMMENTS**
[`string`](../../data-types.md) | Comments ||
|| **COMPANY_ID**
[`crm_company`](../data-types.md) | Link the lead to a company ||
|| **COMPANY_TITLE**
[`string`](../../data-types.md) | Company name as specified in the corresponding lead field. To link an existing company, pass its id in the COMPANY_ID field ||
|| **CONTACT_ID**
[`crm_contact`](../data-types.md) | Link the lead to a contact ||
|| **CONTACT_IDS**
[`crm_contact`](../data-types.md) | List of contacts linked to the lead.

Contacts can be added or removed using the group of methods [crm.lead.contact.*](./management-communication/index.md) ||
|| **CURRENCY_ID**
[`crm_currency`](../../data-types.md) | Currency identifier ||
|| **EMAIL**
[`crm_multifield`](../data-types.md) | Email address. Multiple ||
|| **HONORIFIC**
[`crm_status`](../data-types.md) | Salutation ||
|| **IM**
[`crm_multifield`](../data-types.md) | Messenger. Multiple ||
|| **LINK**
[`crm_multifield`](../data-types.md) | User ID linked through Open Channels. Multiple ||
|| **LAST_NAME**
[`string`](../../data-types.md) | Last name ||
|| **NAME**
[`string`](../../data-types.md) | First name ||
|| **SECOND_NAME**
[`string`](../../data-types.md) | Middle name ||
|| **OPENED**
[`char`](../../data-types.md) | Indicator of lead availability for everyone. Acceptable values are `Y` or `N`.||
|| **OPPORTUNITY**
[`double`](../../data-types.md) | Amount ||
|| **IS_MANUAL_OPPORTUNITY**
[`char`](../../data-types.md) | Indicator of manual calculation mode for the amount. Acceptable values are Y or N||
|| **ORIGINATOR_ID**
[`string`](../../data-types.md) | Identifier of the data source.

Used only for linking to an external source ||
|| **ORIGIN_ID**
[`string`](../../data-types.md) | Identifier of the item in the data source. Used only for linking to an external source ||
|| **PHONE**
[`crm_multifield`](../data-types.md) | Phone. Multiple ||
|| **POST**
[`string`](../../data-types.md) | Position ||
|| **SOURCE_DESCRIPTION**
[`string`](../../data-types.md) | Description of the source ||
|| **SOURCE_ID**
[`crm_status`](../data-types.md) | Identifier of the source. 
Default values:

#|
||SOURCE_ID|Name||
||CALL|Call||
||EMAIL|E-mail||
||WEB|Website||
||ADVERTISING|Advertising||
||PARTNER|Existing client||
||RECOMMENDATION|By recommendation||
||TRADE_SHOW|Trade show||
||WEBFORM|CRM form||
||CALLBACK|Callback||
||RC_GENERATOR|Sales generator||
||STORE|Online store||
||OTHER|Other||
|#

The list of all possible identifiers from the directory can be obtained using the method [crm.status.list](../status/crm-status-list.md) with the filter `filter[ENTITY_ID]=SOURCE`.

If the parameter is not passed, the lead is created without a source ||
|| **STATUS_DESCRIPTION**
[`string`](../../data-types.md) | Additional information about the stage ||
|| **STATUS_ID**
[`crm_status`](../data-types.md) | Identifier of the lead stage. Default stages:

#|
||STATUS_ID|Name||
||NEW | Unprocessed||
||IN_PROCESS | In process||
||PROCESSED | Processed||
||JUNK | Low-quality lead||
||CONVERTED | High-quality lead||
|#

The list of all possible stages from the directory can be obtained using the method [crm.status.list](../status/crm-status-list.md) with the filter `filter[ENTITY_ID]=STATUS` ||
|| **TITLE**
[`string`](../../data-types.md) | Lead title ||
|| **UTM_CAMPAIGN**
[`string`](../../data-types.md) | Advertising campaign designation ||
|| **UTM_CONTENT**
[`string`](../../data-types.md) | Content of the campaign. For example, for contextual ads ||
|| **UTM_MEDIUM**
[`string`](../../data-types.md) | Type of traffic. CPC (ads), CPM (banners) ||
|| **UTM_SOURCE**
[`string`](../../data-types.md) | Advertising system. Google Ads, Bing Ads, etc. ||
|| **UTM_TERM**
[`string`](../../data-types.md) | Search condition of the campaign. For example, keywords for contextual advertising ||
|| **WEB**
[`crm_multifield`](../data-types.md) | Website. Multiple ||
|| **UF_...** | Custom fields. For example, `UF_CRM_25534736`.  

Depending on the portal settings, leads may have a set of custom fields of defined types. 

To create, modify, or delete custom fields in leads, use the methods [crm.lead.userfield.*](./userfield/index.md) ||
|#

{% note info %}

Additionally, to find out the required format of fields, you can execute the method [crm.lead.fields](crm-lead-fields.md) and check the format of the incoming values of these fields. 

{% endnote %}

{% note info %}

When adding a lead, you cannot explicitly set the indicator for a repeat lead (the `IS_RETURN_CUSTOMER` field), however, this field automatically takes the value Y if you specify a value for `COMPANY_ID` or `CONTACT_ID` when adding the lead.

{% endnote %}

### Parameter params {#params}
#|
|| **Name**
`type`  | **Description** ||
|| **REGISTER_SONET_EVENT**
[`boolean`](../../data-types.md) | Flag `Y`/`N` - register the lead addition event. Additionally, a notification will be sent to the responsible person for the lead ||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"TITLE":"IP Titov","NAME":"Gleb","SECOND_NAME":"Egorovich","LAST_NAME":"Titov","STATUS_ID":"NEW","OPENED":"Y","ASSIGNED_BY_ID":1,"CURRENCY_ID":"USD","OPPORTUNITY":12500,"PHONE":[{"VALUE":"555888","VALUE_TYPE":"WORK"}],"WEB":[{"VALUE":"www.mysite.com","VALUE_TYPE":"WORK"}]},"params":{"REGISTER_SONET_EVENT":"Y"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.lead.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"TITLE":"IP Titov","NAME":"Gleb","SECOND_NAME":"Egorovich","LAST_NAME":"Titov","STATUS_ID":"NEW","OPENED":"Y","ASSIGNED_BY_ID":1,"CURRENCY_ID":"USD","OPPORTUNITY":12500,"PHONE":[{"VALUE":"555888","VALUE_TYPE":"WORK"}],"WEB":[{"VALUE":"www.mysite.com","VALUE_TYPE":"WORK"}]},"params":{"REGISTER_SONET_EVENT":"Y"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.lead.add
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
        method: 'crm.lead.add',
        params: {
          fields: {
            TITLE: 'Sole proprietor Titov',
            NAME: 'Gleb',
            SECOND_NAME: 'Egorovich',
            LAST_NAME: 'Titov',
            STATUS_ID: 'NEW',
            OPENED: 'Y',
            ASSIGNED_BY_ID: 1,
            CURRENCY_ID: 'USD',
            OPPORTUNITY: 12500,
            PHONE: [
              {
                VALUE: '555888',
                VALUE_TYPE: 'WORK',
              },
            ],
            WEB: [
              {
                VALUE: 'www.mysite.com',
                VALUE_TYPE: 'WORK',
              },
            ],
          },
          params: {
            REGISTER_SONET_EVENT: 'Y',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created lead id:', result)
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
      async function addLead() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.lead.add',
            params: {
              fields: {
                TITLE: 'Sole proprietor Titov',
                NAME: 'Gleb',
                SECOND_NAME: 'Egorovich',
                LAST_NAME: 'Titov',
                STATUS_ID: 'NEW',
                OPENED: 'Y',
                ASSIGNED_BY_ID: 1,
                CURRENCY_ID: 'USD',
                OPPORTUNITY: 12500,
                PHONE: [
                  {
                    VALUE: '555888',
                    VALUE_TYPE: 'WORK',
                  },
                ],
                WEB: [
                  {
                    VALUE: 'www.mysite.com',
                    VALUE_TYPE: 'WORK',
                  },
                ],
              },
              params: {
                REGISTER_SONET_EVENT: 'Y',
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
          console.info('Created lead id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addLead)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException
    from datetime import datetime

    lead_birthdate = datetime(1989, 7, 14).date().isoformat()

    try:
        bitrix_response = client.crm.lead.add(
            fields={
            "TITLE": "Acme Industrial Subscription",
            "NAME": "Jordan",
            "SECOND_NAME": "Avery",
            "LAST_NAME": "Miller",
            "STATUS_ID": "NEW",
            "OPENED": "Y",
            "ASSIGNED_BY_ID": 1,
            "CURRENCY_ID": "USD",
            "OPPORTUNITY": 25000.0,
            "IS_MANUAL_OPPORTUNITY": "Y",
            "SOURCE_ID": "WEB",
            "SOURCE_DESCRIPTION": "Inbound product comparison form",
            "COMMENTS": "Requested enterprise onboarding call next week.",
            "COMPANY_TITLE": "Acme Industrial LLC",
            "POST": "Procurement Director",
            "BIRTHDATE": lead_birthdate,
            "PHONE": [{"VALUE": "+12025550119", "VALUE_TYPE": "WORK"}],
            "EMAIL": [{"VALUE": "jordan.miller@acme-industrial.com", "VALUE_TYPE": "WORK"}],
            "WEB": [{"VALUE": "https://acme-industrial.com", "VALUE_TYPE": "WORK"}],
            "UTM_SOURCE": "google-ads",
            "UTM_MEDIUM": "cpc",
            "UTM_CAMPAIGN": "q1_enterprise_leads",
            "UTM_CONTENT": "landing_form_variant_a",
            "UTM_TERM": "industrial crm integration",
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
        $response = $b24Service
            ->core
            ->call(
                'crm.lead.add',
                [
                    'fields' => [
                        'TITLE'          => 'IP Titov',
                        'NAME'           => 'Gleb',
                        'SECOND_NAME'    => 'Egorovich',
                        'LAST_NAME'      => 'Titov',
                        'STATUS_ID'      => 'NEW',
                        'OPENED'         => 'Y',
                        'ASSIGNED_BY_ID' => 1,
                        'CURRENCY_ID'    => 'USD',
                        'OPPORTUNITY'    => 12500,
                        'PHONE'          => [
                            [
                                'VALUE'      => '555888',
                                'VALUE_TYPE' => 'WORK',
                            },
                        ],
                        'WEB'            => [
                            [
                                'VALUE'      => 'www.mysite.com',
                                'VALUE_TYPE' => 'WORK',
                            },
                        ],
                    ],
                    'params' => [
                        'REGISTER_SONET_EVENT' => 'Y',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Lead created with ID ' . $result;
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error creating lead: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.lead.add",
        {
            fields:
            {
                TITLE: "IP Titov",
                NAME: "Gleb",
                SECOND_NAME: "Egorovich",
                LAST_NAME: "Titov",
                STATUS_ID: "NEW",
                OPENED: "Y",
                ASSIGNED_BY_ID: 1,
                CURRENCY_ID: "USD",
                OPPORTUNITY: 12500,
                PHONE: [
                    { 
                        VALUE: "555888",
                        VALUE_TYPE: "WORK",
                    },
                ] ,
                WEB: [
                    {
                        VALUE: "www.mysite.com",
                        VALUE_TYPE: "WORK",
                    }
                ],
            },
            params: {
                REGISTER_SONET_EVENT: "Y",
            }
        },
        (result) => {
            if (result.error())
            {
                console.error(result.error());
                
                return;
            }
            
            console.info(`Lead created with ID ${result.data()}`);
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.lead.add',
        [
            'fields' => [
                'TITLE' => 'IP Titov',
                'NAME' => 'Gleb',
                'SECOND_NAME' => 'Egorovich',
                'LAST_NAME' => 'Titov',
                'STATUS_ID' => 'NEW',
                'OPENED' => 'Y',
                'ASSIGNED_BY_ID' => 1,
                'CURRENCY_ID' => 'USD',
                'OPPORTUNITY' => 12500,
                'PHONE' => [
                    [
                        'VALUE' => '555888',
                        'VALUE_TYPE' => 'WORK',
                    },
                ],
                'WEB' => [
                    [
                        'VALUE' => 'www.mysite.com',
                        'VALUE_TYPE' => 'WORK',
                    },
                ],
            ],
            'params' => [
                'REGISTER_SONET_EVENT' => 'Y',
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.lead.add", b24.Params{
    	"fields": b24.Params{
    		"TITLE":          "IP Titov",
    		"NAME":           "Gleb",
    		"SECOND_NAME":    "Egorovich",
    		"LAST_NAME":      "Titov",
    		"STATUS_ID":      "NEW",
    		"OPENED":         "Y",
    		"ASSIGNED_BY_ID": 1,
    		"CURRENCY_ID":    "USD",
    		"OPPORTUNITY":    12500,
    		"PHONE": []b24.Params{
    			{
    				"VALUE":      "555888",
    				"VALUE_TYPE": "WORK",
    			},
    		},
    		"WEB": []b24.Params{
    			{
    				"VALUE":      "www.mysite.com",
    				"VALUE_TYPE": "WORK",
    			},
    		},
    	},
    	"params": b24.Params{
    		"REGISTER_SONET_EVENT": "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.lead.add: %w", err)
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
            "TITLE": "IP Titov",
            "NAME": "Gleb",
            "SECOND_NAME": "Egorovich",
            "LAST_NAME": "Titov",
            "STATUS_ID": "NEW",
            "OPENED": "Y",
            "ASSIGNED_BY_ID": 1,
            "CURRENCY_ID": "USD",
            "OPPORTUNITY": 12500,
            "PHONE": [{"VALUE": "555888", "VALUE_TYPE": "WORK"}],
            "WEB": [{"VALUE": "www.mysite.com", "VALUE_TYPE": "WORK"}]
        },
        "params": {"REGISTER_SONET_EVENT": "Y"}
    });
    let result: Value = client.call_json("crm.lead.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 3465,
    "time": {
        "start": 1705764932.998683,
        "finish": 1705764937.173995,
        "duration": 4.1753120422363281,
        "processing": 3.3076529502868652,
        "date_start": "2024-01-20T18:35:32+01:00",
        "date_finish": "2024-01-20T18:35:37+01:00",
        "operating_reset_at": 1705765533,
        "operating": 3.3076241016387939
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Root element of the response, contains the identifier of the created lead ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

> HTTP Status: 40x, 50x Error

```json
{
    "error": "",
    "error_description": "Access denied."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Errors

#|  
|| **Code** | **Error Text** | **Description** ||
|| Empty Value | Access denied. | The user does not have permission to add a lead ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./crm-lead-delete.md)
- [{#T}](./crm-lead-fields.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-lead.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-lead-with-files.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-repeat-lead.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-objects-with-crm-mode.md)