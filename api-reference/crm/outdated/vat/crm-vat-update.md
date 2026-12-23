# Update Existing VAT Rate crm.vat.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: user with CRM administrator rights

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use [catalog.vat.update](../../../catalog/vat/catalog-vat-update.md).

{% endnote %}

The method `crm.vat.update` updates the parameters of an existing VAT rate.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id*** 
[`integer`](../../../data-types.md) | Identifier of the VAT rate to be updated. You can retrieve the list of rates using the [crm.vat.list](./crm-vat-list.md) method ||
|| **fields*** 
[`object`](../../../data-types.md) | Array of fields to update. The list of available fields is described [below](#fields)  ||
|#

### Field Parameter {#fields}

#|
|| **Name**
 `type` | **Description** ||
|| **ACTIVE** 
[`string`](../../../data-types.md) | Activity status of the rate:
- `Y` — active,
- `N` — inactive.
||
|| **C_SORT** 
[`integer`](../../../data-types.md) | Sorting ||
|| **NAME***
[`string`](../../../data-types.md) | Name of the rate ||
|| **RATE*** 
[`double`](../../../data-types.md) | Value of the VAT rate, % ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"id":7,"fields":{"ACTIVE":"N","NAME":"VAT 20% (inactive)"}}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.vat.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":7,"fields":{"ACTIVE":"N","NAME":"VAT 20% (inactive)"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.vat.update
    ```

- JS

    ```js
    try
    {
    	const response = await $b24.callMethod(
    		"crm.vat.update",
    		{
    			id: 7,
    		fields: {
    				ACTIVE: "N",
    				NAME: "VAT 20% (inactive)"
    			}
    		}
    	);
    	
    	const result = response.getData().result;
    	if (result.error()) {
    		console.error(result.error());
    	} else {
    		console.dir(result);
    	}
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
                'crm.vat.update',
                [
                    'id' => 7,
                    'fields' => [
                        'ACTIVE' => 'N',
                        'NAME' => 'VAT 20% (inactive)'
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
        echo 'Error updating VAT: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.vat.update",
        {
            id: 7,
            fields: {
                ACTIVE: "N",
                NAME: "VAT 20% (inactive)"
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
        'crm.vat.update',
        [
            'id' => 7,
            'fields' => [
                'ACTIVE' => 'N',
                'NAME' => 'VAT 20% (inactive)'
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
    res, err := client.Core().Call(ctx, "crm.vat.update", b24.Params{
    	"id": 7,
    	"fields": b24.Params{
    		"ACTIVE": "N",
    		"NAME":   "VAT 20% (inactive)",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.vat.update: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("result:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 7,
        "fields": {"ACTIVE": "N", "NAME": "VAT 20% (inactive)"}
    });
    let result: Value = client.call_json("crm.vat.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 13,
    "time": {
        "start": 1752045209.496356,
        "finish": 1752045209.539975,
        "duration": 0.04361891746520996,
        "processing": 0.009280920028686523,
        "date_start": "2025-07-09T10:13:29+02:00",
        "date_finish": "2025-07-09T10:13:29+02:00",
        "operating_reset_at": 1752045809,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | Root element of the response, contains the identifier of the updated rate ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "Invalid identifier.",
    "error_description": "An invalid identifier was provided."
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `400`     | `The Commercial Catalog module is not installed.` | The catalog module is not installed ||
|| `400`     | `Invalid parameters.` | Invalid parameters were provided ||
|| `400`     | `Access denied.` | No rights to perform the operation ||
|| `400`     | `Invalid identifier.` | An invalid identifier was provided ||
|| `400`     | `Error on updating VAT rate.` | Error while updating the VAT rate ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-vat-fields.md)
- [{#T}](./crm-vat-list.md)
- [{#T}](./crm-vat-get.md)
- [{#T}](./crm-vat-add.md)
- [{#T}](./crm-vat-delete.md) 