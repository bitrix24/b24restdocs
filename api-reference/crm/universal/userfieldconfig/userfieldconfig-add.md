# Add Custom Field userfieldconfig.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`userfieldconfig`](../../../scopes/permissions.md), module scope from `moduleId` (for example, [`crm`](../../../scopes/permissions.md))
>
> Who can execute the method: a user with permission to modify object settings in the `moduleId` module (for `crm` — permission "Allow to modify settings")

The `userfieldconfig.add` method adds a new custom field.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **moduleId***
[`string`](../../../data-types.md) | Module identifier where the field is created ||
|| **field***
[`object`](../../../data-types.md) | Object with custom field settings [(detailed description)](#field) ||
|#

### Parameter field {#field}

#|
|| **Name**
`type` | **Description** ||
|| **entityId***
[`string`](../../../data-types.md) | Identifier of the object for which the field is created. The format depends on the module, for example, `CRM_7` for SPA ||
|| **fieldName***
[`string`](../../../data-types.md) | Field code in the format `UF_{OBJECT_IDENTIFIER}_{POSTFIX}`. The code must be unique within the object. Allowed characters are `A-Z`, `0-9`, `_`. Maximum length of the code is 50 characters ||
|| **userTypeId***
[`string`](../../../data-types.md) | Identifier of the field type. The list of available types is returned by the [userfieldconfig.getTypes](./userfieldconfig-get-types.md) method ||
|| **xmlId**
[`string`](../../../data-types.md) | External identifier of the field ||
|| **sort**
[`integer`](../../../data-types.md) | Sort index. Default is `100` ||
|| **multiple**
[`boolean`](../../../data-types.md) | Whether the field is multiple. Possible values: `Y` or `N`. Default is `N` ||
|| **mandatory**
[`boolean`](../../../data-types.md) | Whether the field is mandatory. Possible values: `Y` or `N`. Default is `N` ||
|| **showFilter**
[`boolean`](../../../data-types.md) | Whether to show the field in the filter. Possible values: `Y` or `N`. Default is `N` ||
|| **editInList**
[`boolean`](../../../data-types.md) | Whether to allow editing the value in the list. Possible values: `Y` or `N` ||
|| **isSearchable**
[`boolean`](../../../data-types.md) | Whether the field values participate in the search. Possible values: `Y` or `N` ||
|| **settings**
[`object`](../../../data-types.md) | Additional field settings. The set of keys depends on `userTypeId` [(detailed description)](#settings) ||
|| **editFormLabel**
[`string`](../../../data-types.md)\|[`lang_map`](../../data-types.md) | Label in the edit form. When a string is passed, it is used as a general value; when a `lang_map` is passed, labels can be set by languages ||
|| **helpMessage**
[`string`](../../../data-types.md)\|[`lang_map`](../../data-types.md) | Help text. When a string is passed, it is used as a general value; when a `lang_map` is passed, help texts can be set by languages ||
|| **enum**
[`uf_enum_element[]`](#uf_enum_element) | Value options for fields of type `enumeration` ||
|#

The method uses a fixed set of keys in `field` (see the table above).

Incorrect and unsupported keys in `field` are ignored.

Keys `showInList`, `listColumnLabel`, `listFilterLabel`, `errorMessage`, `label` are not processed by the `userfieldconfig.add` method, even if passed in `field`.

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
    [`integer`](../../../data-types.md) | Maximum allowable file size ||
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
    [`string`](../../../data-types.md) | Identifier of the CRM reference type. Possible values can be obtained using the [`crm.status.entity.types`](../../status/crm-status-entity-types.md) method ||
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

    Settings are defined by the custom field type handler.

{% endlist %}

### Type uf_enum_element {#uf_enum_element}

#|
|| **Name**
`type` | **Description** ||
|| **value***
[`string`](../../../data-types.md) | Value of the list option ||
|| **def**
[`boolean`](../../../data-types.md) | Default value flag (`Y`/`N`) ||
|| **sort**
[`integer`](../../../data-types.md) | Sort index of the option ||
|| **xmlId**
[`string`](../../../data-types.md) | External identifier of the option ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "moduleId": "crm",
        "field": {
          "entityId": "CRM_7",
          "fieldName": "UF_CRM_7_NEW_REST_LIST_2026",
          "userTypeId": "enumeration",
          "multiple": "Y",
          "editFormLabel": {
            "en": "List of characteristics"
          },
          "enum": [
            { "value": "Characteristic 1", "def": "N", "sort": 100 },
            { "value": "Characteristic 2", "def": "Y", "sort": 200 }
          ]
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/userfieldconfig.add"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "moduleId": "crm",
        "field": {
          "entityId": "CRM_7",
          "fieldName": "UF_CRM_7_NEW_REST_LIST_2026",
          "userTypeId": "enumeration",
          "multiple": "Y",
          "editFormLabel": {
            "en": "List of characteristics"
          },
          "enum": [
            { "value": "Characteristic 1", "def": "N", "sort": 100 },
            { "value": "Characteristic 2", "def": "Y", "sort": 200 }
          ]
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/userfieldconfig.add"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UserfieldconfigAddResult = {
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
      const response = await $b24.actions.v2.call.make<UserfieldconfigAddResult>({
        method: 'userfieldconfig.add',
        params: {
          moduleId: 'crm',
          field: {
            entityId: 'CRM_7',
            fieldName: 'UF_CRM_7_NEW_REST_LIST_2026',
            userTypeId: 'enumeration',
            multiple: 'Y',
            editFormLabel: {
              en: 'List of characteristics',
            },
            enum: [
              { value: 'Characteristic 1', def: 'N', sort: 100 },
              { value: 'Characteristic 2', def: 'Y', sort: 200 },
            ],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created field:', result.field.id, result.field.fieldName)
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
      async function addUserfield() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'userfieldconfig.add',
            params: {
              moduleId: 'crm',
              field: {
                entityId: 'CRM_7',
                fieldName: 'UF_CRM_7_NEW_REST_LIST_2026',
                userTypeId: 'enumeration',
                multiple: 'Y',
                editFormLabel: {
                  en: 'List of characteristics',
                },
                enum: [
                  { value: 'Characteristic 1', def: 'N', sort: 100 },
                  { value: 'Characteristic 2', def: 'Y', sort: 200 },
                ],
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
          console.info('Created field:', result.field.id, result.field.fieldName)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addUserfield)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.userfieldconfig.add(
            module_id="crm",
            field={
                "entityId": "CRM_7",
                "fieldName": "UF_CRM_7_NEW_REST_LIST_2026",
                "userTypeId": "enumeration",
                "multiple": "Y",
                "editFormLabel": {
                    "ru": "List of characteristics",
                    "en": "List of characteristics",
                },
                "settings": {
                    "DISPLAY": "LIST",
                    "LIST_HEIGHT": 1,
                },
                "enum": [
                    {
                        "value": "Characteristic 1",
                        "def": "N",
                        "sort": 100,
                    },
                    {
                        "value": "Characteristic 2",
                        "def": "Y",
                        "sort": 200,
                    },
                ],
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
    $payload = [
        'auth' => '**put_access_token_here**',
        'moduleId' => 'crm',
        'field' => [
            'entityId' => 'CRM_7',
            'fieldName' => 'UF_CRM_7_NEW_REST_LIST_2026',
            'userTypeId' => 'enumeration',
            'multiple' => 'Y',
            'editFormLabel' => [
                'en' => 'List of characteristics',
            ],
            'enum' => [
                ['value' => 'Characteristic 1', 'def' => 'N', 'sort' => 100],
                ['value' => 'Characteristic 2', 'def' => 'Y', 'sort' => 200],
            ],
        ],
    ];

    $curl = curl_init('https://**put_your_bitrix24_address**/rest/userfieldconfig.add.json');
    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_POSTFIELDS => json_encode($payload),
    ]);

    $result = curl_exec($curl);
    curl_close($curl);

    print_r($result);
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "userfieldconfig.add",
        {
            moduleId: "crm",
            field: {
                entityId: "CRM_7",
                fieldName: "UF_CRM_7_NEW_REST_LIST_2026",
                userTypeId: "enumeration",
                multiple: "Y",
                editFormLabel: {
                    en: "List of characteristics",
                },
                enum: [
                    { value: "Characteristic 1", def: "N", sort: 100 },
                    { value: "Characteristic 2", def: "Y", sort: 200 },
                ],
            },
        },
        (result) => {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'userfieldconfig.add',
        [
            'moduleId' => 'crm',
            'field' => [
                'entityId' => 'CRM_7',
                'fieldName' => 'UF_CRM_7_NEW_REST_LIST_2026',
                'userTypeId' => 'enumeration',
                'multiple' => 'Y',
                'editFormLabel' => [
                    'en' => 'List of characteristics',
                ],
                'enum' => [
                    ['value' => 'Characteristic 1', 'def' => 'N', 'sort' => 100],
                    ['value' => 'Characteristic 2', 'def' => 'Y', 'sort' => 200],
                ],
            ],
        ]
    );

    echo '<pre>';
    print_r($result);
    echo '</pre>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "userfieldconfig.add", b24.Params{
    	"moduleId": "crm",
    	"field": b24.Params{
    		"entityId":   "CRM_7",
    		"fieldName":  "UF_CRM_7_NEW_REST_LIST_2026",
    		"userTypeId": "enumeration",
    		"multiple":   "Y",
    		"editFormLabel": b24.Params{
    			"en": "List of characteristics",
    		},
    		"enum": []b24.Params{
    			{
    				"value": "Characteristic 1",
    				"def":   "N",
    				"sort":  100,
    			},
    			{
    				"value": "Characteristic 2",
    				"def":   "Y",
    				"sort":  200,
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("userfieldconfig.add: %w", err)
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
        "field": {
            "entityId": "CRM_7",
            "fieldName": "UF_CRM_7_NEW_REST_LIST_2026",
            "userTypeId": "enumeration",
            "multiple": "Y",
            "editFormLabel": {"en": "List of characteristics"},
            "enum": [
                {
                    "value": "Characteristic 1",
                    "def": "N",
                    "sort": 100
                },
                {
                    "value": "Characteristic 2",
                    "def": "Y",
                    "sort": 200
                }
            ]
        }
    });
    let result: Value = client.call_json("userfieldconfig.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "field": {
            "id": "6953",
            "entityId": "CRM_7",
            "fieldName": "UF_CRM_7_NEW_REST_LIST_2026",
            "userTypeId": "enumeration",
            "xmlId": null,
            "sort": "100",
            "multiple": "Y",
            "mandatory": "N",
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
                "en": "en",
                "ru": "ru"
            },
            "editFormLabel": {
                "en": "List of characteristics"
            },
            "listColumnLabel": {
                "en": null,
                "ru": null
            },
            "listFilterLabel": {
                "en": null,
                "ru": null
            },
            "errorMessage": {
                "en": null,
                "ru": null
            },
            "helpMessage": {
                "en": null,
                "ru": null
            },
            "enum": [
                {
                    "id": "3363",
                    "userFieldId": "6953",
                    "value": "Characteristic 1",
                    "def": "N",
                    "sort": "100",
                    "xmlId": "56dff18efcfe25f3bae0117a6b372567"
                },
                {
                    "id": "3365",
                    "userFieldId": "6953",
                    "value": "Characteristic 2",
                    "def": "Y",
                    "sort": "200",
                    "xmlId": "42e3ebcf5506a65283bf3bf510d8f05a"
                }
            ]
        }
    },
    "time": {
        "start": 1724239307.903115,
        "finish": 1724239308.567422,
        "duration": 0.6643068790435791,
        "processing": 0.20090818405151367,
        "date_start": "2024-08-21T12:21:47+01:00",
        "date_finish": "2024-08-21T12:21:48+01:00",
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
[`object`](../../../data-types.md) | Settings of the created custom field [(detailed description)](#result_field) ||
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
[`boolean`](../../../data-types.md) | Flag for multiple values (`Y`/`N`) ||
|| **mandatory**
[`boolean`](../../../data-types.md) | Flag for mandatory field (`Y`/`N`) ||
|| **showFilter**
[`boolean`](../../../data-types.md) | Flag for showing the field in the filter ||
|| **showInList**
[`boolean`](../../../data-types.md) | Flag for showing the field in the list ||
|| **editInList**
[`boolean`](../../../data-types.md) | Flag for editing in the list ||
|| **isSearchable**
[`boolean`](../../../data-types.md) | Flag for participation in search ||
|| **settings**
[`object`](../../../data-types.md) | Additional field settings [(detailed description)](#settings). The set of keys depends on `userTypeId` ||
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
[`object[]`](../../../data-types.md) | Value options. This field is returned only for `userTypeId = enumeration` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "Incorrect field ID"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `0` | `You are not allowed to create custom fields` | No permission to create fields for the object, `entityId` does not belong to the module from `moduleId` or the object does not exist, or the type from `userTypeId` cannot be created in this module ||
|| `0` | `Incorrect field ID` | `fieldName` is not passed or the code does not start with `UF_{entityId}_`, for example `UF_CRM_19_` for `entityId` = `CRM_19` ||
|| `0` | `The custom type is missing.` | `userTypeId` is not passed ||
|| `100` | `Could not find value for parameter {field}` | `field` is not passed ||
|| `0` | `The field UF_CRM_19_TEST for entity CRM_19 already exists.` | The object already has a field with this `fieldName` ||
|| `0` | `Error updating custom field settings` | The field was not created, and the system did not return a reason ||
|| `insufficient_scope` | `The current method required more scopes. (crm)` | The application or webhook does not have the scope of the module from `moduleId`. The missing scope is shown in parentheses ||
|| `0` | `No settings for UserFieldAccess` | The module from `moduleId` does not support the `userfieldconfig.*` methods or is not installed ||
|| `100` | `Could not find value for parameter {moduleId}` | `moduleId` is not passed ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./userfieldconfig-update.md)
- [{#T}](./userfieldconfig-get.md)
- [{#T}](./userfieldconfig-list.md)
- [{#T}](./userfieldconfig-delete.md)
- [{#T}](./userfieldconfig-get-types.md)