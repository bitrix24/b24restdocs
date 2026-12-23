# Set Connections for Recording in the Waitlist booking.v1.waitlist.externalData.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

The `booking.v1.waitlist.externalData.set` method replaces the entire set of links of the specified waitlist entry. If the entry has no clients, the method adds the contacts and companies from the linked deals to it.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **waitListId*** 
[`integer`](../../../data-types.md) | Identifier of the waitlist entry.
Can be obtained using the methods [booking.v1.waitlist.add](../booking-v1-waitlist-add.md) and [booking.v1.waitlist.list](../booking-v1-waitlist-list.md) ||
|| **externalData*** 
[`array`](../../../data-types.md) | Full set of links of the entry [(detailed description)](#externalData). The new value replaces all existing links. An empty array removes all links ||
|#

### Parameter externalData {#externalData}

#|
|| **Name**
`type` | **Description** ||
|| **moduleId*** 
[`string`](../../../data-types.md) | Module identifier. For a deal, use `crm` ||
|| **entityTypeId*** 
[`string`](../../../data-types.md) | Object type. For a deal, use `DEAL` ||
|| **value*** 
[`string`](../../../data-types.md) | Deal identifier, for example, `1`.
You can obtain it using the [crm.deal.add](../../../crm/deals/crm-deal-add.md) and [crm.deal.list](../../../crm/deals/crm-deal-list.md) methods ||
|#

Currently, an entry can only be linked to CRM [deals](../../../crm/deals/index.md). The method does not check the object type or whether the deal exists: with a different type or a nonexistent deal, it still stores the link and returns `true`. To check the deal before the call, use the [crm.deal.get](../../../crm/deals/crm-deal-get.md) method.

To add a link and retain the existing ones, retrieve them with the [booking.v1.waitlist.externalData.list](./booking-v1-waitlist-externaldata-list.md) method and pass them together with the new one.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"waitListId":14,"externalData":[{"moduleId":"crm","entityTypeId":"DEAL","value":"1"}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.waitlist.externalData.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"waitListId":14,"externalData":[{"moduleId":"crm","entityTypeId":"DEAL","value":"1"}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.waitlist.externalData.set
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'booking.v1.waitlist.externalData.set',
        params: {
          waitListId: 14,
          externalData: [
            {
              moduleId: 'crm',
              entityTypeId: 'DEAL',
              value: '1',
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('External data set:', result)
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
      async function setExternalData() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.waitlist.externalData.set',
            params: {
              waitListId: 14,
              externalData: [
                {
                  moduleId: 'crm',
                  entityTypeId: 'DEAL',
                  value: '1',
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('External data set:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setExternalData)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.waitlist.external_data.set(
            wait_list_id=14,
            external_data=[
                {
                    "moduleId": "crm",
                    "entityTypeId": "DEAL",
                    "value": "1",
                },
            ],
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
                'booking.v1.waitlist.externalData.set',
                [
                    'waitListId'   => 14,
                    'externalData' => [
                        [
                            'moduleId'     => 'crm',
                            'entityTypeId' => 'DEAL',
                            'value'        => '1',
                        ],
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "booking.v1.waitlist.externalData.set",
        {
            waitListId: 14,
            externalData: [
                {
                    moduleId: "crm",
                    entityTypeId: "DEAL",
                    value: "1"
                }
            ]
        },
        result => {
            if (result.error())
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
        'booking.v1.waitlist.externalData.set',
        [
            'waitListId' => 14,
            'externalData' => [
                [
                    'moduleId' => 'crm',
                    'entityTypeId' => 'DEAL',
                    'value' => '1'
                ]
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
    res, err := client.Core().Call(ctx, "booking.v1.waitlist.externalData.set", b24.Params{
    	"waitListId": 14,
    	"externalData": []b24.Params{
    		{
    			"moduleId":     "crm",
    			"entityTypeId": "DEAL",
    			"value":        "1",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.waitlist.externalData.set: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "waitListId": 14,
        "externalData": [{"moduleId": "crm", "entityTypeId": "DEAL", "value": "1"}]
    });
    let result: Value = client.call_json("booking.v1.waitlist.externalData.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1798019600.773563,
        "finish": 1798019600.893085,
        "duration": 0.1195220947265625,
        "processing": 0.08533096313476562,
        "date_start": "2026-12-23T12:53:20+01:00",
        "date_finish": "2026-12-23T12:53:20+01:00",
        "operating_reset_at": 1798019700,
        "operating": 0.4275989532470703
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | Root element of the response, contains `true` in case of success ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "1040",
    "error_description": "Wait list not found"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `1040` | Wait list not found | The entry with the specified `waitListId` was not found. Check the identifier using the [booking.v1.waitlist.list](../booking-v1-waitlist-list.md) method ||
|| `400` | `100` | Could not find value for parameter {waitListId} | The `waitListId` parameter was not provided ||
|| `400` | `100` | Could not find value for parameter {externalData} | The `externalData` parameter was not provided ||
|| `400` | `100` | Invalid value {abc} to match with parameter {waitListId}. Should be value of type int. | The `waitListId` parameter is not a number ||
|| `400` | `100` | Invalid value {crm} to match with parameter {externalData}. Should be value of type array. | The `externalData` parameter is not an array ||
|| `400` | `422` | Array's element must be array, string given | A single object was passed in `externalData` instead of an array of objects ||
|| `400` | `0` | Required fields: value | A required parameter is missing from the link object. Its name is given in the error text ||
|| `400` | `1035` | The field VALUE is required. | An empty string was passed in `value` ||
|| `400` | `0` | Feature is not available | The waitlist is not available on the current plan ||
|| `400` | `0` | Booking tool is disabled. Please contact your administrator. | The Booking tool has been disabled by an administrator ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./booking-v1-waitlist-externaldata-unset.md)
- [{#T}](./booking-v1-waitlist-externaldata-list.md)
