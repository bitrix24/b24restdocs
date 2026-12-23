# Add Log Entry crm.timeline.logmessage.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to edit the CRM object to which the entry will be added

This method adds a new log entry to the timeline.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | Field values (detailed description provided [below](#parameter-fields)) for adding a new log entry in the form of a structure:

```js
fields:
{
    entityTypeId: "value",
    entityId: "value",
    title: "value",
    text: "value",
    iconCode: "value",
},
```
 ||
|#

### Parameter fields

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **entityTypeId***
[`integer`](../../../data-types.md) | [Identifier of the entity type](../../data-types.md#object_type) in which the entry will be created ||
|| **entityId***
[`integer`](../../../data-types.md) | Identifier of the entity item in which the entry will be created ||
|| **title***
[`string`](../../../data-types.md) | Title of the record ||
|| **text***
[`string`](../../../data-types.md) | Text of the entry ||
|| **iconCode***
[`string`](../../../data-types.md) | Icon code.

A list of available codes can be obtained using the method [crm.timeline.icon.list](./icons/crm-timeline-icon-list.md) ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"entityTypeId":1,"entityId":1,"title":"Test title","text":"Test text message","iconCode":"info"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.timeline.logmessage.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"entityTypeId":1,"entityId":1,"title":"Test title","text":"Test text message","iconCode":"info"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.timeline.logmessage.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type LogMessageAddResult = {
      logMessage: {
        id: number,
        created: ISODate,
        authorId: number,
        title: string,
        text: string,
        iconCode: string,
      },
    }

    try {
      const response = await $b24.actions.v2.call.make<LogMessageAddResult>({
        method: 'crm.timeline.logmessage.add',
        params: {
          fields: {
            entityTypeId: 1,
            entityId: 1,
            title: 'Test title',
            text: 'Test text message',
            iconCode: 'info',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.logMessage.id, result.logMessage.title)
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
      async function addLogMessage() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.timeline.logmessage.add',
            params: {
              fields: {
                entityTypeId: 1,
                entityId: 1,
                title: 'Test title',
                text: 'Test text message',
                iconCode: 'info',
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
          console.info(result.logMessage.id, result.logMessage.title)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addLogMessage)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.timeline.logmessage.add(
            fields={
                "entityTypeId": 1,
                "entityId": 1,
                "title": "Test title",
                "text": "Test text message",
                "iconCode": "info"
            },
        )
        result = bitrix_response.response.result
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
                'crm.timeline.logmessage.add',
                [
                    'fields' => [
                        'entityTypeId' => 1,
                        'entityId'     => 1,
                        'title'        => 'Test title',
                        'text'         => 'Test text message',
                        'iconCode'     => 'info',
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
        "crm.timeline.logmessage.add",
        {
            fields: {
                entityTypeId: 1,
                entityId: 1,
                title: "Test title",
                text: "Test text message",
                iconCode: "info",
            },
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
        'crm.timeline.logmessage.add',
        [
            'fields' => [
                'entityTypeId' => 1,
                'entityId' => 1,
                'title' => 'Test title',
                'text' => 'Test text message',
                'iconCode' => 'info',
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
    res, err := client.Core().Call(ctx, "crm.timeline.logmessage.add", b24.Params{
    	"fields": b24.Params{
    		"entityTypeId": 1,
    		"entityId":     1,
    		"title":        "Test title",
    		"text":         "Test text message",
    		"iconCode":     "info",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.timeline.logmessage.add: %w", err)
    }

    // The method wraps the response in an object with the "logMessage" key.
    raw, ok := b24.Unwrap(res.Result, "logMessage")
    if !ok {
    	return fmt.Errorf("no logMessage key in the response")
    }

    var item struct {
    	ID       b24.ID `json:"id"`
    	Created  string `json:"created"`
    	AuthorID b24.ID `json:"authorId"`
    	Title    string `json:"title"`
    	Text     string `json:"text"`
    	IconCode string `json:"iconCode"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Created)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "entityTypeId": 1,
            "entityId": 1,
            "title": "Test title",
            "text": "Test text message",
            "iconCode": "info"
        }
    });
    let result: Value = client.call_json("crm.timeline.logmessage.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "logMessage": {
            "id": 1,
            "created": "2024-04-03T10:26:32+02:00",
            "authorId": 1,
            "title": "Test title",
            "text": "Test note",
            "iconCode": "info"
        }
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

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root element of the response.

The `result` field contains the [logMessage](#logMessage) object ||
|| **time**
[`time`](../../../data-types.md) | Information about the request execution time ||
|#

#### logMessage Object {#logMessage}

#|
|| **Name**
`type` | **Description**  ||
|| **id** 
[`integer`](../../../data-types.md)| Identifier of the timeline record ||
|| **created** 
[`datetime`](../../../data-types.md)| Date and time of creation ||
|| **authorId** 
[`integer`](../../../data-types.md)| User who created the entry ||
|| **title**
[`string`](../../../data-types.md)| Title of the record ||
|| **text** 
[`string`](../../../data-types.md)| Content of the entry ||
|| **iconCode** 
[`string`](../../../data-types.md)| Icon code ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Access denied"
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `ACCESS_DENIED` | Access denied ||
|| `OWNER_NOT_FOUND` | The CRM object with the specified `entityTypeId` and `entityId` does not exist ||
|| `100` | Required fields are not provided ||
|| `0` | Other errors (e.g., fatal) ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-timeline-logmessage-get.md)
- [{#T}](./crm-timeline-logmessage-list.md)
- [{#T}](./crm-timeline-logmessage-delete.md)