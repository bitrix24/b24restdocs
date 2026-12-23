# Get List of Custom Fields task.item.userfield.getlist

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `task.item.userfield.getlist` retrieves a list of custom fields for tasks. The method returns all fields in a single call; there is no pagination.

The list will include three system fields for linking to other objects:

- `UF_CRM_TASK` — with CRM objects
- `UF_MAIL_MESSAGE` — with Mail messages
- `UF_TASK_WEBDAV_FILES` — with Drive files

These are created based on custom fields, which is why they appear in the list. More details about task relationships with other objects can be found in the article [Tasks: Overview of Methods](../index.md).

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ORDER**
[`object`](../../data-types.md) | Object for sorting the result in the format `{"field": "sort value", ... }`.

You can sort by the following fields:
- `ID` — identifier of the custom field
- `FIELD_NAME` — code of the custom field
- `USER_TYPE_ID` — type of the custom field
- `SORT` — sort value

The sort direction can take the following values:
- `asc` — ascending
- `desc` — descending

The direction is case-insensitive. Any value other than `asc` works as `desc`. If the parameter is not passed, the fields are returned in no specific order ||
|| **FILTER**
[`object`](../../data-types.md) | Object for filtering the result in the format `{"field": "filter value", ... }`. The value of the filtered field can only be a single value; the method silently skips conditions with an array of values.

You can filter by the following fields:
- `ID` — identifier of the custom field
- `FIELD_NAME` — code of the custom field
- `USER_TYPE_ID` — type of the custom field
- `XML_ID` — external identifier
- `MULTIPLE` — multiple, `Y` or `N`
- `MANDATORY` — mandatory, `Y` or `N`
||
|#

