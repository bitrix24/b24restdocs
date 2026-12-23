# Add Custom Field task.item.userfield.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `task.item.userfield.add` creates a custom field for a task and returns its identifier.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **PARAMS***
[`object`](../../data-types.md) | Set of parameters for the created field [(detailed description)](#params).

The method silently discards parameters that are not listed in the table below ||
|#

### Parameter PARAMS {#params}

#|
|| **Name**
`type` | **Description** ||
|| **USER_TYPE_ID***
[`string`](../../data-types.md) | Data type of the custom field.

The task card supports the following types:
- `string` — string
- `double` — number
- `datetime` — date and time
- `boolean` — yes/no

The method also creates a field of any other type returned by [task.item.userfield.gettypes](./task-item-user-field-get-types.md), but such a field is not displayed in the task card. The field type cannot be changed after creation ||
|| **FIELD_NAME***
[`string`](../../data-types.md) | Code of the custom field. The method converts the code to uppercase and adds the `UF_` prefix if it is missing.

The resulting code, including the prefix, must be 4 to 50 characters long and contain only Latin letters, digits, and `_`, for example `UF_TASK_CLIENT_REQUEST`. The code must be unique among task fields and cannot be changed after creation ||
|| **XML_ID**
[`string`](../../data-types.md) | External identifier ||
|| **LABEL**
[`string`](../../data-types.md) | Default field name. The method uses it for all labels `EDIT_FORM_LABEL`, `LIST_COLUMN_LABEL`, `LIST_FILTER_LABEL`, `ERROR_MESSAGE`, `HELP_MESSAGE` in languages that have no value of their own.

Pass a string: if you pass an array, the method returns the `INTERNAL_SERVER_ERROR` error. If `LABEL` is not passed, the field code `FIELD_NAME` is used instead ||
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
[`integer`](../../data-types.md) | Sort order of the field. Default is `100` ||
|| **MULTIPLE**
[`string`](../../data-types.md) | Multiple value. Possible values:
- `Y` — multiple
- `N` — single

Default is `N`. Applies to types `string`, `double`, `datetime`. For type `boolean`, `N` is always used. Cannot be changed after the field is created ||
|| **MANDATORY**
[`string`](../../data-types.md) | Mandatory value. Possible values:
- `Y` — mandatory
- `N` — optional

Default is `N` ||
|| **SHOW_FILTER**
[`string`](../../data-types.md) | Show the field in the task list filter. Possible values:
- `Y` — show
- `N` — do not show

Default is `N` ||
|| **SHOW_IN_LIST**
[`string`](../../data-types.md) | Show the field in the task list. Possible values:
- `Y` — show
- `N` — do not show

Default is `Y` ||
|| **EDIT_IN_LIST**
[`string`](../../data-types.md) | Allow users to edit the field value. Possible values:
- `Y` — allow
- `N` — deny

Default is `Y` ||
|| **IS_SEARCHABLE**
[`string`](../../data-types.md) | Include field values in search. Possible values:
- `Y` — include
- `N` — do not include

Default is `N` ||
|| **SETTINGS**
[`object`](../../data-types.md) | Additional settings for the field type [(detailed description)](#settings) ||
|#

### Parameter EDIT_FORM_LABEL {#edit_form_label}

#|
|| **Name**
`type` | **Description** ||
|| **de**
[`string`](../../data-types.md) | Label in German ||
|| **en**
[`string`](../../data-types.md) | Label in English ||
|#

The object keys are the Bitrix24 language codes. For languages that are not passed, the method uses the `LABEL` value. Instead of an object, you can pass a string — it becomes the label for all languages

### Parameter SETTINGS {#settings}

The fields of the `SETTINGS` object depend on the `USER_TYPE_ID` type.

{% list tabs %}

- string

    #|
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE**
    [`string`](../../data-types.md) | Default value. Defaults to an empty string ||
    || **ROWS**
    [`integer`](../../data-types.md) | Number of rows in the input field, from `1` to `50`. If the value is not passed or is less than `1`, `1` is used; a value greater than `50` is replaced with `50` ||
    |#

- double

    #|
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE**
    [`double`](../../data-types.md) | Default value. Not set by default ||
    || **PRECISION**
    [`integer`](../../data-types.md) | Number of decimal places. If the value is not passed or is less than `0`, `2` is used ||
    |#

- datetime

    #|
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE**
    [`object`](../../data-types.md) | Default value. Described as an object with two parameters:
    1. `TYPE` [`string`](../../data-types.md) — mode for filling the default value
        - `NONE` — default value is not set
        - `FIXED` — uses the value from `VALUE`
        - `NOW` — uses the current time

        Default is `NONE`
    2. `VALUE` [`datetime`](../../data-types.md) — value for type `FIXED`

    If you pass a string instead of an object, the method saves it to `VALUE` with the type `NONE`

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
    - `1` — yes

    Default is `0`. Any number greater than `0` is saved as `1` ||
    || **DISPLAY**
    [`string`](../../data-types.md) | Display option for the value:
    - `CHECKBOX` — checkbox
    - `RADIO` — radio buttons
    - `DROPDOWN` — dropdown list

    Default is `CHECKBOX` ||
    |#

{% endlist %}

The method does not accept other settings keys, such as `SIZE`, `REGEXP`, `MIN_LENGTH`, `MAX_LENGTH`, `USE_SECOND`: Bitrix24 fills them with default values. You can see them in the [task.item.userfield.get](./task-item-user-field-get.md) response

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "PARAMS": {
        "USER_TYPE_ID": "string",
        "FIELD_NAME": "UF_TASK_CLIENT_REQUEST",
        "XML_ID": "UF_TASK_CLIENT_REQUEST",
        "EDIT_FORM_LABEL": {
          "de": "Kundenanfrage",
          "en": "Client request"
        },
        "LABEL": "Client request",
        "SORT": 220,
        "MULTIPLE": "N",
        "MANDATORY": "Y",
        "SETTINGS": {
          "DEFAULT_VALUE": "Clarify the goal and expected result",
          "ROWS": 10
        }
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/task.item.userfield.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "PARAMS": {
        "USER_TYPE_ID": "string",
        "FIELD_NAME": "UF_TASK_CLIENT_REQUEST",
        "XML_ID": "UF_TASK_CLIENT_REQUEST",
        "EDIT_FORM_LABEL": {
          "de": "Kundenanfrage",
          "en": "Client request"
        },
        "LABEL": "Client request",
        "SORT": 220,
        "MULTIPLE": "N",
        "MANDATORY": "Y",
        "SETTINGS": {
          "DEFAULT_VALUE": "Clarify the goal and expected result",
          "ROWS": 10
        }
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/task.item.userfield.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'task.item.userfield.add',
        params: {
          PARAMS: {
            USER_TYPE_ID: 'string',
            FIELD_NAME: 'UF_TASK_CLIENT_REQUEST',
            XML_ID: 'UF_TASK_CLIENT_REQUEST',
            EDIT_FORM_LABEL: {
              de: 'Kundenanfrage',
              en: 'Client request',
            },
            LABEL: 'Client request',
            SORT: 220,
            MULTIPLE: 'N',
            MANDATORY: 'Y',
            SETTINGS: {
              DEFAULT_VALUE: 'Clarify the goal and expected result',
              ROWS: 10,
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created user field ID:', result)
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
      async function addTaskUserField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'task.item.userfield.add',
            params: {
              PARAMS: {
                USER_TYPE_ID: 'string',
                FIELD_NAME: 'UF_TASK_CLIENT_REQUEST',
                XML_ID: 'UF_TASK_CLIENT_REQUEST',
                EDIT_FORM_LABEL: {
                  de: 'Kundenanfrage',
                  en: 'Client request',
                },
                LABEL: 'Client request',
                SORT: 220,
                MULTIPLE: 'N',
                MANDATORY: 'Y',
                SETTINGS: {
                  DEFAULT_VALUE: 'Clarify the goal and expected result',
                  ROWS: 10,
                },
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
          console.info('Created user field ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTaskUserField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    params = {
        "USER_TYPE_ID": "string",
        "FIELD_NAME": "UF_TASK_CLIENT_REQUEST",
        "XML_ID": "UF_TASK_CLIENT_REQUEST",
        "EDIT_FORM_LABEL": {
            "ru": "Client request",
            "en": "Client request",
        },
        "LABEL": "Client request",
        "SORT": 220,
        "MULTIPLE": "N",
        "MANDATORY": "Y",
        "SETTINGS": {
            "DEFAULT_VALUE": "Clarify the goal and the expected result",
            "ROWS": 10,
        },
    }

    try:
        bitrix_response = client.task.item.userfield.add(
            params=params,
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
                'task.item.userfield.add',
                [
                    'PARAMS' => [
                        'USER_TYPE_ID' => 'string',
                        'FIELD_NAME' => 'UF_TASK_CLIENT_REQUEST',
                        'XML_ID' => 'UF_TASK_CLIENT_REQUEST',
                        'EDIT_FORM_LABEL' => [
                            'de' => 'Kundenanfrage',
                            'en' => 'Client request'
                        ],
                        'LABEL' => 'Client request',
                        'SORT' => 220,
                        'MULTIPLE' => 'N',
                        'MANDATORY' => 'Y',
                        'SETTINGS' => [
                            'DEFAULT_VALUE' => 'Clarify the goal and expected result',
                            'ROWS' => 10
                        ]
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
        'task.item.userfield.add',
        {
            PARAMS: {
                USER_TYPE_ID: 'string',
                FIELD_NAME: 'UF_TASK_CLIENT_REQUEST',
                XML_ID: 'UF_TASK_CLIENT_REQUEST',
                LABEL: 'Client request',
                EDIT_FORM_LABEL: {
                    de: 'Kundenanfrage',
                    en: 'Client request'
                },
                SORT: 220,
                MULTIPLE: 'N',
                MANDATORY: 'Y',
                SETTINGS: {
                    DEFAULT_VALUE: 'Clarify the goal and expected result',
                    ROWS: 10
                }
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
        'task.item.userfield.add',
        [
            'PARAMS' => [
                'USER_TYPE_ID' => 'string',
                'FIELD_NAME' => 'UF_TASK_CLIENT_REQUEST',
                'XML_ID' => 'UF_TASK_CLIENT_REQUEST',
                'EDIT_FORM_LABEL' => [
                    'de' => 'Kundenanfrage',
                    'en' => 'Client request'
                ],
                'LABEL' => 'Client request',
                'SORT' => 220,
                'MULTIPLE' => 'N',
                'MANDATORY' => 'Y',
                'SETTINGS' => [
                    'DEFAULT_VALUE' => 'Clarify the goal and expected result',
                    'ROWS' => 10
                ]
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "task.item.userfield.add", b24.Params{
    	"PARAMS": b24.Params{
    		"USER_TYPE_ID": "string",
    		"FIELD_NAME":   "UF_TASK_CLIENT_REQUEST",
    		"XML_ID":       "UF_TASK_CLIENT_REQUEST",
    		"EDIT_FORM_LABEL": b24.Params{
    			"en": "Client request",
    		},
    		"LABEL":     "Client request",
    		"SORT":      220,
    		"MULTIPLE":  "N",
    		"MANDATORY": "Y",
    		"SETTINGS": b24.Params{
    			"DEFAULT_VALUE": "Clarify the goal and expected result",
    			"ROWS":          10,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("task.item.userfield.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "PARAMS": {
            "USER_TYPE_ID": "string",
            "FIELD_NAME": "UF_TASK_CLIENT_REQUEST",
            "XML_ID": "UF_TASK_CLIENT_REQUEST",
            "EDIT_FORM_LABEL": {"de": "Kundenanfrage", "en": "Client request"},
            "LABEL": "Client request",
            "SORT": 220,
            "MULTIPLE": "N",
            "MANDATORY": "Y",
            "SETTINGS": {
                "DEFAULT_VALUE": "Clarify the goal and expected result",
                "ROWS": 10
            }
        }
    });
    let result: Value = client.call_json("task.item.userfield.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 1325,
    "time": {
        "start": 1772711476,
        "finish": 1772711476.284127,
        "duration": 0.28412699699401855,
        "processing": 0,
        "date_start": "2026-03-05T14:51:16+01:00",
        "date_finish": "2026-03-05T14:51:16+01:00",
        "operating_reset_at": 1772712076,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Identifier of the created custom field ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ERROR_CORE",
    "error_description": "The 'USER_TYPE_ID' field is not found.<br>"
}
```

{% include notitle [Error Handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_CORE` | The 'USER_TYPE_ID' field is not found.<br> | The parameter `USER_TYPE_ID` is not provided or is empty ||
|| `400` | `ERROR_CORE` | The custom type is invalid.<br><br> | An invalid or non-existent custom field type is specified in the `USER_TYPE_ID` parameter ||
|| `400` | `ERROR_CORE` | The 'FIELD_NAME' field is not found.<br> | The parameter `FIELD_NAME` is not provided or is empty ||
|| `400` | `ERROR_CORE` | The field name contains invalid symbols. Valid symbols are: A-Z, 0-9 and _.<br><br> | `FIELD_NAME` contains characters other than Latin letters, digits, and `_` ||
|| `400` | `ERROR_CORE` | The field UF_TASK_CLIENT_REQUEST for entity TASKS_TASK already exists.<br><br> | The `FIELD_NAME` parameter specifies a custom field name that already exists in the system ||
|| `400` | `ERROR_CORE` | Access denied.<br> | Insufficient permissions to create a custom field: the method is available only to an administrator ||
|| `400` | `ERROR_CORE` | Action not allowed<br> | The Bitrix24 plan does not include custom fields in tasks ||
|| `500` | `INTERNAL_SERVER_ERROR` | Internal server error | An array is passed in the `LABEL` parameter instead of a string ||
|#

{% include [System Errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./task-item-user-field-update.md)
- [{#T}](./task-item-user-field-get.md)
- [{#T}](./task-item-user-field-get-list.md)
- [{#T}](./task-item-user-field-delete.md)
- [{#T}](./task-item-user-field-get-types.md)
- [{#T}](./task-item-user-field-get-fields.md)