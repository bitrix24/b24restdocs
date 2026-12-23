# Update the Recurring Deal Template Settings crm.deal.recurring.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with the "read" and "modify" permissions for the template deal

The method `crm.deal.recurring.update` modifies the repetition settings of a recurring deal template: the schedule, limits, funnel, and activity.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id^*^**
[`integer`](../../../data-types.md) | Identifier of the repetition settings `ID`, for example `15`.

The identifier can be obtained using the methods [crm.deal.recurring.list](./crm-deal-recurring-list.md) or [crm.deal.recurring.add](./crm-deal-recurring-add.md) ||
|| **fields**
[`object`](../../../data-types.md) | An object in the following format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

where:
- `field_n` — the name of the setting field
- `value_n` — the new value for the setting field

Pass only the fields that need to be changed. If `fields` is not passed or is empty, the method returns `true` without changes for an existing `id`, and the error `Recurring deal is not found.` for a non-existent one.

List of available fields [(detailed description)](#fields) ||
|#

### Fields Parameter {#fields}

The fields `ID`, `DEAL_ID`, `BASED_ID`, `COUNTER_REPEAT`, `NEXT_EXECUTION`, and `LAST_EXECUTION` cannot be changed: the method does not retain them.

#|
|| **Name**
`type` | **Description** ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Template active flag. Possible values:
- `Y` — active
- `N` — inactive

If you pass `PARAMS`, `IS_LIMIT`, `LIMIT_REPEAT`, `LIMIT_DATE`, or `START_DATE` in the same call, Bitrix24 recalculates the date of the next run and sets `ACTIVE` itself. To reliably deactivate the template, pass `ACTIVE = N` in a separate call ||
|| **CATEGORY_ID**
[`char`](../../../data-types.md) | Identifier of the funnel in which new deals will be created, for example `2`.

The method does not check whether the funnel exists: a non-existent identifier is retained without an error, and deals from the template are created in the general funnel in the first stage.

You can retrieve the list of funnels using the method [crm.category.list](../../universal/category/crm-category-list.md) with `entityTypeId = 2` ||
|| **IS_LIMIT**
[`char`](../../../data-types.md) | Limit on creating new deals. Possible values:
- `N` — no limits
- `D` — until the `LIMIT_DATE` date
- `T` — no more than `LIMIT_REPEAT` deals

Pass only these values: unlike [crm.deal.recurring.add](./crm-deal-recurring-add.md), the method retains any other value as is, and when the schedule is calculated, it acts as `N`, no limits.

If you pass `T` without `LIMIT_REPEAT` or `D` without `LIMIT_DATE`, the template becomes inactive: `ACTIVE = N`, `NEXT_EXECUTION` is empty ||
|| **LIMIT_REPEAT**
[`integer`](../../../data-types.md) | The maximum number of deals that can be created from the template. Applied when `IS_LIMIT = T` ||
|| **LIMIT_DATE**
[`date`](../../../data-types.md) | Date after which deals are no longer created from the template, in the format `YYYY-MM-DD`. Applied when `IS_LIMIT = D` ||
|| **START_DATE**
[`date`](../../../data-types.md) | Date from which the next run is calculated, in the format `YYYY-MM-DD` ||
|| **PARAMS**
[`object`](../../../data-types.md) | Recurrence parameters [(detailed description)](#params-fields).

The object is replaced entirely: fields that are not passed are reset. For example, if you pass only `MODE` and `MULTIPLE_TYPE`, the `OFFSET_*` offsets become empty ||
|#

### PARAMS Parameter {#params-fields}

The set of fields depends on the `MODE` mode. In the `multiple` mode, fill in `MULTIPLE_TYPE` and `MULTIPLE_INTERVAL`; in the `single` mode, fill in `SINGLE_BEFORE_START_DATE_TYPE` and `SINGLE_BEFORE_START_DATE_VALUE`. The `OFFSET_*` fields work in both modes.

#|
|| **Name**
`type` | **Description** ||
|| **MODE**
[`string`](../../../data-types.md) | Recurrence mode. Possible values:
- `multiple` — create deals regularly at the `MULTIPLE_INTERVAL` interval
- `single` — create one deal `SINGLE_BEFORE_START_DATE_VALUE` before the `START_DATE` date

If `MODE` is not passed, the template remains without a schedule: `ACTIVE = N`, `NEXT_EXECUTION` is empty ||
|| **MULTIPLE_TYPE**
[`string`](../../../data-types.md) | Interval unit for `MODE = multiple`. Possible values:
- `day` — day
- `week` — week
- `month` — month
- `year` — year ||
|| **MULTIPLE_INTERVAL**
[`integer`](../../../data-types.md) | Number of `MULTIPLE_TYPE` units between deal creations for `MODE = multiple`. For example, `MULTIPLE_TYPE = week` and `MULTIPLE_INTERVAL = 2` mean once every two weeks.

If not passed, `0` is retained: the next run `NEXT_EXECUTION` falls on the `START_DATE` date and does not shift after a deal is created. Pass the value explicitly ||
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

The method does not change the field values of future deals, such as the title, amount, responsible person, or products. They are stored in the template deal: pass its identifier `DEAL_ID` to the method [crm.deal.update](../crm-deal-update.md).

{% endnote %}

## Code Examples

{% include [Example Notes](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"fields":{"CATEGORY_ID":"2","IS_LIMIT":"D","LIMIT_DATE":"2027-03-05","START_DATE":"2026-04-05","PARAMS":{"MODE":"multiple","MULTIPLE_TYPE":"month","MULTIPLE_INTERVAL":1,"OFFSET_BEGINDATE_TYPE":"day","OFFSET_BEGINDATE_VALUE":1,"OFFSET_CLOSEDATE_TYPE":"month","OFFSET_CLOSEDATE_VALUE":2}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"fields":{"CATEGORY_ID":"2","IS_LIMIT":"D","LIMIT_DATE":"2027-03-05","START_DATE":"2026-04-05","PARAMS":{"MODE":"multiple","MULTIPLE_TYPE":"month","MULTIPLE_INTERVAL":1,"OFFSET_BEGINDATE_TYPE":"day","OFFSET_BEGINDATE_VALUE":1,"OFFSET_CLOSEDATE_TYPE":"month","OFFSET_CLOSEDATE_VALUE":2}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.recurring.update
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
        method: 'crm.deal.recurring.update',
        params: {
          id: 15,
          fields: {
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
        console.info('Recurring setting updated:', result)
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
      async function updateRecurringDeal() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.recurring.update',
            params: {
              id: 15,
              fields: {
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
          console.info('Recurring setting updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateRecurringDeal)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.update(
            bitrix_id=15,
            fields={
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
                'crm.deal.recurring.update',
                [
                    'id' => 15,
                    'fields' => [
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
        'crm.deal.recurring.update',
        {
            id: 15,
            fields: {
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
                console.info('Template updated:', result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.recurring.update',
        [
            'id' => 15,
            'fields' => [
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
    res, err := client.Core().Call(ctx, "crm.deal.recurring.update", b24.Params{
    	"id": 15,
    	"fields": b24.Params{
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
    	return fmt.Errorf("crm.deal.recurring.update: %w", err)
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
        "id": 15,
        "fields": {
            "ACTIVE": "Y",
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
    let result: Value = client.call_json("crm.deal.recurring.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1772731825,
        "finish": 1772731825.579511,
        "duration": 0.5795109272003174,
        "processing": 0,
        "date_start": "2026-03-05T19:30:25+01:00",
        "date_finish": "2026-03-05T19:30:25+01:00",
        "operating_reset_at": 1772732425,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | The root element of the response. Returns `true` for a successful update ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "Recurring deal is not found."
}
```

{% include notitle [Error Handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `ID is not defined or invalid.` | The `id` parameter is not passed, equals `0`, or is not an integer ||
|| `400` | Empty value | `Parameter 'fields' must be array.` | The `fields` parameter is not an object ||
|| `400` | Empty value | `Parameter 'params' must be array.` | The top-level `params` parameter is not an object. The `fields.PARAMS` field does not cause this error ||
|| `400` | Empty value | `Recurring is not allowed` | Recurring deals are not available on the Bitrix24 plan ||
|| `400` | Empty value | `Recurring deal is not found.` | There are no repetition settings with the passed `id` ||
|| `400` | Empty value | `Access denied.` | No "read" or "modify" permission for the template deal `DEAL_ID` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-deal-recurring-add.md)
- [{#T}](./crm-deal-recurring-get.md)
- [{#T}](./crm-deal-recurring-list.md)
- [{#T}](./crm-deal-recurring-delete.md)
- [{#T}](./crm-deal-recurring-expose.md)
- [{#T}](./crm-deal-recurring-fields.md)
- [{#T}](./events/on-crm-deal-recurring-update.md)
- [{#T}](../../rest-v3/recurring/crm-entity-recurring-update-rest-v3.md)