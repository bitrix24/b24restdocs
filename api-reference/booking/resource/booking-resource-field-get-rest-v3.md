# Get a Field Description of a Resource v 3.0 booking.resource.field.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `booking.resource.field.get` method returns the description of a single resource field by name.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../data-types.md) | Name of the field whose description you want to retrieve.

Possible values:

- `id`
- `name`
- `description`
- `typeId`
- `skuIds`
- `isInfoNotificationOn`
- `templateTypeInfo`
- `infoNotificationDelay`
- `isCancellationNotificationOn`
- `cancellationNotificationDelay`
- `isConfirmationNotificationOn`
- `templateTypeConfirmation`
- `confirmationNotificationDelay`
- `confirmationNotificationRepetitions`
- `confirmationNotificationRepetitionsInterval`
- `confirmationCounterDelay`
- `isReminderNotificationOn`
- `templateTypeReminder`
- `reminderNotificationDelay`
- `isFeedbackNotificationOn`
- `templateTypeFeedback`
- `isDelayedNotificationOn`
- `templateTypeDelayed`
- `delayedNotificationDelay`
- `delayedCounterDelay`
- `senderCode`
- `ownChannel`
- `isMain`
- `unavailableFrom`
- `unavailableUntil`
- `isOverbookingAllowed`
- `isDealCreationEnabled`
- `dealCategoryId`
- `slotSize`

The list of names is returned by the [booking.resource.field.list](./booking-resource-field-list-rest-v3.md) method ||
|| **select**
[`array`](../../data-types.md) | List of description fields to return, for example, `["name", "type"]`. [Description fields](./booking-resource-field-list-rest-v3.md#item).

By default, the method returns all description fields ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.resource.field.get`

{% endnote %}

The examples retrieve the description of the `name` field.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"name"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resource.field.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"name","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resource.field.get
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldGetResult = {
      item: {
        name: string
        type: string
        description: string | null
        filterable: boolean
        sortable: boolean
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<FieldGetResult>({
        method: 'booking.resource.field.get',
        params: {
          name: 'name',
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.item.name, result.item.description)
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
      async function getField() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resource.field.get',
            params: {
              name: 'name',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.item.name, result.item.description)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getField)
    </script>
    ```

- Python

    The `b24pysdk` SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    bitrix_token = client.get_token()

    method = "booking.resource.field.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "name": "name",
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result["item"]["name"], result["item"]["description"])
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
                'booking.resource.field.get',
                [
                    'name' => 'name',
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'booking.resource.field.get',
        {
            name: 'name',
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
        'booking.resource.field.get',
        [
            'name' => 'name',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.resource.field.get", b24.Params{
    	"name": "name",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.resource.field.get: %w", err)
    }

    var out struct {
    	Item struct {
    		Name        string `json:"name"`
    		Description string `json:"description"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(out.Item.Name, out.Item.Description)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"name": "name"});
    let result: Value = client.call_json("booking.resource.field.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "name": "name",
            "type": "string",
            "title": "name",
            "description": null,
            "validationRules": [],
            "requiredGroups": [
                "add"
            ],
            "filterable": true,
            "sortable": true,
            "editable": true,
            "editableGroups": [],
            "multiple": false,
            "elementType": null
        }
    },
    "time": {
        "start": 1797548691.618897,
        "finish": 1797548691.638247,
        "duration": 0.019350051879882812,
        "processing": 0.001989126205444336,
        "date_start": "2026-12-18T02:04:51+03:00",
        "date_finish": "2026-12-18T02:04:51+03:00",
        "operating_reset_at": 1797549240,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with response data ||
|| **result.item**
[`object`](../../data-types.md) | Field description. [Description fields](./booking-resource-field-list-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **404**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_REALISATION_EXCEPTION_FIELDNOTFOUNDEXCEPTION",
        "message": "Field \"unknownField\" was not found."
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `name` | Required field `name` is missing | Pass `name` ||
|#

#### Field Not Found {#field-not-found}

Error Code: `BITRIX_REST_V3_REALISATION_EXCEPTION_FIELDNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Field `unknownField` was not found | Pass a field name from the [booking.resource.field.list](./booking-resource-field-list-rest-v3.md) response ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `nameX` found in entity `DtoFieldDto` | Check the names in `select` against the [description fields table](./booking-resource-field-list-rest-v3.md#item) ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.Resource.field.get` was not found | Write the method name in lowercase: `booking.resource.field.get` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-resource-field-list-rest-v3.md)
- [{#T}](./booking-resource-list-rest-v3.md)
- [{#T}](./booking-resource-get-rest-v3.md)
- [{#T}](./index.md)
