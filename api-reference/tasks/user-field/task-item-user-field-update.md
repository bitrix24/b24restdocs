# Update Custom Field task.item.userfield.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `task.item.userfield.update` updates the parameters of a task's custom field. The method changes only the passed parameters; the others keep their previous values.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **ID*** 
[`integer`](../../data-types.md) | Identifier of the custom field.

The identifier of the task's custom field can be obtained when [creating a field](./task-item-user-field-add.md) or by using the [method to get the list of fields](./task-item-user-field-get-list.md) ||
|| **DATA*** 
[`object`](../../data-types.md) | Set of parameters to be updated for the field [(detailed description)](#data) ||
|#

The method accepts parameters by position, not by name: pass `ID` first and `DATA` second

### DATA Parameter {#data}

#| 
|| **Name**
`type` | **Description** ||
|| **XML_ID** 
[`string`](../../data-types.md) | External identifier ||
|| **EDIT_FORM_LABEL** 
[`object`](../../data-types.md) | Label in the edit form [(detailed description)](#edit_form_label) ||
|| **LIST_COLUMN_LABEL** 
[`object`](../../data-types.md) | Column header in the task list. Same format as `EDIT_FORM_LABEL` ||
|| **LIST_FILTER_LABEL** 
[`object`](../../data-types.md) | Field label in the list filter. Same format as `EDIT_FORM_LABEL` ||
|| **ERROR_MESSAGE** 
[`object`](../../data-types.md) | Error text shown when the field value is invalid. Same format as `EDIT_FORM_LABEL` ||
|| **HELP_MESSAGE** 
[`object`](../../data-types.md) | Field tooltip. Same format as `EDIT_FORM_LABEL` ||
|| **SORT** 
[`integer`](../../data-types.md) | Sort order of the field ||
|| **MANDATORY** 
[`string`](../../data-types.md) | Mandatory value. Possible values:
- `Y` — mandatory
- `N` — optional ||
|| **SHOW_FILTER** 
[`string`](../../data-types.md) | Show the field in the task list filter. Possible values:
- `Y` — show
- `N` — do not show ||
|| **SHOW_IN_LIST** 
[`string`](../../data-types.md) | Show the field in the task list. Possible values:
- `Y` — show
- `N` — do not show ||
|| **EDIT_IN_LIST** 
[`string`](../../data-types.md) | Allow users to edit the field value. Possible values:
- `Y` — allow
- `N` — deny ||
|| **IS_SEARCHABLE** 
[`string`](../../data-types.md) | Include field values in search. Possible values:
- `Y` — include
- `N` — do not include ||
|| **SETTINGS** 
[`object`](../../data-types.md) | Additional settings for the field type [(detailed description)](#settings). The method changes only the passed settings keys ||
|#

The code `FIELD_NAME`, the type `USER_TYPE_ID`, and the multiplicity `MULTIPLE` cannot be changed after the field is created: if you pass them in `DATA`, the method returns `true`, but the values remain unchanged. The method does not accept the `LABEL` parameter — to change the field name, pass the labels `EDIT_FORM_LABEL`, `LIST_COLUMN_LABEL`, and `LIST_FILTER_LABEL`

### EDIT_FORM_LABEL Parameter {#edit_form_label}

#| 
|| **Name**
`type` | **Description** ||
|| **ru** 
[`string`](../../data-types.md) | Label in Russian ||
|| **en** 
[`string`](../../data-types.md) | Label in English ||
|#

The object keys are the Bitrix24 language codes. The method clears labels for languages that are not in the object. To keep labels in other languages, pass all of them or pass a string — it becomes the label for all languages

### SETTINGS Parameter {#settings}

The fields of the `SETTINGS` object depend on the `USER_TYPE_ID` type.

{% list tabs %}

- string

    #| 
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE** 
    [`string`](../../data-types.md) | Default value ||
    || **ROWS** 
    [`integer`](../../data-types.md) | Number of rows in the input field, from `1` to `50`. The method adjusts an out-of-range value to the nearest limit ||
    |#

- double

    #| 
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE** 
    [`double`](../../data-types.md) | Default value ||
    || **PRECISION**
    [`integer`](../../data-types.md) | Number of decimal places. If a value less than `0` is passed, `2` is used ||
    |#

- datetime

    #| 
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE** 
    [`object`](../../data-types.md) | Default value. Described as an object with two parameters:
    1. `TYPE` [`string`](../../data-types.md) — mode for filling the default value
        - `NONE` — no default value is set
        - `FIXED` — uses the value from `VALUE`
        - `NOW` — uses the current time
    2. `VALUE` [`datetime`](../../data-types.md) — value for the `FIXED` type

    If `TYPE` is not passed, the method saves `NONE`

    ```js
    DEFAULT_VALUE: {
        TYPE: 'NOW',
        VALUE: ''
    },
    ```

    ||
    |#

- boolean

    #| 
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE** 
    [`integer`](../../data-types.md) | Default value:
    - `0` — no
    - `1` — yes ||
    || **DISPLAY** 
    [`string`](../../data-types.md) | Display option for the value:
    - `CHECKBOX` — checkbox
    - `RADIO` — radio buttons
    - `DROPDOWN` — dropdown list ||
    |#

{% endlist %}

The method does not change other settings keys, such as `SIZE`, `REGEXP`, `MIN_LENGTH`, `MAX_LENGTH`, `USE_SECOND`

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "ID": 1325,
      "DATA": {
        "EDIT_FORM_LABEL": {
          "en": "Description of client request"
        },
        "MANDATORY": "N"
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/task.item.userfield.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "ID": 1325,
      "DATA": {
        "EDIT_FORM_LABEL": {
          "en": "Description of client request"
        },
        "MANDATORY": "N"
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/task.item.userfield.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UpdateUserFieldResult = boolean

    try {
      const response = await $b24.actions.v2.call.make<UpdateUserFieldResult>({
        method: 'task.item.userfield.update',
        params: {
          ID: 1325,
          DATA: {
            EDIT_FORM_LABEL: {
              en: 'Description of client request',
            },
            MANDATORY: 'N',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Field updated successfully:', result)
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
      async function updateUserField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'task.item.userfield.update',
            params: {
              ID: 1325,
              DATA: {
                EDIT_FORM_LABEL: {
                  en: 'Description of client request',
                },
                MANDATORY: 'N',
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
          console.info('Field updated successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateUserField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    data = {
        "EDIT_FORM_LABEL": {
            "ru": "Client request description",
            "en": "Description of client request",
        },
        "MANDATORY": "N",
    }

    try:
        bitrix_response = client.task.item.userfield.update(
            bitrix_id=1325,
            data=data,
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
                'task.item.userfield.update',
                [
                    'ID' => 1325,
                    'DATA' => [
                        'EDIT_FORM_LABEL' => [
                            'en' => 'Description of client request'
                        ],
                        'MANDATORY' => 'N',
                    ]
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
        'task.item.userfield.update',
        {
            ID: 1325,
            DATA: {
                EDIT_FORM_LABEL: {
                    en: 'Description of client request'
                },
                MANDATORY: 'N'
            }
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
        'task.item.userfield.update',
        [
            'ID' => 1325,
            'DATA' => [
                'EDIT_FORM_LABEL' => [
                    'en' => 'Description of client request'
                ],
                'MANDATORY' => 'N',
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    // The method accepts parameters by position, and b24.Params is a map
    // whose keys are sent in alphabetical order. The keys "0" and "1" keep the ID, DATA order
    res, err := client.Core().Call(ctx, "task.item.userfield.update", b24.Params{
    	"0": 1325,
    	"1": b24.Params{
    		"EDIT_FORM_LABEL": b24.Params{
    			"en": "Description of client request",
    		},
    		"MANDATORY": "N",
    	},
    })
    if err != nil {
    	return fmt.Errorf("task.item.userfield.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "ID": 1325,
        "DATA": {
            "EDIT_FORM_LABEL": {"en": "Description of client request"},
            "MANDATORY": "N"
        }
    });
    let result: Value = client.call_json("task.item.userfield.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1797938331.685461,
        "finish": 1797938331.735289,
        "duration": 0.04982805252075195,
        "processing": 0.01847696304321289,
        "date_start": "2026-12-22T12:18:51+01:00",
        "date_finish": "2026-12-22T12:18:51+01:00",
        "operating_reset_at": 1797938880,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result** 
[`boolean`](../../data-types.md) | Returns `true` if the field was successfully updated ||
|| **time** 
[`time`](../../data-types.md#time) | Information about the request execution time ||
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
|| `400` | `ERROR_CORE` | TASKS_ERROR_EXCEPTION_#0; Invalid arguments for Bitrix\Tasks\Integration\Rest\Task\UserField::update; 0/TE<br> | Required parameter `ID` or `DATA` is not provided ||
|| `400` | `ERROR_CORE` | ID is not defined or invalid.<br> | A non-numeric value or a value `<= 0` was passed to the `ID` parameter ||
|| `400` | `ERROR_CORE` | The entity with ID '{ID}' is not found.<br> | The custom field with the specified `ID` was not found ||
|| `400` | `ERROR_CORE` | Access denied.<br> | The field with the specified `ID` does not belong to tasks ||
|| `400` | `ERROR_CORE` | Access denied.<br> | Insufficient permissions to modify the custom field: the method is available only to an administrator ||
|| `400` | `ERROR_CORE` | Action not allowed<br> | The Bitrix24 plan does not include custom fields in tasks ||

|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./task-item-user-field-add.md)
- [{#T}](./task-item-user-field-get.md)
- [{#T}](./task-item-user-field-get-list.md)
- [{#T}](./task-item-user-field-delete.md)
- [{#T}](./task-item-user-field-get-types.md)
- [{#T}](./task-item-user-field-get-fields.md)