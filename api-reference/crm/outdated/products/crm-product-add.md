# Add Product crm.product.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: administrator, user with the "Allow to modify settings" access permission in CRM

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use [catalog.product.add](../../../catalog/product/catalog-product-add.md).

{% endnote %}

The method `crm.product.add` creates a new product.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields**
[`array`](../../../data-types.md) | Field values for creating the product.

To find out the required format of the fields, execute the method [crm.product.fields](./crm-product-fields.md) and check the format of the incoming values for these fields ||
|#

{% note info %}

Starting from version **CRM 21.700.0**, support for auto-generating the product's symbolic code has been included.

If the generated symbolic code exceeds 100 characters, it will be automatically truncated to 100 characters. This should be taken into account when creating requests by passing a unique value at the beginning/middle of the product name to avoid duplicate symbolic codes.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"NAME":"Plastic Chair","CURRENCY_ID":"USD","PRICE":4900,"SORT":500}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.product.add
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"NAME":"Plastic Chair","CURRENCY_ID":"USD","PRICE":4900,"SORT":500},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.product.add
    ```

- JS

    ```js
    try
    {
        const response = await $b24.callMethod(
            'crm.product.add',
            {
                fields:
                {
                    "NAME": "Plastic Chair",
                    "CURRENCY_ID": "USD",
                    "PRICE": 4900,
                    "SORT": 500
                }
            }
        );
        
        const result = response.getData().result;
        console.info('Created new product with ID ' + result);
    }
    catch( error )
    {
        console.error('Error:', error);
    }
    ```

- PHP

    ```php        
    try {
        $fields = [
            'NAME' => 'Sample Product',
            'PRICE' => '100.00',
            'CURRENCY_ID' => 'USD',
            'ACTIVE' => 'Y',
            'DATE_CREATE' => (new DateTime())->format(DateTime::ATOM),
            'TIMESTAMP_X' => (new DateTime())->format(DateTime::ATOM),
            'CREATED_BY' => 1,
            'MODIFIED_BY' => 1,
            'CATALOG_ID' => 1,
            'DESCRIPTION' => 'This is a sample product.',
            'VAT_ID' => 1,
            'VAT_INCLUDED' => 'Y',
            'MEASURE' => 1,
            'SECTION_ID' => 1,
            'SORT' => 100,
            'XML_ID' => 'sample_product_001',
        ];
        $result = $serviceBuilder->getCRMScope()->product()->add($fields);
        print($result->getId());
    } catch (Throwable $e) {
        print("Error: " . $e->getMessage());
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.product.add",
        {
            fields:
            {
                "NAME": "Plastic Chair",
                "CURRENCY_ID": "USD",
                "PRICE": 4900,
                "SORT": 500
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.info("Created new product with ID " + result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.product.add',
        [
            'fields' => [
                'NAME' => 'Plastic Chair',
                'CURRENCY_ID' => 'USD',
                'PRICE' => 4900,
                'SORT' => 500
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
    res, err := client.Core().Call(ctx, "crm.product.add", b24.Params{
    	"fields": b24.Params{
    		"NAME":        "Plastic Chair",
    		"CURRENCY_ID": "EUR",
    		"PRICE":       4900,
    		"SORT":        500,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.product.add: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "NAME": "Plastic Chair",
            "CURRENCY_ID": "USD",
            "PRICE": 4900,
            "SORT": 500
        }
    });
    let result: Value = client.call_json("crm.product.add", &params).await?;
    ```

{% endlist %}