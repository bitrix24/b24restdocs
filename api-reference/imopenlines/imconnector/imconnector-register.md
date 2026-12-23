# Register the Connector imconnector.register

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imopenlines`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `imconnector.register` registers a custom connector for Open Channels.

If the method is called again with the same `ID`, the method updates the current connector. You cannot register a connector of another application or a built-in Bitrix24 connector, such as `telegrambot` or `livechat`: the method returns the `CONNECTOR_ANOTHER_APPLICATION` error.

{% note info "" %}

The method works only in the context of an [application](../../../settings/app-installation/index.md).

{% endnote %} 

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ID***
[`string`](../../data-types.md) | Unique identifier for the connector. The method converts the value to lowercase. It is recommended to add a unique prefix at the beginning of the identifier to avoid conflicts with existing and future identifiers of other connectors. Use digits, lowercase letters, and the underscore `_` to form the identifier. The `.` character is prohibited.

Use this value in all methods where the connector identifier is required — usually in the `CONNECTOR` parameter ||
|| **NAME***
[`string`](../../data-types.md) | Name of the connector in the interface ||
|| **ICON***
[`object`](../../data-types.md) | Parameters for the main icon. 

The structure of the object is described in detail [below](#icon) ||
|| **PLACEMENT_HANDLER***
[`string`](../../data-types.md) | URL of the embedding handler for the connector settings. At this address, Bitrix24 opens the settings interface in a slider for the user. Read more about embedding interfaces in the article [Widget Embedding Mechanism](../../widgets/index.md) ||
|| **ICON_DISABLED**
[`object`](../../data-types.md) | Parameters for the inactive state icon. 

The structure of the object is described in detail [below](#icon-disabled) ||
|| **DEL_EXTERNAL_MESSAGES**
[`boolean`](../../data-types.md) | Allows deleting incoming messages. Default value is `true` ||
|| **EDIT_INTERNAL_MESSAGES**
[`boolean`](../../data-types.md) | Allows editing operator messages. Default value is `true` ||
|| **DEL_INTERNAL_MESSAGES**
[`boolean`](../../data-types.md) | Allows deleting operator messages. Default value is `true` ||
|| **NEWSLETTER**
[`boolean`](../../data-types.md) | Allows using the channel in CRM newsletters. Default value is `true` ||
|| **NEED_SYSTEM_MESSAGES**
[`boolean`](../../data-types.md) | Allows sending system messages to the channel. Default value is `true` ||
|| **NEED_SIGNATURE**
[`boolean`](../../data-types.md) | Adds the operator's signature to messages. Default value is `true` ||
|| **CHAT_GROUP**
[`boolean`](../../data-types.md) | Connector chat processing mode indicator: `true` — grouping by `chat.id` (group chat), `false` — by `user.id` (one-on-one chat). Default value is `false`.

In group mode, the incoming message CRM tracker is not launched. Because of this, standard CRM auto-linking and auto-creation of CRM items may not be performed for some dialogues. If a one-on-one chat with CRM auto-linking is required for the connector, pass `false` ||
|#

### Parameter ICON {#icon}

#|
|| **Name**
`type` | **Description** ||
|| **DATA_IMAGE***
[`string`](../../data-types.md) | Icon in Data URI format: a string of the form `data:image/<type>,<data>`, where the type is `png`, `jpeg`, `gif`, `svg+xml`, or `webp`. The string size is up to 512 KB ||
|| **COLOR**
[`string`](../../data-types.md) | Background color of the icon: a hexadecimal code, a color name in English, `rgb()`, or `rgba()`. Example: `#69acc0` ||
|| **SIZE**
[`string`](../../data-types.md) | Background size: `cover`, `contain`, `auto`, or a length, for example `90%` or `24px`. For `auto` or length values, you can pass two values separated by a space ||
|| **POSITION**
[`string`](../../data-types.md) | Background position: `left`, `right`, `center`, `top`, `bottom`, or a length, as one value or two values separated by a space. Example: `center` ||
|#

