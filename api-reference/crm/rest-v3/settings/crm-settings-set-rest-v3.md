# Update a CRM Setting v 3.0 crm.settings.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a CRM administrator. Some settings require additional permissions, which are described in the [overview of methods](./index.md#permissions)

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.settings.set` method updates the value of a single CRM setting and returns the setting with the new value.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`string`](../../../data-types.md) | Setting identifier, for example, `crm.deal.default_list_view`. The identifier is written in lowercase.

You can retrieve the identifiers of available settings with the [crm.settings.list](./crm-settings-list-rest-v3.md) method ||
|| **value***
`boolean`, `integer`, `string`, `array`, or `object` | New setting value. The value format is defined by the setting's `meta.schema` schema, which is returned by the [crm.settings.get](./crm-settings-get-rest-v3.md) and [crm.settings.list](./crm-settings-list-rest-v3.md) methods.

Value by schema type:

- `boolean` — `true` or `false`
- `integer` — an integer from `min` to `max` with the `step` step
- `string` — a string with a length from `minLength` to `maxLength`
- `select` — a single `value` from `options`
- `multiSelect` — an array of `value` values from `options` without duplicates; an empty array `[]` is allowed
- `object` — an object with all fields from `fields`. [Detailed schema description](./crm-settings-list-rest-v3.md#schema) ||
|#

The value is checked strictly by type: the string `"3"` instead of the number `3`, `1` or `"Y"` instead of `true`, and `null` cause a [validation error](#validation).

The value of an object setting is replaced in full. Pass all fields from `meta.schema.fields`, even those you do not change: without them, the method returns the `Required object field is missing.` error

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.settings.set`

{% endnote %}

