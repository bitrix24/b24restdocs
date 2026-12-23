# Get Product by ID crm.product.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use [catalog.product.get](../../../catalog/product/catalog-product-get.md).

{% endnote %}

The method `crm.product.get` returns a product by its ID.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Product ID ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"your_product_id"}' \ # Replace 'your_product_id' with the actual product ID
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.product.get
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"your_product_id","auth":"**put_access_token_here**"}' \ # Replace 'your_product_id' with the actual product ID
    https://**put_your_bitrix24_address**/rest/crm.product.get
    ```

- JS

    ```js
    try
    {
        const id = prompt("Enter ID");
        const response = await $b24.callMethod(
            "crm.product.get",
            { id: id }
        );

        const result = response.getData().result;
        console.dir(result);
    }
    catch(error)
    {
        console.error(error);
    }
    ```

- PHP

    ```php        
    try {
        $productId = 1; // Example product ID
        $productService = $serviceBuilder->getCRMScope()->product();
        $productResult = $productService->get($productId);
        $itemResult = $productResult->product();
        
        print("ID: " . $itemResult->ID . "\n");
        print("Catalog ID: " . $itemResult->CATALOG_ID . "\n");
        print("Price: " . $itemResult->PRICE . "\n");
        print("Currency ID: " . $itemResult->CURRENCY_ID . "\n");
        print("Name: " . $itemResult->NAME . "\n");
        print("Code: " . $itemResult->CODE . "\n");
        print("Description: " . $itemResult->DESCRIPTION . "\n");
        print("Description Type: " . $itemResult->DESCRIPTION_TYPE . "\n");
        print("Active: " . $itemResult->ACTIVE . "\n");
        print("Section ID: " . $itemResult->SECTION_ID . "\n");
        print("Sort: " . $itemResult->SORT . "\n");
        print("VAT ID: " . $itemResult->VAT_ID . "\n");
        print("VAT Included: " . $itemResult->VAT_INCLUDED . "\n");
        print("Measure: " . $itemResult->MEASURE . "\n");
        print("XML ID: " . $itemResult->XML_ID . "\n");
        print("Preview Picture: " . $itemResult->PREVIEW_PICTURE . "\n");
        print("Detail Picture: " . $itemResult->DETAIL_PICTURE . "\n");
        print("Date Create: " . $itemResult->DATE_CREATE . "\n");
        print("Timestamp X: " . $itemResult->TIMESTAMP_X . "\n");
        print("Modified By: " . $itemResult->MODIFIED_BY . "\n");
        print("Created By: " . $itemResult->CREATED_BY . "\n");
    } catch (\Throwable $e) {
        print("Error: " . $e->getMessage() . "\n");
    }
    ```

- BX24.js

    ```js
    var id = prompt("Enter ID");
    BX24.callMethod(
        "crm.product.get",
        { id: id },
        function(result)
        {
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

    $id = 'your_product_id'; // Replace 'your_product_id' with the actual product ID

    $result = CRest::call(
        'crm.product.get',
        [
            'id' => $id
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.product.get", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.product.get: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": "your_product_id"});
    let result: Value = client.call_json("crm.product.get", &params).await?;
    ```

{% endlist %}
