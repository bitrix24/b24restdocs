# Create an Item from a Recurring Item Template v 3.0 crm.[type].recurring.expose

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to add items of this CRM object type

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.recurring.expose` method immediately creates one item from a recurring item template, without waiting for the schedule, and returns the ID of the new item. The object type is set by the `<type>` segment of the method name.

The method also works for a paused template. Each call creates a new item and increments the template's `createdCount` counter. The template schedule does not change: the next creation date `nextExecutionDate` stays the same.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.recurring.expose` ||
|| Invoice | `crm.smartinvoice.recurring.expose` ||
|| SPA | `crm.smartprocess<entityTypeId>.recurring.expose`, for example `crm.smartprocess185.recurring.expose` ||
|#

The methods exist only for SPAs with the `isRecurringEnabled: true` setting. For an SPA, substitute its type ID `entityTypeId` in the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.recurring.expose`, rather than `crm.smartInvoice.recurring.expose`. A name with different capitalization returns the [Method Not Found](#method-not-found) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Template ID.

Template IDs can be retrieved with the [crm.&lt;type&gt;.recurring.list](./crm-entity-recurring-list-rest-v3.md) method ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.recurring.expose`

{% endnote %}

The examples create a deal from the recurring deal template `10235`. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10235}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.expose
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10235,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.recurring.expose
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type RecurringExposeResult = {
      id: number
    }

    try {
      const response = await $b24.actions.v3.call.make<RecurringExposeResult>({
        method: 'crm.deal.recurring.expose',
        params: {
          id: 10235,
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created item:', result.id)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function exposeRecurringTemplate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.recurring.expose',
            params: {
              id: 10235,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Created item:', result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', exposeRecurringTemplate)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.recurring.expose"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 10235,
            },
            prefer_version=3,
        )
        print(response["result"]["id"])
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

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.deal.recurring.expose',
                [
                    'id' => 10235,
                ],
                ApiVersion::v3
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```js
    BX24.callMethod(
        'crm.deal.recurring.expose',
        {
            id: 10235,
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.recurring.expose',
        [
            'id' => 10235,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.deal.recurring.expose", b24.Params{
    	"id": 10235,
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.expose: %w", err)
    }

    var result struct {
    	ID int `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.ID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 10235});
    let result: Value = client.call_json("crm.deal.recurring.expose", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "id": 10237
    },
    "time": {
        "start": 1797332706.382046,
        "finish": 1797332706.975018,
        "duration": 0.5929720401763916,
        "processing": 0.5446758270263672,
        "date_start": "2026-12-15T14:05:06+03:00",
        "date_finish": "2026-12-15T14:05:06+03:00",
        "operating_reset_at": 1797333240,
        "operating": 1.2713298797607422
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Response data object ||
|| **result.id**
[`integer`](../../../data-types.md) | ID of the created item. The item is returned by the [crm.&lt;type&gt;.get](../items/crm-entity-get-rest-v3.md) method ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 99999999 was not found."
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Template Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `99999999` was not found | Check `id`. The template does not exist, the ID belongs to a regular item rather than a template, or you have no permission for it ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the template `id` ||
|#

#### Item Is Already Being Created

Error Code: `RECURRING_EXPOSE_CONFLICT`, HTTP status: **409**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Another request is exposing this recurring template. Reload it before retrying | Retrieve the template again with the [crm.&lt;type&gt;.recurring.get](./crm-entity-recurring-get-rest-v3.md) method and check `createdCount` before retrying the call: another request is already creating an item from this template ||
|#

#### Feature Not Available on the Plan

Error Code: `FEATURE_NOT_AVAILABLE_ON_CURRENT_PLAN`, HTTP status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | This feature is not available on your current plan | Switch to a plan that includes recurring items ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.recurring.Expose` was not found | Write the method name in lowercase, for example, `crm.deal.recurring.expose` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-recurring-get-rest-v3.md)
- [{#T}](./crm-entity-recurring-update-rest-v3.md)
- [{#T}](../items/crm-entity-get-rest-v3.md)
