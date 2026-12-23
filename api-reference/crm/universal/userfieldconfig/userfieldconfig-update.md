# Update User Field userfieldconfig.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`userfieldconfig`](../../../scopes/permissions.md), module scope from `moduleId` (for example, [`crm`](../../../scopes/permissions.md))
>
> Who can execute the method: a user with permission to modify object settings in the `moduleId` module (for `crm` — permission "Allow to modify settings")

The `userfieldconfig.update` method updates the settings of an existing user field.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **moduleId*** 
[`string`](../../../data-types.md) | Identifier of the module where the field is located ||
|| **id*** 
[`integer`](../../../data-types.md) | Identifier of the user field settings ||
|| **field** 
[`object`](../../../data-types.md) | Object with new field settings [(detailed description)](#field) ||
|#

### Parameter field {#field}

#| 
|| **Name**
`type` | **Description** ||
|| **xmlId** 
[`string`](../../../data-types.md) | External identifier of the field ||
|| **sort** 
[`integer`](../../../data-types.md) | Sort index ||
|| **mandatory** 
[`boolean`](../../../data-types.md) | Mandatory field flag (`Y`/`N`) ||
|| **showFilter** 
[`boolean`](../../../data-types.md) | Show field in filter flag (`Y`/`N`) ||
|| **isSearchable** 
[`boolean`](../../../data-types.md) | Field participation in search flag (`Y`/`N`) ||
|| **editFormLabel** 
[`lang_map`](../../data-types.md) | Labels in the edit form by languages ||
|| **helpMessage** 
[`lang_map`](../../data-types.md) | Help text by languages ||
|| **settings** 
[`object`](../../../data-types.md) | Additional field settings. The set of keys depends on the field type [(detailed description)](#settings) ||
|| **enum** 
[`uf_enum_element[]`](#uf_enum_element) | List of value options for the `enumeration` field type.

To apply changes to `enum`, `field.userTypeId` must be set to `enumeration` ||
|| **userTypeId** 
[`string`](../../../data-types.md) | Field type.

Used when updating `enum`, in this case, set it to `enumeration` ||
|#

### Parameter settings {#settings}

Each field type has its own set of keys in `settings`.

{% list tabs %}

- string

    #|
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE**
    [`string`](../../../data-types.md) | Default value ||
    || **ROWS**
    [`integer`](../../../data-types.md) | Number of rows in the input field, must be greater than 0 ||
    || **SIZE**
    [`integer`](../../../data-types.md) | Width of the input field ||
    || **REGEXP**
    [`string`](../../../data-types.md) | Regular expression for validation ||
    || **MIN_LENGTH**
    [`integer`](../../../data-types.md) | Minimum string length ||
    || **MAX_LENGTH**
    [`integer`](../../../data-types.md) | Maximum string length ||
    |#

- integer

    #|
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE**
    [`integer`](../../../data-types.md) | Default value ||
    || **SIZE**
    [`integer`](../../../data-types.md) | Width of the input field ||
    || **MIN_VALUE**
    [`integer`](../../../data-types.md) | Minimum value ||
    || **MAX_VALUE**
    [`integer`](../../../data-types.md) | Maximum value ||
    |#

- double

    #|
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE**
    [`double`](../../../data-types.md) | Default value ||
    || **PRECISION**
    [`integer`](../../../data-types.md) | Number precision, must be greater than or equal to 0 ||
    || **SIZE**
    [`integer`](../../../data-types.md) | Width of the input field ||
    || **MIN_VALUE**
    [`double`](../../../data-types.md) | Minimum value ||
    || **MAX_VALUE**
    [`double`](../../../data-types.md) | Maximum value ||
    |#

- boolean

    #|
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE**
    [`integer`](../../../data-types.md) | Default value, where `1` = yes and `0` = no ||
    || **DISPLAY**
    [`string`](../../../data-types.md) | Appearance, possible values: `CHECKBOX`, `RADIO`, `DROPDOWN` ||
    || **LABEL**
    [`string`](../../../data-types.md) | Label for the Yes value ||
    || **LABEL_CHECKBOX**
    [`string`](../../../data-types.md) | Label for `CHECKBOX` mode ||
    |#

- date|datetime

    #|
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE**
    [`object`](../../../data-types.md) | Default value in the format `{VALUE, TYPE}`, where `TYPE`: `NONE`, `NOW`, `FIXED` ||
    || **USE_SECOND**
    [`boolean`](../../../data-types.md) | Use seconds in the `datetime` field ||
    || **USE_TIMEZONE**
    [`boolean`](../../../data-types.md) | Use timezone in the `datetime` field ||
    |#

- money

    #|
    || **Name**
    `type` | **Description** ||
    || **DEFAULT_VALUE**
    [`string`](../../../data-types.md) | Default value in the format ```{VALUE}|{CURRENCY}``` ||
    |#

- url

    #|
    || **Name**
    `type` | **Description** ||
    || **POPUP**
    [`boolean`](../../../data-types.md) | Open link in a new window ||
    || **SIZE**
    [`integer`](../../../data-types.md) | Width of the input field ||
    || **MIN_LENGTH**
    [`integer`](../../../data-types.md) | Minimum length of the value ||
    || **MAX_LENGTH**
    [`integer`](../../../data-types.md) | Maximum length of the value ||
    || **DEFAULT_VALUE**
    [`string`](../../../data-types.md) | Default value ||
    || **ROWS**
    [`integer`](../../../data-types.md) | Number of rows in the input field ||
    |#

- address

    #|
    || **Name**
    `type` | **Description** ||
    || **SHOW_MAP**
    [`boolean`](../../../data-types.md) | Show map for the address ||
    |#

- file

    #|
    || **Name**
    `type` | **Description** ||
    || **SIZE**
    [`integer`](../../../data-types.md) | Width of the input field ||
    || **LIST_WIDTH**
    [`integer`](../../../data-types.md) | Width of the preview in the list ||
    || **LIST_HEIGHT**
    [`integer`](../../../data-types.md) | Height of the preview in the list ||
    || **MAX_SHOW_SIZE**
    [`integer`](../../../data-types.md) | Maximum file size for display ||
    || **MAX_ALLOWED_SIZE**
    [`integer`](../../../data-types.md) | Maximum allowed file size ||
    || **EXTENSIONS**
    [`string[]`](../../../data-types.md) | List of allowed extensions ||
    || **TARGET_BLANK**
    [`boolean`](../../../data-types.md) | Open file in a new tab ||
    |#

- enumeration

    #|
    || **Name**
    `type` | **Description** ||
    || **DISPLAY**
    [`string`](../../../data-types.md) | Appearance, possible values: `LIST`, `UI`, `CHECKBOX`, `DIALOG` ||
    || **LIST_HEIGHT**
    [`integer`](../../../data-types.md) | Height of the list, must be greater than 0 ||
    || **CAPTION_NO_VALUE**
    [`string`](../../../data-types.md) | Label for empty value ||
    || **SHOW_NO_VALUE**
    [`boolean`](../../../data-types.md) | Show empty value ||
    |#

- iblock_section|iblock_element

    #|
    || **Name**
    `type` | **Description** ||
    || **DISPLAY**
    [`string`](../../../data-types.md) | Appearance, possible values: `DIALOG`, `UI`, `LIST`, `CHECKBOX` ||
    || **LIST_HEIGHT**
    [`integer`](../../../data-types.md) | Height of the list, must be greater than 0 ||
    || **IBLOCK_ID**
    [`integer`](../../../data-types.md) | Identifier of the information block ||
    || **DEFAULT_VALUE**
    [`string`](../../../data-types.md) | Default value ||
    || **ACTIVE_FILTER**
    [`boolean`](../../../data-types.md) | Use only active elements ||
    |#

- crm_status

    #|
    || **Name**
    `type` | **Description** ||
    || **ENTITY_TYPE**
    [`string`](../../../data-types.md) | Identifier of the CRM reference type. Possible values can be obtained using the method [`crm.status.entity.types`](../../status/crm-status-entity-types.md) ||
    |#

- crm

    #|
    || **Name**
    `type` | **Description** ||
    || **LEAD**
    [`boolean`](../../../data-types.md) | Enable binding to leads ||
    || **CONTACT**
    [`boolean`](../../../data-types.md) | Enable binding to contacts ||
    || **COMPANY**
    [`boolean`](../../../data-types.md) | Enable binding to companies ||
    || **DEAL**
    [`boolean`](../../../data-types.md) | Enable binding to deals ||
    || **QUOTE**
    [`boolean`](../../../data-types.md) | Enable binding to estimates ||
    || **ORDER**
    [`boolean`](../../../data-types.md) | Enable binding to orders ||
    || **SMART_INVOICE**
    [`boolean`](../../../data-types.md) | Enable binding to invoices ||
    || **DYNAMIC_***
    [`boolean`](../../../data-types.md) | Enable binding to SPA with a specific `typeId` ||
    |#

- employee

    Separate settings in `settings` for the `employee` type are not used.

- rest_*

    Settings are defined by the user-defined field type handler.

{% endlist %}

### Type uf_enum_element {#uf_enum_element}

#| 
|| **Name**
`type` | **Description** ||
|| **id** 
[`integer`](../../../data-types.md) | Identifier of the existing option. Used for updating or deleting ||
|| **value** 
[`string`](../../../data-types.md) | Value of the option ||
|| **def** 
[`boolean`](../../../data-types.md) | Default value flag (`Y`/`N`) ||
|| **sort** 
[`integer`](../../../data-types.md) | Sort index ||
|| **xmlId** 
[`string`](../../../data-types.md) | External identifier of the option ||
|| **del** 
[`boolean`](../../../data-types.md) | Flag for deleting the existing option (`Y`/`N`) ||
|#

{% note info "" %}

The code `fieldName`, type `userTypeId`, object `entityId`, and multiplicity `multiple` cannot be changed after creation. If you pass them in `field`, the method returns the field without these changes and without an error. To change the type or code, create a new field with the [userfieldconfig.add](./userfieldconfig-add.md) method

{% endnote %}

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"crm","id":7095,"field":{"mandatory":"Y","editFormLabel":{"en":"List of characteristics (updated)"}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/userfieldconfig.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"crm","id":7095,"field":{"mandatory":"Y","editFormLabel":{"en":"List of characteristics (updated)"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/userfieldconfig.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UserfieldconfigUpdateResult = {
      field: {
        id: string
        entityId: string
        fieldName: string
        userTypeId: string
        xmlId: string | null
        sort: string
        multiple: string
        mandatory: string
        showFilter: string
        showInList: string
        editInList: string
        isSearchable: string
        settings: Record<string, unknown>
        languageId: Record<string, string>
        editFormLabel: Record<string, string | null>
        listColumnLabel: Record<string, string | null>
        listFilterLabel: Record<string, string | null>
        errorMessage: Record<string, string | null>
        helpMessage: Record<string, string | null>
        enum?: Array<{
          id: string
          userFieldId: string
          value: string
          def: string
          sort: string
          xmlId: string
        }>
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<UserfieldconfigUpdateResult>({
        method: 'userfieldconfig.update',
        params: {
          moduleId: 'crm',
          id: 7095,
          field: {
            mandatory: 'Y',
            editFormLabel: {
              en: 'List of characteristics (updated)',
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
        console.info('Updated field:', result.field.id, result.field.fieldName, result.field.mandatory)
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
      async function updateUserfieldconfig() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'userfieldconfig.update',
            params: {
              moduleId: 'crm',
              id: 7095,
              field: {
                mandatory: 'Y',
                editFormLabel: {
                  en: 'List of characteristics (updated)',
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
          console.info('Updated field:', result.field.id, result.field.fieldName, result.field.mandatory)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateUserfieldconfig)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.userfieldconfig.update(
            module_id="crm",
            bitrix_id=7095,
            field={
                "mandatory": "Y",
                "editFormLabel": {
                    "ru": "List of characteristics (updated)",
                    "en": "List of characteristics (updated)",
                },
            },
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
                'userfieldconfig.update',
                [
                    'moduleId' => 'crm',
                    'id' => 7095,
                    'field' => [
                        'mandatory' => 'Y',
                        'editFormLabel' => [
                            'en' => 'List of characteristics (updated)',
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Result: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'userfieldconfig.update',
        {
            moduleId: 'crm',
            id: 7095,
            field: {
                mandatory: 'Y',
                editFormLabel: {
                    en: 'List of characteristics (updated)',
                },
            },
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'userfieldconfig.update',
        [
            'moduleId' => 'crm',
            'id' => 7095,
            'field' => [
                'mandatory' => 'Y',
                'editFormLabel' => [
                    'en' => 'List of characteristics (updated)',
                ],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "userfieldconfig.update", b24.Params{
    	"moduleId": "crm",
    	"id":       7095,
    	"field": b24.Params{
    		"mandatory": "Y",
    		"editFormLabel": b24.Params{
    			"en": "List of characteristics (updated)",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("userfieldconfig.update: %w", err)
    }

    // The method wraps the response in an object with the "field" key.
    raw, ok := b24.Unwrap(res.Result, "field")
    if !ok {
    	return fmt.Errorf("no field key in the response")
    }

    var item struct {
    	ID         b24.ID `json:"id"`
    	EntityID   string `json:"entityId"`
    	FieldName  string `json:"fieldName"`
    	UserTypeID string `json:"userTypeId"`
    	Sort       string `json:"sort"`
    	Multiple   string `json:"multiple"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.EntityID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "moduleId": "crm",
        "id": 7095,
        "field": {
            "mandatory": "Y",
            "editFormLabel": {"en": "List of characteristics (updated)"}
        }
    });
    let result: Value = client.call_json("userfieldconfig.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "field": {
            "id": "7095",
            "entityId": "CRM_7",
            "fieldName": "UF_CRM_7_NEW_REST_LIST_2026",
            "userTypeId": "enumeration",
            "xmlId": null,
            "sort": "100",
            "multiple": "Y",
            "mandatory": "Y",
            "showFilter": "N",
            "showInList": "Y",
            "editInList": "Y",
            "isSearchable": "N",
            "settings": {
                "DISPLAY": "LIST",
                "LIST_HEIGHT": 1,
                "CAPTION_NO_VALUE": "",
                "SHOW_NO_VALUE": "Y"
            },
            "languageId": {
                "en": "en"
            },
            "editFormLabel": {
                "en": "List of characteristics (updated)"
            },
            "listColumnLabel": {
                "en": null
            },
            "listFilterLabel": {
                "en": null
            },
            "errorMessage": {
                "en": null
            },
            "helpMessage": {
                "en": null
            },
            "enum": [
                {
                    "id": "3671",
                    "userFieldId": "7095",
                    "value": "Characteristic 1",
                    "def": "N",
                    "sort": "100",
                    "xmlId": "38a8c98a5de02f8ccdca2244e5065ecd"
                },
                {
                    "id": "3673",
                    "userFieldId": "7095",
                    "value": "Characteristic 2",
                    "def": "Y",
                    "sort": "200",
                    "xmlId": "9520e17b39f3525b820b809914b52207"
                }
            ]
        }
    },
    "time": {
        "start": 1774356026,
        "finish": 1774356026.949068,
        "duration": 0.9490680694580078,
        "processing": 0,
        "date_start": "2026-03-24T15:40:26+01:00",
        "date_finish": "2026-03-24T15:40:26+01:00",
        "operating_reset_at": 1774356626,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result** 
[`object`](../../../data-types.md) | Root element of the response [(detailed description)](#result) ||
|| **time** 
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#| 
|| **Name**
`type` | **Description** ||
|| **field** 
[`object`](../../../data-types.md) | Settings of the updated user field [(detailed description)](#result_field) ||
|#

##### Object field {#result_field}

#| 
|| **Name**
`type` | **Description** ||
|| **id** 
[`integer`](../../../data-types.md) | Identifier of the field settings ||
|| **entityId** 
[`string`](../../../data-types.md) | Identifier of the object ||
|| **fieldName** 
[`string`](../../../data-types.md) | Field code ||
|| **userTypeId** 
[`string`](../../../data-types.md) | Identifier of the field type ||
|| **xmlId** 
[`string`](../../../data-types.md) | External identifier of the field ||
|| **sort** 
[`integer`](../../../data-types.md) | Sort index ||
|| **multiple** 
[`boolean`](../../../data-types.md) | Multiple value flag (`Y`/`N`) ||
|| **mandatory** 
[`boolean`](../../../data-types.md) | Mandatory field flag (`Y`/`N`) ||
|| **showFilter** 
[`boolean`](../../../data-types.md) | Show field in filter flag ||
|| **showInList** 
[`boolean`](../../../data-types.md) | Show field in list flag ||
|| **editInList** 
[`boolean`](../../../data-types.md) | Edit in list flag ||
|| **isSearchable** 
[`boolean`](../../../data-types.md) | Participation in search flag ||
|| **settings** 
[`object`](../../../data-types.md) | Additional field settings. See [Parameter settings](#settings).

The set of keys depends on `userTypeId` ||
|| **languageId** 
[`object`](../../../data-types.md) | Languages for which field labels are set ||
|| **editFormLabel** 
[`lang_map`](../../data-types.md) | Labels in the edit form ||
|| **listColumnLabel** 
[`lang_map`](../../data-types.md) | Column labels in the list ||
|| **listFilterLabel** 
[`lang_map`](../../data-types.md) | Filter labels ||
|| **errorMessage** 
[`lang_map`](../../data-types.md) | Error message text ||
|| **helpMessage** 
[`lang_map`](../../data-types.md) | Help text for the field ||
|| **enum** 
[`object[]`](../../../data-types.md) | Value options.

This field is returned only for `userTypeId = enumeration` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "You are not allowed to edit custom field settings"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Code** | **Description** | **Value** ||
|| `0` | `You are not allowed to edit custom field settings` | No permission to edit the field, there is no field with this `id`, or the field belongs to an object of a module other than `moduleId` ||
|| `0` | `Error updating custom field settings` | The field was not changed, and the system did not return a reason ||
|| `100` | `Could not find value for parameter {field}` | `field` is not passed ||
|| `100` | `Could not find value for parameter {id}` | `id` is not passed ||
|| `insufficient_scope` | `The current method required more scopes. (crm)` | The application or webhook does not have the scope of the module from `moduleId`. The missing scope is shown in parentheses ||
|| `0` | `No settings for UserFieldAccess` | The module from `moduleId` does not support the `userfieldconfig.*` methods or is not installed ||
|| `100` | `Could not find value for parameter {moduleId}` | `moduleId` is not passed ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./userfieldconfig-add.md)
- [{#T}](./userfieldconfig-get.md)
- [{#T}](./userfieldconfig-list.md)
- [{#T}](./userfieldconfig-delete.md)
- [{#T}](./userfieldconfig-get-types.md)