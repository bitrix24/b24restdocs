# Delete Business Process Template bizproc.workflow.template.delete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`bizproc`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

This method deletes a business process template.

It allows you to remove templates that were created using the method [bizproc.workflow.template.add](./bizproc-workflow-template-add.md). These templates are tied to the application and can only be deleted in the context of the same [application](../../../settings/app-installation/index.md) in which they were created.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description**||
|| **ID***
[`integer`](../../data-types.md) | Identifier of the business process template ||
|#	

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":525,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.workflow.template.delete
    ```

- JS

    ```js
    try
    {
        const response = await $b24.callMethod(
            'bizproc.workflow.template.delete',
            {
                ID: 525
            }
        );
        
        console.log(response.getData().result);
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
        bitrix_response = client.bizproc.workflow.template.delete(
            bitrix_id=525,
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
        $templateId = 525; // Identifier of the template to delete
        $result = $serviceBuilder
            ->getBizProcScope()
            ->template()
            ->delete($templateId);
        if ($result->isSuccess()) {
            print("Template with ID {$templateId} deleted successfully.\n");
        } else {
            print("Failed to delete template with ID {$templateId}.\n");
        }
    } catch (\Throwable $e) {
        print("An error occurred: " . $e->getMessage() . "\n");
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'bizproc.workflow.template.delete',
        {
            ID: 525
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
        'bizproc.workflow.template.delete',
        [
            'ID' => 525
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "bizproc.workflow.template.delete", b24.Params{
    	"ID": 525,
    })
    if err != nil {
    	return fmt.Errorf("bizproc.workflow.template.delete: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({"ID": 525});
    let result: Value = client.call_json("bizproc.workflow.template.delete", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": null,
    "time": {
        "start": 1737536737.1245451,
        "finish": 1737536737.3437879,
        "duration": 0.21924281120300293,
        "processing": 0.18391799926757812,
        "date_start": "2025-01-22T12:05:37+02:00",
        "date_finish": "2025-01-22T12:05:37+02:00",
        "operating_reset_at": 1737537337,
        "operating": 0.18389892578125
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
`null` | Returns `null` if the template is successfully deleted ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_TEMPLATE_NOT_FOUND",
    "error_description": "Workflow template not found."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Error Message** | **Description** ||
|| `ACCESS_DENIED` | Access denied! Application context required | Access token not from the application ||
|| `ACCESS_DENIED` | Access denied! | Method was not executed by an administrator ||
|| `ERROR_TEMPLATE_NOT_FOUND` | Workflow template not found. | Template with the specified `ID` not found ||
|| Empty value | You can delete ONLY templates created by current application | The template was created by another application ||
|| Empty value | Cannot delete the workflow template because one or more active workflow(-s) exist using this template | There are running business processes based on the template. Stop or delete them first using the [bizproc.workflow.terminate](../bizproc-workflow-terminate.md) or [bizproc.workflow.kill](../bizproc-workflow-kill.md) methods ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./index.md)
- [{#T}](./bizproc-workflow-template-add.md)
- [{#T}](./bizproc-workflow-template-update.md)
- [{#T}](./bizproc-workflow-template-list.md)
