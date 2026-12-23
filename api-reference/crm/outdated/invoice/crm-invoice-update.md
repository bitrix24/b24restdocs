# Update Invoice crm.invoice.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use [Universal Methods for Invoices](../../universal/invoice.md).

{% endnote %}

This method updates an existing invoice.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Invoice identifier ||
|| **fields**
[`array`](../../../data-types.md) | Field values for updating the invoice.

To find out the required format for the fields, execute the method [crm.invoice.fields](./crm-invoice-fields.md) and check the format of the incoming values for these fields ||
|#

## Code Examples

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id": "**put_invoice_id_here**", "fields": {"DATE_BILL": "**put_date_here**", "USER_DESCRIPTION": "Comment for the client (updated).", "PRODUCT_ROWS": [{"ID": "**put_row_id_here**", "PRODUCT_ID": 703, "QUANTITY": 4, "PRICE": 779.60}]}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.invoice.update
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id": "**put_invoice_id_here**", "fields": {"DATE_BILL": "**put_date_here**", "USER_DESCRIPTION": "Comment for the client (updated).", "PRODUCT_ROWS": [{"ID": "**put_row_id_here**", "PRODUCT_ID": 703, "QUANTITY": 4, "PRICE": 779.60}]}, "auth": "**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.invoice.update
    ```

- JS

    ```js
    try
    {
        const current = new Date();
        const date2str = function(d)
        {
            return d.getFullYear() + '-' + paddatepart(1 + d.getMonth()) + '-' + paddatepart(d.getDate()) + 'T' + paddatepart(d.getHours()) + ':' + paddatepart(d.getMinutes()) + ':' + paddatepart(d.getSeconds()) + '+01:00';
        };
        const paddatepart = function(part)
        {
            return part >= 10 ? part.toString() : '0' + part.toString();
        };
        const id = prompt("Enter ID");
        
        const response = await $b24.callMethod('crm.invoice.get', {"id": id});
        const result = response.getData().result;
        
        if(result.error())
        {
            console.error(result.error());
        }
        else
        {
            const fields = clone(result.data());
            const n = fields['PRODUCT_ROWS'].length;
            let productUpdated = false;
            
            fields["DATE_BILL"] = date2str(current);
            fields["USER_DESCRIPTION"] = "Comment for the client (updated).";
            
            for (let i in fields['PRODUCT_ROWS'])
            {
                if (fields['PRODUCT_ROWS'][i]["PRODUCT_ID"] == 703)
                {
                    const rowId = fields['PRODUCT_ROWS'][i]["ID"];
                    fields['PRODUCT_ROWS'][i] = {
                        "ID": rowId, "PRODUCT_ID": 703, "QUANTITY": 4, "PRICE": 779.60
                    };
                    productUpdated = true;
                    break;
                }
            }
            
            if (!productUpdated && n > 0)
            {
                fields['PRODUCT_ROWS'][n] = {
                    "ID": 0, "PRODUCT_ID": 703, "QUANTITY": 5, "PRICE": 779.60
                };
            }
            
            const updateResponse = await $b24.callMethod('crm.invoice.update', {"id": id, "fields": fields});
            const updateResult = updateResponse.getData().result;
            
            console.info("Invoice updated with ID " + updateResult);
        }
    }
    catch(error)
    {
        console.error(error);
    }
    
    function clone(src)
    {
        let dst;
        if (src instanceof Object)
        {
            dst = {};
            for (let i in src)
            {
                if (src[i] instanceof Object)
                    dst[i] = clone(src[i]);
                else
                    dst[i] = src[i];
            }
        }
        else dst = src;
        return dst;
    }
    ```

- PHP

    ```php
    try {
        $current = new DateTime();
        $date2str = function($d) {
            return $d->format('Y-m-d\TH:i:sP');
        };
        $id = readline("Enter ID");
    
        $response = $b24Service
            ->core
            ->call(
                'crm.invoice.get',
                ["id" => $id]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        if ($result->error()) {
            error_log($result->error());
            echo 'Error getting invoice: ' . $result->error();
        } else {
            $fields = clone($result->data());
            $n = count($fields['PRODUCT_ROWS']);
            $productUpdated = false;
    
            $fields["DATE_BILL"] = $date2str($current);
            $fields["USER_DESCRIPTION"] = "Comment for the client (updated).";
    
            foreach ($fields['PRODUCT_ROWS'] as $key => $row) {
                if ($row["PRODUCT_ID"] == 703) {
                    $rowId = $row["ID"];
                    $fields['PRODUCT_ROWS'][$key] = [
                        "ID"         => $rowId,
                        "PRODUCT_ID" => 703,
                        "QUANTITY"   => 4,
                        "PRICE"      => 779.60
                    ];
                    $productUpdated = true;
                    break;
                }
            }
    
            if (!$productUpdated && $n > 0) {
                $fields['PRODUCT_ROWS'][$n] = [
                    "ID"         => 0,
                    "PRODUCT_ID" => 703,
                    "QUANTITY"   => 5,
                    "PRICE"      => 779.60
                ];
            }
    
            $responseUpdate = $b24Service
                ->core
                ->call(
                    'crm.invoice.update',
                    ["id" => $id, "fields" => $fields]
                );
    
            $resultUpdate = $responseUpdate
                ->getResponseData()
                ->getResult();
    
            if ($resultUpdate->error()) {
                error_log($resultUpdate->error());
                echo 'Error updating invoice: ' . $resultUpdate->error();
            } else {
                echo 'Invoice updated with ID: ' . $resultUpdate->data();
            }
        }
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    // Adding or updating a product in the invoice.
    var current = new Date();
    var date2str = function(d)
    {
        return d.getFullYear() + '-' + paddatepart(1 + d.getMonth()) + '-' + paddatepart(d.getDate()) + 'T' + paddatepart(d.getHours()) + ':' + paddatepart(d.getMinutes()) + ':' + paddatepart(d.getSeconds()) + '+01:00';
    };
    var paddatepart = function(part)
    {
        return part >= 10 ? part.toString() : '0' + part.toString();
    };
    var id = prompt("Enter ID");
    BX24.callMethod('crm.invoice.get', {"id": id}, addProduct);
    function addProduct(result)
    {
        if(result.error())
            console.error(result.error());
        else
        {
            var fields = clone(result.data());
            var n = fields['PRODUCT_ROWS'].length;
            var productUpdated = false;
            // Changing the "Invoice Date" field
            fields["DATE_BILL"] = date2str(current);
            // Changing the "Comment (will appear on the invoice)" field
            fields["USER_DESCRIPTION"] = "Comment for the client (updated).";
            // If the product with ID 703 exists in the invoice, update its fields.
            // If the product with ID 703 does not exist in the invoice, add it to the invoice.
            // If VAT is used, it is read that the price includes it, and the flag for including VAT in the price will
            // be taken from the catalog.
            for (var i in fields['PRODUCT_ROWS'])
            {
                if (fields['PRODUCT_ROWS'][i]["PRODUCT_ID"] == 703)
                {
                    var rowId = fields['PRODUCT_ROWS'][i]["ID"]
                    fields['PRODUCT_ROWS'][i] = {
                        "ID": rowId, "PRODUCT_ID": 703, "QUANTITY": 4, "PRICE": 779.60
                    };
                    productUpdated = true;
                    break;
                }
            }
            if (!productUpdated && n > 0)
            {
                fields['PRODUCT_ROWS'][n] = {
                    "ID": 0, "PRODUCT_ID": 703, "QUANTITY": 5, "PRICE": 779.60
                };
            }
            BX24.callMethod('crm.invoice.update', {"id": id, "fields": fields},
                function(result)
                {
                    if(result.error())
                        console.error(result.error());
                    else
                    {
                        console.info("Invoice updated with ID " + result.data());
                    }
                }
            );
        }
    }
    function clone(src)
    {
        var dst;
        if (src instanceof Object)
        {
            dst = {};
            for (var i in src)
            {
                if (src[i] instanceof Object)
                    dst[i] = clone(src[i]);
                else
                    dst[i] = src[i];
            }
        }
        else dst = src;
        return dst;
    }
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $id = $_REQUEST['id']; // Assuming ID is passed as a request parameter

    $current = new DateTime();
    $date2str = function($d) {
        return $d->format('Y-m-d\TH:i:s+01:00');
    };

    $fields = CRest::call(
        'crm.invoice.get',
        ['id' => $id]
    )['result'];

    $n = count($fields['PRODUCT_ROWS']);
    $productUpdated = false;
    $fields["DATE_BILL"] = $date2str($current);
    $fields["USER_DESCRIPTION"] = "Comment for the client (updated).";

    foreach ($fields['PRODUCT_ROWS'] as $i => $row) {
        if ($row["PRODUCT_ID"] == 703) {
            $fields['PRODUCT_ROWS'][$i] = [
                "ID" => $row["ID"], "PRODUCT_ID" => 703, "QUANTITY" => 4, "PRICE" => 779.60
            ];
            $productUpdated = true;
            break;
        }
    }

    if (!$productUpdated && $n > 0) {
        $fields['PRODUCT_ROWS'][$n] = [
            "ID" => 0, "PRODUCT_ID" => 703, "QUANTITY" => 5, "PRICE" => 779.60
        ];
    }

    $result = CRest::call(
        'crm.invoice.update',
        ["id" => $id, "fields" => $fields]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.invoice.update", b24.Params{
    	"id": "**put_invoice_id_here**",
    	"fields": b24.Params{
    		"DATE_BILL":        "**put_date_here**",
    		"USER_DESCRIPTION": "Comment for the client (updated).",
    		"PRODUCT_ROWS": []b24.Params{
    			{
    				"ID":         "**put_row_id_here**",
    				"PRODUCT_ID": 703,
    				"QUANTITY":   4,
    				"PRICE":      779.60,
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.invoice.update: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": std::env::var("B24_INVOICE_ID")?,
        "fields": {
            "DATE_BILL": std::env::var("B24_DATE")?,
            "USER_DESCRIPTION": "Comment for the client (updated).",
            "PRODUCT_ROWS": [
                {
                    "ID": std::env::var("B24_ROW_ID")?,
                    "PRODUCT_ID": 703,
                    "QUANTITY": 4,
                    "PRICE": 779.6
                }
            ]
        }
    });
    let result: Value = client.call_json("crm.invoice.update", &params).await?;
    ```

{% endlist %}