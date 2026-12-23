# Update a Recurring Item Template v 3.0 crm.[type].recurring.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to edit items of this CRM object type

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.recurring.update` method updates a recurring item template: the item fields, the schedule, and the settings for new items. With `isActive`, the method pauses and resumes the schedule. The object type is set by the `<type>` segment of the method name.

The method changes only the passed fields:

- `schedule` is replaced as a whole: pass all fields of the required schedule kind
- in `onCreate`, each passed setting, for example, `closeDate`, is replaced as a whole; the others are retained
- `isActive: false` pauses the template: `nextExecutionDate` becomes `null`. `isActive: true` resumes it

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.recurring.update` ||
|| Invoice | `crm.smartinvoice.recurring.update` ||
|| SPA | `crm.smartprocess<entityTypeId>.recurring.update`, for example, `crm.smartprocess185.recurring.update` ||
|#

These methods are available only for SPAs with the `isRecurringEnabled: true` setting. For an SPA, the method name includes the type ID `entityTypeId`. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.recurring.update`, not `crm.smartInvoice.recurring.update`. If the name is written in a different case, the method returns the [Method Not Found](#method-not-found) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Template ID.

Template IDs can be retrieved with the [crm.&lt;type&gt;.recurring.list](./crm-entity-recurring-list-rest-v3.md) method ||
|| **fields***
[`object`](../../../data-types.md) | Fields to update. Accepts the same fields as the [crm.&lt;type&gt;.recurring.add](./crm-entity-recurring-add-rest-v3.md#fields) method, all optional, as well as `isActive` with the value `true` or `false` ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.recurring.update`

{% endnote %}

The examples pause the recurring deal template `10235`. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10235,"fields":{"isActive":false}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10235,"fields":{"isActive":false},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.recurring.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type RecurringUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<RecurringUpdateResult>({
        method: 'crm.deal.recurring.update',
        params: {
          id: 10235,
          fields: {
            isActive: false,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Template updated:', result.result)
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
      async function pauseRecurringTemplate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.recurring.update',
            params: {
              id: 10235,
              fields: {
                isActive: false,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Template updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', pauseRecurringTemplate)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.recurring.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 10235,
                "fields": {
                    "isActive": False,
                },
            },
            prefer_version=3,
        )
        print(response["result"]["result"])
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
                'crm.deal.recurring.update',
                [
                    'id' => 10235,
                    'fields' => [
                        'isActive' => false,
                    ],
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
        'crm.deal.recurring.update',
        {
            id: 10235,
            fields: {
                isActive: false,
            },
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
        'crm.deal.recurring.update',
        [
            'id' => 10235,
            'fields' => [
                'isActive' => false,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.deal.recurring.update", b24.Params{
    	"id": 10235,
    	"fields": b24.Params{
    		"isActive": false,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.update: %w", err)
    }

    var result struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 10235, "fields": {"isActive": false}});
    let result: Value = client.call_json("crm.deal.recurring.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1797332707.507221,
        "finish": 1797332707.636803,
        "duration": 0.12958192825317383,
        "processing": 0.07018113136291504,
        "date_start": "2026-12-15T14:05:07+03:00",
        "date_finish": "2026-12-15T14:05:07+03:00",
        "operating_reset_at": 1797333300,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Response data object ||
|| **result.result**
[`boolean`](../../../data-types.md) | `true` if the template has been updated ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

The new values and the next creation date are returned by the [crm.&lt;type&gt;.recurring.get](./crm-entity-recurring-get-rest-v3.md) method.

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Email settings are available for Smart Invoice only.",
                "field": "onCreate.email"
            }
        ]
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Template Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `99999999` was not found | Check `id`. The template does not exist, it is a regular item rather than a template, or you do not have permission to edit it ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the template `id` ||
|| `schedule` | Schedule fields do not match the selected mode | Pass `repeat` or `once` in `schedule.mode` along with the fields of that schedule kind ||
|| `schedule.end` | The end field does not match the selected schedule mode | Pass the entire schedule; for `repeat`, include `end` ||
|| `onCreate.categoryId` | The instance category is unavailable | Pass a pipeline from the [crm.&lt;type&gt;.category.list](../categories/crm-entity-category-list-rest-v3.md) method ||
|| `onCreate.email` | Email settings are available for Smart Invoice only | Do not pass `email` in a deal or SPA template ||
|#

The other field errors are the same as for the [crm.&lt;type&gt;.recurring.add](./crm-entity-recurring-add-rest-v3.md#validation) method.

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `RecurringTemplateEntityTypeDealDto` | Check the field names with the `crm.<type>.recurring.field.list` method ||
|#

#### Schedule Is Being Restored

Error Code: `RECURRING_SCHEDULE_REPAIR_CONFLICT`, HTTP status: **409**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Another request is restoring or has already restored the schedule. Reload the template before retrying | Retrieve the template again with the [crm.&lt;type&gt;.recurring.get](./crm-entity-recurring-get-rest-v3.md) method and repeat the request ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.recurring.Update` was not found | Write the method name in lowercase, for example, `crm.deal.recurring.update` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-recurring-get-rest-v3.md)
- [{#T}](./crm-entity-recurring-add-rest-v3.md)
- [{#T}](./crm-entity-recurring-expose-rest-v3.md)
