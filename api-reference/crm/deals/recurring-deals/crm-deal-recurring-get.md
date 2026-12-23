# Get Recurring Deal Template Settings by ID crm.deal.recurring.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with the "read" permission for the template deal

The method `crm.deal.recurring.get` returns the repetition settings of a recurring deal template by its identifier.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id^*^**
[`integer`](../../../data-types.md) | Identifier of the repetition settings `ID`, for example `15`. The template deal identifier `DEAL_ID` does not work here.

The identifier can be obtained using the methods [crm.deal.recurring.list](./crm-deal-recurring-list.md) or [crm.deal.recurring.add](./crm-deal-recurring-add.md) ||
|#

## Code Examples

{% include [Footnote on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.recurring.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmDealRecurring = {
      ID: string
      DEAL_ID: string
      BASED_ID: string | null
      ACTIVE: string
      CATEGORY_ID: string | null
      IS_LIMIT: string
      COUNTER_REPEAT: string | null
      LIMIT_REPEAT: string | null
      LIMIT_DATE: ISODate | ''
      START_DATE: ISODate | ''
      NEXT_EXECUTION: ISODate | ''
      LAST_EXECUTION: ISODate | ''
      PARAMS: Record<string, string | number | null>
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmDealRecurring>({
        method: 'crm.deal.recurring.get',
        params: {
          id: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Recurring template:', result.ID, result.ACTIVE)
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
      async function getRecurringDeal() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.recurring.get',
            params: {
              id: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Recurring template:', result.ID, result.ACTIVE)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRecurringDeal)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.get(bitrix_id=15).response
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
                'crm.deal.recurring.get',
                [
                    'id' => 15,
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
        'crm.deal.recurring.get',
        {
            id: 15
        },
        function(result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.info(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.recurring.get',
        [
            'id' => 15
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.deal.recurring.get", b24.Params{
    	"id": 15,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.get: %w", err)
    }

    var item struct {
    	ID            b24.ID `json:"ID"`
    	DealID        b24.ID `json:"DEAL_ID"`
    	BasedID       string `json:"BASED_ID"`
    	Active        string `json:"ACTIVE"`
    	CategoryID    string `json:"CATEGORY_ID"`
    	IsLimit       string `json:"IS_LIMIT"`
    	NextExecution string `json:"NEXT_EXECUTION"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.DealID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 15});
    let result: Value = client.call_json("crm.deal.recurring.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "ID": "15",
        "DEAL_ID": "7575",
        "BASED_ID": "7571",
        "ACTIVE": "Y",
        "CATEGORY_ID": "2",
        "IS_LIMIT": "D",
        "COUNTER_REPEAT": "10",
        "LIMIT_REPEAT": null,
        "LIMIT_DATE": "2027-03-05T01:00:00+01:00",
        "START_DATE": "2026-04-05T01:00:00+01:00",
        "NEXT_EXECUTION": "2027-01-05T00:00:00+01:00",
        "LAST_EXECUTION": "2026-12-22T00:00:00+01:00",
        "PARAMS": {
            "MODE": "multiple",
            "SINGLE_BEFORE_START_DATE_TYPE": null,
            "SINGLE_BEFORE_START_DATE_VALUE": 0,
            "MULTIPLE_TYPE": "month",
            "MULTIPLE_INTERVAL": 1,
            "OFFSET_BEGINDATE_TYPE": "day",
            "OFFSET_BEGINDATE_VALUE": 1,
            "OFFSET_CLOSEDATE_TYPE": "month",
            "OFFSET_CLOSEDATE_VALUE": 2
        }
    },
    "time": {
        "start": 1797939291.005387,
        "finish": 1797939292.193278,
        "duration": 1.1878910064697266,
        "processing": 1.1647801399230957,
        "date_start": "2026-12-22T12:34:51+01:00",
        "date_finish": "2026-12-22T12:34:52+01:00",
        "operating_reset_at": 1797939840,
        "operating": 1.164543867111206
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`recurring_deal`](#recurring-deal) | Root element of the response. Contains fields of the recurring deal template settings. Numeric fields, except for the `PARAMS` fields, are returned as strings, for example `"ID": "15"` ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Type recurring_deal {#recurring-deal}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../../data-types.md) | Identifier of the repetition settings, for example `15`. Passed to the `id` parameter of the methods [crm.deal.recurring.get](./crm-deal-recurring-get.md), [crm.deal.recurring.update](./crm-deal-recurring-update.md), [crm.deal.recurring.delete](./crm-deal-recurring-delete.md), and [crm.deal.recurring.expose](./crm-deal-recurring-expose.md) ||
|| **DEAL_ID**
[`integer`](../../../data-types.md) | Identifier of the template deal, for example `7575`. The fields, products, and clients of new deals are copied from it. Passed to the `id` parameter of the methods [crm.deal.get](../crm-deal-get.md) and [crm.deal.update](../crm-deal-update.md) ||
|| **BASED_ID**
[`integer`](../../../data-types.md) | Identifier of the source deal the template was made from, for example `7571`. `null` if the settings were linked to an existing template deal ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Template active flag. Possible values:
- `Y` — active, deals are created on schedule
- `N` — inactive ||
|| **CATEGORY_ID**
[`char`](../../../data-types.md) | Identifier of the funnel for created deals. `null` if the funnel is not set: in this case, deals are created in the funnel of the template deal ||
|| **IS_LIMIT**
[`char`](../../../data-types.md) | Type of limitation on deal creation. Possible values:
- `N` — no limitations
- `D` — until the `LIMIT_DATE` date
- `T` — no more than `LIMIT_REPEAT` deals ||
|| **COUNTER_REPEAT**
[`integer`](../../../data-types.md) | Number of deals created from the template, including those created by the method [crm.deal.recurring.expose](./crm-deal-recurring-expose.md). `null` if no deals have been created yet ||
|| **LIMIT_REPEAT**
[`integer`](../../../data-types.md) | Maximum number of deals to be created. Applied when `IS_LIMIT = T`. `null` if not set ||
|| **LIMIT_DATE**
[`date`](../../../data-types.md) | Date after which deals are not created. Applied when `IS_LIMIT = D`.

Returned in the format `YYYY-MM-DDTHH:MI:SS+TZD`, for example `2027-03-05T01:00:00+01:00`. Only the date is significant: the time is added on output and does not affect the schedule. An empty string if not set ||
|| **START_DATE**
[`date`](../../../data-types.md) | Date from which the next run is calculated.

Returned in the format `YYYY-MM-DDTHH:MI:SS+TZD`, for example `2026-04-05T01:00:00+01:00`. Only the date is significant: the time is added on output and does not affect the schedule. If `START_DATE` was not passed when creating the template, the template creation date is returned ||
|| **NEXT_EXECUTION**
[`datetime`](../../../data-types.md) | Date of the next scheduled deal creation, for example `2027-01-05T00:00:00+01:00`. An empty string if the schedule is not set or the limits are exhausted ||
|| **LAST_EXECUTION**
[`datetime`](../../../data-types.md) | Date of the last deal creation from the template. An empty string if no deals have been created yet ||
|| **PARAMS**
[`recurring_params`](#params-fields) | Recurrence parameters [(detailed description)](#params-fields) ||
|#

#### Fields of the PARAMS Object {#params-fields}

The response always contains all nine fields. Fields that are not set are returned with the value `null` for `*_TYPE` and `0` for numeric fields. Fields of the other mode may be filled in, for example `SINGLE_BEFORE_START_DATE_TYPE = day` with `MODE = multiple`; they do not affect the schedule.

#|
|| **Name**
`type` | **Description** ||
|| **MODE**
[`string`](../../../data-types.md) | Recurrence mode. Possible values:
- `multiple` — deals are created regularly at the `MULTIPLE_INTERVAL` interval
- `single` — one deal is created `SINGLE_BEFORE_START_DATE_VALUE` before the `START_DATE` date

`null` if the recurrence is not set ||
|| **MULTIPLE_TYPE**
[`string`](../../../data-types.md) | Interval unit for `MODE = multiple`. Possible values:
- `day` — day
- `week` — week
- `month` — month
- `year` — year ||
|| **MULTIPLE_INTERVAL**
[`integer`](../../../data-types.md) | Number of `MULTIPLE_TYPE` units between deal creations for `MODE = multiple` ||
|| **SINGLE_BEFORE_START_DATE_TYPE**
[`string`](../../../data-types.md) | Offset unit for `MODE = single`. Possible values:
- `day` — day
- `week` — week
- `month` — month
- `year` — year ||
|| **SINGLE_BEFORE_START_DATE_VALUE**
[`integer`](../../../data-types.md) | How many `SINGLE_BEFORE_START_DATE_TYPE` units before the `START_DATE` date the deal is created for `MODE = single` ||
|| **OFFSET_BEGINDATE_TYPE**
[`string`](../../../data-types.md) | Offset unit for the start date `BEGINDATE` of the new deal. Possible values:
- `day` — day
- `week` — week
- `month` — month
- `year` — year ||
|| **OFFSET_BEGINDATE_VALUE**
[`integer`](../../../data-types.md) | How many `OFFSET_BEGINDATE_TYPE` units after the new deal is created its start date falls ||
|| **OFFSET_CLOSEDATE_TYPE**
[`string`](../../../data-types.md) | Offset unit for the completion date `CLOSEDATE` of the new deal. Possible values:
- `day` — day
- `week` — week
- `month` — month
- `year` — year ||
|| **OFFSET_CLOSEDATE_VALUE**
[`integer`](../../../data-types.md) | How many `OFFSET_CLOSEDATE_TYPE` units after the new deal is created its completion date falls ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "Recurring deal is not found."
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `ID is not defined or invalid.` | The `id` parameter is not passed, equals `0`, or is not an integer ||
|| `400` | Empty value | `Recurring is not allowed` | Recurring deals are not available on the Bitrix24 plan ||
|| `400` | Empty value | `Recurring deal is not found.` | There are no repetition settings with the passed `id` ||
|| `400` | Empty value | `Access denied.` | No "read" permission for the template deal `DEAL_ID` ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-deal-recurring-add.md)
- [{#T}](./crm-deal-recurring-update.md)
- [{#T}](./crm-deal-recurring-list.md)
- [{#T}](./crm-deal-recurring-delete.md)
- [{#T}](./crm-deal-recurring-expose.md)
- [{#T}](./crm-deal-recurring-fields.md)
- [{#T}](../crm-deal-get.md)
- [{#T}](../../rest-v3/recurring/crm-entity-recurring-get-rest-v3.md)