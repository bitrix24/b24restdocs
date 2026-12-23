# Get Custom Field by ID task.item.userfield.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `task.item.userfield.get` retrieves the description of a custom task field by its ID.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **ID*** 
[`integer`](../../data-types.md) | Identifier of the custom field.

The identifier of the task's custom field can be obtained when [creating the field](./task-item-user-field-add.md) or by using the [method to get the list of fields](./task-item-user-field-get-list.md) ||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "ID": 1325
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/task.item.userfield.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "ID": 1325,
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/task.item.userfield.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UserFieldResult = {
      ID: string
      ENTITY_ID: string
      FIELD_NAME: string
      USER_TYPE_ID: string
      XML_ID: string
      SORT: string
      MULTIPLE: string
      MANDATORY: string
      SHOW_FILTER: string
      SHOW_IN_LIST: string
      EDIT_IN_LIST: string
      IS_SEARCHABLE: string
      EDIT_FORM_LABEL: Record<string, string>
      LIST_COLUMN_LABEL: Record<string, string>
      LIST_FILTER_LABEL: Record<string, string>
      ERROR_MESSAGE: Record<string, string>
      HELP_MESSAGE: Record<string, string>
      SETTINGS: {
        SIZE: number
        ROWS: number
        REGEXP: string
        MIN_LENGTH: number
        MAX_LENGTH: number
        DEFAULT_VALUE: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<UserFieldResult>({
        method: 'task.item.userfield.get',
        params: {
          ID: 1325,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.ID, result.FIELD_NAME, result.USER_TYPE_ID)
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
      async function getUserField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'task.item.userfield.get',
            params: {
              ID: 1325,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.ID, result.FIELD_NAME, result.USER_TYPE_ID)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getUserField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.task.item.userfield.get(
            bitrix_id=1325,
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
                'task.item.userfield.get',
                [
                    'ID' => 1325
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
        'task.item.userfield.get',
        {
            ID: 1325
        },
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
        'task.item.userfield.get',
        [
            'ID' => 1325
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "task.item.userfield.get", b24.Params{
    	"ID": 1325,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("task.item.userfield.get: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ID": 1325});
    let result: Value = client.call_json("task.item.userfield.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

The example does not show all languages for the field labels.

```json
{
    "result": {
        "ID": "1325",
        "ENTITY_ID": "TASKS_TASK",
        "FIELD_NAME": "UF_TASK_CLIENT_REQUEST",
        "USER_TYPE_ID": "string",
        "XML_ID": "UF_TASK_CLIENT_REQUEST",
        "SORT": "220",
        "MULTIPLE": "N",
        "MANDATORY": "N",
        "SHOW_FILTER": "N",
        "SHOW_IN_LIST": "Y",
        "EDIT_IN_LIST": "Y",
        "IS_SEARCHABLE": "N",
        "SETTINGS": {
            "SIZE": 20,
            "ROWS": 10,
            "REGEXP": "",
            "MIN_LENGTH": 0,
            "MAX_LENGTH": 0,
            "DEFAULT_VALUE": "Clarify the goal and expected result"
        },
        "EDIT_FORM_LABEL": {
            "ar": "",
            "br": "",
            "de": "",
            "en": "Description of client request"
        },
        "LIST_COLUMN_LABEL": {
            "en": "Client request"
        },
        "LIST_FILTER_LABEL": {
            "en": "Client request"
        },
        "ERROR_MESSAGE": {
            "en": "Client request"
        },
        "HELP_MESSAGE": {
            "en": "Client request"
        }
    },
    "total": 0,
    "time": {
        "start": 1772718119,
        "finish": 1772718119.677154,
        "duration": 0.6771540641784668,
        "processing": 0,
        "date_start": "2026-03-05T16:41:59+01:00",
        "date_finish": "2026-03-05T16:41:59+01:00",
        "operating_reset_at": 1772718719,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object of the custom field [(detailed description)](#result) ||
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
[`integer`](../../data-types.md) | Identifier of the custom field. Returned as a string, for example `"1325"` ||
|| **ENTITY_ID**
[`string`](../../data-types.md) | Code of the object to which the field is attached ||
|| **FIELD_NAME**
[`string`](../../data-types.md) | Code of the custom field ||
|| **USER_TYPE_ID**
[`string`](../../data-types.md) | Data type ||
|| **XML_ID**
[`string`](../../data-types.md) | External identifier ||
|| **SORT**
[`integer`](../../data-types.md) | Sorting order. Returned as a string, for example `"220"` ||
|| **MULTIPLE**
[`char`](../../data-types.md) | Indicator of multiple values. Possible values:
- `Y` — multiple
- `N` — single ||
|| **MANDATORY**
[`char`](../../data-types.md) | Indicator of a required field. Possible values:
- `Y` — required
- `N` — not required ||
|| **SHOW_FILTER**
[`char`](../../data-types.md) | Display in the list filter. Possible values:
- `Y` — yes
- `N` — no ||
|| **SHOW_IN_LIST**
[`char`](../../data-types.md) | Display in the list. Possible values:
- `Y` — yes
- `N` — no ||
|| **EDIT_IN_LIST**
[`char`](../../data-types.md) | Users are allowed to edit the value. Possible values:
- `Y` — yes
- `N` — no ||
|| **IS_SEARCHABLE**
[`char`](../../data-types.md) | Value is searchable. Possible values:
- `Y` — yes
- `N` — no ||
|| **EDIT_FORM_LABEL**
[`object`](../../data-types.md) | Labels in the edit form. The key is the Bitrix24 language code, the value is a string ||
|| **LIST_COLUMN_LABEL**
[`object`](../../data-types.md) | Column headers in the list. Same format as `EDIT_FORM_LABEL` ||
|| **LIST_FILTER_LABEL**
[`object`](../../data-types.md) | Labels in the list filter. Same format as `EDIT_FORM_LABEL` ||
|| **ERROR_MESSAGE**
[`object`](../../data-types.md) | Validation error texts. Same format as `EDIT_FORM_LABEL` ||
|| **HELP_MESSAGE**
[`object`](../../data-types.md) | Hints for the field. Same format as `EDIT_FORM_LABEL` ||
|| **SETTINGS**
[`object`](../../data-types.md) | Additional field settings, the composition depends on `USER_TYPE_ID` [(detailed description)](#settings) ||
|#

#### Object SETTINGS {#settings}

The table lists the settings of the `string` type. Settings of the `double`, `datetime`, and `boolean` types are shown in the response example of [task.item.userfield.getlist](./task-item-user-field-get-list.md), and the values you can set are described in [task.item.userfield.add](./task-item-user-field-add.md#settings)

#| 
|| **Name**
`type` | **Description** ||
|| **SIZE**
[`integer`](../../data-types.md) | Width of the input field ||
|| **ROWS**
[`integer`](../../data-types.md) | Number of rows in the input field ||
|| **REGEXP**
[`string`](../../data-types.md) | Regular expression for value validation ||
|| **MIN_LENGTH**
[`integer`](../../data-types.md) | Minimum length of the value ||
|| **MAX_LENGTH**
[`integer`](../../data-types.md) | Maximum length of the value ||
|| **DEFAULT_VALUE**
[`string`](../../data-types.md) | Default value ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ERROR_CORE",
    "error_description": "ID is not defined or invalid.<br>"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_CORE` | No parameters found.<br> | Required parameter `ID` is missing ||
|| `400` | `ERROR_CORE` | ID is not defined or invalid.<br> | Non-numeric value or value `<= 0` provided for parameter `ID` ||
|| `400` | `ERROR_CORE` | The entity with ID '{ID}' is not found.<br> | Custom field with the specified `ID` not found ||
|| `400` | `ERROR_CORE` | Access denied.<br> | The field with the specified `ID` does not belong to tasks ||
|| `400` | `ERROR_CORE` | Action not allowed<br> | The Bitrix24 plan does not include custom fields in tasks ||

|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./task-item-user-field-add.md)
- [{#T}](./task-item-user-field-update.md)
- [{#T}](./task-item-user-field-get-list.md)
- [{#T}](./task-item-user-field-delete.md)
- [{#T}](./task-item-user-field-get-types.md)
- [{#T}](./task-item-user-field-get-fields.md)