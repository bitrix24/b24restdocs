# Get information about the activity by ID crm.activity.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can execute the method: any user with permission to read the activity

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.activity.get](../../../rest-v3/activities/crm-activity-get-rest-v3.md). The REST 3.0 method does not return some activity fields: the settings `settings`, the provider data `providerParams`, `location`, `status`, `priority`, and others. If you need them, use this method.

{% endnote %}

The method `crm.activity.get` returns information about the activity by its ID.

For a configurable activity, use the [crm.activity.configurable.get](../configurable/crm-activity-configurable-get.md) method.

## Method parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../../data-types.md) | The ID of the activity in the timeline — a positive integer, for example `999` ||
|#

## Code examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
     curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{ "id":999 }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.activity.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":999,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.activity.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ActivityGetResult = {
      ID: string
      OWNER_ID: string
      OWNER_TYPE_ID: string
      TYPE_ID: string
      PROVIDER_ID: string
      PROVIDER_TYPE_ID: string
      PROVIDER_GROUP_ID: string | null
      ASSOCIATED_ENTITY_ID: string
      SUBJECT: string
      CREATED: ISODate
      LAST_UPDATED: ISODate
      START_TIME: ISODate
      END_TIME: ISODate
      DEADLINE: ISODate
      COMPLETED: string
      STATUS: string
      RESPONSIBLE_ID: string
      PRIORITY: string
      NOTIFY_TYPE: string
      NOTIFY_VALUE: string
      DESCRIPTION: string
      DESCRIPTION_TYPE: string
      DIRECTION: string
      LOCATION: string | null
      SETTINGS: Record<string, unknown> | unknown[]
      ORIGINATOR_ID: string | null
      ORIGIN_ID: string | null
      AUTHOR_ID: string
      EDITOR_ID: string
      PROVIDER_PARAMS: Record<string, unknown> | unknown[]
      PROVIDER_DATA: string | null
      RESULT_MARK: string
      RESULT_VALUE: unknown | null
      RESULT_SUM: unknown | null
      RESULT_CURRENCY_ID: string | null
      RESULT_STATUS: string
      RESULT_STREAM: string
      RESULT_SOURCE_ID: string | null
      AUTOCOMPLETE_RULE: string
    }

    try {
      const response = await $b24.actions.v2.call.make<ActivityGetResult>({
        method: 'crm.activity.get',
        params: {
          id: 999,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Activity:', result.ID, result.SUBJECT, result.STATUS)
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
      async function getActivity() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.activity.get',
            params: {
              id: 999,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Activity:', result.ID, result.SUBJECT, result.STATUS)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getActivity)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.activity.get(
            bitrix_id=999,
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
                'crm.activity.get',
                [
                    'id' => 999,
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

    ```javascript
    BX24.callMethod(
        'crm.activity.get',
        {
            id: 999,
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
        'crm.activity.get',
        [
            'id' => 999
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.activity.get", b24.Params{
    	"id": 999,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.activity.get: %w", err)
    }

    var item struct {
    	ID             b24.ID `json:"ID"`
    	OwnerID        b24.ID `json:"OWNER_ID"`
    	OwnerTypeID    b24.ID `json:"OWNER_TYPE_ID"`
    	TypeID         b24.ID `json:"TYPE_ID"`
    	ProviderID     string `json:"PROVIDER_ID"`
    	ProviderTypeID string `json:"PROVIDER_TYPE_ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.OwnerID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 999});
    let result: Value = client.call_json("crm.activity.get", &params).await?;
    ```

{% endlist %}

## Response handling

HTTP status: **200**

```json
{
    "result": {
        "ID": "999",
        "OWNER_ID": "15",
        "OWNER_TYPE_ID": "3",
        "TYPE_ID": "2",
        "PROVIDER_ID": "VOXIMPLANT_CALL",
        "PROVIDER_TYPE_ID": "CALL",
        "PROVIDER_GROUP_ID": null,
        "ASSOCIATED_ENTITY_ID": "0",
        "SUBJECT": "Outgoing call Andrew Johnson",
        "CREATED": "2020-09-27T13:26:55+02:00",
        "LAST_UPDATED": "2021-03-21T20:28:24+02:00",
        "START_TIME": "2020-09-27T13:25:00+02:00",
        "END_TIME": "2020-09-27T19:25:00+02:00",
        "DEADLINE": "2020-09-27T13:25:00+02:00",
        "COMPLETED": "Y",
        "STATUS": "2",
        "RESPONSIBLE_ID": "505",
        "PRIORITY": "2",
        "NOTIFY_TYPE": "1",
        "NOTIFY_VALUE": "15",
        "DESCRIPTION": "",
        "DESCRIPTION_TYPE": "1",
        "DIRECTION": "2",
        "LOCATION": "",
        "SETTINGS": [],
        "ORIGINATOR_ID": null,
        "ORIGIN_ID": null,
        "AUTHOR_ID": "505",
        "EDITOR_ID": "505",
        "PROVIDER_PARAMS": [],
        "PROVIDER_DATA": null,
        "RESULT_MARK": "0",
        "RESULT_VALUE": null,
        "RESULT_SUM": null,
        "RESULT_CURRENCY_ID": null,
        "RESULT_STATUS": "0",
        "RESULT_STREAM": "0",
        "RESULT_SOURCE_ID": null,
        "AUTOCOMPLETE_RULE": "0"
    },
    "time": {
        "start": 1712132792.910734,
        "finish": 1712132793.530359,
        "duration": 0.6196250915527344,
        "processing": 0.032338857650756836,
        "date_start": "2024-04-03T10:26:32+02:00",
        "date_finish": "2024-04-03T10:26:33+02:00",
        "operating_reset_at": 1705765533,
        "operating": 3.3076241016387939
    }
}
```

### Returned data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../../data-types.md) | An object containing the activity data. For field descriptions, see the [fields of the object](./crm-activity-fields.md#all-fields) reference. If files are attached to the activity, the method returns them in the `FILES` field for Bitrix24 Drive storage or in the `WEBDAV_ELEMENTS` field for WebDAV storage. The `STORAGE_ELEMENT_IDS` field is removed from the response ||
|| **time**
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

## Error handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "ID is not defined or invalid."
}
```

{% include notitle [error handling](../../../../../_includes/error-info.md) %}

### Possible error codes

#|
|| **Status** | **Code** | **Description** | **Meaning** ||
|| `400` | Empty value | `ID is not defined or invalid.` | The activity ID is missing or invalid ||
|| `400` | Empty value | `Use crm.activity.configurable.get for this activity provider` | The activity was created by a configurable activity provider. Use [crm.activity.configurable.get](../configurable/crm-activity-configurable-get.md) ||
|| `400` | Empty value | Empty value | The activity with the specified `id` was not found, or the user does not have permission to read it. The method returns empty `error` and `error_description` values ||
|#

{% include [system errors](../../../../../_includes/system-errors.md) %}

## Continue exploring

- [{#T}](./crm-activity-add.md)
- [{#T}](./crm-activity-update.md)
- [{#T}](./crm-activity-list.md)
- [{#T}](./crm-activity-delete.md)
- [{#T}](./crm-activity-communication-fields.md)
- [{#T}](./crm-activity-fields.md)
