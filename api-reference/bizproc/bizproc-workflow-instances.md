# Get a list of running workflows bizproc.workflow.instances

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`bizproc`](../scopes/permissions.md)
>
> Who can execute the method: administrator

The `bizproc.workflow.instances` method retrieves a list of running workflows. The list includes only workflows that are currently running: once a workflow completes or is stopped, its record is deleted.

{% note info "bizproc.workflow.instance.list" %}

The method is also available under the name `bizproc.workflow.instance.list`. Both names call the same handler, accept the same parameters, and return the same result.

{% endnote %}

## Method Parameters

All parameters are optional.

#|
|| **Name**
`type` | **Description** ||
|| **SELECT**
[`array`](../data-types.md) | An array containing the list of fields to select.

You can specify only the fields that are necessary.

Available fields:
- `ID` — identifier of the workflow
- `MODIFIED` — date of the last modification
- `OWNED_UNTIL` — time the workflow is locked. The process is considered stuck if this time passed more than 5 minutes ago
- `MODULE_ID` — module identifier by document
- `ENTITY` — entity identifier by document
- `DOCUMENT_ID` — document identifier
- `STARTED` — date the workflow was started
- `STARTED_BY` — who started the workflow. For workflows started by automation rules and stage triggers, the value is `0`
- `TEMPLATE_ID` — identifier of the workflow template

Default value: `['ID', 'MODIFIED', 'OWNED_UNTIL']` ||
|| **FILTER**
[`object`](../data-types.md) | An object for filtering the list of running workflows in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

The list of filterable fields is the same as for the `SELECT` parameter.

You can specify the type of filtering before the name of the filtered field:
- `=` — equal
- `!` or `!=` — not equal
- `<` — less than
- `<=` — less than or equal to
- `>` — greater than
- `>=` — greater than or equal to

Without a prefix, the filter compares the value for equality. The field name can be passed in any case.

The field value is a string, a number, or an array of such values. An array matches records with any of the listed values, and with the `!` or `!=` prefix it excludes them.

Fields and filter types that are not in the list are skipped without an error. ||
|| **ORDER**
[`object`](../data-types.md) | An object for sorting the list of running workflows in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

The list of fields for sorting is the same as for the `SELECT` parameter.

The sorting direction can take the following values:
- `asc` — ascending
- `desc` — descending

The method treats any other value as `asc`.

Default value: `{'MODIFIED': 'desc'}` ||
|| **start**
[`integer`](../data-types.md) | This parameter is used for managing pagination.

The page size of results is always static — 50 records.

To select the second page of results, you need to pass the value `50`. To select the third page of results — the value `100`, and so on.

The formula for calculating the value of the `start` parameter:

`start = (N - 1) * 50`, where `N` — the number of the desired page.

Pass `start: -1` to retrieve the first page without counting the total number of records. In this mode, `total` is `0` and does not reflect the number of records found ||
|#

