# Create Property Group sale.propertygroup.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify data in the Online Store

The method `sale.propertygroup.add` creates a property group for a payer type.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Fields of the new property group [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **personTypeId***
[`sale_person_type.id`](../data-types.md#sale_person_type) | Identifier of the payer type for which the group is created. You can retrieve the identifier using the [sale.persontype.list](../person-type/sale-person-type-list.md) method.

The payer type cannot be changed after the group is created ||
|| **name***
[`string`](../../data-types.md) | Group name that the buyer sees at checkout, for example `Delivery Details`. An empty string or a string of spaces only is not accepted ||
|| **sort**
[`integer`](../../data-types.md) | Display order of the group among the payer type's groups. Default is `100`.

The value `0` and a non-numeric value are saved as `0`, and method responses return `null` ||
|#

{% note tip "" %}

Pass field names in camelCase. The `id` field is assigned automatically: a passed value is ignored. Fields that are not in the table are ignored without an error.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"personTypeId":5,"name":"New Property Group","sort":100}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.propertygroup.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"personTypeId":5,"name":"New Property Group","sort":100},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.propertygroup.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PropertyGroupAddResult = {
      propertyGroup: {
        id: number
        name: string
        personTypeId: number
        sort: number | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<PropertyGroupAddResult>({
        method: 'sale.propertygroup.add',
        params: {
          fields: {
            personTypeId: 5,
            name: 'New Property Group',
            sort: 100,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.propertyGroup)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function addPropertyGroup() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.propertygroup.add',
            params: {
              fields: {
                personTypeId: 5,
                name: 'New Property Group',
                sort: 100,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.propertyGroup)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPropertyGroup)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "personTypeId": 5,
        "name": "New property group",
        "sort": 100,
    }

    try:
        bitrix_response = client.sale.propertygroup.add(
            fields=fields,
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'sale.propertygroup.add',
                [
                    'fields' => [
                        'personTypeId' => 5,
                        'name'        => 'New Property Group',
                        'sort'        => 100,
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your logic for processing data
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding property group: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.propertygroup.add", {
            "fields": {
                "personTypeId": 5,
                "name": "New Property Group",
                "sort": 100,
            }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.propertygroup.add',
        [
            'fields' => [
                'personTypeId' => 5,
                'name' => 'New Property Group',
                'sort' => 100,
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
    res, err := client.Core().Call(ctx, "sale.propertygroup.add", b24.Params{
    	"fields": b24.Params{
    		"personTypeId": 5,
    		"name":         "New Property Group",
    		"sort":         100,
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.propertygroup.add: %w", err)
    }

    // The method wraps the response in an object with the "propertyGroup" key.
    raw, ok := b24.Unwrap(res.Result, "propertyGroup")
    if !ok {
    	return fmt.Errorf("no propertyGroup key in the response")
    }

    var item struct {
    	ID           b24.ID `json:"id"`
    	Name         string `json:"name"`
    	PersonTypeID b24.ID `json:"personTypeId"`
    	Sort         *int   `json:"sort"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "personTypeId": 5,
            "name": "New Property Group",
            "sort": 100
        }
    });
    let result: Value = client.call_json("sale.propertygroup.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "propertyGroup": {
            "id": 16,
            "name": "New Property Group",
            "personTypeId": 5,
            "sort": 100
        }
    },
    "time": {
        "start": 1796891233,
        "finish": 1796891235.104967,
        "duration": 2.1049671173095703,
        "processing": 2,
        "date_start": "2026-12-10T09:27:13+01:00",
        "date_finish": "2026-12-10T09:27:15+01:00",
        "operating_reset_at": 1796891820,
        "operating": 1.281113862991333
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **propertyGroup**
[`sale_order_property_group`](../data-types.md#sale_order_property_group) | Object with the data of the created property group:
- `id` — identifier of the created group. Pass it in the `propsGroupId` field when creating order properties ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_NO_PERSON_TYPE",
    "error_description": "Cannot find the payer type #99"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_NO_PERSON_TYPE` | Cannot find the payer type #`ID` | The payer type with the passed `personTypeId` does not exist ||
|| `400` | `200950000006` | Empty string `""` | There is no error text: `error_description` is returned as an empty string. The cause: `personTypeId` is `0`, a negative or non-numeric value, or `name` is an empty string or a string of spaces only ||
|| `400` | `0` | Required fields: `field list` | `fields` does not contain `personTypeId` or `name`, and the text lists the missing fields. The error also occurs when field names are passed in uppercase, for example `PERSON_TYPE_ID` ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter is not passed ||
|| `400` | `200040300020` | Access Denied | No permission to modify data in the Online Store module ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-property-group-update.md)
- [{#T}](./sale-property-group-get.md)
- [{#T}](./sale-property-group-list.md)
- [{#T}](./sale-property-group-delete.md)
- [{#T}](./sale-property-group-get-fields.md)
- [{#T}](../property/sale-property-add.md)
- [{#T}](../shipment-property/sale-shipment-property-add.md)