The examples make kanban the default view of the deals section: the value `3` from `options` is passed to the `crm.deal.default_list_view` setting.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"crm.deal.default_list_view","value":3}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.settings.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"crm.deal.default_list_view","value":3,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.settings.set
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SettingSetResult = {
      item: {
        id: string
        value: unknown
        meta: {
          title: string
          description: string
          schema: Record<string, unknown>
        }
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SettingSetResult>(
        'crm.settings.set',
        {
          id: 'crm.deal.default_list_view',
          value: 3,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info('Saved:', item.id, item.value)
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
      async function setSetting() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.settings.set',
            {
              id: 'crm.deal.default_list_view',
              value: 3,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info('Saved:', item.id, item.value)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setSetting)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.settings.set"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": "crm.deal.default_list_view",
                "value": 3,
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print("Saved:", item["id"], item["value"])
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
                'crm.settings.set',
                [
                    'id' => 'crm.deal.default_list_view',
                    'value' => 3,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'crm.settings.set',
        {
            id: 'crm.deal.default_list_view',
            value: 3,
        },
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
        'crm.settings.set',
        [
            'id' => 'crm.deal.default_list_view',
            'value' => 3,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.settings.set", b24.Params{
    	"id":    "crm.deal.default_list_view",
    	"value": 3,
    })
    if err != nil {
    	return fmt.Errorf("crm.settings.set: %w", err)
    }

    var out struct {
    	Item struct {
    		ID    string          `json:"id"`
    		Value json.RawMessage `json:"value"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("Saved:", out.Item.ID, string(out.Item.Value))
    ```

{% endlist %}

### Example of Updating an Object Setting

The `crm.format.callto` setting is an object with four fields. Pass all of them, even if you change only one:

```bash
curl -X POST \
-H "Content-Type: application/json" \
-H "Accept: application/json" \
-d '{"id":"crm.format.callto","value":{"format":4,"urlTemplate":"callto:[phone]","clickHandler":"","normalizeNumber":true}}' \
https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.settings.set
```

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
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
        }
    },
    "time": {
        "start": 1796972611,
        "finish": 1796972611.187344,
        "duration": 0.18734407424926758,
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
|| **result.item**
[`object`](../../../data-types.md) | Setting after the update. The structure is the same as in the [crm.settings.get](./crm-settings-get-rest-v3.md) response ||
|| **result.item.id**
[`string`](../../../data-types.md) | Setting identifier ||
|| **result.item.value**
`boolean`, `integer`, `string`, `array`, or `object` | New setting value ||
|| **result.item.meta**
[`object`](../../../data-types.md) | The `title`, the `description`, and the value `schema`. [The meta object description](./crm-settings-list-rest-v3.md#meta), [schema description](./crm-settings-list-rest-v3.md#schema) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

After saving, the method reads the setting again to return it in the response. If the setting cannot be read, the method returns the ["CRM setting not found"](#not-found-after-set) error or an [internal error](#internal), but the new value is already saved and is not rolled back. Do not repeat the update after such an error: check the value with the [crm.settings.get](./crm-settings-get-rest-v3.md) or [crm.settings.list](./crm-settings-list-rest-v3.md) method.

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Value is not one of the allowed options.",
                "field": "value"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors {#validation}

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

The `field` field contains the path to the invalid value: `value` for the whole value or `value.<field>` for a field of an object setting, for example, `value.urlTemplate`. If there are several errors, the `validation` array contains all of them. For `null`, the method returns a value type error, for example, `Value must be a boolean.` or `Value is not one of the allowed options.`

According to the code, the method also returns the errors `String length is outside the allowed range.` — the string length is outside `minLength` and `maxLength`, and `Value does not match the required step.` — the number does not match the `step` step. Your Bitrix24 may have no settings with such limits: check `meta.schema`.

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the setting `id` ||
|| `id` | Field value must not be empty | Pass a non-empty setting identifier ||
|| `id` | This request requires data type `string` in field `id` | Pass a single identifier as a string, not as an array ||
|| `value` | Required field `value` is missing | Pass `value`, even if the value is an empty array ||
|| `value` | Value must be a boolean. | Pass `true` or `false`, not `1` or `"Y"` ||
|| `value` | Value must be an integer. | Pass an integer, not a string or a fractional number ||
|| `value` | Value is outside the allowed range. | Pass a number within `min` and `max` from `meta.schema` ||
|| `value` | Value is not one of the allowed options. | Pass one of the `options[].value` values from `meta.schema` of the same type: the number `3`, not the string `"3"` ||
|| `value` | Value must be a list. | For the `multiSelect` schema, pass an array, for example, `["CRM_TODO"]` ||
|| `value` | Value contains an item that is not one of the allowed options. | Keep only values from `options[].value` in the array ||
|| `value` | Value must not contain duplicate items. | Remove duplicates from the array ||
|| `value` | Value must be an object. | For the `object` schema, pass a JSON object ||
|| `value.urlTemplate` | Value must be a string. | Pass a string. An empty string `""` is allowed if the schema has no `minLength` ||
|| `value.urlTemplate` | Required object field is missing. | Pass all fields from `meta.schema.fields`, not only the ones you change ||
|| `value.foo` | Object contains an unknown field. | Remove fields that are not in `meta.schema.fields` ||
|#

#### Access Denied

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | The user has no permission to update this setting, or there is no setting with this `id` in Bitrix24. Check the `id` with the [crm.settings.list](./crm-settings-list-rest-v3.md) method and call the method on behalf of a CRM administrator ||
|#

#### Setting Not Found After Saving {#not-found-after-set}

Error Code: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_SETTINGS_SETTINGNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | CRM setting not found | The value is saved, but after saving the setting became unavailable for the user to read. Check the result with the [crm.settings.list](./crm-settings-list-rest-v3.md) method ||
|#

#### Internal Error {#internal}

Error Code: `BITRIX_REST_V3_EXCEPTION_INTERNAL_INTERNALEXCEPTION`, HTTP status: **500**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Something's gone wrong | The value could not be saved, or the setting could not be read after saving. Check the current value with the [crm.settings.get](./crm-settings-get-rest-v3.md) method and repeat the update only if the value has not changed ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.Settings.set` was not found | Write the method name in lowercase: `crm.settings.set` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-settings-get-rest-v3.md)
- [{#T}](./crm-settings-list-rest-v3.md)
- [{#T}](./crm-settings-field-list-rest-v3.md)
