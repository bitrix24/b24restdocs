# Update Measurement Unit crm.measure.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use [catalog.measure.update](../../../catalog/measure/catalog-measure-update.md).

{% endnote %}

This method updates an existing measurement unit.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id*** | Identifier of the measurement unit ||
|| **fields**
[`array`](../../../data-types.md) | [Set of fields](./crm-measure-add.md) — an array in the format `array("field_to_update"=>"value"[, ...])`, where the field to update can take values returned by the method [crm.measure.fields](./crm-measure-fields.md). 

To find out the required format of the fields, execute the method [crm.measure.fields](./crm-measure-fields.md) and check the format of the returned values for those fields 
||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"**put_id_here**","fields":{"MEASURE_TITLE":"**put_new_title_here**"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.measure.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"**put_id_here**","fields":{"MEASURE_TITLE":"**put_new_title_here**"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.measure.update
    ```

- JS

    ```js
    try
    {
    	const id = prompt("Enter ID");
    	const title = prompt("Enter new name for the measurement unit");
    	
    	const response = await $b24.callMethod(
    		"crm.measure.update",
    		{
    			id: id,
    			fields: {
    				"MEASURE_TITLE": title
    			}
    		}
    	);
    	
    	const result = response.getData().result;
    	if (result.error())
    		console.error(result.error());
    	else
    		console.info(result);
    }
    catch( error )
    {
    	console.error('Error:', error);
    }
    ```

- PHP

    ```php
    $id = readline("Enter ID");
    $title = readline("Enter new name for the measurement unit");
    
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.measure.update',
                [
                    'id' => $id,
                    'fields' => [
                        'MEASURE_TITLE' => $title
                    ]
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
        echo 'Error updating measurement: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    var id = prompt("Enter ID");
    var title = prompt("Enter new name for the measurement unit");
    BX24.callMethod(
        "crm.measure.update",
        {
            id: id,
            fields: {
                "MEASURE_TITLE": title
            }
        },
        function (result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.info(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $id = ''; // Set the ID here
    $title = ''; // Set the new title here

    $result = CRest::call(
        'crm.measure.update',
        [
            'id' => $id,
            'fields' => [
                'MEASURE_TITLE' => $title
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
    res, err := client.Core().Call(ctx, "crm.measure.update", b24.Params{
    	"id": "**put_id_here**",
    	"fields": b24.Params{
    		"MEASURE_TITLE": "**put_new_title_here**",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.measure.update: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": std::env::var("B24_ID")?,
        "fields": {"MEASURE_TITLE": std::env::var("B24_NEW_TITLE")?}
    });
    let result: Value = client.call_json("crm.measure.update", &params).await?;
    ```

{% endlist %}

## Continue Learning

- [{#T}](./crm-measure-add.md)
- [{#T}](./crm-measure-get.md)
- [{#T}](./crm-measure-list.md)
- [{#T}](./crm-measure-delete.md)
- [{#T}](./crm-measure-fields.md)