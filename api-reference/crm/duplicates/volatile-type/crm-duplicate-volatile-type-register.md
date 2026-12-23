# Add Field to Duplicate Search crm.duplicate.volatileType.register

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: Bitrix24 administrator or CRM administrator

The method `crm.duplicate.volatileType.register` adds a field to the duplicate search functionality in leads, contacts, or companies.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **entityTypeId*** 
[`integer`](../../../data-types.md) | Identifier for the object type. Possible values:
- `1` — [lead](../../leads/index.md)
- `3` — [contact](../../contacts/index.md)
- `4` — [company](../../companies/index.md) ||
|| **fieldCode*** 
[`string`](../../../data-types.md) | The code of the field to be added to the duplicate search. For example, `TITLE`, `RQ.EN.NAME`, `UF_CRM_1750854801`. You can get a list of available fields using the method [crm.duplicate.volatileType.fields](./crm-duplicate-volatile-type-fields.md) ||
|#

### Method Operation Features

A total of seven additional fields can be registered for duplicate searches. For example, if you have already added three fields for contacts and four fields for companies, attempting to add another field for any object type will result in the error `MAX_TYPES_COUNT_EXCEEDED`.

Calling the method again for a field that is already registered does not take up a new slot — the method returns the `id` of the existing record.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"entityTypeId":1,"fieldCode":"TITLE"}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.duplicate.volatileType.register
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":1,"fieldCode":"TITLE","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.duplicate.volatileType.register
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type RegisterVolatileTypeResult = {
      id: number
    }

    try {
      const response = await $b24.actions.v2.call.make<RegisterVolatileTypeResult>({
        method: 'crm.duplicate.volatileType.register',
        params: {
          entityTypeId: 1,
          fieldCode: 'TITLE',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Registered field with id:', result.id)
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
      async function registerVolatileType() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.duplicate.volatileType.register',
            params: {
              entityTypeId: 1,
              fieldCode: 'TITLE',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Registered field with id:', result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', registerVolatileType)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.duplicate.volatile_type.register(
            entity_type_id=1,
            field_code="TITLE",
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
                'crm.duplicate.volatileType.register',
                [
                    'entityTypeId' => 1,
                    'fieldCode'    => 'TITLE',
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
        "crm.duplicate.volatileType.register",
        {
            entityTypeId: 1,
            fieldCode: "TITLE"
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
        'crm.duplicate.volatileType.register',
        [
            'entityTypeId' => 1,
            'fieldCode' => 'TITLE'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.duplicate.volatileType.register", b24.Params{
    	"entityTypeId": 1,
    	"fieldCode":    "TITLE",
    })
    if err != nil {
    	return fmt.Errorf("crm.duplicate.volatileType.register: %w", err)
    }

    var item struct {
    	ID b24.ID `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"entityTypeId": 1, "fieldCode": "TITLE"});
    let result: Value = client.call_json("crm.duplicate.volatileType.register", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "id": 33554432
    },
    "time": {
        "start": 1750934251.736599,
        "finish": 1750934252.028757,
        "duration": 0.2921581268310547,
        "processing": 0.24904417991638184,
        "date_start": "2025-06-26T13:37:31+03:00",
        "date_finish": "2025-06-26T13:37:32+03:00",
        "operating_reset_at": 1750934851,
        "operating": 0.24902796745300293
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with the record identifier. The structure is described [below](#result-item) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result-item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Identifier for the record of the field added to the duplicate search ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "FIELD_NOT_FOUND",
    "error_description": "Field not found"
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `FIELD_NOT_FOUND` | Field not found | The field with the specified `fieldCode` is not available for the `entityTypeId` passed. The list of available fields is returned by [crm.duplicate.volatileType.fields](./crm-duplicate-volatile-type-fields.md) ||
|| `400` | `MAX_TYPES_COUNT_EXCEEDED` | There is already a maximum number of volatile types | All seven slots for additional fields are taken. Free up a slot using the method [crm.duplicate.volatileType.unregister](./crm-duplicate-volatile-type-unregister.md) ||
|| `400` | `ACCESS_DENIED` | Access denied | The method is available only to the Bitrix24 administrator or the CRM administrator ||
|#

{% include [System errors](./../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-duplicate-volatile-type-fields.md)
- [{#T}](./crm-duplicate-volatile-type-list.md)
- [{#T}](./crm-duplicate-volatile-type-unregister.md)