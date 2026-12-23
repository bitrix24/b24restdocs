# Create VAT Rate crm.vat.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: user with CRM administrator rights

{% note warning "DEPRECATED" %}

Development of this method has been halted. Please use [catalog.vat.add](../../../catalog/vat/catalog-vat-add.md).

{% endnote %}

The method `crm.vat.add` creates a new VAT rate in the CRM.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields*** 
[`object`](../../../data-types.md) | Object format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

- `field_n` — field name
- `value_n` — field value

The list of available fields is described [below](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
 `type` | **Description** ||
|| **ACTIVE** 
[`string`](../../../data-types.md) | Activity of the rate:
- `Y` — active,
- `N` — inactive.

Default — `Y` ||
|| **C_SORT** 
[`integer`](../../../data-types.md) | Sorting. 
Default — 100 ||
|| **NAME*** 
[`string`](../../../data-types.md) | Name of the rate ||
|| **RATE*** 
[`double`](../../../data-types.md) | Value of the VAT rate, % ||
|#

## Code Examples

{% include [Examples Note](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"fields":{"ACTIVE":"Y","C_SORT":100,"NAME":"VAT 20%","RATE":20.0}}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.vat.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ACTIVE":"Y","C_SORT":100,"NAME":"VAT 20%","RATE":20.0},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.vat.add
    ```

- JS

    ```js
    try
    {
    	const response = await $b24.callMethod(
    		"crm.vat.add",
    		{
    			fields: {
    				ACTIVE: "Y",
    				C_SORT: 100,
    				NAME: "VAT 20%",
    				RATE: 20.0
    			}
    		}
    	);
    	
    	const result = response.getData().result;
    	if(result.error())
    		console.error(result.error());
    	else
    		console.dir(result);
    }
    catch( error )
    {
    	console.error('Error:', error);
    }
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.vat.add',
                [
                    'fields' => [
                        'ACTIVE' => 'Y',
                        'C_SORT' => 100,
                        'NAME'   => 'VAT 20%',
                        'RATE'   => 20.0
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        if ($result->error()) {
            error_log($result->error());
        } else {
            echo 'Success: ' . print_r($result->data(), true);
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding VAT: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.vat.add",
        {
            fields: {
                ACTIVE: "Y",
                C_SORT: 100,
                NAME: "VAT 20%",
                RATE: 20.0
            }
        },
        function(result) {
            if(result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.vat.add',
        [
            'fields' => [
                'ACTIVE' => 'Y',
                'C_SORT' => 100,
                'NAME' => 'VAT 20%',
                'RATE' => 20.0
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
    res, err := client.Core().Call(ctx, "crm.vat.add", b24.Params{
    	"fields": b24.Params{
    		"ACTIVE": "Y",
    		"C_SORT": 100,
    		"NAME":   "VAT 20%",
    		"RATE":   20.0,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.vat.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "ACTIVE": "Y",
            "C_SORT": 100,
            "NAME": "VAT 20%",
            "RATE": 20.0
        }
    });
    let result: Value = client.call_json("crm.vat.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 13,
    "time": {
        "start": 1751982588.245153,
        "finish": 1751982588.287266,
        "duration": 0.04211306571960449,
        "processing": 0.005285978317260742,
        "date_start": "2025-07-08T16:49:48+02:00",
        "date_finish": "2025-07-08T16:49:48+02:00",
        "operating_reset_at": 1751983188,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result** 
[`integer`](../../../data-types.md) | Root element of the response, contains the identifier of the created VAT rate ||
|| **time** 
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "Invalid parameters.",
    "error_description": "Invalid parameters were provided."
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `400`     | `The Commercial Catalog module is not installed.` | The catalog module is not installed ||
|| `400`     | `Invalid parameters.` | Invalid parameters were provided ||
|| `400`     | `Access denied.` | No rights to perform the operation ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-vat-list.md)
- [{#T}](./crm-vat-get.md)
- [{#T}](./crm-vat-update.md)
- [{#T}](./crm-vat-delete.md) 
- [{#T}](./crm-vat-fields.md)