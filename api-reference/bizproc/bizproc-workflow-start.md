# Start Business Process bizproc.workflow.start

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`bizproc`](../scopes/permissions.md)
>
> Who can execute the method: administrator or a user with permission to start business processes for the document. For leads, contacts, companies, and deals, this is permission to edit the item

The method `bizproc.workflow.start` initiates a new business process.

To call this method, your Bitrix24 account must have [REST API access](../../first-steps/access-to-rest-api.md). In Bitrix24 Cloud, Vibe+ plans include this access; it is also available during the 15-day trial and may remain active under existing subscription terms during the transition period.

An automation rule template modified in the workflow designer does not start on the Free plan.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **TEMPLATE_ID***
[`integer`](../data-types.md) | Identifier of the business process template. You can retrieve the identifier with the [bizproc.workflow.template.list](./template/bizproc-workflow-template-list.md) method ||
|| **DOCUMENT_ID***
[`array`](../data-types.md) | Identifier of the document to start the business process in the format [`module`, `object`, `ELEMENT_ID`]. The document must exist, and its type must match the document type the template was created for.

Examples of entries for different document types:

- Lead — `['crm', 'CCrmDocumentLead', 'LEAD_777']`
- Company — `['crm', 'CCrmDocumentCompany', 'COMPANY_777']`
- Contact — `['crm', 'CCrmDocumentContact', 'CONTACT_777']`
- Deal — `['crm', 'CCrmDocumentDeal', 'DEAL_777']`
- Estimate — `['crm', 'Bitrix\Crm\Integration\BizProc\Document\Quote', 'QUOTE_777']`
- Drive file — `['disk', 'Bitrix\Disk\BizProcDocument', '777']`
- Document in news feed — `['lists', 'BizprocDocument', '777']`
- List document — `['lists', 'Bitrix\Lists\BizprocDocumentLists', '777']`
- Smart process element — `['crm', 'Bitrix\Crm\Integration\BizProc\Document\Dynamic', 'DYNAMIC_147_1']`, where `147` is the `ID` of the smart process, and `1` is the `ID` of the smart process element
- Invoice — `['crm', 'Bitrix\Crm\Integration\BizProc\Document\SmartInvoice', 'SMART_INVOICE_3']`
||
|| **PARAMETERS**
[`object`](../data-types.md) | Values for the parameters of the business process template.

Used if the template has parameters. The object keys are template parameter identifiers: keys that are not among the parameters of the template version being started are not passed to the process.

To pass a value to a parameter of the "User binding" type, use the format `user_ID`. For example:

```php
'PARAMETERS' => ['resp_employee' => 'user_14']
```