When paginating, keep in mind that `MODIFIED` changes while a workflow is running. To reduce the risk of skipping records or retrieving them twice due to a changed order, sort by `ID`.

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["ID","MODIFIED","OWNED_UNTIL","MODULE_ID","ENTITY","DOCUMENT_ID","STARTED","STARTED_BY","TEMPLATE_ID"],"order":{"STARTED":"DESC"},"filter":{">STARTED_BY":0}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/bizproc.workflow.instances
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["ID","MODIFIED","OWNED_UNTIL","MODULE_ID","ENTITY","DOCUMENT_ID","STARTED","STARTED_BY","TEMPLATE_ID"],"order":{"STARTED":"DESC"},"filter":{">STARTED_BY":0},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.workflow.instances
    ```

- JS

    ```js
    try
    {
    	const response = await $b24.callMethod(
    		'bizproc.workflow.instances',
    		{
    			select: [
    				'ID',
    				'MODIFIED',
    				'OWNED_UNTIL',
    				'MODULE_ID',
    				'ENTITY',
    				'DOCUMENT_ID',
    				'STARTED',
    				'STARTED_BY',
    				'TEMPLATE_ID'
    			],
    			order: {
    				STARTED: 'DESC'
    			},
    			filter: {
    				'>STARTED_BY': 0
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
        bitrix_response = client.bizproc.workflow.instances(
            select=[
                "ID",
                "MODIFIED",
                "OWNED_UNTIL",
                "MODULE_ID",
                "ENTITY",
                "DOCUMENT_ID",
                "STARTED",
                "STARTED_BY",
                "TEMPLATE_ID",
            ],
            order={
                "STARTED": "DESC",
            },
            filter={
                ">STARTED_BY": 0,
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
                'bizproc.workflow.instances',
                [
                    'select' => [
                        'ID',
                        'MODIFIED',
                        'OWNED_UNTIL',
                        'MODULE_ID',
                        'ENTITY',
                        'DOCUMENT_ID',
                        'STARTED',
                        'STARTED_BY',
                        'TEMPLATE_ID'
                    ],
                    'order' => [
                        'STARTED' => 'DESC'
                    ],
                    'filter' => [
                        '>STARTED_BY' => 0
                    ]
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
        'bizproc.workflow.instances',
        {
            select: [
                'ID',
                'MODIFIED',
                'OWNED_UNTIL',
                'MODULE_ID',
                'ENTITY',
                'DOCUMENT_ID',
                'STARTED',
                'STARTED_BY',
                'TEMPLATE_ID'
            ],
            order: {
                STARTED: 'DESC'
            },
            filter: {
                '>STARTED_BY': 0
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
        'bizproc.workflow.instances',
        [
            'select' => [
                'ID',
                'MODIFIED',
                'OWNED_UNTIL',
                'MODULE_ID',
                'ENTITY',
                'DOCUMENT_ID',
                'STARTED',
                'STARTED_BY',
                'TEMPLATE_ID'
            ],
            'order' => [
                'STARTED' => 'DESC'
            ],
            'filter' => [
                '>STARTED_BY' => 0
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
    res, err := client.Core().Call(ctx, "bizproc.workflow.instances", b24.Params{
    	"SELECT": []string{"ID", "MODIFIED", "OWNED_UNTIL", "MODULE_ID", "ENTITY", "DOCUMENT_ID", "STARTED", "STARTED_BY", "TEMPLATE_ID"},
    	"ORDER": b24.Params{
    		"STARTED": "DESC",
    	},
    	"FILTER": b24.Params{
    		">STARTED_BY": 0,
    	},
    })
    if err != nil {
    	return fmt.Errorf("bizproc.workflow.instances: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": [
            "ID",
            "MODIFIED",
            "OWNED_UNTIL",
            "MODULE_ID",
            "ENTITY",
            "DOCUMENT_ID",
            "STARTED",
            "STARTED_BY",
            "TEMPLATE_ID"
        ],
        "order": {"STARTED": "DESC"},
        "filter": {">STARTED_BY": 0}
    });
    let result: Value = client.call_json("bizproc.workflow.instances", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [
        {
            "DOCUMENT_ID": "LEAD_1",
            "ENTITY": "CCrmDocumentLead",
            "ID": "66e412fdc9bd44.36306599",
            "MODIFIED": "2024-09-13T10:25:01+00:00",
            "STARTED": "2024-09-13T10:25:01+00:00",
            "MODULE_ID": "crm",
            "OWNED_UNTIL": null,
            "TEMPLATE_ID": "1",
            "STARTED_BY": "57"
        },
        {
            "DOCUMENT_ID": "DEAL_1633",
            "ENTITY": "CCrmDocumentDeal",
            "ID": "658c4d3d6a2906.51542462",
            "MODIFIED": "2023-12-27T19:13:49+02:00",
            "STARTED": "2023-12-27T19:13:49+02:00",
            "MODULE_ID": "crm",
            "OWNED_UNTIL": null,
            "TEMPLATE_ID": "212",
            "STARTED_BY": "57"
        }
    ],
    "total": 2,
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
[`array`](../data-types.md) | An array of objects with the workflow fields specified in `SELECT` [(detailed description)](#result) ||
|| **next**
[`integer`](../data-types.md) | The `start` value for retrieving the next page. Returned if there is a next page. With `start: -1`, the field does not point to the next page ||
|| **total**
[`integer`](../data-types.md) | The total number of records found ||
|| **time**
[`time`](../data-types.md#time) | Information about the execution time of the request ||
|#

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../data-types.md) | Identifier of the workflow ||
|| **MODIFIED**
[`datetime`](../data-types.md) | Date of the last modification ||
|| **OWNED_UNTIL**
[`datetime`](../data-types.md) | Time the workflow is locked. If there is no lock, `null` ||
|| **MODULE_ID**
[`string`](../data-types.md) | Identifier of the document module, for example `crm` ||
|| **ENTITY**
[`string`](../data-types.md) | Identifier of the document object, for example `CCrmDocumentDeal` ||
|| **DOCUMENT_ID**
[`string`](../data-types.md) | Document identifier, for example `DEAL_1633` ||
|| **STARTED**
[`datetime`](../data-types.md) | Date the workflow was started ||
|| **STARTED_BY**
[`string`](../data-types.md) | Identifier of the user who started the workflow. For workflows started by automation rules and stage triggers, `0` ||
|| **TEMPLATE_ID**
[`string`](../data-types.md) | Identifier of the workflow template ||
|#

## Error Handling

HTTP status: **400**, **403**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Access denied!"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** |**Code** | **Description** | **Value** ||
|| `400` | `ERROR_SELECT_VALIDATION_FAILURE` | Invalid data in SELECT parameter | An element of the `SELECT` array is not a scalar value ||
|| `403` | `ACCESS_DENIED` | Access denied! | Method was executed by a non-administrator ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./index.md)
- [{#T}](./bizproc-workflow-start.md)
- [{#T}](./bizproc-workflow-terminate.md)
- [{#T}](./bizproc-workflow-kill.md)
- [{#T}](../../tutorials/bizproc/how-to-kill-workflows.md)
- [{#T}](../../tutorials/bizproc/how-to-filter-and-kill-workflows.md)