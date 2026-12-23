# Create a Template for Recurring Deal crm.deal.recurring.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with the "modify" permission for the source deal and the "add" permission for deals

The method `crm.deal.recurring.add` creates a template for a recurring deal based on an existing deal.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields^*^**
[`object`](../../../data-types.md) | Object format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

where:
- `field_n` — name of the setting field
- `value_n` — value of the setting field

List of available fields [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **DEAL_ID^*^**
[`integer`](../../../data-types.md) | Identifier of the deal on which the template is based, for example `7571`.

If you pass a regular deal, Bitrix24 creates a copy of it, a template deal with `IS_RECURRING = Y`. Its identifier is returned in the `DEAL_ID` field of the method [crm.deal.recurring.get](./crm-deal-recurring-get.md), and `7571` in the `BASED_ID` field. Calling the method again with the same regular deal creates another template deal and another set of repetition settings. If you pass a template deal without repetition settings, the settings are linked to it without copying, and `BASED_ID` is `null`. In this case, the method returns the `INTERNAL_SERVER_ERROR` error even though the settings are created: check them using the method [crm.deal.recurring.list](./crm-deal-recurring-list.md) with a filter by `DEAL_ID` and do not repeat the call.

The method does not check in advance whether the deal exists: for a non-existent `DEAL_ID`, it tries to create a copy from empty fields and returns errors for the required deal fields.

The deal identifier can be obtained using the methods [crm.deal.list](../crm-deal-list.md) or [crm.deal.add](../crm-deal-add.md) ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Template active flag. Possible values:
- `Y` — active
- `N` — inactive

On creation, the passed value is not retained: Bitrix24 sets `Y` if the date of the next run is calculated and does not exceed the `IS_LIMIT` limits, otherwise `N`. You can deactivate the template using the method [crm.deal.recurring.update](./crm-deal-recurring-update.md) ||
|| **CATEGORY_ID**
[`char`](../../../data-types.md) | Identifier of the funnel in which new deals will be created, for example `2`.

If not passed, deals are created in the funnel of the template deal. The new deal is placed in the stage of the template deal, or, if that stage does not exist in the funnel, in the first stage of the funnel. The method does not check whether the funnel exists: a non-existent identifier is retained without an error, and deals from the template are created in the general funnel in the first stage.

You can retrieve the list of funnels using the method [crm.category.list](../../universal/category/crm-category-list.md) with `entityTypeId = 2` ||
|| **IS_LIMIT**
[`char`](../../../data-types.md) | Limit on creating new deals. Possible values:
- `N` — no limits
- `D` — until the `LIMIT_DATE` date
- `T` — no more than `LIMIT_REPEAT` deals

The default is `N`. Any other value is converted to `N`.

If you pass `T` without `LIMIT_REPEAT` or `D` without `LIMIT_DATE`, the template is created inactive: `ACTIVE = N`, `NEXT_EXECUTION` is empty ||
|| **LIMIT_REPEAT**
[`integer`](../../../data-types.md) | Maximum number of deals that can be created from the template. Applied when `IS_LIMIT = T` ||
|| **LIMIT_DATE**
[`date`](../../../data-types.md) | Date after which deals are no longer created from the template, in the format `YYYY-MM-DD`. Applied when `IS_LIMIT = D` ||
|| **START_DATE**
[`date`](../../../data-types.md) | Date from which the next run is calculated, in the format `YYYY-MM-DD`.

The default is the current date.

For `MODE = single`, pass the date explicitly: `SINGLE_BEFORE_START_DATE_VALUE` is counted from it. If the calculated date has already passed, for example with the default `START_DATE`, the template is created with `ACTIVE = N` and an empty `NEXT_EXECUTION` ||
|| **PARAMS**
[`object`](../../../data-types.md) | Frequency parameters [(detailed description)](#params-fields).

If not passed, the template is created without a schedule: `NEXT_EXECUTION` remains empty, and `ACTIVE` gets the value `N` ||
|#

### Parameter PARAMS {#params-fields}

The set of fields depends on the `MODE` mode. In the `multiple` mode, fill in `MULTIPLE_TYPE` and `MULTIPLE_INTERVAL`; in the `single` mode, fill in `SINGLE_BEFORE_START_DATE_TYPE` and `SINGLE_BEFORE_START_DATE_VALUE`. The `OFFSET_*` fields work in both modes.

#|
|| **Name**
`type` | **Description** ||
|| **MODE**
[`string`](../../../data-types.md) | Repetition mode. Possible values:
- `multiple` — create deals regularly at the `MULTIPLE_INTERVAL` interval
- `single` — create one deal `SINGLE_BEFORE_START_DATE_VALUE` before the `START_DATE` date

If `MODE` is not passed, the template is created without a schedule: `ACTIVE = N`, `NEXT_EXECUTION` is empty ||
|| **MULTIPLE_TYPE**
[`string`](../../../data-types.md) | Interval unit for `MODE = multiple`. Possible values:
- `day` — day
- `week` — week
- `month` — month
- `year` — year ||
|| **MULTIPLE_INTERVAL**
[`integer`](../../../data-types.md) | Number of `MULTIPLE_TYPE` units between deal creations for `MODE = multiple`. For example, `MULTIPLE_TYPE = week` and `MULTIPLE_INTERVAL = 2` mean once every two weeks.

If not passed, `0` is retained: the next run `NEXT_EXECUTION` falls on the `START_DATE` date and does not shift after a deal is created. With the default `START_DATE`, the first deal is created at the moment the method is called. Pass the value explicitly ||
|| **SINGLE_BEFORE_START_DATE_TYPE**
[`string`](../../../data-types.md) | Offset unit for `MODE = single`. Possible values:
- `day` — day
- `week` — week
- `month` — month
- `year` — year ||
|| **SINGLE_BEFORE_START_DATE_VALUE**
[`integer`](../../../data-types.md) | How many `SINGLE_BEFORE_START_DATE_TYPE` units before the `START_DATE` date to create the deal for `MODE = single`. For example, with `START_DATE = 2027-02-01`, `week`, and `1`, the deal is created on January 25, 2027 ||
|| **OFFSET_BEGINDATE_TYPE**
[`string`](../../../data-types.md) | Offset unit for the start date `BEGINDATE` of the new deal. Possible values:
- `day` — day
- `week` — week
- `month` — month
- `year` — year

If not passed, the start date is not calculated ||
|| **OFFSET_BEGINDATE_VALUE**
[`integer`](../../../data-types.md) | How many `OFFSET_BEGINDATE_TYPE` units after the new deal is created its start date falls ||
|| **OFFSET_CLOSEDATE_TYPE**
[`string`](../../../data-types.md) | Offset unit for the completion date `CLOSEDATE` of the new deal. Possible values:
- `day` — day
- `week` — week
- `month` — month
- `year` — year

If not passed, the completion date is not calculated ||
|| **OFFSET_CLOSEDATE_VALUE**
[`integer`](../../../data-types.md) | How many `OFFSET_CLOSEDATE_TYPE` units after the new deal is created its completion date falls ||
|#

{% note info "" %}

When copying a regular deal, Bitrix24 checks the required deal fields. If a required custom field of the source deal is empty, the template is not created, and the method returns an error with the name of that field.

{% endnote %}

## Code Examples

{% include [Footnote on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"DEAL_ID":7571,"CATEGORY_ID":"2","IS_LIMIT":"D","LIMIT_DATE":"2027-03-05","START_DATE":"2026-04-05","PARAMS":{"MODE":"multiple","MULTIPLE_TYPE":"month","MULTIPLE_INTERVAL":1,"OFFSET_BEGINDATE_TYPE":"day","OFFSET_BEGINDATE_VALUE":1,"OFFSET_CLOSEDATE_TYPE":"month","OFFSET_CLOSEDATE_VALUE":2}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"DEAL_ID":7571,"CATEGORY_ID":"2","IS_LIMIT":"D","LIMIT_DATE":"2027-03-05","START_DATE":"2026-04-05","PARAMS":{"MODE":"multiple","MULTIPLE_TYPE":"month","MULTIPLE_INTERVAL":1,"OFFSET_BEGINDATE_TYPE":"day","OFFSET_BEGINDATE_VALUE":1,"OFFSET_CLOSEDATE_TYPE":"month","OFFSET_CLOSEDATE_VALUE":2}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.recurring.add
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
        method: 'crm.deal.recurring.add',
        params: {
          fields: {
            DEAL_ID: 7571,
            CATEGORY_ID: '2',
            IS_LIMIT: 'D',
            LIMIT_DATE: '2027-03-05',
            START_DATE: '2026-04-05',
            PARAMS: {
              MODE: 'multiple',
              MULTIPLE_TYPE: 'month',
              MULTIPLE_INTERVAL: 1,
              OFFSET_BEGINDATE_TYPE: 'day',
              OFFSET_BEGINDATE_VALUE: 1,
              OFFSET_CLOSEDATE_TYPE: 'month',
              OFFSET_CLOSEDATE_VALUE: 2,
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Recurring deal settings id:', result)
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
      async function addRecurringDeal() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.recurring.add',
            params: {
              fields: {
                DEAL_ID: 7571,
                CATEGORY_ID: '2',
                IS_LIMIT: 'D',
                LIMIT_DATE: '2027-03-05',
                START_DATE: '2026-04-05',
                PARAMS: {
                  MODE: 'multiple',
                  MULTIPLE_TYPE: 'month',
                  MULTIPLE_INTERVAL: 1,
                  OFFSET_BEGINDATE_TYPE: 'day',
                  OFFSET_BEGINDATE_VALUE: 1,
                  OFFSET_CLOSEDATE_TYPE: 'month',
                  OFFSET_CLOSEDATE_VALUE: 2,
                },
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
          console.info('Recurring deal settings id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addRecurringDeal)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.add(
            fields={
                "DEAL_ID": 7571,
                "CATEGORY_ID": "2",
                "IS_LIMIT": "D",
                "LIMIT_DATE": "2027-03-05",
                "START_DATE": "2026-04-05",
                "PARAMS": {
                    "MODE": "multiple",
                    "MULTIPLE_TYPE": "month",
                    "MULTIPLE_INTERVAL": 1,
                    "OFFSET_BEGINDATE_TYPE": "day",
                    "OFFSET_BEGINDATE_VALUE": 1,
                    "OFFSET_CLOSEDATE_TYPE": "month",
                    "OFFSET_CLOSEDATE_VALUE": 2,
                },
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
                'crm.deal.recurring.add',
                [
                    'fields' => [
                        'DEAL_ID'     => 7571,
                        'CATEGORY_ID' => '2',
                        'IS_LIMIT'    => 'D',
                        'LIMIT_DATE'  => '2027-03-05',
                        'START_DATE'  => '2026-04-05',
                        'PARAMS'      => [
                            'MODE'                   => 'multiple',
                            'MULTIPLE_TYPE'          => 'month',
                            'MULTIPLE_INTERVAL'      => 1,
                            'OFFSET_BEGINDATE_TYPE'  => 'day',
                            'OFFSET_BEGINDATE_VALUE' => 1,
                            'OFFSET_CLOSEDATE_TYPE'  => 'month',
                            'OFFSET_CLOSEDATE_VALUE' => 2,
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

    ```js
    BX24.callMethod(
        'crm.deal.recurring.add',
        {
            fields: {
                DEAL_ID: 7571,
                CATEGORY_ID: '2',
                IS_LIMIT: 'D',
                LIMIT_DATE: '2027-03-05',
                START_DATE: '2026-04-05',
                PARAMS: {
                    MODE: 'multiple',
                    MULTIPLE_TYPE: 'month',
                    MULTIPLE_INTERVAL: 1,
                    OFFSET_BEGINDATE_TYPE: 'day',
                    OFFSET_BEGINDATE_VALUE: 1,
                    OFFSET_CLOSEDATE_TYPE: 'month',
                    OFFSET_CLOSEDATE_VALUE: 2
                }
            }
        },
        function(result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.info('Recurring deal setting ID:', result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.recurring.add',
        [
            'fields' => [
                'DEAL_ID' => 7571,
                'CATEGORY_ID' => '2',
                'IS_LIMIT' => 'D',
                'LIMIT_DATE' => '2027-03-05',
                'START_DATE' => '2026-04-05',
                'PARAMS' => [
                    'MODE' => 'multiple',
                    'MULTIPLE_TYPE' => 'month',
                    'MULTIPLE_INTERVAL' => 1,
                    'OFFSET_BEGINDATE_TYPE' => 'day',
                    'OFFSET_BEGINDATE_VALUE' => 1,
                    'OFFSET_CLOSEDATE_TYPE' => 'month',
                    'OFFSET_CLOSEDATE_VALUE' => 2
                ]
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
    res, err := client.Core().Call(ctx, "crm.deal.recurring.add", b24.Params{
    	"fields": b24.Params{
    		"DEAL_ID":     7571,
    		"CATEGORY_ID": "2",
    		"IS_LIMIT":    "D",
    		"LIMIT_DATE":  "2027-03-05",
    		"START_DATE":  "2026-04-05",
    		"PARAMS": b24.Params{
    			"MODE":                   "multiple",
    			"MULTIPLE_TYPE":          "month",
    			"MULTIPLE_INTERVAL":      1,
    			"OFFSET_BEGINDATE_TYPE":  "day",
    			"OFFSET_BEGINDATE_VALUE": 1,
    			"OFFSET_CLOSEDATE_TYPE":  "month",
    			"OFFSET_CLOSEDATE_VALUE": 2,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.add: %w", err)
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
            "DEAL_ID": 7571,
            "CATEGORY_ID": "2",
            "IS_LIMIT": "D",
            "LIMIT_DATE": "2027-03-05",
            "START_DATE": "2026-04-05",
            "PARAMS": {
                "MODE": "multiple",
                "MULTIPLE_TYPE": "month",
                "MULTIPLE_INTERVAL": 1,
                "OFFSET_BEGINDATE_TYPE": "day",
                "OFFSET_BEGINDATE_VALUE": 1,
                "OFFSET_CLOSEDATE_TYPE": "month",
                "OFFSET_CLOSEDATE_VALUE": 2
            }
        }
    });
    let result: Value = client.call_json("crm.deal.recurring.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 15,
    "time": {
        "start": 1772664456,
        "finish": 1772664457.379632,
        "duration": 1.3796319961547852,
        "processing": 1,
        "date_start": "2026-03-05T01:47:36+01:00",
        "date_finish": "2026-03-05T01:47:37+01:00",
        "operating_reset_at": 1772665056,
        "operating": 0.7352650165557861
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../../data-types.md) | Identifier of the repetition settings `ID`, for example `15`. Pass it to the `id` parameter of the methods [crm.deal.recurring.get](./crm-deal-recurring-get.md), [crm.deal.recurring.update](./crm-deal-recurring-update.md), and [crm.deal.recurring.expose](./crm-deal-recurring-expose.md).

The method does not return the identifier of the created template deal: retrieve it from the `DEAL_ID` field using the method [crm.deal.recurring.get](./crm-deal-recurring-get.md) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "Deal already have had recurring settings."
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `Parameter 'fields' must be array.` | The `fields` parameter is not an object ||
|| `400` | Empty value | `Parameter 'params' must be array.` | The top-level `params` parameter is not an object. The `fields.PARAMS` field does not cause this error ||
|| `400` | Empty value | `Deal ID is empty.` | The `fields` parameter or the `fields.DEAL_ID` field is not passed, or `DEAL_ID` is `0` or not a number ||
|| `400` | Empty value | `Access denied.` | No "modify" permission for the `DEAL_ID` deal or no "add" permission for deals ||
|| `400` | Empty value | `Deal already have had recurring settings.` | `DEAL_ID` contains a template deal that already has repetition settings ||
|| `400` | Empty value | A comma-separated list of empty required deal fields, for example `The field "Name" is required`, `The field "Information Block ID" is required`. Field names depend on the Bitrix24 settings | The template deal could not be created: required fields of the source deal are empty, or the deal with `DEAL_ID` does not exist ||
|| `500` | `INTERNAL_SERVER_ERROR` | `Internal server error` | The method returns this error when linking settings to an existing template deal with `IS_RECURRING = Y`, even though the settings are created: check them using the method [crm.deal.recurring.list](./crm-deal-recurring-list.md) with a filter by `DEAL_ID` and do not repeat the call ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-deal-recurring-update.md)
- [{#T}](./crm-deal-recurring-get.md)
- [{#T}](./crm-deal-recurring-list.md)
- [{#T}](./crm-deal-recurring-delete.md)
- [{#T}](./crm-deal-recurring-expose.md)
- [{#T}](./crm-deal-recurring-fields.md)
- [{#T}](./events/on-crm-deal-recurring-add.md)
- [{#T}](../../rest-v3/recurring/crm-entity-recurring-add-rest-v3.md)