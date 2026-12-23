# Transfer HCM Link Employee List humanresources.hcmlink.employee.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources.hcmlink`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The `humanresources.hcmlink.employee.set` method transfers a list of employees from an HR system to the HCM Link integration.

The method can only be executed in the context of authorization of the [application](../../../settings/app-installation/index.md).

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **company***
[`string`](../../data-types.md) | Company code in the HR system.

You can get the code using [humanresources.hcmlink.company.list](./humanresources-hcmlink-company-list.md) ||
|| **data***
[`array`](../../data-types.md) | List of employees from the HR system [(detailed description)](#data) ||
|| **job**
[`object`](../../data-types.md) | Data for updating the synchronization job [(detailed description)](#job).

Pass the parameter if the method is executed in response to the `OnHumanResourcesHcmLinkEmployeeListRequested` event. The job ID is passed in the event in the `jobId` field.

The method first updates the job in the same way as [humanresources.hcmlink.job.update](./humanresources-hcmlink-job-update.md). If the job cannot be updated, the employee list is not saved ||
|#

The method processes `data` items one by one. An item with an error is skipped, the other items are saved, and the error text is added to `result.errors`.

### data Array Element {#data}

#|
|| **Name**
`type` | **Description** ||
|| **employee***
[`string`](../../data-types.md) | Employee code in the HR system ||
|| **person***
[`string`](../../data-types.md) | Individual code in the HR system ||
|| **userId**
[`integer`](../../data-types.md) | ID of the Bitrix24 user to whom the `person` individual should be mapped.

You can get the ID using [user.get](../../user/user-get.md).

If the individual already exists in the integration, the mapping changes only when a number is passed. Without `userId`, with `null`, or with a non-numeric value, the existing mapping is retained. The value `0` removes the mapping.

If the user was excluded from mapping in the interface, passing their `userId` cancels the exclusion ||
|| **data***
[`object`](../../data-types.md) | Employee data [(detailed description)](#employee-data). The object must contain at least one field with a non-empty value ||
|#

### data.data Parameter {#employee-data}

An object with employee data. The method converts all values to strings, discards empty values, and saves the object as a whole, replacing the previous employee data. Keys not listed in the table are also saved and returned as is in [humanresources.hcmlink.employee.list](./humanresources-hcmlink-employee-list.md).

#|
|| **Name**
`type` | **Description** ||
|| **lastName**
[`string`](../../data-types.md) | Last name. Used in the individual's name and in search during mapping ||
|| **firstName**
[`string`](../../data-types.md) | First name. Used in the individual's name and in search during mapping ||
|| **patronymicName**
[`string`](../../data-types.md) | Middle name. Used in the individual's name and in search during mapping ||
|| **snils**
[`string`](../../data-types.md) | Social insurance number, for example, `123-456-789 01`. Used in search and shown in the individual's label during mapping ||
|| **position**
[`string`](../../data-types.md) | Position. Shown in the individual's label during mapping ||
|| **employeeNumber**
[`string`](../../data-types.md) | Personnel number. Shown in the individual's label next to the position ||
|| **birthDate**
[`string`](../../data-types.md) | Date of birth ||
|| **gender**
[`string`](../../data-types.md) | Gender ||
|#

### job Parameter {#job}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Synchronization job ID.

Passed in the `OnHumanResourcesHcmLinkEmployeeListRequested` event in the `jobId` field ||
|| **fields***
[`object`](../../data-types.md) | New synchronization job data [(detailed description)](#job-fields) ||
|#

### job.fields Parameter {#job-fields}

#|
|| **Name**
`type` | **Description** ||
|| **status***
[`string`](../../data-types.md) | New job status.

Possible values:

- `IN_PROGRESS` — in progress
- `DONE` — completed
- `CANCELED` — canceled ||
|| **total**
[`integer`](../../data-types.md) | Total number of items in the job ||
|| **sent**
[`integer`](../../data-types.md) | Number of processed items ||
|| **data**
[`object`](../../data-types.md) | Additional job data ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"company":"hr-company-001","data":[{"employee":"employee-001","person":"person-001","userId":25,"data":{"firstName":"Klaus","lastName":"Weber","patronymicName":"Klaus","position":"Manager"}}],"job":{"id":101,"fields":{"status":"DONE","total":1,"sent":1}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/humanresources.hcmlink.employee.set
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make({
        method: 'humanresources.hcmlink.employee.set',
        params: {
          company: 'hr-company-001',
          data: [
            {
              employee: 'employee-001',
              person: 'person-001',
              userId: 25,
              data: {
                firstName: 'Klaus',
                lastName: 'Weber',
                patronymicName: 'Klaus',
                position: 'Manager',
              },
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
      async function setHcmLinkEmployees() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'humanresources.hcmlink.employee.set',
            params: {
              company: 'hr-company-001',
              data: [
                {
                  employee: 'employee-001',
                  person: 'person-001',
                  userId: 25,
                  data: {
                    firstName: 'Klaus',
                    lastName: 'Weber',
                    patronymicName: 'Klaus',
                    position: 'Manager'
                  }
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

      document.addEventListener('DOMContentLoaded', setHcmLinkEmployees)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.humanresources.hcmlink.employee.set(
            company="hr-company-001",
            data=[
                {
                    "employee": "employee-001",
                    "person": "person-001",
                    "userId": 25,
                    "data": {
                        "firstName": "Klaus",
                        "lastName": "Weber",
                        "patronymicName": "Klaus",
                        "position": "Manager",
                    },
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
                'humanresources.hcmlink.employee.set',
                [
                    'company' => 'hr-company-001',
                    'data' => [
                        [
                            'employee' => 'employee-001',
                            'person' => 'person-001',
                            'userId' => 25,
                            'data' => [
                                'firstName' => 'Klaus',
                                'lastName' => 'Weber',
                                'patronymicName' => 'Klaus',
                                'position' => 'Manager',
                            ],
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
        echo 'Error setting employees: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'humanresources.hcmlink.employee.set',
        {
            company: 'hr-company-001',
            data: [{ employee: 'employee-001', person: 'person-001', userId: 25, data: { firstName: 'Klaus', lastName: 'Weber' } }],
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
        'humanresources.hcmlink.employee.set',
        [
            'company' => 'hr-company-001',
            'data' => [
                [
                    'employee' => 'employee-001',
                    'person' => 'person-001',
                    'userId' => 25,
                    'data' => [
                        'firstName' => 'Klaus',
                        'lastName' => 'Weber',
                        'patronymicName' => 'Klaus',
                        'position' => 'Manager',
                    ],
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
    res, err := client.Core().Call(ctx, "humanresources.hcmlink.employee.set", b24.Params{
    	"company": "hr-company-001",
    	"data": []b24.Params{
    		{
    			"employee": "employee-001",
    			"person":   "person-001",
    			"userId":   25,
    			"data": b24.Params{
    				"firstName":      "Klaus",
    				"lastName":       "Weber",
    				"patronymicName": "Klaus",
    				"position":       "Manager",
    			},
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
    	return fmt.Errorf("humanresources.hcmlink.employee.set: %w", err)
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
                "employee": "employee-001",
                "person": "person-001",
                "userId": 25,
                "data": {
                    "firstName": "Klaus",
                    "lastName": "Weber",
                    "patronymicName": "Klaus",
                    "position": "Manager"
                }
            }
        ],
        "job": {
            "id": 101,
            "fields": {"status": "DONE", "total": 1, "sent": 1}
        }
    });
    let result: Value = client.call_json("humanresources.hcmlink.employee.set", &params).await?;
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
[`object`](../../data-types.md) | Employee list processing result [(detailed description)](#result) ||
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

- `ok` — the list was processed without errors
- `error` — errors occurred during processing ||
|| **errors**
[`array`](../../data-types.md) | Array of strings with error texts. If there are no errors, an empty array `[]`.

An item error contains the item's zero-based index in the `data` array, for example, `Item #2 should have not empty 'employee', 'person', 'data'`. Possible texts are listed in the [Possible Error Codes](#error-codes) table ||
|#

## Error Handling

HTTP status: **200**, **403**

```json
{
    "result": {
        "status": "error",
        "errors": [
            "Item #1 should have not empty 'employee', 'person', 'data'"
        ]
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes {#error-codes}

The method returns list processing errors with HTTP status 200 in the `result.errors` array, with `result.status` = `error`. These errors have no code.

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `200` | Empty value | Parameter 'data' must be a non empty array | The `data` parameter is not passed, is empty, or is not an array. The error text ends with a space ||
|| `200` | Empty value | Item #N should have not empty 'employee', 'person', 'data' | In item `N`, `employee` or `person` is not passed, or `data` contains no non-empty values. The item is skipped ||
|| `200` | Empty value | Company ... not found | The company with the `company` code was not found; the ellipsis stands for the passed code. The list is not saved. Unlike [humanresources.hcmlink.employee.list](./humanresources-hcmlink-employee-list.md), which returns the `510` error at the root of the response in this case, here the error is returned as a string in `result.errors` ||
|| `200` | `0` | Operation failed | Failed to update the job from the `job` parameter: the job was not found or an invalid `job.fields.status` was passed. The error is returned inside `result`: `{"result": {"error": 0, "error_description": "Operation failed"}}`, and the list is not saved ||
|| `403` | `ACCESS_DENIED` | Access denied! Access denied. | The user on whose behalf the application runs is not an administrator ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | The method was called not from an application with OAuth authorization, for example, through a webhook ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./humanresources-hcmlink-employee-list.md)
- [{#T}](./humanresources-hcmlink-field-value-set.md)
- [{#T}](./humanresources-hcmlink-job-update.md)
