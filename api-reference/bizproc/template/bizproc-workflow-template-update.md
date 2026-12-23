# Update Business Process Template bizproc.workflow.template.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`bizproc`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

This method updates a business process template.

It allows you to update templates that were created using the [bizproc.workflow.template.add](./bizproc-workflow-template-add.md) method. These templates are tied to the application and can only be updated in the context of the same [application](../../../settings/app-installation/index.md) that created them.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description**||
|| **ID***
[`integer`](../../data-types.md) | Identifier of the template to be updated ||
|| **FIELDS***
[`object`](../../data-types.md) | Object with [fields](#parametr-fields) of the business process template. 

You can update the fields: `NAME`, `DESCRIPTION`, `TEMPLATE_DATA`, `AUTO_EXECUTE`. Attempting to update [other fields](./bizproc-workflow-template-list.md#fields) of the template will not result in errors, but those fields will not be updated ||
|#

### FIELDS Parameter {#parametr-fields}

#|
|| **Name**
`type` | **Description**||
|| **NAME**
[`string`](../../data-types.md) | Name of the template ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the template ||
|| **TEMPLATE_DATA**
[`file`](../../data-types.md) | Content of the file with the business process template in `.bpt` format.

More details on how to transfer files can be found in the article [{#T}](../../files/how-to-update-files.md) ||
|| **AUTO_EXECUTE**
[`string`](../../data-types.md) | Auto-execution settings for the template. Pass the value as a string, for example, `"0"`. The method rejects a number in the JSON request body with the `Incorrect field AUTO_EXECUTE!` error. Can have the following values:

- `0` — no auto-execution
- `1` — execute on creation
- `2` — execute on modification
- `3` — execute on creation and modification

If not passed, the current value is retained ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":525,"FIELDS":{"NAME":"Display Time","DESCRIPTION":"Template shows a message with local and server time","AUTO_EXECUTE":"0"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.workflow.template.update
    ```

- JS

    ```js
    try
    {
    	const response = await $b24.callMethod(
    		'bizproc.workflow.template.update',
    		{
    			ID: 525,
    			FIELDS: {
    				NAME: 'Display Time',
    				DESCRIPTION: 'Template shows a message with local and server time',
    				AUTO_EXECUTE: '0',
    			}
    		}
    	);
    	
    	const result = response.getData().result;
    	console.log(result);
    }
    catch( error )
    {
    	alert("Error: " + error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.bizproc.workflow.template.update(
            bitrix_id=525,
            fields={
                "NAME": "Display the time",
                "DESCRIPTION": "The template displays a message with the local and server time",
                "AUTO_EXECUTE": "0",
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
                'bizproc.workflow.template.update',
                [
                    'ID'     => 525,
                    'FIELDS' => [
                        'NAME'        => 'Display Time',
                        'DESCRIPTION' => 'Template shows a message with local and server time',
                        'AUTO_EXECUTE' => '0',
                    ],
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
        'bizproc.workflow.template.update',
        {
            ID: 525,
            FIELDS: {
                NAME: 'Display Time',
                DESCRIPTION: 'Template shows a message with local and server time',
                AUTO_EXECUTE: '0',
            }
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
        'bizproc.workflow.template.update',
        [
            'ID' => 525,
            'FIELDS' => [
                'NAME' => 'Display Time',
                'DESCRIPTION' => 'Template shows a message with local and server time',
                'AUTO_EXECUTE' => '0'
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "bizproc.workflow.template.update", b24.Params{
    	"ID": 525,
    	"FIELDS": b24.Params{
    		"NAME":         "Display Time",
    		"DESCRIPTION":  "Template shows a message with local and server time",
    		"AUTO_EXECUTE": "0",
    	},
    })
    if err != nil {
    	return fmt.Errorf("bizproc.workflow.template.update: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("result:", value)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "ID": 525,
        "FIELDS": {
            "NAME": "Display Time",
            "DESCRIPTION": "Template shows a message with local and server time",
            "AUTO_EXECUTE": "0"
        }
    });
    let result: Value = client.call_json("bizproc.workflow.template.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 525,
    "time": {
        "start": 1737534421.172673,
        "finish": 1737534421.209758,
        "duration": 0.037085056304931641,
        "processing": 0.010869026184082031,
        "date_start": "2025-01-22T11:27:01+01:00",
        "date_finish": "2025-01-22T11:27:01+01:00",
        "operating_reset_at": 1737535021,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Identifier of the updated business process template ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ERROR_TEMPLATE_NOT_OWNER",
    "error_description": "You can update ONLY templates created by current application"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Error Message** | **Description** ||
|| `ACCESS_DENIED` | Access denied! Application context required | Access token not from the application ||
|| `ACCESS_DENIED` | Access denied! | Method was not executed by an administrator ||
|| `ERROR_TEMPLATE_VALIDATION_FAILURE` | No fields to update. | No fields specified for update ||
|| `ERROR_TEMPLATE_NOT_FOUND` | Workflow template not found. | Template with the specified `ID` not found ||
|| `ERROR_TEMPLATE_NOT_OWNER` | You can update ONLY templates created by current application | This template cannot be edited through this application ||
|| `ERROR_TEMPLATE_VALIDATION_FAILURE` | Empty template name! | Empty template name specified ||
|| `ERROR_TEMPLATE_VALIDATION_FAILURE` | Incorrect field AUTO_EXECUTE! | Invalid auto-execution code specified ||
|| `ERROR_TEMPLATE_VALIDATION_FAILURE` | Incorrect field TEMPLATE_DATA! | Invalid template data specified ||
|| `ERROR_ARGUMENT` | Incorrect workflow template | The file in `TEMPLATE_DATA` is not an exported workflow template or is corrupted. Export the template again ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./index.md)
- [{#T}](./bizproc-workflow-template-add.md)
- [{#T}](./bizproc-workflow-template-list.md)
- [{#T}](./bizproc-workflow-template-delete.md)
