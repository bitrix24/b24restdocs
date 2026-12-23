# Register a New Automation Rule bizproc.robot.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`bizproc`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `bizproc.robot.add` registers a new Automation rule.

It works only in the context of an [application](../../../settings/app-installation/index.md).

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **CODE*** 
[`string`](../../data-types.md) | Internal identifier of the Automation rule. It must be unique among the application's Automation rules and workflow actions: if the application already has a workflow action with this `CODE`, the method returns the `ERROR_ACTIVITY_ALREADY_INSTALLED` error.

Allowed characters are `a-z`, `A-Z`, `0-9`, dot, hyphen, and underscore `_` ||
|| **HANDLER*** 
[`string`](../../data-types.md) | Handler URL to which Bitrix24 sends the Automation rule data via the queue server.

It must start with `http://` or `https://`, and the host name must contain a dot, for example, `https://example.com/robot.php` ||
|| **AUTH_USER_ID** 
[`integer`](../../data-types.md) | Identifier of the user whose token Bitrix24 passes to the handler by default. An administrator can select a different user in the Automation rule settings. If the parameter is not passed, no user is set ||
|| **USE_SUBSCRIPTION** 
[`boolean`](../../data-types.md) | Should the Automation rule wait for a response from the application? Possible values:
- `Y` — yes
- `N` — no

If the parameter is not passed, the Automation rule does not wait for a response by default, and waiting can be enabled in its settings. The `Y` value enables waiting for all runs of the Automation rule, and `N` disables it ||
|| **NAME*** 
[`string` \| `object`](../../data-types.md) | Name of the Automation rule.

It can be a string or an associative array of localized strings like:

```js
'NAME': {
    'de': 'Automatisierungsregel Name',
    'en': 'Automation rule name',
    ...
},
``` ||
|| **DESCRIPTION** 
[`string` \| `object`](../../data-types.md) | Description of the Automation rule.

It can be a string or an associative array of localized strings like:

