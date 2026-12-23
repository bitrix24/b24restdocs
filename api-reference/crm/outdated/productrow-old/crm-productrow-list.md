# Get a List of Order Properties crm.productrow.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use [crm.item.productrow.list](../../universal/product-rows/crm-item-productrow-list.md).

{% endnote %}

This method returns a list of product rows based on a filter. It is an implementation of the list method for product rows. The owner of the product rows is determined by the required fields `OWNER_TYPE` and `OWNER_ID`, where `OWNER_TYPE` is a one-character code indicating the type ("D" - deal, "L" - lead), and `OWNER_ID` is the identifier.

## Method Parameters

See the description of [list methods](../../../../settings/how-to-call-rest-api/list-methods-pecularities.md)

## Code Examples

{% include [Examples Note](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"OWNER_TYPE":"D","OWNER_ID":"1"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.productrow.list
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"OWNER_TYPE":"D","OWNER_ID":"1"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.productrow.list
    ```

- JS

    ```js
    // callListMethod: Retrieves all data at once. Use only for small selections (< 1000 items) due to high memory load.
    
    var ownerType = prompt("Enter owner type (D, L)");
    var ownerId = prompt("Enter owner ID");
    
    try {
      const response = await $b24.callListMethod(
        'crm.productrow.list',
        {
          filter: {
            "OWNER_TYPE": ownerType,
            "OWNER_ID": ownerId
          }
        },
        (progress) => { 
          if(progress.error())
            console.error(progress.error());
          else
          {
            console.dir(progress.data());
            if(progress.more())
              progress.next();
          }
        }
      );
    } catch (error) {
      console.error('Request failed', error);
    }
    
    // fetchListMethod: Retrieves data in parts using an iterator. Use for large volumes of data for efficient memory consumption.
    
    var ownerType = prompt("Enter owner type (D, L)");
    var ownerId = prompt("Enter owner ID");
    
    try {
      const generator = $b24.fetchListMethod('crm.productrow.list', {
        filter: {
          "OWNER_TYPE": ownerType,
          "OWNER_ID": ownerId
        }
      }, 'ID');
      for await (const page of generator) {
        for (const entity of page) { 
          console.log('Entity:', entity);
        }
      }
    } catch (error) {
      console.error('Request failed', error);
    }
    
    // callMethod: Manual control of pagination through the start parameter. Use for precise control over request batches. Less efficient for large data than fetchListMethod.
    
    var ownerType = prompt("Enter owner type (D, L)");
    var ownerId = prompt("Enter owner ID");
    
    try {
      const response = await $b24.callMethod('crm.productrow.list', {
        filter: {
          "OWNER_TYPE": ownerType,
          "OWNER_ID": ownerId
        }
      }, 0);
      const result = response.getData().result || [];
      for (const entity of result) { 
        console.log('Entity:', entity);
      }
    } catch (error) {
      console.error('Request failed', error);
    }
    ```

- PHP

    ```php
    $ownerType = readline("Enter owner type (D, L): ");
    $ownerId = readline("Enter owner ID: ");
    
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.productrow.list',
                [
                    'filter' => [
                        'OWNER_TYPE' => $ownerType,
                        'OWNER_ID'   => $ownerId,
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        if ($result->error()) {
            error_log($result->error());
        } else {
            echo 'Data: ' . print_r($result->data(), true);
            if ($result->more()) {
                $result->next();
            }
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    var ownerType = prompt("Enter owner type (D, L)");
    var ownerId = prompt("Enter owner ID");
    BX24.callMethod(
        "crm.productrow.list",
        {
            filter:
            {
                "OWNER_TYPE": ownerType,
                "OWNER_ID": ownerId
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
            {
                console.dir(result.data());
                if(result.more())
                    result.next();
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $ownerType = 'D'; // Replace 'D' with the desired owner type
    $ownerId = 1; // Replace 1 with the actual owner ID

    $result = CRest::call(
        'crm.productrow.list',
        [
            'filter' =>
            [
                'OWNER_TYPE' => $ownerType,
                'OWNER_ID' => $ownerId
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
    res, err := client.Core().Call(ctx, "crm.productrow.list", b24.Params{
    	"filter": b24.Params{
    		"OWNER_TYPE": "D",
    		"OWNER_ID":   "1",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.productrow.list: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"filter": {"OWNER_TYPE": "D", "OWNER_ID": "1"}});
    let page = client.call("crm.productrow.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}