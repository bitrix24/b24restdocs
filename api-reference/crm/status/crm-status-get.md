# Get a Directory Item by ID crm.status.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: any user with permission to read at least one CRM object

{% note warning "DEPRECATED" %}

The development of this method has been halted. For directories, please use the REST 3.0 method [crm.dictionary.&lt;directory&gt;.get](../rest-v3/dictionaries/crm-dictionary-get-rest-v3.md), for stages of deals and SPAs, use [crm.&lt;type&gt;.category.stage.get](../rest-v3/categories/crm-entity-category-stage-get-rest-v3.md), and for estimate stages, use [crm.quote.stage.get](../rest-v3/categories/crm-quote-stage-get-rest-v3.md). REST 3.0 has no stages of leads and invoices and no call list status directory, so use this method for them.

{% endnote %}

The method `crm.status.get` returns the parameters of a directory item by its numeric identifier `ID`. To find an item by its `STATUS_ID` code, use the [crm.status.list](./crm-status-list.md) method with a filter by `ENTITY_ID` and `STATUS_ID`.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id*** 
[`integer`](../../data-types.md) | Identifier of the directory item. You can get a list of items with identifiers using the method [crm.status.list](./crm-status-list.md) ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"id":123}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.status.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":123,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.status.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmStatusResult = {
      ID: string
      ENTITY_ID: string
      STATUS_ID: string
      NAME: string
      NAME_INIT: string
      SORT: string
      SYSTEM: string
      CATEGORY_ID: string | null
      COLOR: string | null
      SEMANTICS: string | null
      DESCRIPTION: string
      EXTRA?: {
        SEMANTICS: string
        COLOR: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmStatusResult>({
        method: 'crm.status.get',
        params: {
          id: 123,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Status:', result.STATUS_ID, result.NAME)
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
      async function getStatus() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.status.get',
            params: {
              id: 123,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Status:', result.STATUS_ID, result.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getStatus)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.status.get(
            bitrix_id=123,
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
                'crm.status.get',
                [
                    'id' => 123,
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
        "crm.status.get",
        {
            id: 123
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
        'crm.status.get',
        [
            'id' => 123
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.status.get", b24.Params{
    	"id": 123,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.status.get: %w", err)
    }

    var item struct {
    	ID       b24.ID `json:"ID"`
    	EntityID string `json:"ENTITY_ID"`
    	StatusID string `json:"STATUS_ID"`
    	Name     string `json:"NAME"`
    	NameInit string `json:"NAME_INIT"`
    	Sort     string `json:"SORT"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.EntityID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 123});
    let result: Value = client.call_json("crm.status.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "ID": "733",
        "ENTITY_ID": "DYNAMIC_1038_STAGE_37",
        "STATUS_ID": "DT1038_37:SUCCESS",
        "NAME": "Success",
        "NAME_INIT": "Success",
        "SORT": "40",
        "SYSTEM": "Y",
        "CATEGORY_ID": "37",
        "COLOR": "#00ff00",
        "SEMANTICS": "S",
        "DESCRIPTION": ""
    },
    "time": {
        "start": 1752133970.651926,
        "finish": 1752133970.690207,
        "duration": 0.03828096389770508,
        "processing": 0.0060749053955078125,
        "date_start": "2025-07-10T08:52:50+01:00",
        "date_finish": "2025-07-10T08:52:50+01:00",
        "operating_reset_at": 1752134570,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Identifier of the directory item. The number is returned as a string ||
|| **ENTITY_ID**
[`string`](../../data-types.md) | Directory code, for example `DEAL_STAGE` or `SOURCE` ||
|| **STATUS_ID**
[`string`](../../data-types.md) | Status value code. It is passed to the fields of CRM items, for example to the deal `STAGE_ID` ||
|| **NAME**
[`string`](../../data-types.md) | Name ||
|| **NAME_INIT**
[`string`](../../data-types.md) | Default name of a system value. An empty string for non-system values ||
|| **SORT**
[`string`](../../data-types.md) | Sorting. The number is returned as a string ||
|| **SYSTEM**
[`string`](../../data-types.md) | Indicator of system value:
- `Y` — system value
- `N` — custom value ||
|| **CATEGORY_ID**
[`string`](../../data-types.md) | Identifier of the pipeline to which the stage belongs. For values without a pipeline, `0` or `null` is returned ||
|| **COLOR**
[`string`](../../data-types.md) | Stage color for kanban in HEX format. Can be an empty string or `null` ||
|| **SEMANTICS**
[`string`](../../data-types.md) | Group of stages:
- `S` — successful stage
- `F` — failed stage
- `null` — stage in progress or a value of a directory without stages ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Value description. An empty string if there is no description ||
|| **EXTRA**
[`object`](../../data-types.md) | Additional stage fields. Returned only for lead, deal, and estimate stages. The object fields are described in the [crm.status.list](./crm-status-list.md#extra) method ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "CRM Status is not found."
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `ID is not defined or invalid.` | `id` was not passed or is not a number ||
|| `400` | Empty value | `CRM Status is not found.` | No item with this `id` exists ||
|| `400` | Empty value | `Access denied.` | The user does not have permission to read CRM objects ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-status-fields.md)
- [{#T}](./crm-status-list.md)
- [{#T}](./crm-status-add.md)
- [{#T}](./crm-status-update.md)
- [{#T}](./crm-status-delete.md) 