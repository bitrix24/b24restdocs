# Get the List of Fields for the Recurring Deal Template crm.deal.recurring.fields

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user with access to CRM

The method `crm.deal.recurring.fields` returns a description of the repetition settings fields of a recurring deal template.

## Method Parameters

No parameters.

## Code Examples

{% include [Examples Note](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.fields
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.recurring.fields
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmDealRecurringFields = Record<string, CrmDealRecurringFieldDescription>

    type CrmDealRecurringFieldDescription = {
      type: string
      isRequired: boolean
      isReadOnly: boolean
      isImmutable: boolean
      isMultiple: boolean
      isDynamic: boolean
      title: string
      definition?: Record<string, unknown>
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmDealRecurringFields>({
        method: 'crm.deal.recurring.fields',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Recurring fields:', Object.keys(result))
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
      async function getRecurringDealFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.recurring.fields',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Recurring fields:', Object.keys(result))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRecurringDealFields)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.fields().response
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
                'crm.deal.recurring.fields',
                []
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

    ```javascript
    BX24.callMethod(
        'crm.deal.recurring.fields',
        {},
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.recurring.fields',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.deal.recurring.fields", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.fields: %w", err)
    }

    keys, ok := b24.Keys(res.Result)
    if !ok {
    	return fmt.Errorf("expected an object in the response")
    }
    fmt.Println("fields in response:", len(keys))
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("crm.deal.recurring.fields", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "ID": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "ID"
        },
        "DEAL_ID": {
            "type": "integer",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": true,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Recurring deal ID"
        },
        "BASED_ID": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Created based on deal"
        },
        "ACTIVE": {
            "type": "char",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Active"
        },
        "NEXT_EXECUTION": {
            "type": "datetime",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Date the next recurring deal will be generated"
        },
        "LAST_EXECUTION": {
            "type": "datetime",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Date the last recurring deal was generated"
        },
        "COUNTER_REPEAT": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Number of instances created"
        },
        "START_DATE": {
            "type": "date",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Date to start creating recurring deals from"
        },
        "CATEGORY_ID": {
            "type": "char",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "New deal category"
        },
        "IS_LIMIT": {
            "type": "char",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Restriction method"
        },
        "LIMIT_REPEAT": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "By number of instances"
        },
        "LIMIT_DATE": {
            "type": "date",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "By date"
        },
        "PARAMS": {
            "type": "recurring_params",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "definition": {
                "MODE": {
                    "type": "string",
                    "isRequired": false,
                    "isReadOnly": false,
                    "isImmutable": false,
                    "isMultiple": false,
                    "isDynamic": false,
                    "title": "Recurring deal mode"
                },
                "SINGLE_BEFORE_START_DATE_VALUE": {
                    "type": "integer",
                    "isRequired": false,
                    "isReadOnly": false,
                    "isImmutable": false,
                    "isMultiple": false,
                    "isDynamic": false,
                    "title": "Interval before initial instance"
                },
                "SINGLE_BEFORE_START_DATE_TYPE": {
                    "type": "string",
                    "isRequired": false,
                    "isReadOnly": false,
                    "isImmutable": false,
                    "isMultiple": false,
                    "isDynamic": false,
                    "title": "Schedule mode before initial instance"
                },
                "MULTIPLE_TYPE": {
                    "type": "string",
                    "isRequired": false,
                    "isReadOnly": false,
                    "isImmutable": false,
                    "isMultiple": false,
                    "isDynamic": false,
                    "title": "Recurring deal schedule mode"
                },
                "MULTIPLE_INTERVAL": {
                    "type": "integer",
                    "isRequired": false,
                    "isReadOnly": false,
                    "isImmutable": false,
                    "isMultiple": false,
                    "isDynamic": false,
                    "title": "Recurring deal interval"
                },
                "OFFSET_BEGINDATE_TYPE": {
                    "type": "string",
                    "isRequired": false,
                    "isReadOnly": false,
                    "isImmutable": false,
                    "isMultiple": false,
                    "isDynamic": false,
                    "title": "Schedule mode before the next instance start"
                },
                "OFFSET_BEGINDATE_VALUE": {
                    "type": "integer",
                    "isRequired": false,
                    "isReadOnly": false,
                    "isImmutable": false,
                    "isMultiple": false,
                    "isDynamic": false,
                    "title": "Interval before the next instance start"
                },
                "OFFSET_CLOSEDATE_TYPE": {
                    "type": "string",
                    "isRequired": false,
                    "isReadOnly": false,
                    "isImmutable": false,
                    "isMultiple": false,
                    "isDynamic": false,
                    "title": "Schedule mode before the next instance close"
                },
                "OFFSET_CLOSEDATE_VALUE": {
                    "type": "integer",
                    "isRequired": false,
                    "isReadOnly": false,
                    "isImmutable": false,
                    "isMultiple": false,
                    "isDynamic": false,
                    "title": "Interval before the next instance close"
                }
            },
            "title": "Parameters to calculate the next recurring deal"
        }
    },
    "time": {
        "start": 1772690452,
        "finish": 1772690452.454308,
        "duration": 0.45430803298950195,
        "processing": 0,
        "date_start": "2026-03-05T09:00:52+01:00",
        "date_finish": "2026-03-05T09:00:52+01:00",
        "operating_reset_at": 1772691052,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root element of the response. The key is the field code, and the value is the field description [(detailed description)](#all-fields) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
|#

Each field in `result` is described by an object with the keys:
- `type` — field type
- `isRequired` — whether the field is required when creating a template
- `isReadOnly` — the field is read-only
- `isImmutable` — the field cannot be changed after creation
- `isMultiple` — the field is multiple
- `isDynamic` — the field is a custom field
- `title` — field name
- `definition` — description of nested fields, present only for `PARAMS`

For more details on the format, see [Field Description](../../data-types.md#crm_rest_field_description).

#### Overview of the Recurring Deal Template Fields {#all-fields}

#|
|| **Field** `type` | **Description** | **Note** ||
|| **ID**
[`integer`](../../../data-types.md) | Identifier of the repetition settings, for example `15` | Read-only ||
|| **DEAL_ID**
[`integer`](../../../data-types.md) | Identifier of the template deal from which the fields of new deals are copied, for example `7575`. In the method response, the field is titled "Recurring deal ID": this is the template deal. In [crm.deal.recurring.add](./crm-deal-recurring-add.md), you pass the identifier of the source deal or of a template deal without repetition settings | Required on creation, immutable ||
|| **BASED_ID**
[`integer`](../../../data-types.md) | Identifier of the source deal the template was made from, for example `7571` | Read-only ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Template active flag | `Y` — active, `N` — inactive. Calculated automatically on creation ||
|| **NEXT_EXECUTION**
[`datetime`](../../../data-types.md) | Date of the next scheduled deal creation | Read-only ||
|| **LAST_EXECUTION**
[`datetime`](../../../data-types.md) | Date of the last deal creation from the template | Read-only ||
|| **COUNTER_REPEAT**
[`integer`](../../../data-types.md) | Number of deals created from the template | Read-only ||
|| **START_DATE**
[`date`](../../../data-types.md) | Date from which the next run is calculated | Passed in the `YYYY-MM-DD` format, returned in the `YYYY-MM-DDTHH:MI:SS+TZD` format, for example `2026-04-05T01:00:00+01:00`. If not specified, calculation starts from the current date ||
|| **CATEGORY_ID**
[`char`](../../../data-types.md) | Identifier of the funnel for created deals | If not specified, deals are created in the funnel of the template deal. The existence of the funnel is not checked: with a non-existent identifier, deals are created in the general funnel in the first stage ||
|| **IS_LIMIT**
[`char`](../../../data-types.md) | Type of limit on deal creation | `N` — no limits, `D` — until the `LIMIT_DATE` date, `T` — no more than `LIMIT_REPEAT` deals ||
|| **LIMIT_REPEAT**
[`integer`](../../../data-types.md) | Maximum number of deals to be created | Applied when `IS_LIMIT = T` ||
|| **LIMIT_DATE**
[`date`](../../../data-types.md) | Date after which deals are not created | Passed in the `YYYY-MM-DD` format, returned in the `YYYY-MM-DDTHH:MI:SS+TZD` format, for example `2027-03-05T01:00:00+01:00`. Applied when `IS_LIMIT = D` ||
|| **PARAMS**
[`recurring_params`](#params-fields) | Parameters for calculating the date of the next run | Field structure [(detailed description)](#params-fields) ||
|#

#### Fields of the PARAMS Object {#params-fields}

#|
|| **Field** `type` | **Description** | **Note** ||
|| **MODE**
[`string`](../../../data-types.md) | Repetition mode | `multiple` — regularly at the `MULTIPLE_INTERVAL` interval, `single` — one deal `SINGLE_BEFORE_START_DATE_VALUE` before `START_DATE` ||
|| **MULTIPLE_TYPE**
[`string`](../../../data-types.md) | Interval unit for `MODE = multiple` | `day`, `week`, `month`, `year` ||
|| **MULTIPLE_INTERVAL**
[`integer`](../../../data-types.md) | Number of `MULTIPLE_TYPE` units between deal creations for `MODE = multiple` | For example, `2` with `MULTIPLE_TYPE = week` means once every two weeks ||
|| **SINGLE_BEFORE_START_DATE_TYPE**
[`string`](../../../data-types.md) | Offset unit for `MODE = single` | `day`, `week`, `month`, `year` ||
|| **SINGLE_BEFORE_START_DATE_VALUE**
[`integer`](../../../data-types.md) | How many `SINGLE_BEFORE_START_DATE_TYPE` units before `START_DATE` to create the deal for `MODE = single` | For example, `1` with `week` means one week before ||
|| **OFFSET_BEGINDATE_TYPE**
[`string`](../../../data-types.md) | Offset unit for the start date `BEGINDATE` of the new deal | `day`, `week`, `month`, `year` ||
|| **OFFSET_BEGINDATE_VALUE**
[`integer`](../../../data-types.md) | How many `OFFSET_BEGINDATE_TYPE` units after the new deal is created its start date falls | For example, `1` with `day` means the next day ||
|| **OFFSET_CLOSEDATE_TYPE**
[`string`](../../../data-types.md) | Offset unit for the completion date `CLOSEDATE` of the new deal | `day`, `week`, `month`, `year` ||
|| **OFFSET_CLOSEDATE_VALUE**
[`integer`](../../../data-types.md) | How many `OFFSET_CLOSEDATE_TYPE` units after the new deal is created its completion date falls | For example, `2` with `month` means in two months ||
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
|| `400` | Empty value | `Access denied.` | The user has no "read" permission for any CRM object ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-deal-recurring-add.md)
- [{#T}](./crm-deal-recurring-update.md)
- [{#T}](./crm-deal-recurring-get.md)
- [{#T}](./crm-deal-recurring-list.md)
- [{#T}](./crm-deal-recurring-delete.md)
- [{#T}](./crm-deal-recurring-expose.md)
- [{#T}](../../rest-v3/recurring/index.md)