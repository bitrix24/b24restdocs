# Get Information About the Call List crm.calllist.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: an administrator, the creator of the call list, or the user responsible for the call list activity. Read permission for contacts or companies is also required, depending on the type of call list participants

The method `crm.calllist.get` returns the call list parameters by its identifier. The response contains the creation date, the author, the CRM form, and the participant type. The method does not return the participants themselves.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ID***
[`integer`](../../data-types.md) | Identifier of the call list. You can retrieve it using the [crm.calllist.add](./crm-calllist-add.md) and [crm.calllist.list](./crm-calllist-list.md) methods. This is not the identifier of the call list activity in the timeline ||
|#

## Code Examples

{% include [Footnote about examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -d '{"ID":123}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.calllist.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -d '{"ID":123,"auth":"**put_access_token_here**"}' \
         https://**put_your_bitrix24_address**/rest/crm.calllist.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CallListGetResult = {
      ID: string
      DATE_CREATE: ISODate | null
      CREATED_BY_ID: string
      WEBFORM_ID: string
      ENTITY_TYPE_ID: string
      ENTITY_TYPE: string
    }

    try {
      const response = await $b24.actions.v2.call.make<CallListGetResult>({
        method: 'crm.calllist.get',
        params: {
          ID: 123,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.ID, result.ENTITY_TYPE, result.DATE_CREATE)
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
      async function getCallList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.calllist.get',
            params: {
              ID: 123,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.ID, result.ENTITY_TYPE, result.DATE_CREATE)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getCallList)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.calllist.get(
            bitrix_id=123,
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
                'crm.calllist.get',
                [
                    'ID' => 123,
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
        "crm.calllist.get",
        { ID: 123 },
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
        'crm.calllist.get',
        [ 'ID' => 123 ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.calllist.get", b24.Params{
    	"ID": 123,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.calllist.get: %w", err)
    }

    var item struct {
    	ID           b24.ID `json:"ID"`
    	DateCreate   string `json:"DATE_CREATE"`
    	CreatedByID  b24.ID `json:"CREATED_BY_ID"`
    	WebformID    b24.ID `json:"WEBFORM_ID"`
    	EntityTypeID b24.ID `json:"ENTITY_TYPE_ID"`
    	EntityType   string `json:"ENTITY_TYPE"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.DateCreate)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ID": 123});
    let result: Value = client.call_json("crm.calllist.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "ID": "123",
        "DATE_CREATE": "2025-07-14 08:47:19",
        "CREATED_BY_ID": "29",
        "WEBFORM_ID": "1",
        "ENTITY_TYPE_ID": "3",
        "ENTITY_TYPE": "CONTACT"
    },
    "time": {
        "start": 1752472572.278248,
        "finish": 1752472572.332555,
        "duration": 0.054306983947753906,
        "processing": 0.004546165466308594,
        "date_start": "2025-07-14T08:56:12+02:00",
        "date_finish": "2025-07-14T08:56:12+02:00",
        "operating_reset_at": 1752473172,
        "operating": 0
    }
}
```

### Returned Data

Numeric values are returned as strings, for example `"ID": "123"`.

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Call list parameters [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Identifier of the call list ||
|| **DATE_CREATE**
[`string`](../../data-types.md) | Date and time of call list creation in the format `YYYY-MM-DD HH:MM:SS` ||
|| **CREATED_BY_ID**
[`string`](../../data-types.md) | Identifier of the user who created the call list ||
|| **WEBFORM_ID**
[`string`](../../data-types.md) | Identifier of the attached CRM form. If no form is attached — `null` ||
|| **ENTITY_TYPE_ID**
[`string`](../../data-types.md) | Identifier of the participant type: `3` — contacts, `4` — companies ||
|| **ENTITY_TYPE**
[`string`](../../data-types.md) | Participant type: `CONTACT` or `COMPANY` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "LIST_ID_ERROR",
    "error_description": "Incorrect list id"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_ARGUMENT` | `ID is not found` | The required parameter `ID` was not passed ||
|| `400` | `LIST_ID_ERROR` | `Incorrect list id` | A call list with this identifier does not exist, or the user does not have the read permission ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-calllist-add.md)
- [{#T}](./crm-calllist-items-get.md)
- [{#T}](./crm-calllist-list.md)
- [{#T}](./crm-calllist-statuslist.md)
- [{#T}](./crm-calllist-update.md)
- [{#T}](./index.md)