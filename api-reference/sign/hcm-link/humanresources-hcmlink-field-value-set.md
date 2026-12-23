# Transfer HCM Link Field Values humanresources.hcmlink.field.value.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources.hcmlink`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The `humanresources.hcmlink.field.value.set` method transfers HR system field values for employees.

The method can only be executed in the context of authorization of the [application](../../../settings/app-installation/index.md).

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **company***
[`string`](../../data-types.md) | Company code in the HR system or CRM company ID.

You can get the company code using [humanresources.hcmlink.company.list](./humanresources-hcmlink-company-list.md).

You can get the CRM company ID using [crm.item.list](../../crm/universal/crm-item-list.md) with the `entityTypeId = 4` parameter and the `isMyCompany = Y` filter. If `job` is passed, the company can be determined by the job ||
|| **data***
[`array`](../../data-types.md) | List of field values [(detailed description)](#data) ||
|| **job**
[`object`](../../data-types.md) | Data for updating the synchronization job [(detailed description)](#job).

Pass the parameter if the method is executed in response to the `OnHumanResourcesHcmLinkFieldValueRequested`, `OnHumanResourcesHcmLinkPinRequested`, or `OnHumanResourcesHcmLinkSalaryVacationRequested` event. The job ID is passed in the event in the `jobId` field.

For a payroll or vacation balance request job, the first response is retained: a repeated call with the same job does not replace it ||
|#

### data Array Element {#data}

#|
|| **Name**
`type` | **Description** ||
|| **field***
[`string`](../../data-types.md) | Field code in the HR system.

You can get the code from `fields[].field` in the response of [humanresources.hcmlink.company.list](./humanresources-hcmlink-company-list.md) ||
|| **employee***
[`string`](../../data-types.md) | Employee code in the HR system.

You can get the code from `employees[].employee` in the response of [humanresources.hcmlink.employee.list](./humanresources-hcmlink-employee-list.md) ||
|| **value***
[`string`](../../data-types.md) | Field value ||
|#

### job Parameter {#job}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Synchronization task identifier.

Comes in events `OnHumanResourcesHcmLinkFieldValueRequested`, `OnHumanResourcesHcmLinkPinRequested`, or `OnHumanResourcesHcmLinkSalaryVacationRequested` in the field `jobId` ||
|| **fields***
[`object`](../../data-types.md) | New synchronization task data [(detailed description)](#job-fields) ||
|#

### job.fields Parameter {#job-fields}

#|
|| **Name**
`type` | **Description** ||
|| **status***
[`string`](../../data-types.md) | New task status.

Possible values:

- `IN_PROGRESS` — in progress
- `DONE` — completed
- `CANCELED` — cancelled ||
|| **total**
[`integer`](../../data-types.md) | Total number of items in the task ||
|| **sent**
[`integer`](../../data-types.md) | Number of processed items ||
|| **data**
[`object`](../../data-types.md) | Additional task data ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"company":"hr-company-001","data":[{"field":"personal_number","employee":"employee-001","value":"TN-1001"}],"job":{"id":101,"fields":{"status":"DONE","total":1,"sent":1}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/humanresources.hcmlink.field.value.set
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make({
        method: 'humanresources.hcmlink.field.value.set',
        params: {
          company: 'hr-company-001',
          data: [
            {
              field: 'personal_number',
              employee: 'employee-001',
              value: 'TN-1001',
            },
          ],
          job: {
            id: 101,
            fields: {
              status: 'DONE',
              total: 1,
              sent: 1,
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        console.info(response.getData()!.result)
      }
    } catch (error) {
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function setHcmLinkFieldValues() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'humanresources.hcmlink.field.value.set',
            params: {
              company: 'hr-company-001',
              data: [
                {
                  field: 'personal_number',
                  employee: 'employee-001',
                  value: 'TN-1001'
                }
              ],
              job: {
                id: 101,
                fields: {
                  status: 'DONE',
                  total: 1,
                  sent: 1
                }
              }
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          console.info(response.getData().result)
        } catch (error) {
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setHcmLinkFieldValues)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.humanresources.hcmlink.field.value.set(
            company="hr-company-001",
            data=[
                {
                    "field": "personal_number",
                    "employee": "employee-001",
                    "value": "TN-1001",
                },
            ],
            job={
                "id": 101,
                "fields": {
                    "status": "DONE",
                    "total": 1,
                    "sent": 1,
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
                'humanresources.hcmlink.field.value.set',
                [
                    'company' => 'hr-company-001',
                    'data' => [
                        [
                            'field' => 'personal_number',
                            'employee' => 'employee-001',
                            'value' => 'TN-1001',
                        ],
                    ],
                    'job' => [
                        'id' => 101,
                        'fields' => [
                            'status' => 'DONE',
                            'total' => 1,
                            'sent' => 1,
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error setting field values: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'humanresources.hcmlink.field.value.set',
        {
            company: 'hr-company-001',
            data: [{ field: 'personal_number', employee: 'employee-001', value: 'TN-1001' }],
            job: { id: 101, fields: { status: 'DONE', total: 1, sent: 1 } }
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error(), result.error_description());
            }
            else
            {
                console.dir(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.hcmlink.field.value.set',
        [
            'company' => 'hr-company-001',
            'data' => [
                [
                    'field' => 'personal_number',
                    'employee' => 'employee-001',
                    'value' => 'TN-1001',
                ],
            ],
            'job' => [
                'id' => 101,
                'fields' => [
                    'status' => 'DONE',
                    'total' => 1,
                    'sent' => 1,
                ],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see section "SDK for Go"
    res, err := client.Core().Call(ctx, "humanresources.hcmlink.field.value.set", b24.Params{
    	"company": "hr-company-001",
    	"data": []b24.Params{
    		{
    			"field":    "personal_number",
    			"employee": "employee-001",
    			"value":    "TN-1001",
    		},
    	},
    	"job": b24.Params{
    		"id": 101,
    		"fields": b24.Params{
    			"status": "DONE",
    			"total":  1,
    			"sent":   1,
    		},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.hcmlink.field.value.set: %w", err)
    }

    var result struct {
    	Status string   `json:"status"`
    	Errors []string `json:"errors"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("response breakdown: %w", err)
    }
    fmt.Println(result.Status, result.Errors)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "company": "hr-company-001",
        "data": [
            {
                "field": "personal_number",
                "employee": "employee-001",
                "value": "TN-1001"
            }
        ],
        "job": {
            "id": 101,
            "fields": {"status": "DONE", "total": 1, "sent": 1}
        }
    });
    let result: Value = client.call_json("humanresources.hcmlink.field.value.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "status": "ok",
        "errors": []
    },
    "time": {
        "start": 1739860000.123,
        "finish": 1739860000.456,
        "duration": 0.333,
        "processing": 0.111,
        "date_start": "2026-08-06T17:51:02+01:00",
        "date_finish": "2026-08-06T17:51:02+01:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Field value processing result [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Request execution time information ||
|#

#### result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **status**
[`string`](../../data-types.md) | Processing status.

Possible values:

- `ok` — values were processed without errors
- `error` — errors occurred during processing ||
|| **errors**
[`array`](../../data-types.md) | Array of strings with error texts. If there are no errors, an empty array `[]`.

An item error contains the item's zero-based index in the `data` array, for example, `Item #0 employee 'employee-001' not found for company '3'`. An item with an error is skipped, and the other items are saved. Possible texts are listed in the [Possible Error Codes](#error-codes) table ||
|#

## Error Handling

HTTP status: **200**, **403**

```json
{
    "result": {
        "status": "error",
        "errors": [
            "Item #0 employee 'employee-001' not found for company '3'"
        ]
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes {#error-codes}

The method returns value processing errors with HTTP status 200 in the `result.errors` array, with `result.status` = `error`. These errors have no code. In the texts, `#N` is the zero-based index of the item in the `data` array, and the value in quotes is the passed code or an internal ID.

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `200` | Empty value | Parameter 'data' must be a non empty array | The `data` parameter is not passed, is empty, or is not an array. The error text ends with a space ||
|| `200` | Empty value | Item #N field '...' not found for company '...' | The company has no field with the `field` code. The text contains the internal `id` of the HCM Link company. The item is skipped ||
|| `200` | Empty value | Item #N employee '...' not found for company '...' | The company has no employee with the `employee` code. The item is skipped ||
|| `200` | Empty value | Item #N does not match PIN request job '...' | For a PIN request job, an employee that was not requested or a field other than the PIN field was passed. The item is skipped ||
|| `200` | Empty value | Item #N does not match salary/vacation request job '...' | For a payroll or vacation balance request job, an employee or field that was not requested was passed. The item is skipped ||
|| `200` | Empty value | Item #N PIN for job '...' is invalid or expired | For a PIN request job, an empty value was passed or the PIN has already expired. The item is skipped ||
|| `200` | Empty value | Job '...' result is incomplete | The `DONE` status was passed for a PIN, payroll, or vacation balance request job, but the response does not contain all requested values. The job status does not change ||
|| `200` | Empty value | Job not found | The job with the `job.id` ID was not found. The values are not stored ||
|| `200` | Empty value | Company not found | The company was not found by the code, by the CRM company ID, or by the job. The values are not stored ||
|| `200` | Empty value | Job does not belong to the specified company | The `job.id` job belongs to a company other than `company`. The values are not stored ||
|| `200` | Empty value | Payroll job is no longer active | The PIN, payroll, or vacation balance request job is no longer active: it was canceled or has expired. The method returns the same error if the `CANCELED` status is passed for a completed payroll or vacation balance request job. The values are not stored ||
|| `200` | Empty value | Job '...' result exceeds the storage limit | The payroll slip does not fit into the job storage even after compression. The values are not stored ||
|| `200` | Empty value | Payroll job has no current mapping | The employee from the PIN, payroll, or vacation balance request job is no longer mapped to a user. The values are not stored ||
|| `200` | `0` | Operation failed | Failed to update the job from the `job` parameter, for example, an invalid `job.fields.status` was passed. The error is returned inside `result`: `{"result": {"error": 0, "error_description": "Operation failed"}}` ||
|| `403` | `ACCESS_DENIED` | Access denied! Access denied. | The user on whose behalf the application runs is not an administrator ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | The method was called not from an application with OAuth authorization, for example, through a webhook ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./humanresources-hcmlink-employee-list.md)
- [{#T}](./humanresources-hcmlink-job-update.md)
- [{#T}](./humanresources-hcmlink-job-status-get.md)
