# Register an SMS Provider or Message Provider messageservice.sender.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`messageservice`](../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `messageservice.sender.add` registers a new message provider.

This method works only in the context of an [application](../../settings/app-installation/index.md).

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **CODE***
[`string`](../data-types.md) | Provider code.

Allowed characters: `a-z`, `A-Z`, `0-9`, `.`, `-`, `_` ||
|| **TYPE***
[`string`](../data-types.md) | Provider type.

Supported value: `SMS` ||
|| **HANDLER***
[`string`](../data-types.md) | Application handler URL that is called when sending a message. The address must start with `http://` or `https://`, and the domain must contain a dot.

The data that comes to the handler is described [below](#handler) ||
|| **NAME***
[`string` \| `object`](../data-types.md) | Provider name.

Can be a string or an associative array of localized strings like:

```js
'NAME': {
    'de': 'Anbietername',
    'en': 'provider name',
    ...
},
```
 ||
|| **DESCRIPTION**
[`string` \| `object`](../data-types.md) | Provider description.

Can be a string or an associative array of localized strings like:

```js
'DESCRIPTION': {
    'de': 'Anbieterbeschreibung',
    'en': 'provider description',
    ...
},
```
||
|#

A provider belongs to the application that registered it. When the application is deleted or updated to a new version, Bitrix24 deletes all its providers. After an update, register the providers again, for example, in the [ONAPPUPDATE](../common/events/on-app-update.md) event handler.

## What Comes to the Handler {#handler}

Bitrix24 sends the data in a POST request to the address from `HANDLER`. In PHP, the values are available in `$_POST`. Bitrix24 does not read the handler's response: the message immediately receives the `sent` status, and you pass further statuses using the [messageservice.message.status.update](./messageservice-message-status-update.md) method.

#|
|| **Name**
`type` | **Description** ||
|| **module_id**
[`string`](../data-types.md) | Module from which the message was sent.

Possible values:
- `crm` — message sent from the CRM card
- `bizproc` — message sent from Workflows or a CRM automation rule ||
|| **bindings**
[`array`](../data-types.md) | Array of message bindings to CRM entities.

Parameter comes if `module_id` equals `crm` ||
|| **workflow_id**
[`string`](../data-types.md) | Workflow identifier.

Parameter comes if `module_id` equals `bizproc` ||
|| **document_id**
[`array`](../data-types.md) | Identifier of the workflow document.

Parameter comes if `module_id` equals `bizproc` ||
|| **document_type**
[`array`](../data-types.md) | Type of the workflow document.

Parameter comes if `module_id` equals `bizproc` ||
|| **properties**
[`object`](../data-types.md) | Object with [message parameters](#properties) ||
|| **type**
[`string`](../data-types.md) | Provider type.

Possible value: `SMS` ||
|| **code**
[`string`](../data-types.md) | Provider code ||
|| **message_id**
[`string`](../data-types.md) | Unique message identifier.

Use it in the [messageservice.message.status.update](./messageservice-message-status-update.md) method to update the message status ||
|| **message_to**
[`string`](../data-types.md) | Recipient's message number ||
|| **message_body**
[`string`](../data-types.md) | Message text ||
|| **ts**
[`integer`](../data-types.md) | Time of the request in Unix Timestamp format ||
|| **auth**
[`object`](../data-types.md) | Application authorization data.

The parameter is passed if the message has an author, a Bitrix24 employee ||
|#

### Properties Object {#properties}

#|
|| **Name**
`type` | **Description** ||
|| **phone_number**
[`string`](../data-types.md) | Recipient's message number ||
|| **message_text**
[`string`](../data-types.md) | Message text ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CODE":"provider1","TYPE":"SMS","HANDLER":"https://provider.example/api/handler","NAME":"Provider 1","DESCRIPTION":"Main SMS provider","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/messageservice.sender.add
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
        method: 'messageservice.sender.add',
        params: {
          CODE: 'provider1',
          TYPE: 'SMS',
          HANDLER: 'https://provider.example/api/handler',
          NAME: 'Provider 1',
          DESCRIPTION: 'Main SMS provider',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Sender registered:', result)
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
      async function addSender() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'messageservice.sender.add',
            params: {
              CODE: 'provider1',
              TYPE: 'SMS',
              HANDLER: 'https://provider.example/api/handler',
              NAME: 'Provider 1',
              DESCRIPTION: 'Main SMS provider',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Sender registered:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addSender)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.messageservice.sender.add(
            code="provider1",
            type="SMS",
            handler="https://provider.example/api/handler",
            name="Provider 1",
            description="Main SMS provider",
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
                'messageservice.sender.add',
                [
                    'CODE' => 'provider1',
                    'TYPE' => 'SMS',
                    'HANDLER' => 'https://provider.example/api/handler',
                    'NAME' => 'Provider 1',
                    'DESCRIPTION' => 'Main SMS provider',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding sender: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'messageservice.sender.add',
        {
            CODE: 'provider1',
            TYPE: 'SMS',
            HANDLER: 'https://provider.example/api/handler',
            NAME: 'Provider 1',
            DESCRIPTION: 'Main SMS provider'
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error(), result.error_description());
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'messageservice.sender.add',
        [
            'CODE' => 'provider1',
            'TYPE' => 'SMS',
            'HANDLER' => 'https://provider.example/api/handler',
            'NAME' => 'Provider 1',
            'DESCRIPTION' => 'Main SMS provider',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "messageservice.sender.add", b24.Params{
    	"CODE":        "provider1",
    	"TYPE":        "SMS",
    	"HANDLER":     "https://provider.example/api/handler",
    	"NAME":        "Provider 1",
    	"DESCRIPTION": "Main SMS provider",
    })
    if err != nil {
    	return fmt.Errorf("messageservice.sender.add: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "CODE": "provider1",
        "TYPE": "SMS",
        "HANDLER": "https://provider.example/api/handler",
        "NAME": "Provider 1",
        "DESCRIPTION": "Main SMS provider"
    });
    let result: Value = client.call_json("messageservice.sender.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1742895600,
        "finish": 1742895600.845505,
        "duration": 0.845505952835083,
        "processing": 0,
        "date_start": "2025-03-25T10:00:00+02:00",
        "date_finish": "2025-03-25T10:00:00+02:00",
        "operating_reset_at": 1742896200,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../data-types.md) | `true` if the provider was successfully registered ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**, **403**

```json
{
    "error": "ERROR_SENDER_VALIDATION_FAILURE",
    "error_description": "Empty sender code!"
}
```

{% include notitle [Error Handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_SENDER_VALIDATION_FAILURE` | `Empty data!` | Empty parameter set ||
|| `400` | `ERROR_SENDER_VALIDATION_FAILURE` | `Empty sender code!` | Required parameter `CODE` not provided ||
|| `400` | `ERROR_SENDER_VALIDATION_FAILURE` | `Wrong sender code!` | `CODE` contains invalid characters ||
|| `400` | `ERROR_SENDER_VALIDATION_FAILURE` | `Empty sender NAME!` | Required parameter `NAME` not provided ||
|| `400` | `ERROR_SENDER_VALIDATION_FAILURE` | `Empty sender message TYPE!` | Required parameter `TYPE` not provided ||
|| `400` | `ERROR_SENDER_VALIDATION_FAILURE` | `Unknown sender message TYPE!` | Unsupported `TYPE` provided (only `SMS` is allowed) ||
|| `400` | `ERROR_WRONG_HANDLER_URL` | `Wrong handler URL` | `HANDLER` is not an address or the domain has no dot, for example, `http://localhost/handler` ||
|| `400` | `ERROR_UNSUPPORTED_PROTOCOL` | `Unsupported handler protocol` | The `HANDLER` address does not start with `http://` or `https://` ||
|| `400` | `ERROR_SENDER_ALREADY_INSTALLED` | `Sender already installed!` | A provider with this `CODE` is already registered for the current application ||
|| `400` | `ERROR_SENDER_ADD_FAILURE` | `Sender save error!` | Error saving the provider ||
|| `403` | `ACCESS_DENIED` | `Access denied!` | Method was invoked by a non-administrator ||
|| `403` | `ACCESS_DENIED` | `Access denied! Application context required` | Method called outside of application context ||
|#

{% include [System Errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./messageservice-sender-add.md)
- [{#T}](./messageservice-sender-update.md)
- [{#T}](./messageservice-sender-list.md)
- [{#T}](./messageservice-sender-delete.md)
- [{#T}](./messageservice-message-status-update.md)