```js
'DESCRIPTION': {
    'de': 'Beschreibung der Automatisierungsregel',
    'en': 'Automation rule description',
    ...
},
``` ||
|| **PROPERTIES** 
[`object`](../../data-types.md) | Object with parameters of the Automation rule. Contains objects, each describing a [parameter of the Automation rule](#property).

The system name of the parameter must start with a letter and can contain characters `a-z`, `A-Z`, `0-9`, and underscore `_` ||
|| **RETURN_PROPERTIES** 
[`object`](../../data-types.md) | Object with additional results of the Automation rule. Contains objects, each describing a [parameter of the Automation rule](#property).

The application returns the values of these parameters using the [bizproc.event.send](./bizproc-event-send.md) method, and they become available to subsequent steps. Whether to wait for a response is set by the `USE_SUBSCRIPTION` parameter.

The system name of the parameter must start with a letter and can contain characters `a-z`, `A-Z`, `0-9`, and underscore `_` ||
|| **DOCUMENT_TYPE** 
[`array`](../../data-types.md) | Document type that will determine the data types for the `PROPERTIES` and `RETURN_PROPERTIES` parameters. Consists of three string-type elements:
- module identifier
- object identifier
- document type

Possible value options:

- CRM Module
    `['crm', 'CCrmDocumentLead', 'LEAD']` — leads
    `['crm', 'CCrmDocumentDeal', 'DEAL']` — deals
    `['crm', 'Bitrix\Crm\Integration\BizProc\Document\Quote', 'QUOTE']` — estimates
    `['crm', 'Bitrix\Crm\Integration\BizProc\Document\SmartInvoice', 'SMART_INVOICE']` — invoices
    `['crm', 'Bitrix\Crm\Integration\BizProc\Document\Dynamic', 'DYNAMIC_XXX']` — SPAs, where XXX is the identifier of the SPA

||
|| **FILTER** 
[`object`](../../data-types.md) | Object with rules to limit the Automation rule by document type and edition.

It may contain keys:
- `INCLUDE` — array of rules where the Automation rule will be displayed
- `EXCLUDE` — array of rules where the Automation rule will be hidden

Each rule in the array can be a string or an array of document types in full or partial form.

To limit Automation rules by Bitrix24 edition, specify:
- `b24` — for cloud
- `box` — for on-premise

Examples:
1. Exclude the Automation rule for on-premise Bitrix24
    ```js
    'FILTER': {
        EXCLUDE: [ 'box' ]
    }
    ```
2. Display the Automation rule only for deals and leads in CRM
    ```js
    'FILTER': {
        INCLUDE: [
            ['crm', 'CCrmDocumentDeal'],
            ['crm', 'CCrmDocumentLead']
        ]
    }
    ```
||
|| **USE_PLACEMENT** 
[`boolean`](../../data-types.md) | Allows opening additional settings for the Automation rule in the application slider. Possible values:
- `Y` — yes
- `N` — no

Default is `N` ||
|| **PLACEMENT_HANDLER**
[`string`](../../data-types.md) | URL of the placement handler on the application side. Required if `USE_PLACEMENT = 'Y'`. It is validated the same way as `HANDLER`. Each Automation rule and workflow action of the application must have its own URL ||
|#

### Object PROPERTY {#property}

#| 
|| **Name**
`type` | **Description** ||
|| **Name***
[`string` \| `object`](../../data-types.md) | Name of the parameter. Without it, the method returns the `Empty property NAME` error ||
|| **Description** 
[`string` \| `object`](../../data-types.md) | Description of the parameter ||
|| **Type** 
[`string`](../../data-types.md) | Type of the parameter. Basic values:
  - `bool` — yes or no
  - `date` — date
  - `datetime` — date and time
  - `double` — number
  - `file` — file
  - `int` — integer
  - `select` — list
  - `string` — string
  - `text` — text
  - `user` — user ||
|| **Options** 
[`object`](../../data-types.md) | Options for a list-type parameter, `Type: 'select'`. The key is the option value, and the value is its title:

```js
{
    'value1': 'title1',
    'value2': 'title2',
    'value3': 'title3',
    'value4': 'title4'
}
```
||
|| **Required** 
[`boolean`](../../data-types.md) | Parameter requirement. Possible values:
- `Y` — yes
- `N` — no ||
|| **Multiple** 
[`boolean`](../../data-types.md) | Parameter multiplicity. Possible values:
- `Y` — yes
- `N` — no ||
|| **Default** 
[`any`](../../data-types.md) | Default value of the parameter. For `Type = 'select'`, specify the key from `Options`.

For a parameter in `RETURN_PROPERTIES`, this value is kept if [bizproc.event.send](./bizproc-event-send.md#empty-value) does not pass the key of this parameter or passes `null` ||
|#

#### Examples of Objects

Below are examples of `PROPERTY` objects for different parameter types.

- `select`

  ```js
  'docType': {
      'Name': {
          'de': 'Dokumenttyp',
          'en': 'Document type'
      },
      'Required': 'Y',
      'Multiple': 'N',
      'Default': 'pdf',
      'Type': 'select',
      'Options': {
          'pdf': 'PDF',
          'docx': 'DOCX'
      }
  }
  ```

- `bool`

  ```js
  'saveDoc': {
      'Name': {
          'de': 'Dokument speichern',
          'en': 'Save document'
      },
      'Description': {
          'de': 'Ordnen Sie eine fortlaufende Nummer zu',
          'en': 'Assign a sequential number'
      },
      'Type': 'bool',
      'Required': 'Y',
      'Multiple': 'N',
      'Default': 'Y'
  }
  ```

- `file`

  ```js
  'attachment': {
      'Name': {
          'de': 'Datei',
          'en': 'File'
      },
      'Description': {
          'de': 'Datei zum Senden',
          'en': 'File to send'
      },
      'Type': 'file',
      'Required': 'N',
      'Multiple': 'Y'
  }
  ```

- `string`

  ```js
  'Parameters': {
      'Name': {
          'de': 'Vorlagenparameter',
          'en': 'Template\'s parameters'
      },
      'Description': {
          'de': 'ParamID={=ParamValue}',
          'en': 'ParamID={=ParamValue}'
      },
      'Type': 'string',
      'Required': 'N',
      'Multiple': 'Y'
  }
  ```

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CODE":"test_robot","HANDLER":"https://example.com/robot.php","AUTH_USER_ID":1,"USE_SUBSCRIPTION":"Y","NAME":"Send Message","PROPERTIES":{"datetime":{"Name":"When","Type":"datetime"},"text":{"Name":"Text","Type":"text"},"user":{"Name":"To","Type":"user","Default":"Author;"}},"FILTER":{"INCLUDE":[["crm","CCrmDocumentDeal"],["crm","CCrmDocumentLead"]]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.robot.add
    ```

- JS

    ```js
    try
    {
        const response = await $b24.actions.v2.call.make({
            method: 'bizproc.robot.add',
            params: {
                'CODE': 'test_robot',
                'HANDLER': 'https://example.com/robot.php',
                'AUTH_USER_ID': 1,
                'USE_SUBSCRIPTION': 'Y',
                'NAME': 'Send Message',
                'PROPERTIES': {
                    'datetime': {
                        'Name': 'When',
                        'Type': 'datetime'
                    },
                    'text': {
                        'Name': 'Text',
                        'Type': 'text'
                    },
                    'user': {
                        'Name': 'To',
                        'Type': 'user',
                        'Default': 'Author;'
                    }
                },
                'FILTER': {
                    INCLUDE: [
                        ['crm', 'CCrmDocumentDeal'],
                        ['crm', 'CCrmDocumentLead']
                    ]
                }
            }
        });

        if (!response.isSuccess)
            console.error(response.getErrorMessages().join('; '));
        else
            console.log('Success:', response.getData().result);
    }
    catch( error )
    {
        alert("Error: " + error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.bizproc.robot.add(
            code="test_robot",
            handler="https://example.com/robot.php",
            name="Send a message",
            auth_user_id=1,
            use_subscription=True,
            properties={
                "datetime": {
                    "Name": "At what time",
                    "Type": "datetime",
                },
                "text": {
                    "Name": "Text",
                    "Type": "text",
                },
                "user": {
                    "Name": "To",
                    "Type": "user",
                    "Default": "Author;",
                },
            },
            filter={
                "INCLUDE": [
                    [
                        "crm",
                        "CCrmDocumentDeal",
                    ],
                    [
                        "crm",
                        "CCrmDocumentLead",
                    ],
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
    try {
        $result = $serviceBuilder
            ->getBizProcScope()
            ->robot()
            ->add(
                'robot_code', // string $code
                'https://example.com/handler', // string $handlerUrl
                1, // int $b24AuthUserId
                ['en' => 'Robot Name'], // array $localizedRobotName
                true, // bool $isUseSubscription
                [], // array $properties
                false, // bool $isUsePlacement
                [] // array $returnProperties
            );

        if ($result->isSuccess()) {
            print_r($result->getCoreResponse()->getResponseData()->getResult());
        } else {
            print("Failed to add Automation rule.");
        }
    } catch (Throwable $e) {
        print("Error: " . $e->getMessage());
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'bizproc.robot.add',
        {
            'CODE': 'test_robot',
            'HANDLER': 'https://example.com/robot.php',
            'AUTH_USER_ID': 1,
            'USE_SUBSCRIPTION': 'Y',
            'NAME': 'Send Message',
            'PROPERTIES': {
                'datetime': {
                    'Name': 'When',
                    'Type': 'datetime'
                },
                'text': {
                    'Name': 'Text',
                    'Type': 'text'
                },
                'user': {
                    'Name': 'To',
                    'Type': 'user',
                    'Default': 'Author;'
                }
            },
            'FILTER': {
                INCLUDE: [
                    ['crm', 'CCrmDocumentDeal'],
                    ['crm', 'CCrmDocumentLead']
                ]
            }
        },
        function(result)
        {
            if(result.error())
                alert("Error: " + result.error());
            else
                alert("Success: " + result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'bizproc.robot.add',
        [
            'CODE' => 'test_robot',
            'HANDLER' => 'https://example.com/robot.php',
            'AUTH_USER_ID' => 1,
            'USE_SUBSCRIPTION' => 'Y',
            'NAME' => 'Send Message',
            'PROPERTIES' => [
                'datetime' => [
                    'Name' => 'When',
                    'Type' => 'datetime'
                },
                'text' => [
                    'Name' => 'Text',
                    'Type' => 'text'
                },
                'user' => [
                    'Name' => 'To',
                    'Type' => 'user',
                    'Default' => 'Author;'
                ]
            ],
            'FILTER' => [
                'INCLUDE' => [
                    ['crm', 'CCrmDocumentDeal'],
                    ['crm', 'CCrmDocumentLead']
                ]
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
    res, err := client.Core().Call(ctx, "bizproc.robot.add", b24.Params{
    	"CODE":             "test_robot",
    	"HANDLER":          "https://example.com/robot.php",
    	"AUTH_USER_ID":     1,
    	"USE_SUBSCRIPTION": "Y",
    	"NAME":             "Send Message",
    	"PROPERTIES": b24.Params{
    		"datetime": b24.Params{
    			"Name": "When",
    			"Type": "datetime",
    		},
    		"text": b24.Params{
    			"Name": "Text",
    			"Type": "text",
    		},
    		"user": b24.Params{
    			"Name":    "To",
    			"Type":    "user",
    			"Default": "Author;",
    		},
    	},
    	"FILTER": b24.Params{
    		"INCLUDE": []any{
    			[]string{"crm", "CCrmDocumentDeal"},
    			[]string{"crm", "CCrmDocumentLead"},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("bizproc.robot.add: %w", err)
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
        "CODE": "test_robot",
        "HANDLER": "https://example.com/robot.php",
        "AUTH_USER_ID": 1,
        "USE_SUBSCRIPTION": "Y",
        "NAME": "Send Message",
        "PROPERTIES": {
            "datetime": {"Name": "When", "Type": "datetime"},
            "text": {"Name": "Text", "Type": "text"},
            "user": {"Name": "To", "Type": "user", "Default": "Author;"}
        },
        "FILTER": {
            "INCLUDE": [
                ["crm", "CCrmDocumentDeal"],
                ["crm", "CCrmDocumentLead"]
            ]
        }
    });
    let result: Value = client.call_json("bizproc.robot.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1738148752.692647,
        "finish": 1738148752.749058,
        "duration": 0.056411027908325195,
        "processing": 0.018677949905395508,
        "date_start": "2025-01-29T14:05:52+01:00",
        "date_finish": "2025-01-29T14:05:52+01:00",
        "operating_reset_at": 1738149352,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result** 
[`boolean`](../../data-types.md) | Returns `true` if the Automation rule was successfully added ||
|| **time** 
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ERROR_ACTIVITY_VALIDATION_FAILURE",
    "error_description": "Empty activity code!"
}
```

{% include notitle [Error Handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | Application context is required ||
|| `403` | `ACCESS_DENIED` | Access denied! | The method was called by a non-administrator ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Empty data! | Required fields are not provided ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Empty activity code! | Automation rule code is not specified ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Wrong activity code! | Invalid Automation rule code ||
|| `400` | `ERROR_UNSUPPORTED_PROTOCOL` | Unsupported handler protocol | Invalid handler protocol http, https ||
|| `400` | `ERROR_WRONG_HANDLER_URL` | Wrong handler URL | Invalid handler URL ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Empty activity NAME! | Automation rule name is not specified ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Wrong properties array! | The `PROPERTIES` or `RETURN_PROPERTIES` parameters are specified incorrectly ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Wrong property key (\<key\>)! | Invalid property identifier ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Empty property NAME (\<key\>)! | Property name is not specified ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Wrong activity FILTER! | Invalid filter ||
|| `400` | `ERROR_ACTIVITY_VALIDATION_FAILURE` | Wrong activity DOCUMENT_TYPE! | Invalid `DOCUMENT_TYPE` ||
|| `400` | `ERROR_ACTIVITY_ALREADY_INSTALLED` | Activity or Robot already installed! | The application already has an Automation rule or workflow action with this `CODE` ||
|| `400` | `ERROR_ACTIVITY_ADD_FAILURE` | Activity or Robot already added! | The Automation rule has already been added ||
|| `400` | `ERROR_ACTIVITY_ADD_FAILURE` | Activity save error! | Failed to retain the Automation rule due to a system error ||
|| `400` | `ERROR_CORE` | Unable to set placement handler: Handler already binded | The URL is already used by the settings handler of another Automation rule or workflow action of this application: each `CODE` must have its own URL ||
|| `400` | `ERROR_CORE` | Unable to set placement handler: \<error text\> | Failed to retain the placement handler ||
|#

{% include [System Errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./bizproc-robot-update.md)
- [{#T}](./bizproc-robot-list.md)
- [{#T}](./bizproc-robot-delete.md)
- [{#T}](./bizproc-event-send.md)
