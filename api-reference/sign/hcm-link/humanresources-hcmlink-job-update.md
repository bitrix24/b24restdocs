# Update HCM Link Job humanresources.hcmlink.job.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources.hcmlink`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The `humanresources.hcmlink.job.update` method updates an HCM Link synchronization job.

The method can only be executed in the context of authorization of the [application](../../../settings/app-installation/index.md).

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Synchronization job ID.

The ID is passed in the `jobId` field of the `OnHumanResourcesHcmLinkEmployeeListRequested`, `OnHumanResourcesHcmLinkFieldValueRequested`, `OnHumanResourcesHcmLinkEmployeeListMapped`, `OnHumanResourcesHcmLinkPinRequested`, or `OnHumanResourcesHcmLinkSalaryVacationRequested` events ||
|| **fields***
[`object`](../../data-types.md) | Job data [(detailed description)](#fields) ||
|#

### fields Parameter {#fields}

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

PIN, payroll, and vacation balance request jobs have the following restrictions:

- the status of a completed job does not change
- only new keys from `data` are stored, values already written are not overwritten
- when a payroll or vacation balance request job is canceled, `data` is not stored

Pass the response to such a job using the [humanresources.hcmlink.field.value.set](./humanresources-hcmlink-field-value-set.md) method with the `job` parameter.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":101,"fields":{"status":"DONE","total":10,"sent":10,"data":{"batch":"2026-08-06"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/humanresources.hcmlink.job.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make({
        method: 'humanresources.hcmlink.job.update',
        params: {
          id: 101,
          fields: {
            status: 'DONE',
            total: 10,
            sent: 10,
            data: {
              batch: '2026-08-06',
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
      async function updateHcmLinkJob() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'humanresources.hcmlink.job.update',
            params: {
              id: 101,
              fields: {
                status: 'DONE',
                total: 10,
                sent: 10,
                data: {
                  batch: '2026-08-06'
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

      document.addEventListener('DOMContentLoaded', updateHcmLinkJob)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.humanresources.hcmlink.job.update(
            bitrix_id=101,
            fields={
                "status": "DONE",
                "total": 10,
                "sent": 10,
                "data": {
                    "batch": "2026-08-06",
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
                'humanresources.hcmlink.job.update',
                [
                    'id' => 101,
                    'fields' => [
                        'status' => 'DONE',
                        'total' => 10,
                        'sent' => 10,
                        'data' => [
                            'batch' => '2026-08-06',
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
        echo 'Error updating job: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'humanresources.hcmlink.job.update',
        { id: 101, fields: { status: 'DONE', total: 10, sent: 10, data: { batch: '2026-08-06' } } },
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
        'humanresources.hcmlink.job.update',
        [
            'id' => 101,
            'fields' => [
                'status' => 'DONE',
                'total' => 10,
                'sent' => 10,
                'data' => [
                    'batch' => '2026-08-06',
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
    // client and ctx are already created — see "SDK for Go" section
    res, err := client.Core().Call(ctx, "humanresources.hcmlink.job.update", b24.Params{
    	"id": 101,
    	"fields": b24.Params{
    		"status": "DONE",
    		"total":  10,
    		"sent":   10,
    		"data": b24.Params{
    			"batch": "2026-08-06",
    		},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.hcmlink.job.update: %w", err)
    }

    var updated bool
    if err := json.Unmarshal(res.Result, &updated); err != nil {
    	return fmt.Errorf("response breakdown: %w", err)
    }
    fmt.Println(updated)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "id": 101,
        "fields": {
            "status": "DONE",
            "total": 10,
            "sent": 10,
            "data": {"batch": "2026-08-06"}
        }
    });
    let result: Value = client.call_json("humanresources.hcmlink.job.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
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
[`boolean`](../../data-types.md) | Returns `true` if the job was updated ||
|| **time**
[`time`](../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **200**, **403**

```json
{
    "result": {
        "error": 0,
        "error_description": "Operation failed"
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `200` | `0` | Operation failed | Possible causes:

- the job with the passed `id` was not found
- `fields.status` is not passed or is not `IN_PROGRESS`, `DONE`, or `CANCELED`
- the PIN, payroll, or vacation balance request job has already been canceled, has expired, or is no longer linked to the employee mapping ||
|| `403` | `ACCESS_DENIED` | Access denied! Access denied. | The user on whose behalf the application runs is not an administrator ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | The method was called not from an application with OAuth authorization, for example, through a webhook ||
|#

The execution error with code `0` is returned inside `result` with HTTP status 200, not at the root of the response. Check that `result` equals `true`, rather than only checking for the absence of the `error` field at the root.

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./humanresources-hcmlink-job-status-get.md)
- [{#T}](./humanresources-hcmlink-field-value-set.md)
