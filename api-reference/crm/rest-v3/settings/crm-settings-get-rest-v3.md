# Get a CRM Setting by ID v 3.0 crm.settings.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a CRM administrator. A user with permission to read CRM items can also retrieve the `crm.counter.activity_responsible.used` setting

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.settings.get` method returns a CRM setting by its `id` identifier: the current value and the schema of allowed values.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`string`](../../../data-types.md) | Setting identifier, for example, `crm.deal.default_list_view`. The identifier is written in lowercase.

You can retrieve the identifiers of available settings with the [crm.settings.list](./crm-settings-list-rest-v3.md) method. Setting groups are described in the [overview of methods](./index.md#groups) ||
|#

The method always returns all setting fields: it ignores the `select` parameter without returning an error.

If there is no setting with this `id` in Bitrix24 or the user has no permission to read it, the method responds the same way — with the ["CRM setting not found"](#not-found) error.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.settings.get`

{% endnote %}

The examples retrieve the `crm.deal.default_list_view` setting — the default view of the deals section.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"crm.deal.default_list_view"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.settings.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"crm.deal.default_list_view","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.settings.get
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SettingGetResult = {
      item: {
        id: string
        value: unknown
        meta: {
          title: string
          description: string
          schema: {
            type: string
            options?: Array<{ value: unknown, title: string, description: string }>
          }
        }
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SettingGetResult>(
        'crm.settings.get',
        {
          id: 'crm.deal.default_list_view',
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info(item.meta.title, item.value, item.meta.schema.options)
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
      async function getSetting() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.settings.get',
            {
              id: 'crm.deal.default_list_view',
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info(item.meta.title, item.value, item.meta.schema.options)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getSetting)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.settings.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": "crm.deal.default_list_view",
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["meta"]["title"], item["value"], item["meta"]["schema"])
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
                'crm.settings.get',
                [
                    'id' => 'crm.deal.default_list_view',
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
        'crm.settings.get',
        {
            id: 'crm.deal.default_list_view',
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
        'crm.settings.get',
        [
            'id' => 'crm.deal.default_list_view',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.settings.get", b24.Params{
    	"id": "crm.deal.default_list_view",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.settings.get: %w", err)
    }

    var out struct {
    	Item struct {
    		ID    string          `json:"id"`
    		Value json.RawMessage `json:"value"`
    		Meta  struct {
    			Title  string `json:"title"`
    			Schema struct {
    				Type    string `json:"type"`
    				Options []struct {
    					Value json.RawMessage `json:"value"`
    					Title string          `json:"title"`
    				} `json:"options"`
    			} `json:"schema"`
    		} `json:"meta"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(out.Item.Meta.Title, string(out.Item.Value))
    for _, o := range out.Item.Meta.Schema.Options {
    	fmt.Println(string(o.Value), o.Title)
    }
    ```

{% endlist %}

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
        "finish": 1796972611.103518,
        "duration": 0.10351800918579102,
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
[`object`](../../../data-types.md) | Setting ||
|| **result.item.id**
[`string`](../../../data-types.md) | Setting identifier ||
|| **result.item.value**
`boolean`, `integer`, `string`, `array`, or `object` | Current setting value. The value type is defined by the `meta.schema` schema ||
|| **result.item.meta**
[`object`](../../../data-types.md) | The `title`, the `description`, and the value `schema`. [The meta object description](./crm-settings-list-rest-v3.md#meta), [schema description](./crm-settings-list-rest-v3.md#schema) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **404**

```json
{
    "error": {
        "code": "BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_SETTINGS_SETTINGNOTFOUNDEXCEPTION",
        "message": "CRM setting not found"
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Setting Not Found {#not-found}

Error Code: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_SETTINGS_SETTINGNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | CRM setting not found | There is no setting with this `id` in Bitrix24, the `id` is not written in lowercase, or the user has no permission to read the setting. Check the `id` with the [crm.settings.list](./crm-settings-list-rest-v3.md) method on behalf of the same user ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the setting `id` ||
|| `id` | Field value must not be empty | Pass a non-empty setting identifier ||
|| `id` | This request requires data type `string` in field `id` | Pass a single identifier as a string, not as an array ||
|#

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
|| `-` | Method `crm.Settings.get` was not found | Write the method name in lowercase: `crm.settings.get` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-settings-list-rest-v3.md)
- [{#T}](./crm-settings-set-rest-v3.md)
- [{#T}](./crm-settings-field-get-rest-v3.md)
