# Get a List of CRM Settings v 3.0 crm.settings.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a CRM administrator. A user with permission to read CRM items receives only the `crm.counter.activity_responsible.used` setting

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.settings.list` method returns the CRM settings available to the user, with their current values and a schema of allowed values.

## Method Parameters

No parameters.

The method always returns all settings available to the user with all fields: it ignores the `select`, `filter`, and `pagination` parameters without returning an error. To retrieve a single setting, use the [crm.settings.get](./crm-settings-get-rest-v3.md) method.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.settings.list`

{% endnote %}

The examples retrieve all settings and output the identifier, schema type, and current value of each one.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.settings.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.settings.list
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SettingSchema = {
      type: 'boolean' | 'integer' | 'string' | 'select' | 'multiSelect' | 'object'
      [key: string]: unknown
    }

    type SettingsListResult = {
      items: Array<{
        id: string
        value: unknown
        meta: {
          title: string
          description: string
          schema: SettingSchema
        }
      }>
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SettingsListResult>(
        'crm.settings.list',
        {},
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        for (const setting of response.getData()!.result.items) {
          console.info(setting.id, setting.meta.schema.type, setting.value)
        }
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function listSettings() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.settings.list',
            {},
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          for (const setting of response.getData().result.items) {
            console.info(setting.id, setting.meta.schema.type, setting.value)
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listSettings)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.settings.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={},
            prefer_version=3,
        )
        for setting in response["result"]["items"]:
            print(setting["id"], setting["meta"]["schema"]["type"], setting["value"])
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.settings.list',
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'crm.settings.list',
        {},
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.settings.list',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.settings.list", b24.Params{}, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.settings.list: %w", err)
    }

    var out struct {
    	Items []struct {
    		ID    string          `json:"id"`
    		Value json.RawMessage `json:"value"`
    		Meta  struct {
    			Title  string `json:"title"`
    			Schema struct {
    				Type string `json:"type"`
    			} `json:"schema"`
    		} `json:"meta"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, s := range out.Items {
    	fmt.Println(s.ID, s.Meta.Schema.Type, string(s.Value))
    }
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

The example shows settings with different schema types. The actual response contains all settings available to the user, and the `value` and `options` of the `crm.lead.conversion.completed_activity_provider_codes` setting are shortened in the example.

```json
{
    "result": {
        "items": [
            {
                "id": "crm.deal.opened",
                "value": true,
                "meta": {
                    "title": "Make new deals visible to everyone",
                    "description": "All employees can see the deal once it's created.",
                    "schema": {
                        "type": "boolean"
                    }
                }
            },
            {
                "id": "crm.deal.default_list_view",
                "value": 3,
                "meta": {
                    "title": "Default view for deals",
                    "description": "Defines how the \"Deals\" section appears when you first open it.",
                    "schema": {
                        "type": "select",
                        "options": [
                            {
                                "value": 1,
                                "title": "List",
                                "description": ""
                            },
                            {
                                "value": 3,
                                "title": "Deal kanban",
                                "description": ""
                            }
                        ]
                    }
                }
            },
            {
                "id": "crm.notifications.sender",
                "value": "bitrix24",
                "meta": {
                    "title": "Notification channel for customers",
                    "description": "Customers receive messages and reminders from CRM through the selected channel.",
                    "schema": {
                        "type": "select",
                        "options": [
                            {
                                "value": "auto",
                                "title": "Auto select",
                                "description": ""
                            },
                            {
                                "value": "bitrix24",
                                "title": "Bitrix24",
                                "description": ""
                            },
                            {
                                "value": "sms_provider",
                                "title": "SMS provider",
                                "description": ""
                            }
                        ]
                    }
                }
            },
            {
                "id": "crm.history.view_event_grouping_interval",
                "value": 60,
                "meta": {
                    "title": "Profile view grouping interval, minutes",
                    "description": "Groups views of the same profile within the specified interval into one history entry.",
                    "schema": {
                        "type": "integer",
                        "min": null,
                        "max": null,
                        "step": 1
                    }
                }
            },
            {
                "id": "crm.lead.conversion.completed_activity_provider_codes",
                "value": [
                    "CRM_TODO",
                    "CRM_MEETING"
                ],
                "meta": {
                    "title": "Complete activities automatically",
                    "description": "When a lead is closed, its open activities are completed and no longer included in the counters.",
                    "schema": {
                        "type": "multiSelect",
                        "options": [
                            {
                                "value": "CRM_TODO",
                                "title": "Activity",
                                "description": ""
                            },
                            {
                                "value": "CRM_MEETING",
                                "title": "Meeting",
                                "description": ""
                            },
                            {
                                "value": "VOXIMPLANT_CALL",
                                "title": "Call",
                                "description": ""
                            }
                        ]
                    }
                }
            },
            {
                "id": "crm.format.callto",
                "value": {
                    "format": 4,
                    "urlTemplate": "callto:[phone]",
                    "clickHandler": "",
                    "normalizeNumber": true
                },
                "meta": {
                    "title": "\"callto:\" link format",
                    "description": "",
                    "schema": {
                        "type": "object",
                        "fields": [
                            {
                                "id": "format",
                                "title": "Format for callto links",
                                "description": "Defines what happens when you click a phone number in a CRM profile.",
                                "required": true,
                                "schema": {
                                    "type": "select",
                                    "options": [
                                        {
                                            "value": 1,
                                            "title": "callto://111 222 555 333",
                                            "description": ""
                                        },
                                        {
                                            "value": 2,
                                            "title": "callto:111 222 555 333",
                                            "description": ""
                                        },
                                        {
                                            "value": 4,
                                            "title": "call via Bitrix24 telephony",
                                            "description": ""
                                        },
                                        {
                                            "value": 3,
                                            "title": "custom format",
                                            "description": ""
                                        }
                                    ]
                                }
                            },
                            {
                                "id": "urlTemplate",
                                "title": "callto URL template",
                                "description": "Uses the template to turn a phone number into a call link.",
                                "required": true,
                                "schema": {
                                    "type": "string",
                                    "minLength": null,
                                    "maxLength": null
                                }
                            },
                            {
                                "id": "clickHandler",
                                "title": "Handler for the onclick event on callto links",
                                "description": "Runs the specified script instead of dialing when you click the number.",
                                "required": true,
                                "schema": {
                                    "type": "string",
                                    "minLength": null,
                                    "maxLength": null
                                }
                            },
                            {
                                "id": "normalizeNumber",
                                "title": "Remove parentheses, spaces and hyphens from phone numbers",
                                "description": "Removes parentheses, spaces and hyphens from the phone number before sending it to Telephony.",
                                "required": true,
                                "schema": {
                                    "type": "boolean"
                                }
                            }
                        ]
                    }
                }
            }
        ]
    },
    "time": {
        "start": 1796972611,
        "finish": 1796972611.214537,
        "duration": 0.21453690528869629,
        "processing": 0,
        "date_start": "2026-12-11T08:43:31+01:00",
        "date_finish": "2026-12-11T08:43:31+01:00",
        "operating_reset_at": 1796973211,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data ||
|| **result.items**
[`object[]`](../../../data-types.md) | Array of settings available to the user. [Setting description](#item).

If the user has no access to any setting, the array is empty ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Setting {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../../data-types.md) | Setting identifier, for example, `crm.deal.default_list_view`. Written in lowercase ||
|| **value**
`boolean`, `integer`, `string`, `array`, or `object` | Current setting value. The value type is defined by the `meta.schema` schema ||
|| **meta**
[`object`](../../../data-types.md) | Title, description, and value schema. [Object description](#meta) ||
|#

#### The meta Object {#meta}

#|
|| **Name**
`type` | **Description** ||
|| **title**
[`string`](../../../data-types.md) | Setting title, as in the CRM interface ||
|| **description**
[`string`](../../../data-types.md) | Explanation of what the setting affects. If there is no explanation, an empty string ||
|| **schema**
[`object`](../../../data-types.md) | Value schema: the type and allowed values. [Schema description](#schema) ||
|#

#### Value Schema {#schema}

The `type` key is present in a schema of any type. The other keys depend on `type`.

#|
|| **Name**
`type` | **Description** ||
|| **type**
[`string`](../../../data-types.md) | Schema type.

Possible values:

- `boolean` — a boolean value, `true` or `false`
- `integer` — an integer
- `string` — a string
- `select` — a single value from the `options` list
- `multiSelect` — an array of values from the `options` list without duplicates. An empty array is allowed
- `object` — an object with the fields from the `fields` list ||
|| **min**
[`integer`](../../../data-types.md) | Minimum value, inclusive. Only for `integer`. If `null`, there is no lower limit ||
|| **max**
[`integer`](../../../data-types.md) | Maximum value, inclusive. Only for `integer`. If `null`, there is no upper limit ||
|| **step**
[`integer`](../../../data-types.md) | Value step. Only for `integer`. The step is counted from `min`, or from zero if `min` is `null` ||
|| **minLength**
[`integer`](../../../data-types.md) | Minimum string length in characters. Only for `string`. If `null`, there is no limit ||
|| **maxLength**
[`integer`](../../../data-types.md) | Maximum string length in characters. Only for `string`. If `null`, there is no limit ||
|| **options**
[`object[]`](../../../data-types.md) | Allowed values. Only for `select` and `multiSelect`. [Option description](#option) ||
|| **fields**
[`object[]`](../../../data-types.md) | Object fields. Only for `object`. [Field description](#field) ||
|#

#### Value Options {#option}

#|
|| **Name**
`type` | **Description** ||
|| **value**
`integer`, `string`, or `boolean` | The value to pass to `crm.settings.set`. Pass it with the same type as in the response: the number `3`, not the string `"3"` ||
|| **title**
[`string`](../../../data-types.md) | Option title ||
|| **description**
[`string`](../../../data-types.md) | Option explanation. If there is no explanation, an empty string ||
|#

#### Object Fields {#field}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../../data-types.md) | Field key in the setting value, for example, `urlTemplate` ||
|| **title**
[`string`](../../../data-types.md) | Field title ||
|| **description**
[`string`](../../../data-types.md) | Field explanation. If there is no explanation, an empty string ||
|| **required**
[`boolean`](../../../data-types.md) | Whether the field is required.

Possible values:

- `true` — the field is required
- `false` — the field is optional

The `crm.settings.set` method requires all object fields regardless of this flag ||
|| **schema**
[`object`](../../../data-types.md) | Field value schema in the same format. [Schema description](#schema) ||
|#

## Error Handling

HTTP status: **404**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION",
        "message": "Method \"crm.Settings.list\" was not found."
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Internal Error {#internal}

Error Code: `BITRIX_REST_V3_EXCEPTION_INTERNAL_INTERNALEXCEPTION`, HTTP status: **500**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Something's gone wrong | Bitrix24 could not read the settings. Repeat the request later ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.Settings.list` was not found | Write the method name in lowercase: `crm.settings.list` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-settings-get-rest-v3.md)
- [{#T}](./crm-settings-set-rest-v3.md)
- [{#T}](./crm-settings-field-list-rest-v3.md)
