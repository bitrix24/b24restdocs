# Update a Resource v 3.0 booking.resource.update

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

The `booking.resource.update` method updates the fields of an Online Booking resource. Fields that are not passed keep their previous values. The method does not change the work schedule — use the [booking.resource.slots.set](./slots/booking-resource-slots-set-rest-v3.md) method for that.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Resource identifier.

You can retrieve resource identifiers with the [booking.resource.list](./booking-resource-list-rest-v3.md) method ||
|| **fields***
[`object`](../../data-types.md) | New field values. The fields are the same as for the [booking.resource.add](./booking-resource-add-rest-v3.md#fields) method; none of them is required ||
|| **select**
[`array`](../../data-types.md) | List of fields to return in the response. [Resource fields](./booking-resource-get-rest-v3.md#item).

By default, the method returns all fields ||
|#

Only two fields accept `null`: `description` — the description is cleared, and `dealCategoryId` — the pipeline selection is cleared. For `null` in other fields, for example, in `name`, the method returns the "Invalid JSON field type." error. The method does not support the `filter` parameter.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.resource.update`

{% endnote %}

The examples change the description of resource `99`, prohibit booking overlaps, and select the default deal pipeline.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":99,"fields":{"description":"Second floor","isOverbookingAllowed":false,"dealCategoryId":0},"select":["id","name","description","isOverbookingAllowed","dealCategoryId"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resource.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":99,"fields":{"description":"Second floor","isOverbookingAllowed":false,"dealCategoryId":0},"select":["id","name","description","isOverbookingAllowed","dealCategoryId"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resource.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        id: number
        name: string
        description: string
        isOverbookingAllowed: boolean
        dealCategoryId: number
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resource.update',
        params: {
          id: 99,
          fields: {
            description: 'Second floor',
            isOverbookingAllowed: false,
            dealCategoryId: 0,
          },
          select: ['id', 'name', 'description', 'isOverbookingAllowed', 'dealCategoryId'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const { item } = response.getData()!.result
        console.info(item)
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
      async function callResourceUpdate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resource.update',
            params: {
              id: 99,
              fields: {
                description: 'Second floor',
                isOverbookingAllowed: false,
                dealCategoryId: 0,
              },
              select: ['id', 'name', 'description', 'isOverbookingAllowed', 'dealCategoryId'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const { item } = response.getData().result
          console.info(item)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callResourceUpdate)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resource.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 99,
                "fields": {
                    "description": "Second floor",
                    "isOverbookingAllowed": False,
                    "dealCategoryId": 0,
                },
                "select": ["id", "name", "description", "isOverbookingAllowed", "dealCategoryId"],
            },
            prefer_version=3,
        )
        print(response["result"]["item"])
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
                'booking.resource.update',
                [
                    'id' => 99,
                    'fields' => [
                        'description' => 'Second floor',
                        'isOverbookingAllowed' => false,
                        'dealCategoryId' => 0,
                    ],
                    'select' => ['id', 'name', 'description', 'isOverbookingAllowed', 'dealCategoryId'],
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'booking.resource.update',
        {
            id: 99,
            fields: {
                description: 'Second floor',
                isOverbookingAllowed: false,
                dealCategoryId: 0,
            },
            select: ['id', 'name', 'description', 'isOverbookingAllowed', 'dealCategoryId'],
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'booking.resource.update',
        [
            'id' => 99,
            'fields' => [
                'description' => 'Second floor',
                'isOverbookingAllowed' => false,
                'dealCategoryId' => 0,
            ],
            'select' => ['id', 'name', 'description', 'isOverbookingAllowed', 'dealCategoryId'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.resource.update", b24.Params{
    	"id":     99,
    	"fields": b24.Params{
    		"description":          "Second floor",
    		"isOverbookingAllowed": false,
    		"dealCategoryId":       0,
    	},
    	"select": []string{"id", "name", "description", "isOverbookingAllowed", "dealCategoryId"},
    })
    if err != nil {
    	return fmt.Errorf("booking.resource.update: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("the response has no item key")
    }

    var item struct {
    	ID                   int    `json:"id"`
    	Name                 string `json:"name"`
    	Description          string `json:"description"`
    	IsOverbookingAllowed bool   `json:"isOverbookingAllowed"`
    	DealCategoryID       int    `json:"dealCategoryId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 99,
        "fields": {
            "description": "Second floor",
            "isOverbookingAllowed": false,
            "dealCategoryId": 0
        },
        "select": [
            "id",
            "name",
            "description",
            "isOverbookingAllowed",
            "dealCategoryId"
        ]
    });
    let result: Value = client.call_json("booking.resource.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 99,
            "name": "W-test v3 Room 1",
            "description": "Second floor",
            "isOverbookingAllowed": false,
            "dealCategoryId": 0
        }
    },
    "time": {
        "start": 1797328437.629005,
        "finish": 1797328437.687711,
        "duration": 0.058706045150756836,
        "processing": 0.04527401924133301,
        "date_start": "2026-12-15T12:53:57+01:00",
        "date_finish": "2026-12-15T12:53:57+01:00",
        "operating_reset_at": 1797328980,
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
[`object`](../../data-types.md) | The resource after the update with the fields from `select`. [Resource fields](./booking-resource-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Invalid JSON field type.",
                "field": "name"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `fields` | Required field `fields` is missing | Pass the `fields` object ||
|| `-` | At least one of the required fields must be not empty: id, filter | Pass `id` ||
|| `id` | A positive integer identifier is required. | Pass `id` as a positive integer ||
|| `filter` | Filtering is not supported for this action. | Remove `filter` from the request: the method works with a single object by `id` ||
|| `slotSize` | Slot size must be between 1 and 2147483647 minutes. | Pass `slotSize` as an integer of `1` or greater ||
|| `skuIds` | Service does not exist. | Check the service identifiers with the [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) method ||
|| `name` | Invalid JSON field type. | Pass a value of the type specified in the fields table. Only `description` and `dealCategoryId` accept `null` ||
|| `templateTypeReminder` | Unknown notification template. | Pass a template from the list of possible values of the field ||
|| `senderCode` | Unknown notification sender. | Pass the code of a sending service available in Bitrix24 ||
|| `1013` | Error validating request object | There is no resource type with this `typeId`. Check the identifier with the [booking.resourcetype.list](./resource-type/booking-resourcetype-list-rest-v3.md) method ||
|#

#### Resource Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `999999` was not found | There is no resource with this `id`. Check the identifier with the [booking.resource.list](./booking-resource-list-rest-v3.md) method ||
|#

#### Unknown Field Error {#unknown-field}

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `ResourceDto` | Remove from `fields` the field that is not in the [parameter description](./booking-resource-add-rest-v3.md#fields) ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.resource.Update` was not found | Write the method name in lowercase: `booking.resource.update` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-resource-get-rest-v3.md)
- [{#T}](./booking-resource-add-rest-v3.md)
- [{#T}](./slots/booking-resource-slots-set-rest-v3.md)
- [{#T}](./index.md)
