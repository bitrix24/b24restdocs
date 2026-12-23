# Get Custom Field Parameter Descriptions task.item.userfield.getfields

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `task.item.userfield.getfields` retrieves the description of task custom field parameters: the type of each parameter and flags indicating whether it can be passed to [task.item.userfield.add](./task-item-user-field-add.md) and changed using the [task.item.userfield.update](./task-item-user-field-update.md) method.

## Method Parameters

No parameters.

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/task.item.userfield.getfields
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/task.item.userfield.getfields
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each field descriptor returned in result
    type FieldDescriptor = {
      type: string
      title: string
      isReadOnly?: boolean
      isImmutable?: boolean
      isMultiple?: boolean
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type GetFieldsResult = Record<string, FieldDescriptor>

    try {
      const response = await $b24.actions.v2.call.make<GetFieldsResult>({
        method: 'task.item.userfield.getfields',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Available user field schema keys:', Object.keys(result))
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
      async function getFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'task.item.userfield.getfields',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Available user field schema keys:', Object.keys(result))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getFields)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.task.item.userfield.getfields().response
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
                'task.item.userfield.getfields',
                []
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
        'task.item.userfield.getfields',
        {},
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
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
        'task.item.userfield.getfields',
        []
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "task.item.userfield.getfields", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("task.item.userfield.getfields: %w", err)
    }

    keys, ok := b24.Keys(res.Result)
    if !ok {
    	return fmt.Errorf("expected an object in the response")
    }
    fmt.Println("fields in response:", len(keys))
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let result: Value = client.call_json("task.item.userfield.getfields", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "ID": {
            "type": "int",
            "title": "ID",
            "isReadOnly": true
        },
        "ENTITY_ID": {
            "type": "string",
            "title": "Entity",
            "isImmutable": true
        },
        "FIELD_NAME": {
            "type": "string",
            "title": "Code",
            "isImmutable": true
        },
        "USER_TYPE_ID": {
            "type": "string",
            "title": "Data Type",
            "isImmutable": true
        },
        "XML_ID": {
            "type": "string",
            "title": "External ID (XML ID)"
        },
        "SORT": {
            "type": "int",
            "title": "Sort Order"
        },
        "MULTIPLE": {
            "type": "char",
            "title": "Multiple"
        },
        "MANDATORY": {
            "type": "char",
            "title": "Mandatory"
        },
        "SHOW_FILTER": {
            "type": "char",
            "title": "Show in List Filter"
        },
        "SHOW_IN_LIST": {
            "type": "char",
            "title": "Show in List"
        },
        "EDIT_IN_LIST": {
            "type": "char",
            "title": "Allow User Editing"
        },
        "IS_SEARCHABLE": {
            "type": "char",
            "title": "Field Values are Searchable"
        },
        "EDIT_FORM_LABEL": {
            "type": "string",
            "title": "Edit Form Label"
        },
        "LIST_COLUMN_LABEL": {
            "type": "string",
            "title": "List Column Header"
        },
        "LIST_FILTER_LABEL": {
            "type": "string",
            "title": "List Filter Label"
        },
        "ERROR_MESSAGE": {
            "type": "string",
            "title": "Error Message"
        },
        "HELP_MESSAGE": {
            "type": "string",
            "title": "Help"
        },
        "LIST": {
            "type": "uf_enum_element",
            "title": "List Elements",
            "isMultiple": true
        },
        "SETTINGS": {
            "type": "object",
            "title": "Additional Settings (depends on type)"
        }
    },
    "total": 0,
    "time": {
        "start": 1772710591,
        "finish": 1772710591.142614,
        "duration": 0.14261388778686523,
        "processing": 0,
        "date_start": "2026-03-05T14:36:31+01:00",
        "date_finish": "2026-03-05T14:36:31+01:00",
        "operating_reset_at": 1772711191,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Description of custom field parameters. The key is the parameter code [(detailed description)](#result), the value is the parameter description object [(detailed description)](#field-description) ||
|| **total**
[`integer`](../../data-types.md) | Currently returns `0` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../data-types.md) | Field identifier. Read-only: assigned on creation ||
|| **ENTITY_ID**
[`string`](../../data-types.md) | Code of the object the field is bound to. For tasks, it is always `TASKS_TASK`; the method sets it automatically. Immutable ||
|| **FIELD_NAME**
[`string`](../../data-types.md) | Field code with the `UF_` prefix. Set on creation, immutable ||
|| **USER_TYPE_ID**
[`string`](../../data-types.md) | Field data type. Set on creation, immutable ||
|| **XML_ID**
[`string`](../../data-types.md) | External Identifier ||
|| **SORT**
[`integer`](../../data-types.md) | Sort Order ||
|| **MULTIPLE**
[`char`](../../data-types.md) | Multiple, `Y` or `N`. The method does not mark the parameter as immutable, but [task.item.userfield.update](./task-item-user-field-update.md) does not change it ||
|| **MANDATORY**
[`char`](../../data-types.md) | Mandatory, `Y` or `N` ||
|| **SHOW_FILTER**
[`char`](../../data-types.md) | Show in List Filter ||
|| **SHOW_IN_LIST**
[`char`](../../data-types.md) | Show in List ||
|| **EDIT_IN_LIST**
[`char`](../../data-types.md) | Allow User Editing ||
|| **IS_SEARCHABLE**
[`char`](../../data-types.md) | Field Values are Searchable ||
|| **EDIT_FORM_LABEL**
[`string`](../../data-types.md) | Edit Form Label. The method describes labels as `string`, but in [task.item.userfield.add](./task-item-user-field-add.md) and [task.item.userfield.update](./task-item-user-field-update.md) you can also pass them as an object with language codes. This applies to all labels below ||
|| **LIST_COLUMN_LABEL**
[`string`](../../data-types.md) | List Column Header ||
|| **LIST_FILTER_LABEL**
[`string`](../../data-types.md) | List Filter Label ||
|| **ERROR_MESSAGE**
[`string`](../../data-types.md) | Error Message ||
|| **HELP_MESSAGE**
[`string`](../../data-types.md) | Help Message ||
|| **LIST**
[`uf_enum_element`](../../data-types.md#uf_enum_element) | Value options for the `enumeration` type. Multiple. The task card does not support the `enumeration` type, so this parameter is usually not needed for tasks ||
|| **SETTINGS**
[`object`](../../data-types.md) | Additional Settings. The set depends on the `USER_TYPE_ID` type; see the description in [task.item.userfield.add](./task-item-user-field-add.md#settings) ||
|#

#### Field Description Object {#field-description}

#|
|| **Name**
`type` | **Description** ||
|| **type**
[`string`](../../data-types.md) | Internal Bitrix24 data type, for example `int`, `string`, `char`, `object`, `uf_enum_element` ||
|| **title**
[`string`](../../data-types.md) | Field Name ||
|| **isReadOnly**
[`boolean`](../../data-types.md) | `true` — the parameter is read-only, do not pass it to `add` and `update`. The key is absent if the parameter can be passed ||
|| **isImmutable**
[`boolean`](../../data-types.md) | `true` — the parameter is set only on creation, `update` does not change it. The key is absent if the parameter can be changed ||
|| **isMultiple**
[`boolean`](../../data-types.md) | `true` — the parameter accepts an array of values. The key is absent if it takes a single value ||
|#

## Error Handling

{% include notitle [error handling](../../../_includes/error-info.md) %}

If the Bitrix24 plan does not include custom fields in tasks, the method returns the `ERROR_CORE` error with the text `Action not allowed<br>`.

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./task-item-user-field-add.md)
- [{#T}](./task-item-user-field-update.md)
- [{#T}](./task-item-user-field-get.md)
- [{#T}](./task-item-user-field-get-list.md)
- [{#T}](./task-item-user-field-delete.md)
- [{#T}](./task-item-user-field-get-types.md)