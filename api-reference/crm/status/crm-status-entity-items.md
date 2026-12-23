# Get directory items by type crm.status.entity.items

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: any user with permission to read at least one CRM object

{% note warning "DEPRECATED" %}

The development of this method has been halted. For directories, please use the REST 3.0 method [crm.dictionary.&lt;directory&gt;.list](../rest-v3/dictionaries/crm-dictionary-list-rest-v3.md), for stages of deals and SPAs, use [crm.&lt;type&gt;.category.stage.list](../rest-v3/categories/crm-entity-category-stage-list-rest-v3.md), and for estimate stages, use [crm.quote.stage.list](../rest-v3/categories/crm-quote-stage-list-rest-v3.md). REST 3.0 has no stages of leads and invoices and no call list status directory, so use this method for them.

{% endnote %}

The `crm.status.entity.items` method retrieves all items of a single directory, sorted by the `SORT` field in ascending order. Each item has only four fields: `NAME`, `SORT`, `STATUS_ID`, and `DESCRIPTION`.

If you need `ID`, the color, the stage group, or custom sorting, use the [crm.status.list](./crm-status-list.md) method with a filter by `ENTITY_ID`.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **entityId*** 
[`string`](../../data-types.md) | Type of directory, for example `DEAL_STAGE`, `SOURCE`. You can get the list of types using the method [crm.status.entity.types](./crm-status-entity-types.md).

The value is case-insensitive: `source` and `SOURCE` return the same directory. If no directory with this code exists, the method returns an empty array ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"entityId":"DEAL_STAGE"}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.status.entity.items
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityId":"DEAL_STAGE","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.status.entity.items
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each item returned in result[]
    type CrmStatusEntityItem = {
      NAME: string
      SORT: number
      STATUS_ID: string
      DESCRIPTION: string
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmStatusEntityItem[]>({
        method: 'crm.status.entity.items',
        params: {
          entityId: 'DEAL_STAGE',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Entity items:', result.length, result)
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
      async function getStatusEntityItems() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.status.entity.items',
            params: {
              entityId: 'DEAL_STAGE',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Entity items:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getStatusEntityItems)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.status.entity.items(
            entity_id="DEAL_STAGE",
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API Error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK Error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.status.entity.items',
                [
                    'entityId' => 'DEAL_STAGE'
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
        "crm.status.entity.items",
        {
            entityId: "DEAL_STAGE"
        },
        function(result) {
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
        'crm.status.entity.items',
        [
            'entityId' => 'DEAL_STAGE'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.status.entity.items", b24.Params{
    	"entityId": "DEAL_STAGE",
    })
    if err != nil {
    	return fmt.Errorf("crm.status.entity.items: %w", err)
    }

    var items []struct {
    	Name     string `json:"NAME"`
    	Sort     int    `json:"SORT"`
    	StatusID string `json:"STATUS_ID"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Name, it.Sort)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"entityId": "DEAL_STAGE"});
    let result: Value = client.call_json("crm.status.entity.items", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [
        {
            "NAME": "New",
            "SORT": 10,
            "STATUS_ID": "NEW",
            "DESCRIPTION": ""
        },
        {
            "NAME": "Document preparation",
            "SORT": 20,
            "STATUS_ID": "PREPARATION",
            "DESCRIPTION": ""
        },
        {
            "NAME": "Prepayment invoice",
            "SORT": 30,
            "STATUS_ID": "PREPAYMENT_INVOICE",
            "DESCRIPTION": ""
        },
        {
            "NAME": "In progress",
            "SORT": 40,
            "STATUS_ID": "EXECUTING",
            "DESCRIPTION": ""
        },
        {
            "NAME": "Final invoice",
            "SORT": 50,
            "STATUS_ID": "FINAL_INVOICE",
            "DESCRIPTION": ""
        },
        {
            "NAME": "Deal successful",
            "SORT": 60,
            "STATUS_ID": "WON",
            "DESCRIPTION": ""
        },
        {
            "NAME": "Deal failed",
            "SORT": 70,
            "STATUS_ID": "LOSE",
            "DESCRIPTION": ""
        },
        {
            "NAME": "Failure reason analysis",
            "SORT": 80,
            "STATUS_ID": "APOLOGY",
            "DESCRIPTION": ""
        }
    ],
    "time": {
        "start": 1752144806.703358,
        "finish": 1752144806.76889,
        "duration": 0.06553196907043457,
        "processing": 0.010729789733886719,
        "date_start": "2025-07-10T11:53:26+01:00",
        "date_finish": "2025-07-10T11:53:26+01:00",
        "operating_reset_at": 1752145406,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | Array of directory items. Each item is an object with the fields:
- `NAME` — name
- `SORT` — sorting, a number
- `STATUS_ID` — value code
- `DESCRIPTION` — description, an empty string if there is no description ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "The parameter entityId is not defined or invalid."
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `The parameter entityId is not defined or invalid.` | `entityId` was not passed or is an empty string ||
|| `400` | Empty value | `The parameter entityId must be a string.` | `entityId` received an array or an object ||
|| `400` | Empty value | `Access denied.` | The user does not have permission to read CRM objects ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-status-entity-types.md)
- [{#T}](./crm-status-list.md)
- [{#T}](./crm-status-get.md)
- [{#T}](./crm-status-fields.md)
- [{#T}](./crm-status-add.md)
- [{#T}](./crm-status-update.md)
- [{#T}](./crm-status-delete.md) 