# Get a List of Recurring Deal Template Settings crm.deal.recurring.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: user with "read" access permission for deals

The method `crm.deal.recurring.list` returns a list of recurring deal template settings based on the provided filter.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **order**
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
- `field_n` — the name of the field to sort by
- `value_n` — sort direction: `ASC` or `DESC`

You can sort by the fields `ID`, `DEAL_ID`, `BASED_ID`, `ACTIVE`, `CATEGORY_ID`, `IS_LIMIT`, `COUNTER_REPEAT`, `LIMIT_REPEAT`, `LIMIT_DATE`, `START_DATE`, `NEXT_EXECUTION`, `LAST_EXECUTION`. Write field names in uppercase: keys in a different case, for example `deal_id`, and the `PARAMS` field are ignored without an error.

The default is `{"ID": "ASC"}`. If `ID` is not in `order`, Bitrix24 adds ascending sorting by `ID` as the last key ||
|| **filter**
[`object`](../../../data-types.md) | Filter object format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

where:
- `field_n` — the name of the field to filter the selection of elements
- `value_n` — filter value

You can add a prefix to the keys `field_n` to specify the filter operation.
Possible prefix values:
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `@` — IN, an array is passed as the value
- `!@` — NOT IN, an array is passed as the value
- `=` — equals, exact match (used by default)
- `!=` — not equal
- `!` — not equal

You can filter by the same fields as you sort by. Examples:
- `{"DEAL_ID": 7575}` — settings of a specific template deal
- `{"BASED_ID": 7571}` — all templates created from the source deal
- `{"=ACTIVE": "Y", ">COUNTER_REPEAT": 0}` — active templates from which deals have already been created
- `{">=NEXT_EXECUTION": "2027-01-01"}` — templates with the next run no earlier than the date. Pass the date in the filter in the `YYYY-MM-DD` format; the `YYYY-MM-DDTHH:MI:SS+TZD` format from the response is also accepted
- `{"@ID": [5, 15]}` — settings with the identifiers 5 and 15

Write field names in the filter in uppercase. Keys in a different case, for example `{"deal_id": 7575}`, are ignored without an error, and the method returns all available records. The `PARAMS` field in the filter is also ignored and does not affect the selection result ||
|| **start**
[`integer`](../../../data-types.md) | Pagination parameter.

The page size is fixed: `50` records.

The formula for obtaining the N-th page:
`start = (N - 1) * 50` ||
|#

{% note info "" %}

The method does not support the `select` parameter: each record contains all settings fields. If the user has no "read" permission for deals at all, the method returns the error `Access denied.` If the permission exists but not for all deals, the list includes only the settings of available template deals, and the rest are skipped without an error.

{% endnote %}

## Code Examples