The method accepts parameters by position, not by name: pass `ORDER` first and `FILTER` second. If you pass only `FILTER`, the method treats it as `ORDER` and returns all fields without filtering. To filter fields without sorting, pass `ORDER` as an empty object

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "ORDER": {
        "SORT": "ASC"
      },
      "FILTER": {
        "MANDATORY": "N"
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/task.item.userfield.getlist
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "ORDER": {
        "SORT": "ASC"
      },
      "FILTER": {
        "MANDATORY": "N"
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/task.item.userfield.getlist
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type UserFieldItem = {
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
      SETTINGS: Record<string, unknown>
    }

    try {
      // task.item.userfield.getlist returns all user fields in one call, without pages
      const response = await $b24.actions.v2.call.make<UserFieldItem[]>({
        method: 'task.item.userfield.getlist',
        params: {
          ORDER: {
            SORT: 'ASC',
          },
          FILTER: {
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
        console.info('User fields count:', result.length, result)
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
      async function getUserFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // task.item.userfield.getlist returns all user fields in one call, without pages
          const response = await $b24.actions.v2.call.make({
            method: 'task.item.userfield.getlist',
            params: {
              ORDER: {
                SORT: 'ASC',
              },
              FILTER: {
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
          console.info('User fields count:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getUserFields)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        # The method accepts parameters by position: ORDER, then FILTER.
        # The client.task.item.userfield.getlist() wrapper puts FILTER before ORDER,
        # so with a filter the method is called directly via bitrix_token.call_method()
        response = bitrix_token.call_method(
            api_method="task.item.userfield.getlist",
            params={
                "ORDER": {
                    "SORT": "ASC",
                },
                "FILTER": {
                    "MANDATORY": "N",
                },
            },
        )
        for field in response["result"]:
            print(field["ID"], field["FIELD_NAME"], field["USER_TYPE_ID"])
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
                'task.item.userfield.getlist',
                [
                    'ORDER' => [
                        'SORT' => 'ASC'
                    ],
                    'FILTER' => [
                        'MANDATORY' => 'N'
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
        'task.item.userfield.getlist',
        {
            ORDER: {
                SORT: 'ASC'
            },
            FILTER: {
                MANDATORY: 'N'
            },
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
        'task.item.userfield.getlist',
        [
            'ORDER' => [
                'SORT' => 'ASC'
            ],
            'FILTER' => [
                'MANDATORY' => 'N'
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    // The method accepts parameters by position, and b24.Params is a map
    // whose keys are sent in alphabetical order. The keys "0" and "1" keep the ORDER, FILTER order
    res, err := client.Core().Call(ctx, "task.item.userfield.getlist", b24.Params{
    	"0": b24.Params{
    		"SORT": "ASC",
    	},
    	"1": b24.Params{
    		"MANDATORY": "N",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("task.item.userfield.getlist: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	EntityID   string `json:"ENTITY_ID"`
    	FieldName  string `json:"FIELD_NAME"`
    	UserTypeID string `json:"USER_TYPE_ID"`
    	XMLID      string `json:"XML_ID"`
    	Sort       string `json:"SORT"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.EntityID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"0": {"SORT": "ASC"}, "1": {"MANDATORY": "N"}});
    let result: Value = client.call_json("task.item.userfield.getlist", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ID": "1295",
            "ENTITY_ID": "TASKS_TASK",
            "FIELD_NAME": "UF_CRM_TASK",
            "USER_TYPE_ID": "crm",
            "XML_ID": "",
            "SORT": "100",
            "MULTIPLE": "Y",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "N",
            "IS_SEARCHABLE": "N",
            "SETTINGS": {
                "LEAD": "Y",
                "CONTACT": "Y",
                "COMPANY": "Y",
                "DEAL": "Y"
            }
        },
        {
            "ID": "662",
            "ENTITY_ID": "TASKS_TASK",
            "FIELD_NAME": "UF_MAIL_MESSAGE",
            "USER_TYPE_ID": "mail_message",
            "XML_ID": "",
            "SORT": "100",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "N",
            "EDIT_IN_LIST": "N",
            "IS_SEARCHABLE": "N",
            "SETTINGS": []
        },
        {
            "ID": "229",
            "ENTITY_ID": "TASKS_TASK",
            "FIELD_NAME": "UF_TASK_WEBDAV_FILES",
            "USER_TYPE_ID": "disk_file",
            "XML_ID": "TASK_WEBDAV_FILES",
            "SORT": "100",
            "MULTIPLE": "Y",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "Y",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "Y",
            "SETTINGS": {
                "IBLOCK_ID": 0,
                "SECTION_ID": 0,
                "UF_TO_SAVE_ALLOW_EDIT": ""
            }
        },
        {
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
                "DEFAULT_VALUE": "Clarify the goal and expected outcome"
            }
        },
        {
            "ID": "1333",
            "ENTITY_ID": "TASKS_TASK",
            "FIELD_NAME": "UF_TASK_PROJECT_BUDGET",
            "USER_TYPE_ID": "double",
            "XML_ID": "UF_TASK_PROJECT_BUDGET",
            "SORT": "230",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "Y",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": {
                "PRECISION": 0,
                "SIZE": 20,
                "MIN_VALUE": 0,
                "MAX_VALUE": 0,
                "DEFAULT_VALUE": 0
            }
        },
        {
            "ID": "1335",
            "ENTITY_ID": "TASKS_TASK",
            "FIELD_NAME": "UF_TASK_APPROVAL_DEADLINE",
            "USER_TYPE_ID": "datetime",
            "XML_ID": "UF_TASK_APPROVAL_DEADLINE",
            "SORT": "240",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "Y",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": {
                "DEFAULT_VALUE": {
                    "TYPE": "NONE",
                    "VALUE": ""
                },
                "USE_SECOND": "Y",
                "USE_TIMEZONE": "N"
            }
        },
        {
            "ID": "1337",
            "ENTITY_ID": "TASKS_TASK",
            "FIELD_NAME": "UF_TASK_LEGAL_REVIEW_REQUIRED",
            "USER_TYPE_ID": "boolean",
            "XML_ID": "UF_TASK_LEGAL_REVIEW_REQUIRED",
            "SORT": "250",
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "N",
            "SHOW_IN_LIST": "Y",
            "EDIT_IN_LIST": "Y",
            "IS_SEARCHABLE": "N",
            "SETTINGS": {
                "DEFAULT_VALUE": 0,
                "DISPLAY": "CHECKBOX",
                "LABEL": ["", ""],
                "LABEL_CHECKBOX": ""
            }
        }
    ],
    "total": 0,
    "time": {
        "start": 1772718556,
        "finish": 1772718556.080225,
        "duration": 0.08022499084472656,
        "processing": 0,
        "date_start": "2026-03-05T16:49:16+01:00",
        "date_finish": "2026-03-05T16:49:16+01:00",
        "operating_reset_at": 1772719156,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | Array of custom field objects [(detailed description)](#result) ||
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
[`string`](../../data-types.md) | Code of the object to which the field is linked ||
|| **FIELD_NAME**
[`string`](../../data-types.md) | Code of the custom field ||
|| **USER_TYPE_ID**
[`string`](../../data-types.md) | Data type ||
|| **XML_ID**
[`string`](../../data-types.md) | External identifier ||
|| **SORT**
[`integer`](../../data-types.md) | Sort value. Returned as a string, for example `"220"` ||
|| **MULTIPLE**
[`char`](../../data-types.md) | Indicates multiple values. Possible values:
- `Y` — multiple
- `N` — single ||
|| **MANDATORY**
[`char`](../../data-types.md) | Indicates mandatory field. Possible values:
- `Y` — mandatory
- `N` — optional ||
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
|| **SETTINGS**
[`object`](../../data-types.md) | Additional field settings, composition depends on the type `USER_TYPE_ID`. If the field has no settings, an empty array `[]` is returned. The values you can set are described in [task.item.userfield.add](./task-item-user-field-add.md#settings) ||
|#

## Error Handling

{% include notitle [Error Handling](../../../_includes/error-info.md) %}

If the Bitrix24 plan does not include custom fields in tasks, the method returns the `ERROR_CORE` error with the text `Action not allowed<br>`.

{% include [System Errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./task-item-user-field-add.md)
- [{#T}](./task-item-user-field-update.md)
- [{#T}](./task-item-user-field-get.md)
- [{#T}](./task-item-user-field-delete.md)
- [{#T}](./task-item-user-field-get-types.md)
- [{#T}](./task-item-user-field-get-fields.md)