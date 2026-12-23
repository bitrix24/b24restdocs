# Delegate a workflow task bizproc.task.delegate

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`bizproc`](../../scopes/permissions.md)
>
> Who can execute the method:
> - employee — for their own tasks and the tasks of their subordinates
> - administrator — for the tasks of any employee

This method delegates workflow tasks. The current user and the new assignee must be company employees (intranet users).

{% note tip "User documentation" %}

- [Actions: Tasks](https://helpdesk.bitrix24.com/open/11466058/)

{% endnote %}

## Method parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **TASK_IDS***
[`array`](../../data-types.md) | List of task identifiers.

You can obtain identifiers using the [bizproc.task.list](./bizproc-task-list.md) method. ||
|| **FROM_USER_ID***
[`integer`](../../data-types.md) | Identifier of the user from whom the tasks will be delegated.

You can obtain the user identifier using the [user.get](../../user/user-get.md) method. ||
|| **TO_USER_ID***
[`integer`](../../data-types.md) | Identifier of the user to whom the tasks will be delegated.

You can obtain the user identifier using the [user.get](../../user/user-get.md) method.

Who you can delegate to depends on the task settings: only subordinates, all employees, or no one. ||
|#

## Code examples

{% include [Footnote about examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"TASK_IDS":[1128,1129,1130],"FROM_USER_ID":15,"TO_USER_ID":37}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/bizproc.task.delegate
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"TASK_IDS":[1128,1129,1130],"FROM_USER_ID":15,"TO_USER_ID":37,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.task.delegate
    ```

- JS

    ```javascript
    try
    {
        const response = await $b24.callMethod(
            'bizproc.task.delegate',
            {
                TASK_IDS: [1128, 1129, 1130],
                FROM_USER_ID: 15,
                TO_USER_ID: 37,
            }
        );
        
        const result = response.getData().result;
        console.log('Delegated tasks:', result);
    }
    catch( error )
    {
        console.error('Error:', error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.bizproc.task.delegate(
            task_ids=[
                1128,
                1129,
                1130,
            ],
            from_user_id=15,
            to_user_id=37,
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
                'bizproc.task.delegate',
                [
                    'TASK_IDS' => [1128, 1129, 1130],
                    'FROM_USER_ID' => 15,
                    'TO_USER_ID' => 37,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error delegating task: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'bizproc.task.delegate',
        {
            'TASK_IDS': [1128, 1129, 1130],
            'FROM_USER_ID': 15,
            'TO_USER_ID': 37,
        },
        function(result)
        {
            if(result.error())
                alert("Error: " + result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'bizproc.task.delegate',
        [
            'TASK_IDS' => [1128, 1129, 1130],
            'FROM_USER_ID' => 15,
            'TO_USER_ID' => 37
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "bizproc.task.delegate", b24.Params{
    	"TASK_IDS":     []int{1128, 1129, 1130},
    	"FROM_USER_ID": 15,
    	"TO_USER_ID":   37,
    })
    if err != nil {
    	return fmt.Errorf("bizproc.task.delegate: %w", err)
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
        "TASK_IDS": [1128, 1129, 1130],
        "FROM_USER_ID": 15,
        "TO_USER_ID": 37
    });
    let result: Value = client.call_json("bizproc.task.delegate", &params).await?;
    ```

{% endlist %}

## Response handling
 
HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1748526089.625516,
        "finish": 1748526089.656787,
        "duration": 0.03127098083496094,
        "processing": 0.008746147155761719,
        "date_start": "2025-05-29T16:41:29+02:00",
        "date_finish": "2025-05-29T16:41:29+02:00",
        "operating_reset_at": 1748526689,
        "operating": 0
    }
}
```

### Returned data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Returns `true` if the task was successfully delegated. ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time. ||
|#

## Error handling

HTTP status: **400**

```json
{
    "error": "ERROR_INVALID_USER_ID",
    "error_description": "Invalid FROM_USER_ID"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible error codes
 
#|
|| **Code** | **Error message** | **Description** ||
|| `ERROR_TASK_VALIDATION` | Invalid TASK_IDS | Invalid task identifiers or the `TASK_IDS` parameter was not provided. ||
|| `ERROR_INVALID_USER_ID` | Invalid FROM_USER_ID | Invalid or missing user identifier from whom the delegation is made. ||
|| `ERROR_INVALID_USER_ID` | Invalid TO_USER_ID | Invalid or missing user identifier to whom the delegation is made. ||
|| `ERROR_DELEGATION_NOT_ALLOWED` | The user is not responsible for this assigment | The task was not found, or the user specified in the `FROM_USER_ID` parameter is not responsible for the task. ||
|| `ERROR_DELEGATION_NOT_ALLOWED` | You cannot delegate assignments of the selected employee because they are not your subordinate | The user specified in the `FROM_USER_ID` parameter is neither the current user nor their subordinate. ||
|| `ERROR_DELEGATION_NOT_ALLOWED` | Assignments can only be delegated across intranet users | The current user or the user specified in the `TO_USER_ID` parameter is not a company employee. ||
|| `ERROR_DELEGATION_NOT_ALLOWED` | List of errors separated by `;` | The method can accept multiple tasks. If errors occur in multiple tasks, they will be returned as a list separated by `;`. ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue exploring 

- [{#T}](./index.md)
- [{#T}](./bizproc-task-list.md)
- [{#T}](./bizproc-task-complete.md)
