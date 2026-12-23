# Delete Registered Robot bizproc.robot.delete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`bizproc`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The `bizproc.robot.delete` method removes a robot registered by the application.

It only works in the context of the [application](../../../settings/app-installation/index.md).

When an application is deleted or updated, Bitrix24 removes only the robots registered by this application from the list of available robots. Robots of other applications and standard robots are not affected. Here, update means updating the application, not calling the [bizproc.robot.update](./bizproc-robot-update.md) method.

If a robot is already used in an automation workflow, it remains in the workflow as unavailable: it can be removed but cannot be configured or executed as an available robot. When the process reaches such a step, the robot does not run, and the entry "Application activity is not installed" appears in the process log.

After the application is reinstalled or updated, it must register the robot again using the [bizproc.robot.add](./bizproc-robot-add.md) method. Bitrix24 links a workflow step to a robot by the application ID and `CODE`: workflow steps work again only if the same application registers the robot with the same `CODE`.

{% note warning "" %}

On an unavailable robot's card, Bitrix24 displays the message "The automation rule is not available because the application of origin has been deleted." The message appears whenever the robot is not among the available robots — including after calling `bizproc.robot.delete` while the application is installed. Keep this in mind when removing a robot from code: the user will see a message about application removal even though the application continues working.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description**||
|| **CODE***
[`string`](../../data-types.md) | Code of the robot that this application passed in `CODE` during registration. You can retrieve the codes using the [bizproc.robot.list](./bizproc-robot-list.md) method ||
|#

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CODE":"test_robot","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.robot.delete
    ```

- JS

    ```js
    try
    {
    	const response = await $b24.actions.v2.call.make({
    		method: 'bizproc.robot.delete',
    		params: {
    			'CODE': 'test_robot'
    		}
    	});

    	if (!response.isSuccess)
    		console.error(response.getErrorMessages().join('; '));
    	else
    		console.log('Success:', response.getData().result);
    }
    catch( error )
    {
    	alert('Error: ' + error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.bizproc.robot.delete(
            code="test_robot",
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
        $robotCode = 'your_robot_code_here'; // Replace with the actual robot code
        $result = $serviceBuilder
            ->getBizProcScope()
            ->robot()
            ->delete($robotCode);

        if ($result->isSuccess()) {
            print("Robot deleted successfully.");
        } else {
            print("Failed to delete robot.");
        }
    } catch (Throwable $e) {
        print("Error: " . $e->getMessage());
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'bizproc.robot.delete',
        {
            'CODE': 'test_robot'
        },
        function(result) {
            if(result.error())
                alert('Error: ' + result.error());
            else
                alert("Success: " + result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'bizproc.robot.delete',
        [
            'CODE' => 'test_robot'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "bizproc.robot.delete", b24.Params{
    	"CODE": "test_robot",
    })
    if err != nil {
    	return fmt.Errorf("bizproc.robot.delete: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({"CODE": "test_robot"});
    let result: Value = client.call_json("bizproc.robot.delete", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1738150149.8462,
        "finish": 1738150149.8894911,
        "duration": 0.043291091918945312,
        "processing": 0.0053689479827880859,
        "date_start": "2025-01-29T14:29:09+01:00",
        "date_finish": "2025-01-29T14:29:09+01:00",
        "operating_reset_at": 1738150749,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Returns `true` if the robot was successfully deleted ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_ACTIVITY_NOT_FOUND",
    "error_description": "Activity or Robot not found!"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | Application context is required ||
|| `403` | `ACCESS_DENIED` | Access denied! | The method was called by a non-administrator ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Empty activity code! | Robot code not specified ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Wrong activity code! | Invalid robot code ||
|| `400` | `ERROR_ACTIVITY_NOT_FOUND` | Activity or Robot not found! | Robot not found ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./bizproc-robot-add.md)
- [{#T}](./bizproc-robot-update.md)
- [{#T}](./bizproc-robot-list.md)
- [{#T}](./bizproc-event-send.md)
- [{#T}](../../../settings/app-update.md)