Pass the image data in `DATA_IMAGE` in one of the following ways:
- in base64: add `;base64` before the comma
- URL-encoded, for example the SVG content. Latin letters, digits, and the characters `% ! $ & * , - . / : = ? @ _ ~` are allowed without encoding. Encode all other characters: a space as `%20`, parentheses as `%28` and `%29`

The values of `COLOR`, `SIZE`, and `POSITION` are up to 64 characters long. If a field value does not match the format, the method returns the `ICON_INVALID` error and names the field in the error description.

### Parameter ICON_DISABLED {#icon-disabled}

The value format is the same as in [ICON](#icon).

#|
|| **Name**
`type` | **Description** ||
|| **DATA_IMAGE**
[`string`](../../data-types.md) | Icon for the inactive state in Data URI format ||
|| **COLOR**
[`string`](../../data-types.md) | Background color of the inactive icon ||
|| **SIZE**
[`string`](../../data-types.md) | Background size of the inactive icon ||
|| **POSITION**
[`string`](../../data-types.md) | Background position of the inactive icon ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "ID": "myconnector",
        "NAME": "Mein Connector",
        "ICON": {
          "DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
          "COLOR": "#69acc0",
          "SIZE": "90%",
          "POSITION": "center"
        },
        "PLACEMENT_HANDLER": "https://example.com/connector/settings",
        "ICON_DISABLED": {
          "DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
          "COLOR": "#99adb3"
        },
        "DEL_EXTERNAL_MESSAGES": true,
        "EDIT_INTERNAL_MESSAGES": true,
        "DEL_INTERNAL_MESSAGES": true,
        "NEWSLETTER": true,
        "NEED_SYSTEM_MESSAGES": true,
        "NEED_SIGNATURE": true,
        "CHAT_GROUP": false,
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/imconnector.register
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<{ result: boolean; error?: string; error_description?: string }>({
        method: 'imconnector.register',
        params: {
          ID: 'myconnector',
          NAME: 'My Connector',
          ICON: {
            DATA_IMAGE: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
            COLOR: '#69acc0',
            SIZE: '90%',
            POSITION: 'center',
          },
          PLACEMENT_HANDLER: 'https://example.com/connector/settings',
          ICON_DISABLED: {
            DATA_IMAGE: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
            COLOR: '#99adb3',
          },
          DEL_EXTERNAL_MESSAGES: true,
          EDIT_INTERNAL_MESSAGES: true,
          DEL_INTERNAL_MESSAGES: true,
          NEWSLETTER: true,
          NEED_SYSTEM_MESSAGES: true,
          NEED_SIGNATURE: true,
          CHAT_GROUP: false,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Connector registered:', result.result)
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
      async function registerConnector() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imconnector.register',
            params: {
              ID: 'myconnector',
              NAME: 'My Connector',
              ICON: {
                DATA_IMAGE: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
                COLOR: '#69acc0',
                SIZE: '90%',
                POSITION: 'center',
              },
              PLACEMENT_HANDLER: 'https://example.com/connector/settings',
              ICON_DISABLED: {
                DATA_IMAGE: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
                COLOR: '#99adb3',
              },
              DEL_EXTERNAL_MESSAGES: true,
              EDIT_INTERNAL_MESSAGES: true,
              DEL_INTERNAL_MESSAGES: true,
              NEWSLETTER: true,
              NEED_SYSTEM_MESSAGES: true,
              NEED_SIGNATURE: true,
              CHAT_GROUP: false,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Connector registered:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', registerConnector)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imconnector.register(
            bitrix_id="myconnector",
            name="My Connector",
            icon={
                "DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
                "COLOR": "#69acc0",
                "SIZE": "90%",
                "POSITION": "center",
            },
            placement_handler="https://example.com/connector/settings",
            icon_disabled={
                "DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
                "COLOR": "#99adb3",
            },
            del_external_messages=True,
            edit_internal_messages=True,
            del_internal_messages=True,
            newsletter=True,
            need_system_messages=True,
            need_signature=True,
            chat_group=False,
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
    $result = $b24Service->core->call(
        'imconnector.register',
        [
            'ID' => 'myconnector',
            'NAME' => 'Mein Connector',
            'ICON' => [
                'DATA_IMAGE' => 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
                'COLOR' => '#69acc0',
                'SIZE' => '90%',
                'POSITION' => 'center',
            ],
            'PLACEMENT_HANDLER' => 'https://example.com/connector/settings',
            'ICON_DISABLED' => [
                'DATA_IMAGE' => 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
                'COLOR' => '#99adb3',
            ],
            'DEL_EXTERNAL_MESSAGES' => true,
            'EDIT_INTERNAL_MESSAGES' => true,
            'DEL_INTERNAL_MESSAGES' => true,
            'NEWSLETTER' => true,
            'NEED_SYSTEM_MESSAGES' => true,
            'NEED_SIGNATURE' => true,
            'CHAT_GROUP' => false,
        ]
    );
    ```

- BX24.js

    ```js
    BX24.callMethod(
      'imconnector.register',
      {
        ID: 'myconnector',
        NAME: 'Mein Connector',
        ICON: {
          DATA_IMAGE: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
          COLOR: '#69acc0',
          SIZE: '90%',
          POSITION: 'center',
        },
        PLACEMENT_HANDLER: 'https://example.com/connector/settings',
        ICON_DISABLED: {
          DATA_IMAGE: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
          COLOR: '#99adb3',
        },
        DEL_EXTERNAL_MESSAGES: true,
        EDIT_INTERNAL_MESSAGES: true,
        DEL_INTERNAL_MESSAGES: true,
        NEWSLETTER: true,
        NEED_SYSTEM_MESSAGES: true,
        NEED_SIGNATURE: true,
        CHAT_GROUP: false,
      },
      function(result) {
        console.log(result.data());
      }
    );
    ```

- PHP CRest

    ```php
    $result = CRest::call(
        'imconnector.register',
        [
            'ID' => 'myconnector',
            'NAME' => 'Mein Connector',
            'ICON' => [
                'DATA_IMAGE' => 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
                'COLOR' => '#69acc0',
                'SIZE' => '90%',
                'POSITION' => 'center',
            ],
            'PLACEMENT_HANDLER' => 'https://example.com/connector/settings',
            'ICON_DISABLED' => [
                'DATA_IMAGE' => 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E',
                'COLOR' => '#99adb3',
            ],
            'DEL_EXTERNAL_MESSAGES' => true,
            'EDIT_INTERNAL_MESSAGES' => true,
            'DEL_INTERNAL_MESSAGES' => true,
            'NEWSLETTER' => true,
            'NEED_SYSTEM_MESSAGES' => true,
            'NEED_SIGNATURE' => true,
            'CHAT_GROUP' => false,
        ]
    );
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imconnector.register", b24.Params{
    	"ID":   "myconnector",
    	"NAME": "Mein Connector",
    	"ICON": b24.Params{
    		"DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
    		"COLOR":      "#69acc0",
    		"SIZE":       "90%",
    		"POSITION":   "center",
    	},
    	"PLACEMENT_HANDLER": "https://example.com/connector/settings",
    	"ICON_DISABLED": b24.Params{
    		"DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
    		"COLOR":      "#99adb3",
    	},
    	"DEL_EXTERNAL_MESSAGES":  true,
    	"EDIT_INTERNAL_MESSAGES": true,
    	"DEL_INTERNAL_MESSAGES":  true,
    	"NEWSLETTER":             true,
    	"NEED_SYSTEM_MESSAGES":   true,
    	"NEED_SIGNATURE":         true,
    	"CHAT_GROUP":             false,
    })
    if err != nil {
    	return fmt.Errorf("imconnector.register: %w", err)
    }

    var item struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Result)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "ID": "myconnector",
        "NAME": "Mein Connector",
        "ICON": {
            "DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
            "COLOR": "#69acc0",
            "SIZE": "90%",
            "POSITION": "center"
        },
        "PLACEMENT_HANDLER": "https://example.com/connector/settings",
        "ICON_DISABLED": {
            "DATA_IMAGE": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22/%3E",
            "COLOR": "#99adb3"
        },
        "DEL_EXTERNAL_MESSAGES": true,
        "EDIT_INTERNAL_MESSAGES": true,
        "DEL_INTERNAL_MESSAGES": true,
        "NEWSLETTER": true,
        "NEED_SYSTEM_MESSAGES": true,
        "NEED_SIGNATURE": true,
        "CHAT_GROUP": false
    });
    let result: Value = client.call_json("imconnector.register", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1738065600.11,
        "finish": 1738065600.38,
        "duration": 0.27,
        "processing": 0.10,
        "date_start": "2025-01-28T12:00:00+00:00",
        "date_finish": "2025-01-28T12:00:00+00:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Connector registration result [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | `true` if the connector was successfully registered. If registration fails, returns `false`, and the object includes the `error` and `error_description` fields ||
|| **error**
[`string`](../../data-types.md) | Error code. Returned when `result = false` ||
|| **error_description**
[`string`](../../data-types.md) | Error description. Returned when `result = false` ||
|#

## Error Handling

The method can return two error formats:

1. HTTP Status: **200** with `result = false`

  ```json
  {
      "result": {
          "result": false,
          "error": "CONNECTOR_ID_REQUIRED",
          "error_description": "Connector-ID nicht angegeben"
      }
  }
  ```

2. HTTP Status: **403** for a system authorization error

  ```json
  {
      "error": "WRONG_AUTH_TYPE",
      "error_description": "Current authorization type is denied for this method Application context required"
  }
  ```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `200` | `APPLICATION_REGISTRATION_ERROR_POINT` | Application registration error. Using a dot in the connector identifier is not allowed | The `ID` contains the `.` character ||
|| `200` | `CONNECTOR_ID_REQUIRED` | Connector ID is not specified | Empty or non-string `ID` ||
|| `200` | `NAME_REQUIRED` | Connector name is not specified | Empty or non-string `NAME` ||
|| `200` | `CONNECTOR_ANOTHER_APPLICATION` | A connector with this ID is registered by another application | `ID` is taken by a connector of another application or by a built-in connector: `telegrambot`, `livechat`, `viber`, `whatsappbytwilio`, and others ||
|| `200` | `ICON_REQUIRED` | Connector icon is not specified | `ICON.DATA_IMAGE` is not provided or not a string ||
|| `200` | `ICON_INVALID` | The field "ICON.COLOR" has an incorrect value… | The value of the `DATA_IMAGE`, `COLOR`, `SIZE`, or `POSITION` field in `ICON` or `ICON_DISABLED` does not match the format. The description names the field and lists the format requirements ||
|| `200` | `NO_APPLICATION_ID` | Failed to get application ID | No application found in the request context ||
|| `200` | `NO_PLACEMENT_HANDLER` | Failed to get embedding handler URL | Empty or non-string `PLACEMENT_HANDLER` ||
|| `200` | `APPLICATION_REGISTRATION_ERROR` | Application registration error | Failed to complete registration: connector data and embedding parameters were not saved ||
|| `200` | `GENERAL_CONNECTOR_REGISTRATION_ERROR` | General connector registration error | Other validation errors in input data ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | The method was called outside the OAuth application context ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./imconnector-activate.md)
- [{#T}](./imconnector-status.md)
- [{#T}](./imconnector-connector-data-set.md)
- [{#T}](./imconnector-list.md)
- [{#T}](./imconnector-unregister.md)
- [{#T}](./imconnector-send-messages.md)
- [{#T}](./imconnector-update-messages.md)
- [{#T}](./imconnector-delete-messages.md)
- [{#T}](./imconnector-send-status-delivery.md)
- [{#T}](./imconnector-chat-name-set.md)
- [{#T}](../../../tutorials/openlines/example-connector.md)