{% include [Example Notes](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"DEAL_ID":"ASC"},"filter":{"=ACTIVE":"Y",">COUNTER_REPEAT":0}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"DEAL_ID":"ASC"},"filter":{"=ACTIVE":"Y",">COUNTER_REPEAT":0},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.recurring.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each recurring-deal setting returned in result[]
    type CrmDealRecurringListItem = {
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
      // crm.deal.recurring.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<CrmDealRecurringListItem[]>({
        method: 'crm.deal.recurring.list',
        params: {
          order: {
            DEAL_ID: 'ASC',
          },
          filter: {
            '=ACTIVE': 'Y',
            '>COUNTER_REPEAT': 0,
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Recurring templates on this page:', result.length, result)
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
      async function listRecurringDeals() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.deal.recurring.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.recurring.list',
            params: {
              order: {
                DEAL_ID: 'ASC',
              },
              filter: {
                '=ACTIVE': 'Y',
                '>COUNTER_REPEAT': 0,
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Recurring templates on this page:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listRecurringDeals)
    </script>
    ```

- Python

    Example

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.list(
            filter={"=ACTIVE": "Y", ">COUNTER_REPEAT": 0},
            order={"DEAL_ID": "ASC"},
            start=0,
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

    Example `as_list`

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.list(
            filter={"=ACTIVE": "Y", ">COUNTER_REPEAT": 0},
            order={"DEAL_ID": "ASC"},
        ).as_list().response
        result = bitrix_response.result
        for item in result:
            print(item)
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

    Example `as_list_fast`

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.list(
            filter={"=ACTIVE": "Y", ">COUNTER_REPEAT": 0},
        ).as_list_fast(descending=True).response
        result = bitrix_response.result
        for item in result:
            print(item)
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
                'crm.deal.recurring.list',
                [
                    'order' => ['DEAL_ID' => 'ASC'],
                    'filter' => ['=ACTIVE' => 'Y', '>COUNTER_REPEAT' => 0],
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
        'crm.deal.recurring.list',
        {
            order: { DEAL_ID: 'ASC' },
            filter: { '=ACTIVE': 'Y', '>COUNTER_REPEAT': 0 }
        },
        function(result)
        {
            if (result.error())
                console.error(result.error());
            else
            {
                console.info(result.data());
                if (result.more())
                    result.next();
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.recurring.list',
        [
            'order' => ['DEAL_ID' => 'ASC'],
            'filter' => ['=ACTIVE' => 'Y', '>COUNTER_REPEAT' => 0],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.deal.recurring.list", b24.Params{
    	"order": b24.Params{
    		"DEAL_ID": "ASC",
    	},
    	"filter": b24.Params{
    		"=ACTIVE":         "Y",
    		">COUNTER_REPEAT": 0,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.list: %w", err)
    }

    var items []struct {
    	ID            b24.ID `json:"ID"`
    	DealID        b24.ID `json:"DEAL_ID"`
    	BasedID       string `json:"BASED_ID"`
    	Active        string `json:"ACTIVE"`
    	IsLimit       string `json:"IS_LIMIT"`
    	NextExecution string `json:"NEXT_EXECUTION"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.DealID)
    }

    // Total and Next are filled in by list methods; for a full
    // list traversal, use client.Core().Pages and Scan.
    if res.Total != nil {
    	fmt.Println("total:", *res.Total)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"order": {"DEAL_ID": "ASC"}, "filter": {"=ACTIVE": "Y", ">COUNTER_REPEAT": 0}});
    let page = client.call("crm.deal.recurring.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

The example shows two active templates. Template `ID = 5` creates a deal every day from the template deal `6555`, which was copied from deal `6531`. Template `ID = 15` creates a deal once a month from the template deal `7575` in funnel `2` until March 5, 2027.

```json
{
    "result": [
        {
            "ID": "5",
            "DEAL_ID": "6555",
            "BASED_ID": "6531",
            "ACTIVE": "Y",
            "CATEGORY_ID": "9",
            "IS_LIMIT": "N",
            "COUNTER_REPEAT": "762",
            "LIMIT_REPEAT": null,
            "LIMIT_DATE": "",
            "START_DATE": "2024-11-21T01:00:00+01:00",
            "NEXT_EXECUTION": "2026-12-23T00:00:00+01:00",
            "LAST_EXECUTION": "2026-12-22T00:00:00+01:00",
            "PARAMS": {
                "MODE": "multiple",
                "SINGLE_BEFORE_START_DATE_TYPE": "day",
                "SINGLE_BEFORE_START_DATE_VALUE": 0,
                "MULTIPLE_TYPE": "day",
                "MULTIPLE_INTERVAL": 1,
                "OFFSET_BEGINDATE_TYPE": "day",
                "OFFSET_BEGINDATE_VALUE": 0,
                "OFFSET_CLOSEDATE_TYPE": "day",
                "OFFSET_CLOSEDATE_VALUE": 0
            }
        },
        {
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
        }
    ],
    "total": 2,
    "time": {
        "start": 1797939928.01656,
        "finish": 1797939928.062402,
        "duration": 0.04584193229675293,
        "processing": 0.009150981903076172,
        "date_start": "2026-12-22T12:45:28+01:00",
        "date_finish": "2026-12-22T12:45:28+01:00",
        "operating_reset_at": 1797940500,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`recurring_deal[]`](./crm-deal-recurring-get.md#recurring-deal) | Array of recurring deal template settings, no more than 50 records.

Each item contains the fields `ID`, `DEAL_ID`, `BASED_ID`, `ACTIVE`, `CATEGORY_ID`, `IS_LIMIT`, `COUNTER_REPEAT`, `LIMIT_REPEAT`, `LIMIT_DATE`, `START_DATE`, `NEXT_EXECUTION`, `LAST_EXECUTION`, and `PARAMS`, the same as the response of the method [crm.deal.recurring.get](./crm-deal-recurring-get.md). The fields are described in the section [Type recurring_deal](./crm-deal-recurring-get.md#recurring-deal) ||
|| **total**
[`integer`](../../../data-types.md) | Total number of records found. Counts only the records available to the user: the permission filter is applied in the query itself ||
|| **next**
[`integer`](../../../data-types.md) | The value to pass in the `start` parameter of the next request to retrieve the next page.

This field is present if there is a next page of results ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "Access denied."
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `Access denied.` | No "read" permission for deals ||
|| `400` | Empty value | `Parameter 'order' must be array.` | The `order` parameter is not an object ||
|| `400` | Empty value | `Parameter 'filter' must be array.` | The `filter` parameter is not an object ||
|| `400` | Empty value | `Failed to get list. General error.` | Unable to retrieve the list due to an internal error ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-deal-recurring-add.md)
- [{#T}](./crm-deal-recurring-update.md)
- [{#T}](./crm-deal-recurring-get.md)
- [{#T}](./crm-deal-recurring-delete.md)
- [{#T}](./crm-deal-recurring-expose.md)
- [{#T}](./crm-deal-recurring-fields.md)
- [{#T}](../../rest-v3/recurring/crm-entity-recurring-list-rest-v3.md)