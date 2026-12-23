# Add a New Product Section crm.productsection.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note warning "DEPRECATED" %}

Development of this method has been halted. Please use [catalog.section.add](../../../catalog/section/catalog-section-add.md).

{% endnote %}

The method `crm.productsection.add` creates a new product section.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`array`](../../../data-types.md) | A set of fields — an array in the format `array("field"=>"value"[, ...])`, containing the values of the product section fields. 

{% note info %}

To find out the required format for the fields, execute the method [crm.productsection.fields](./crm-product-section-fields.md) and check the format of the returned values for these fields. 

{% endnote %}
||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```curl
    catalogId=$(prompt "Enter Catalog ID")
    sectionId=$(prompt "Enter Parent Section ID (0 if at root)")
    sectionName=$(prompt "Enter Section Name")

    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "fields": {
            "CATALOG_ID": '"$catalogId"',
            "NAME": "'"$sectionName"'",
            "SECTION_ID": '"$sectionId"'
        }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.productsection.add
    ```

- cURL (OAuth)

    ```curl
    catalogId=$(prompt "Enter Catalog ID")
    sectionId=$(prompt "Enter Parent Section ID (0 if at root)")
    sectionName=$(prompt "Enter Section Name")

    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "fields": {
            "CATALOG_ID": '"$catalogId"',
            "NAME": "'"$sectionName"'",
            "SECTION_ID": '"$sectionId"'
        },
        "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/crm.productsection.add
    ```

- JS

    ```js
    try
    {
        const catalogId = prompt("Enter Catalog ID");
        const sectionId = prompt("Enter Parent Section ID (0 if at root)");
        const sectionName = prompt("Enter Section Name");
    
        const response = await $b24.callMethod(
            "crm.productsection.add",
            {
                fields:
                {
                    CATALOG_ID: catalogId,
                    NAME: sectionName,
                    SECTION_ID: sectionId
                }
            }
        );
    
        const result = response.getData().result;
        console.info("A new section has been created with ID " + result);
    }
    catch(error)
    {
        console.error(error);
    }
    ```

- PHP

    ```php
    try {
        $catalogId = readline("Enter Catalog ID");
        $sectionId = readline("Enter Parent Section ID (0 if at root)");
        $sectionName = readline("Enter Section Name");
    
        $response = $b24Service
            ->core
            ->call(
                "crm.productsection.add",
                [
                    'fields' => [
                        'CATALOG_ID' => $catalogId,
                        'NAME' => $sectionName,
                        'SECTION_ID' => $sectionId
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        if ($result->error()) {
            error_log($result->error());
        } else {
            echo "A new section has been created with ID " . $result->data();
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error creating product section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    var catalogId = prompt("Enter Catalog ID");
    var sectionId = prompt("Enter Parent Section ID (0 if at root)");
    var sectionName = prompt("Enter Section Name");
    BX24.callMethod(
        "crm.productsection.add",
        {
            fields:
            {
                CATALOG_ID: catalogId,
                NAME: sectionName,
                SECTION_ID: sectionId
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.info("A new section has been created with ID " + result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $catalogId = readline("Enter Catalog ID: ");
    $sectionId = readline("Enter Parent Section ID (0 if at root): ");
    $sectionName = readline("Enter Section Name: ");

    $result = CRest::call(
        'crm.productsection.add',
        [
            'fields' => [
                'CATALOG_ID' => $catalogId,
                'NAME' => $sectionName,
                'SECTION_ID' => $sectionId
            ]
        ]
    );

    if (isset($result['error'])) {
        echo "Error: " . $result['error_description'] . "\n";
    } else {
        echo "A new section has been created with ID " . $result['result'] . "\n";
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {"CATALOG_ID": 14, "NAME": "Accessories", "SECTION_ID": 34}
    });
    let result: Value = client.call_json("crm.productsection.add", &params).await?;
    ```

{% endlist %}