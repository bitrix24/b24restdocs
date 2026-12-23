# Get the list of templates bizproc.workflow.template.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`bizproc`](../../scopes/permissions.md)
>
> Who can execute the method: any user, the contents of the list depend on the user's permissions

The `bizproc.workflow.template.list` method retrieves a list of business process templates created in the workflow designer.

The list is limited to the scope the user is allowed to edit and to template visibility. For a user without administrator permissions, the method returns only custom templates of the new workflow designer that have no system code.

Templates of automation rules configured at the stages of CRM items and smart processes, or in tasks, are not returned by this method. Such templates are not available in the REST API.

## Method Parameters

All parameters are optional.

#|
|| **Name**
`type` | **Description** ||
|| **SELECT**
[`array`](../../data-types.md) | The array contains a list of [fields](#fields) to select.

Field names can be passed in any case. Unknown fields are skipped; if no valid field is selected, `ID` is returned.

Default value — `['ID']` ||
|| **FILTER**
[`object`](../../data-types.md) | An object for filtering the list of business process templates in the format `{"field_1": "value_1", ... "field_N": "value_N"}`, where
- `field_N` — [field](#fields) of the template for filtering
- `value_N` — field value

You can specify the type of filtering before the name of the filtered field:
- `=` — equal
- `!` or `!=` — not equal
- `<` — less than
- `<=` — less than or equal to
- `>` — greater than
- `>=` — greater than or equal to

Without a prefix, the filter compares the value for equality. The field name can be passed in any case.

The field value is a string, a number, or an array of such values. An array matches records with any of the listed values, and with the `!` or `!=` prefix it excludes them. Pass the value for the `MODIFIED` field in the [`datetime`](../../data-types.md) format, for example, `2026-01-01T00:00:00+01:00`.

Fields and filter types that are not in the list are skipped without an error. By default, no custom filter is set ||
|| **ORDER**
[`object`](../../data-types.md) | An object for sorting the list of business process templates in the format `{"field_1": "value_1", ... "field_N": "value_N"}`, where
- `field_N` — [field](#fields) of the template for sorting
- `value_N` — sorting direction

Sorting direction can take the values:
- `asc` — ascending
- `desc` — descending
  
You can specify multiple fields for sorting, for example, `{NAME: 'ASC', ID: 'DESC'}`.

Unknown fields are skipped. The `DESC` direction is case-insensitive; any other value means `ASC`.

Default value — `{ID: 'ASC'}` ||
|| **start**
[`integer`](../../data-types.md) | Offset for pagination. Default — `0`.

The page size of results is always static — 50 records.

To select the second page of results, you need to pass the value `50`. To select the third page of results — the value `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N - 1) * 50`, where `N` — the number of the desired page.

To get the next page, pass the `next` value from the response. With `start = -1`, the method returns the first page without counting the total: `total` equals `0`, and `next` is not returned if at least one record is found ||
|#

### Template Fields {#fields}

#|
|| **Name**
`type` | **Description**||
|| **ID**
[`integer`](../../data-types.md) | Identifier of the business process template ||
|| **MODULE_ID**
[`string`](../../data-types.md) | Identifier of the module by document. Example values:
- `crm` — CRM
- `lists` — universal lists
- `disk` — drive ||
|| **ENTITY**
[`string`](../../data-types.md) | Identifier of the object by document. Example values:

CRM
- `CCrmDocumentLead` — leads
- `CCrmDocumentContact` — contacts
- `CCrmDocumentCompany` — companies
- `CCrmDocumentDeal` — deals
- `Bitrix\Crm\Integration\BizProc\Document\Quote` — estimates
- `Bitrix\Crm\Integration\BizProc\Document\SmartInvoice` — invoices
- `Bitrix\Crm\Integration\BizProc\Document\Dynamic` — SPAs

Lists
- `BizprocDocument` — processes in the news feed
- `Bitrix\Lists\BizprocDocumentLists` — lists in groups

Drive
- `Bitrix\Disk\BizProcDocument` ||
|| **DOCUMENT_TYPE**
[`array`](../../data-types.md) | Document type in the format `[MODULE_ID, ENTITY, document_type]`, for example, `["crm", "CCrmDocumentDeal", "DEAL"]`. For filtering, pass the string from the third element of the array. The first two elements are filled only if `MODULE_ID` and `ENTITY` are also passed in `SELECT`; otherwise, `null` is returned in their place. Example values of the third element:
crm:
- `LEAD` — leads
- `CONTACT` — contacts
- `COMPANY` — companies
- `DEAL` — deals
- `QUOTE` — estimates
- `SMART_INVOICE` — invoices
- `DYNAMIC_XXX` — SPAs, where XXX — identifier of the SPA

lists:
- `iblock_XXX` — information block, where XXX — identifier of the information block

drive:
- `STORAGE_XXX` — drive storage, where XXX — identifier of the storage
 ||
|| **AUTO_EXECUTE**
[`integer`](../../data-types.md) | Auto-execute bitmask:

- `0` — no auto-execute
- `1` — execute on creation
- `2` — execute on modification
- `4` — execute on deletion

The flags are added together: for example, `3` — execute on creation and modification
||
|| **NAME**
[`string`](../../data-types.md) | Template name ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the business process template ||
|| **TEMPLATE**
[`array`](../../data-types.md) | Array with the description of the template's action structure ||
|| **PARAMETERS**
[`array`](../../data-types.md) or [`object`](../../data-types.md) | Template parameters ||
|| **VARIABLES**
[`array`](../../data-types.md) or [`object`](../../data-types.md) | Template variables ||
|| **CONSTANTS**
[`array`](../../data-types.md) or [`object`](../../data-types.md) | Template constants ||
|| **MODIFIED**
[`datetime`](../../data-types.md) | Date of last modification ||
|| **IS_MODIFIED**
[`string`](../../data-types.md) | Whether the template has been modified. Possible values:
- `Y` — yes, it has been modified
- `N` — no

This option is needed for [typical templates](https://helpdesk.bitrix24.com/open/16974820/) of business processes ||
|| **USER_ID**
[`integer`](../../data-types.md) | Identifier of the user who created or modified the template ||
|| **SYSTEM_CODE**
[`string`](../../data-types.md) | System code of the template.

Needed for identifying typical business process templates or templates created by the application ||
|#

In JSON, empty `PARAMETERS`, `VARIABLES`, and `CONSTANTS` may be returned as arrays, and filled values with named elements as objects.

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["ID","NAME","USER_ID","SYSTEM_CODE"],"filter":{"MODULE_ID":"lists","AUTO_EXECUTE":0},"order":{"ID":"DESC"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/bizproc.workflow.template.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["ID","NAME","USER_ID","SYSTEM_CODE"],"filter":{"MODULE_ID":"lists","AUTO_EXECUTE":0},"order":{"ID":"DESC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.workflow.template.list
    ```

- JS


    ```js
    // callListMethod: Retrieves all data at once. Use only for small selections (< 1000 items) due to high memory usage.
    
    const parameters = {
        select: [
            'ID',
            'NAME',
            'USER_ID',
            'SYSTEM_CODE'
        ],
        filter: {
            MODULE_ID: 'lists',
            AUTO_EXECUTE: 0
        },
        order: {
            ID: 'DESC'
        }
    };
    
    try {
        const response = await $b24.callListMethod('bizproc.workflow.template.list', parameters);
        const items = response.getData() || [];
        for (const entity of items) { console.log('Entity:', entity); }
    } catch (error) {
        console.error('Request failed', error);
    }
    
    // fetchListMethod: Retrieves data in parts using an iterator. Use it for large data volumes to optimize memory usage.
    
    try {
        const generator = $b24.fetchListMethod('bizproc.workflow.template.list', parameters, 'ID');
        for await (const page of generator) {
            for (const entity of page) { console.log('Entity:', entity); }
        }
    } catch (error) {
        console.error('Request failed', error);
    }
    
    // callMethod: Manually controls pagination through the start parameter. Use it for precise control of request batches. For large datasets, it is less efficient than fetchListMethod.
    
    try {
        const response = await $b24.callMethod('bizproc.workflow.template.list', parameters, 0);
        const result = response.getData().result || [];
        for (const entity of result) { console.log('Entity:', entity); }
    } catch (error) {
        console.error('Request failed', error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.bizproc.workflow.template.list(
            select=[
                "ID",
                "NAME",
                "USER_ID",
                "SYSTEM_CODE",
            ],
            filter={
                "MODULE_ID": "lists",
                "AUTO_EXECUTE": 0,
            },
            order={
                "ID": "DESC",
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

    Example `as_list`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.bizproc.workflow.template.list(
            select=[
                "ID",
                "NAME",
                "USER_ID",
                "SYSTEM_CODE",
            ],
            filter={
                "MODULE_ID": "lists",
                "AUTO_EXECUTE": 0,
            },
            order={
                "ID": "DESC",
            },
        ).as_list().response
        result = bitrix_response.result
        for item in result:
            print(item)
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

    Example `as_list_fast`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.bizproc.workflow.template.list(
            select=[
                "ID",
                "NAME",
                "USER_ID",
                "SYSTEM_CODE",
            ],
            filter={
                "MODULE_ID": "lists",
                "AUTO_EXECUTE": 0,
            },
            order={
                "ID": "DESC",
            },
        ).as_list_fast(descending=True).response
        result = bitrix_response.result
        for item in result:
            print(item)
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
		$result = $serviceBuilder
			->getBizProcScope()
			->template()
			->list(
				['ID', 'NAME', 'USER_ID', 'SYSTEM_CODE'],
				['MODULE_ID' => 'lists', 'AUTO_EXECUTE' => 0]
			);
		foreach ($result->getTemplates() as $template) {
			print("ID: " . $template->ID . "\n");
			print("NAME: " . $template->NAME . "\n");
			print("USER_ID: " . $template->USER_ID . "\n");
			print("SYSTEM_CODE: " . $template->SYSTEM_CODE . "\n");
			print("\n");
		}
	} catch (Throwable $e) {
		print("Error: " . $e->getMessage() . "\n");
	}
	```

- BX24.js

    ```js
    BX24.callMethod(
        'bizproc.workflow.template.list',
        {
            select: [
                'ID',
                'NAME',
                'USER_ID',
                'SYSTEM_CODE'
            ],
            filter: {
                MODULE_ID: 'lists',
                AUTO_EXECUTE: 0
            },
            order: {
                ID: 'DESC'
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
        'bizproc.workflow.template.list',
        [
            'select' => [
                'ID',
                'NAME',
                'USER_ID',
                'SYSTEM_CODE'
            ],
            'filter' => [
                'MODULE_ID' => 'lists',
                'AUTO_EXECUTE' => 0
            ],
            'order' => [
                'ID' => 'DESC'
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
    res, err := client.Core().Call(ctx, "bizproc.workflow.template.list", b24.Params{
    	"SELECT": []string{"ID", "NAME", "USER_ID", "SYSTEM_CODE"},
    	"FILTER": b24.Params{
    		"MODULE_ID":    "lists",
    		"AUTO_EXECUTE": 0,
    	},
    	"ORDER": b24.Params{
    		"ID": "DESC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("bizproc.workflow.template.list: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["ID", "NAME", "USER_ID", "SYSTEM_CODE"],
        "filter": {"MODULE_ID": "lists", "AUTO_EXECUTE": 0},
        "order": {"ID": "DESC"}
    });
    let page = client.call("bizproc.workflow.template.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [
        {
            "ID": "525",
            "NAME": "Display Time",
            "USER_ID": "503",
            "SYSTEM_CODE": "rest_app_5"
        },
        {
           "ID": "379",
           "NAME": "App template",
           "USER_ID": "503",
           "SYSTEM_CODE": "rest_app_5"
        }
    ],
    "total": 2,
    "time": {
        "start": 1737535822.539526,
        "finish": 1737535822.564579,
        "duration": 0.025053024291992188,
        "processing": 0.0019738674163818359,
        "date_start": "2025-01-22T11:50:22+02:00",
        "date_finish": "2025-01-22T11:50:22+02:00",
        "operating_reset_at": 1737536422,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | The root element of the response.

Contains an array of objects with information about business process templates.

Each object contains [fields](#fields) of the template specified in the `SELECT` parameter ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for retrieving the next page. The field is present when the next page is available ||
|| **total**
[`integer`](../../data-types.md) | Total number of records found ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_SELECT_VALIDATION_FAILURE",
    "error_description": "Invalid data in SELECT parameter"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Error Message** | **Description** ||
|| `ERROR_SELECT_VALIDATION_FAILURE` | Invalid data in SELECT parameter | An element of the `SELECT` array is not a scalar value ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./index.md)
- [{#T}](./bizproc-workflow-template-add.md)
- [{#T}](./bizproc-workflow-template-update.md)
- [{#T}](./bizproc-workflow-template-delete.md)
- [{#T}](../bizproc-workflow-start.md)
