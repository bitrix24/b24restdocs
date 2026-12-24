# Create status sale.status.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.status.add` creates a status for an order or delivery.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values for creating the status [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`sale_status.id`](../data-types.md#sale_status) | Symbolic identifier of the status.

The identifier consists of one or two Latin letters in any case, for example `A`, `PR`, or `pr`. Digits and other characters are not allowed.

The status identifier must be unique regardless of its type and case. You cannot add two statuses with the same identifier, one for an order and another for delivery. If the status `QA` exists, you cannot create the status `qa`.

The identifier cannot be changed after creation
||
|| **type***
[`string`](../../data-types.md) | Type of status:
- `O` — order status
- `D` — delivery status ||
|| **notify**
[`string`](../../data-types.md) | Indicator of whether to send an email notification to the user when the order or delivery transitions to this status.

Possible values:
- `Y` — notify
- `N` — do not notify
 ||
|| **sort**
[`integer`](../../data-types.md) | Sorting ||
|| **color**
[`string`](../../data-types.md) | HEX color code of the status (e.g., `#FF0000`) ||
|| **xmlId**
[`string`](../../data-types.md) | External code of the status.

Can be used for synchronization with the order or delivery status by identifier in an external system.
||
|#

If `notify` is not passed, the status is created with the value `N`. If `xmlId` is not passed, the system generates an external code like `bx_6b2d24b0cc017`. The `sort` and `color` fields without a value are returned as `null`.

The method does not set the status name. To display the status with a name, add it using the [sale.statusLang.add](../status-lang/sale-status-lang-add.md) method.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"id":"MS","type":"O","notify":"Y","sort":500,"color":"#FF0000","xmlId":"myStatusXmlId"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.status.add
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"id":"MS","type":"O","notify":"Y","sort":500,"color":"#FF0000","xmlId":"myStatusXmlId"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.status.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type SaleStatusAddResult = {
      status: {
        color: string | null
        id: string
        notify: string
        sort: number | null
        type: string
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<SaleStatusAddResult>({
        method: 'sale.status.add',
        params: {
          fields: {
            id: 'MS',
            type: 'O',
            notify: 'Y',
            sort: 500,
            color: '#FF0000',
            xmlId: 'myStatusXmlId',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.status)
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
      async function addSaleStatus() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.status.add',
            params: {
              fields: {
                id: 'MS',
                type: 'O',
                notify: 'Y',
                sort: 500,
                color: '#FF0000',
                xmlId: 'myStatusXmlId',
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
          console.info(result.status)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addSaleStatus)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "id": "MS",
        "type": "O",
        "notify": "Y",
        "sort": 500,
        "color": "#FF0000",
        "xmlId": "myStatusXmlId",
    }

    try:
        bitrix_response = client.sale.status.add(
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
                'sale.status.add',
                [
                    'fields' => [
                        'id'     => 'MS',
                        'type'   => 'O',
                        'notify' => 'Y',
                        'sort'   => 500,
                        'color'  => '#FF0000',
                        'xmlId'  => 'myStatusXmlId',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your data processing logic
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding status: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.status.add', {
            fields: {
                id: 'MS',
                type: 'O',
                notify: 'Y',
                sort: 500,
                color: '#FF0000',
                xmlId: 'myStatusXmlId',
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

    $result = CRest::call('sale.status.add', [
        'fields' => [
            'id' => 'MS',
            'type' => 'O',
            'notify' => 'Y',
            'sort' => 500,
            'color' => '#FF0000',
            'xmlId' => 'myStatusXmlId',
        ]
    ]);

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.status.add", b24.Params{
    	"fields": b24.Params{
    		"id":     "MS",
    		"type":   "O",
    		"notify": "Y",
    		"sort":   500,
    		"color":  "#FF0000",
    		"xmlId":  "myStatusXmlId",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.status.add: %w", err)
    }

    // The method wraps the response in an object with the "status" key.
    raw, ok := b24.Unwrap(res.Result, "status")
    if !ok {
    	return fmt.Errorf("no status key in the response")
    }

    var item struct {
    	Color  string `json:"color"`
    	ID     string `json:"id"`
    	Notify string `json:"notify"`
    	Sort   int    `json:"sort"`
    	Type   string `json:"type"`
    	XmlID  string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Color, item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "id": "MS",
            "type": "O",
            "notify": "Y",
            "sort": 500,
            "color": "#FF0000",
            "xmlId": "myStatusXmlId"
        }
    });
    let result: Value = client.call_json("sale.status.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "status": {
            "color": "#FF0000",
            "id": "MS",
            "notify": "Y",
            "sort": 500,
            "type": "O",
            "xmlId": "myStatusXmlId"
        }
    },
    "time": {
        "start": 1712137817.343984,
        "finish": 1712137817.605804,
        "duration": 0.26182007789611816,
        "processing": 0.018325090408325195,
        "date_start": "2024-04-03T12:50:17+02:00",
        "date_finish": "2024-04-03T12:50:17+02:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **status**
[`sale_status`](../data-types.md#sale_status) | Object with information about the added status. Nested in `result` ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": 201350000001,
    "error_description": "Duplicate entry for key [id]"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `201350000001` | Duplicate entry for key [id] | A status with this identifier already exists. Case is ignored: after `QA`, you cannot create `qa` ||
|| `400` | `201350000003` | Unknown status type | `type` contains a value other than `O` and `D` ||
|| `400` | `201350000004` | Status ID is not specified | An empty `id` value is passed ||
|| `400` | `201350000005` | Status ID string is too long ( >2) | `id` contains more than two characters ||
|| `400` | `BX_INVALID_VALUE` | Format of "Status ID" is incorrect | `id` contains digits or characters other than Latin letters ||
|| `400` | `200040300020` | Access Denied | No write permission for the Online Store module ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter is not passed ||
|| `400` | `0` | Required fields: type | The required field `type` is not passed ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-status-update.md)
- [{#T}](./sale-status-get.md)
- [{#T}](./sale-status-list.md)
- [{#T}](./sale-status-delete.md)
- [{#T}](./sale-status-get-fields.md)
