# Get Full Template of Recurring Invoice Fields crm.invoice.recurring.fields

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

This method returns a list of fields for the recurring invoice template along with their descriptions.

No parameters required.

## Code Examples

{% include [Examples Note](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.invoice.recurring.fields
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.invoice.recurring.fields
    ```

- JS

    ```js
    try
    {
        const response = await $b24.callMethod(
            'crm.invoice.recurring.fields',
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
        $response = $b24Service
            ->core
            ->call(
                'crm.invoice.recurring.fields',
                []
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
        echo 'Error fetching recurring invoice fields: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.invoice.recurring.fields",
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
        'crm.invoice.recurring.fields',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.invoice.recurring.fields", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.invoice.recurring.fields: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("crm.invoice.recurring.fields", &()).await?;
    ```

{% endlist %}

### Returned Data

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Field** / **Type** | **Description** | **Note** ||
|| **ID**
[`integer`](../../../data-types.md) | Identifier of the record in the recurring invoice settings table | Read-only ||
|| **INVOICE_ID**
[`integer`](../../../data-types.md) | ID of the invoice template | Immutable ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Active flag. Values: Y/N | ||
|| **NEXT_EXECUTION**
[`date`](../../../data-types.md) | Date of the next invoice creation from the template. Calculated by the system based on the specified parameters. If the value is empty, new invoices are not created | Read-only. ||
|| **LAST_EXECUTION**
[`date`](../../../data-types.md) | Date of the last invoice creation from the template | Read-only ||
|| **COUNTER_REPEAT**
[`integer`](../../../data-types.md) | Number of invoices created from the template | Read-only ||
|| **START_DATE**
[`date`](../../../data-types.md) | Start date for calculating the next invoice creation date | ||
|| **SEND_BILL**
[`char`](../../../data-types.md) | Send the invoice to the email associated with the payer. Values: Y/N | ||
|| **EMAIL_ID**
[`integer`](../../../data-types.md) | ID of the field containing the payer's email | ||
|| **IS_LIMIT**
[`char`](../../../data-types.md) | Are there limitations on creating new invoices | ||
|| **LIMIT_REPEAT**
[`integer`](../../../data-types.md) | Maximum number of invoices that can be created from this template | Considered if `IS_LIMIT` is equal to `T` ||
|| **LIMIT_DATE**
[`date`](../../../data-types.md) | Date until which invoices can be created from this template | Considered if `IS_LIMIT` is equal to `D` ||
|| **PARAMS**
[`recurring_params`](../../data-types.md)
| Set of parameters for calculation - recurring_params: 
- **PERIOD** - repetition period:
    - day - day
    - week - week
    - month - month
    - year - year
- **TYPE** - type of repetition for month and year:
    - if PERIOD is month
        - 1 - calculation by the ordinal day number in the month
        - 2 - calculation by the weekday numbers in the month
    - if PERIOD is year
        - 1 - calculation by the ordinal day number in the specified month
        - 2 - calculation by the weekday numbers in the specified month
- **INTERVAL** - offset for calculation
- **IS_WORKING_ONLY** - only working days are considered (Y/N)
- **WEEKDAY** - full name of the weekday (according to PHP method `date()` formatting)
- **NUM_DAY_IN_MONTH** - ordinal date number in the month (PERIOD is month or year)
- **NUM_WEEKDAY_IN_MONTH** - ordinal weekday number in the month (PERIOD is month or year)
- **FIELD_YEARLY_INTERVAL_MONTH_NAME** - ordinal weekday number in the month (PERIOD is month or year)
- **DATE_PAY_BEFORE_OFFSET_TYPE** - offset value for calculating the payment deadline, calculated from the moment of creating a new invoice from the template:
    - day - day
    - week - week
    - month - month
    - year - year
- **DATE_PAY_BEFORE_OFFSET_VALUE** - offset value for calculating the payment deadline, calculated from the moment of creating a new invoice from the template| ||
|#