For a parameter of the "File" type, pass an array of the file name and its contents in [Base64](../files/how-to-upload-files.md), for example `["report.txt", "SGVsbG8="]`. Instead of the array with the name and contents, you can pass a file ID as a standalone value, but a user without administrator permissions can pass only the ID of the file set in the template as the parameter's default value. Any other ID causes the `ERROR_WRONG_FILE_PARAMETER` error, and the process does not start
||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"TEMPLATE_ID":1,"DOCUMENT_ID":["crm","CCrmDocumentLead","LEAD_1"],"PARAMETERS":{"Parameter1":"user_1"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/bizproc.workflow.start
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"TEMPLATE_ID":1,"DOCUMENT_ID":["crm","CCrmDocumentLead","LEAD_1"],"PARAMETERS":{"Parameter1":"user_1"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.workflow.start
    ```

- JS

    ```js
    try
    {
    	const response = await $b24.callMethod(
    		'bizproc.workflow.start',
    		{
    			TEMPLATE_ID: 1,
    			DOCUMENT_ID: [
    				'crm',
    				'CCrmDocumentLead',
    				'LEAD_1'
    			],
    			PARAMETERS: {
    				'Parameter1': 'user_1'
    			},
    		}
    	);
    	
    	const result = response.getData().result;
    	console.log('Business process ID:', result);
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
        bitrix_response = client.bizproc.workflow.start(
            template_id=1,
            document_id=(
                "crm",
                "CCrmDocumentLead",
                "LEAD_1",
            ),
            parameters={
                "Parameter1": "user_1",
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
                'bizproc.workflow.start',
                [
                    'TEMPLATE_ID' => 1,
                    'DOCUMENT_ID' => [
                        'crm',
                        'CCrmDocumentLead',
                        'LEAD_1'
                    ],
                    'PARAMETERS' => [
                        'Parameter1' => 'user_1'
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your data processing logic
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error starting workflow: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(	
        'bizproc.workflow.start',
        {
            TEMPLATE_ID: 1,
            DOCUMENT_ID: [
                'crm',
                'CCrmDocumentLead',
                'LEAD_1'
            ],
            PARAMETERS: {
                'Parameter1': 'user_1'
            },
        },
        function(result) {
            console.log('response', result.answer);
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
        'bizproc.workflow.start',
        [
            'TEMPLATE_ID' => 1,
            'DOCUMENT_ID' => [
                'crm',
                'CCrmDocumentLead',
                'LEAD_1'
            ],
            'PARAMETERS' => [
                'Parameter1' => 'user_1'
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
    res, err := client.Core().Call(ctx, "bizproc.workflow.start", b24.Params{
    	"TEMPLATE_ID": 1,
    	"DOCUMENT_ID": []string{"crm", "CCrmDocumentLead", "LEAD_1"},
    	"PARAMETERS": b24.Params{
    		"Parameter1": "user_1",
    	},
    })
    if err != nil {
    	return fmt.Errorf("bizproc.workflow.start: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "TEMPLATE_ID": 1,
        "DOCUMENT_ID": ["crm", "CCrmDocumentLead", "LEAD_1"],
        "PARAMETERS": {"Parameter1": "user_1"}
    });
    let result: Value = client.call_json("bizproc.workflow.start", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": "66e81a641752f8.56521481",
    "time": {
        "start": 1726476060.581428,
        "finish": 1726476060.813776,
        "duration": 0.23234796524047852,
        "processing": 0.002630949020385742,
        "date_start": "2024-09-16T08:41:00+00:00",
        "date_finish": "2024-09-16T08:41:00+00:00",
        "operating_reset_at": 1726476660,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`string`](../data-types.md) | Root element of the response.

Returns the identifier of the started business process. It is accepted by the [bizproc.workflow.terminate](./bizproc-workflow-terminate.md) and [bizproc.workflow.kill](./bizproc-workflow-kill.md) methods ||
|| **time**
[`time`](../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ERROR_WRONG_WORKFLOW_ID",
    "error_description": "Empty TEMPLATE_ID"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

"Empty value" means that the server returns an error with an empty `error` field, and the reason is given in `error_description`. Other start errors not listed in the table are also returned with an empty code.

#|
|| **Status** |**Code** | **Description** | **Value** ||
|| `400` | `ERROR_WRONG_WORKFLOW_ID` | Empty TEMPLATE_ID | Empty input parameter `TEMPLATE_ID` was passed ||
|| `400` | `ERROR_WRONG_WORKFLOW_ID` | Running a smart script over REST is not supported | A smart script template ID was passed ||
|| `400` | `ERROR_WRONG_WORKFLOW_ID` | Cannot start workflow | The start completed without errors but did not return a process ID ||
|| `400` | `ERROR_WRONG_WORKFLOW_ID` | Template not found | A template with the provided `TEMPLATE_ID` was not found or is not available to the calling user ||
|| `400` | Empty value | Wrong DOCUMENT_ID! | No document was found for the provided `DOCUMENT_ID`, or `DOCUMENT_ID` was passed in an invalid format ||
|| `400` | Empty value | Incorrect document type! | Unable to determine document type from the provided `DOCUMENT_ID` ||
|| `400` | Empty value | Template type and DOCUMENT_ID mismatch! | The document type in the template does not match the type determined from `DOCUMENT_ID` ||
|| `400` | `ERROR_WRONG_FILE_PARAMETER` | Invalid value for a parameter of type "File". Pass the file name and its contents in base64, or the ID of the file set as this parameter's default value. | A user without administrator permissions passed to a "File" parameter the ID of a file that is not set in the template as the parameter's default value, or a value in the wrong format. This check is not performed for administrators ||
|| `400` | `ERROR_WRONG_FILE_PARAMETER` | Cannot upload file. | The contents could not be decoded into non-empty data, or the file could not be saved ||
|| `400` | `EXTERNAL_MODIFIED_TEMPLATE` | Workflow not started: the template was modified in the workflow designer, which is not available on your current plan | An automation rule template modified in the workflow designer was passed on the Free plan ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user does not have permission to start business processes for the document ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./index.md)
- [{#T}](./bizproc-workflow-instances.md)
- [{#T}](./bizproc-workflow-terminate.md)
- [{#T}](./bizproc-workflow-kill.md)
- [{#T}](./template/bizproc-workflow-template-list.md)
