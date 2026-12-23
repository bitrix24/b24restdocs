# Create a New Deal from the Template crm.deal.recurring.expose

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with the "read" permission for the template deal and the "add" permission for deals in the template's funnel

The method `crm.deal.recurring.expose` creates a new deal from a recurring deal template outside the schedule.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id^*^**
[`integer`](../../../data-types.md) | Identifier of the repetition settings `ID`, for example `15`. The template deal identifier `DEAL_ID` does not work here.

The identifier can be obtained using the methods [crm.deal.recurring.list](./crm-deal-recurring-list.md) or [crm.deal.recurring.add](./crm-deal-recurring-add.md) ||
|#

{% note info "" %}

The method creates a deal even for an inactive template with `ACTIVE = N` and ignores the limits `IS_LIMIT`, `LIMIT_REPEAT`, and `LIMIT_DATE`: with `LIMIT_REPEAT = 1`, a second call also creates a deal. Every call creates a new deal, so before retrying after a failure, first check `COUNTER_REPEAT` and `LAST_EXECUTION` using the method [crm.deal.recurring.get](./crm-deal-recurring-get.md).

The new deal is placed in the stage of the template deal if that stage exists in the `CATEGORY_ID` funnel; otherwise, it is placed in the first stage of the funnel. If the `CATEGORY_ID` funnel does not exist, the deal is created in the general funnel in the first stage. If `CATEGORY_ID = null`, the deal is created in the funnel of the template deal, and the "add" permission is checked in the general funnel. The new deal receives the fields, products, contacts, and observers of the template deal `DEAL_ID`, the template's `CATEGORY_ID` funnel, and the `BEGINDATE` and `CLOSEDATE` dates calculated from the creation day using the `OFFSET_*` offsets from `PARAMS`. After the call, `COUNTER_REPEAT` increases by 1, and `LAST_EXECUTION` receives the current date. The date of the next scheduled run `NEXT_EXECUTION` does not change.

{% endnote %}

## Code Examples

{% include [Footnote on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.expose
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.recurring.expose
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmDealRecurringExposeResult = {
      DEAL_ID: number
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmDealRecurringExposeResult>({
        method: 'crm.deal.recurring.expose',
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
        console.info('Created deal id:', result.DEAL_ID)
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
      async function exposeRecurringDeal() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.recurring.expose',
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
          console.info('Created deal id:', result.DEAL_ID)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', exposeRecurringDeal)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.expose(bitrix_id=15).response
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
    $id = 15;

    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.deal.recurring.expose',
                [
                    'id' => $id,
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
        'crm.deal.recurring.expose',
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
        'crm.deal.recurring.expose',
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
    res, err := client.Core().Call(ctx, "crm.deal.recurring.expose", b24.Params{
    	"id": 15,
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.expose: %w", err)
    }

    var item struct {
    	DealID b24.ID `json:"DEAL_ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.DealID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 15});
    let result: Value = client.call_json("crm.deal.recurring.expose", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "DEAL_ID": 7589
    },
    "time": {
        "start": 1797939192.768107,
        "finish": 1797939193.138423,
        "duration": 0.3703160285949707,
        "processing": 0.3445107936859131,
        "date_start": "2026-12-22T12:33:12+01:00",
        "date_finish": "2026-12-22T12:33:13+01:00",
        "operating_reset_at": 1797939780,
        "operating": 0.34424805641174316
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root element of the response. Contains data about the created deal ||
|| **result.DEAL_ID**
[`integer`](../../../data-types.md) | Identifier of the created deal, for example `7589`. This is a regular deal with `IS_RECURRING = N` that can be retrieved using the method [crm.deal.get](../crm-deal-get.md). Do not confuse it with the `DEAL_ID` field of the repetition settings, which stores the identifier of the template deal ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "ID is not defined or invalid."
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `ID is not defined or invalid.` | The `id` parameter is not passed, equals `0`, or is not an integer ||
|| `400` | Empty value | `Recurring is not allowed` | Recurring deals are not available on the Bitrix24 plan ||
|| `400` | Empty value | `Recurring deal is not found.` | There are no repetition settings with the passed `id` ||
|| `400` | Empty value | `Access denied.` | No "read" permission for the template deal or no "add" permission for deals in the template's funnel ||
|| `400` | Empty value | Text of the deal save error, for example `The field "Name" is required` | The deal could not be created: required fields of the template deal are empty. Fill them in using the method [crm.deal.update](../crm-deal-update.md) ||
|| `400` | Empty value | Lines separated by the `\n` character: first the error text, for example `Generic error`, then `Deal #ID has been created, but the recurring schedule was not saved.` | The deal was created, but the recurring schedule was not saved. The first lines are save errors in the language of the Bitrix24 account, the last one is an explanation where `ID` is the identifier of the created deal. Do not call the method again, so as not to create a duplicate: check the deal and the recurrence settings of the template ||
|| `400` | Empty value | `Generic error` | An internal error occurred while creating the deal. The text is returned in the language of the Bitrix24 account. If the response does not contain the line `Deal #ID has been created…`, the deal has not been created ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-deal-recurring-add.md)
- [{#T}](./crm-deal-recurring-update.md)
- [{#T}](./crm-deal-recurring-get.md)
- [{#T}](./crm-deal-recurring-list.md)
- [{#T}](./crm-deal-recurring-delete.md)
- [{#T}](./crm-deal-recurring-fields.md)
- [{#T}](./events/on-crm-deal-recurring-expose.md)
- [{#T}](../../rest-v3/recurring/crm-entity-recurring-expose-rest-v3.md)