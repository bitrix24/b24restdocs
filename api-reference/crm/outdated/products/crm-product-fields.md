# Get Product Fields crm.product.fields

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use [catalog.product.getFieldsByFilter](../../../catalog/product/catalog-product-get-fields-by-filter.md).

{% endnote %}

The method `crm.product.fields` returns the description of product fields.

No parameters required.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.product.fields
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.product.fields
    ```

- JS

    ```js
    try
    {
        const response = await $b24.callMethod(
            "crm.product.fields",
            {}
        );
        
        const result = response.getData().result;
        if(result.error())
        {
            console.error(result.error());
        }
        else
        {
            console.dir(result);
        }
    }
    catch(error)
    {
        console.error('Error:', error);
    }
    ```

- PHP

    ```php        
    try {
        $fieldsResult = $serviceBuilder->getCRMScope()->product()->fields();
        $fieldsDescription = $fieldsResult->getFieldsDescription();
        foreach ($fieldsDescription as $field) {
            if (isset($field['DATE_CREATE'])) {
                $field['DATE_CREATE'] = (new DateTime($field['DATE_CREATE']))->format(DateTime::ATOM);
            }
            
            if (isset($field['TIMESTAMP_X'])) {
                $field['TIMESTAMP_X'] = (new DateTime($field['TIMESTAMP_X']))->format(DateTime::ATOM);
            }
            
            print($field['ID'] . ': ' . $field['NAME'] . PHP_EOL);
        }
    } catch (Throwable $e) {
        print('Error: ' . $e->getMessage() . PHP_EOL);
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.product.fields",
        {},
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

    $result = CRest::call(
        'crm.product.fields',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.product.fields", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.product.fields: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("crm.product.fields", &()).await?;
    ```

{% endlist %}

### Returned Data

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Active ||
|| **CATALOG_ID**
[`integer`](../../../data-types.md) | Catalog identifier ||
|| **CREATED_BY**
[`integer`](../../../data-types.md) | Created by ||
|| **CURRENCY_ID**
[`string`](../../../data-types.md) | Currency identifier ||
|| **DATE_CREATE**
[`datetime`](../../../data-types.md) | Product creation date ||
|| **DESCRIPTION**
[`string`](../../../data-types.md) | Description ||
|| **DESCRIPTION_TYPE**
[`string`](../../../data-types.md) | Description type ||
|| **DETAIL_PICTURE**
[`product_file`](../../data-types.md) | Detailed picture, field available in the old product card ||
|| **ID**
[`integer`](../../../data-types.md) | Product identifier ||
|| **MEASURE**
[`integer`](../../../data-types.md) | Unit of measure ||
|| **MODIFIED_BY**
[`integer`](../../../data-types.md) | Modified by ||
|| **NAME***
[`string`](../../../data-types.md) | Name ||
|| **PREVIEW_PICTURE**
[`product_file`](../../data-types.md) | Preview picture, field available in the old product card ||
|| **PRICE**
[`double`](../../../data-types.md) | Price ||
|| **SECTION_ID**
[`integer`](../../../data-types.md) | Section identifier ||
|| **SORT**
[`integer`](../../../data-types.md) | Sort order ||
|| **TIMESTAMP_X**
[`datetime`](../../../data-types.md) | Product modification date ||
|| **VAT_ID**
[`integer`](../../../data-types.md) | VAT rate identifier ||
|| **VAT_INCLUDED**
[`char`](../../../data-types.md) | VAT included in price ||
|| **XML_ID**
[`string`](../../../data-types.md) | External code ||
|#