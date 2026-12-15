# Get an Online Booking Object Field Description v 3.0 booking.[object].field.get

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

The `booking.<object>.field.get` method returns the description of an Online Booking object field by its name. The method name depends on the object — choose it from the table below.

## Method Name for the Object

#|
|| **Object** | **Method** | **Fields** ||
|| Booking | `booking.booking.field.get` | [Booking fields](./booking-booking-get-rest-v3.md#item) ||
|| Booking client | `booking.booking.client.field.get` | [Booking clients](./booking-booking-client-list-rest-v3.md) ||
|| Booking related object | `booking.booking.externaldata.field.get` | [Booking related objects](./booking-booking-externaldata-list-rest-v3.md) ||
|| Resource | `booking.resource.field.get` | [Resource fields](./booking-resource-get-rest-v3.md#item) ||
|| Resource schedule interval | `booking.resource.slots.field.get` | [Interval fields](./booking-resource-slots-list-rest-v3.md#slot) ||
|| Resource schedule exception | `booking.resource.dateslots.field.get` | [Exception fields](./booking-resource-dateslots-list-rest-v3.md#dateslots) ||
|| Resource type | `booking.resourcetype.field.get` | [Resource type fields](./booking-resourcetype-get-rest-v3.md#item) ||
|| Waitlist entry | `booking.waitlist.field.get` | [Entry fields](./booking-waitlist-get-rest-v3.md#item) ||
|| Waitlist entry client | `booking.waitlist.client.field.get` | [Entry clients](./booking-waitlist-client-list-rest-v3.md) ||
|| Waitlist entry related object | `booking.waitlist.externaldata.field.get` | [Entry related objects](./booking-waitlist-externaldata-list-rest-v3.md) ||
|| Client type | `booking.clienttype.field.get` | [Client types](./booking-clienttype-list-rest-v3.md) ||
|| Available interval | `booking.availability.field.get` | [Interval fields](./booking-availability-slots-rest-v3.md#slot) ||
|#

The method name is written in lowercase: `booking.resourcetype.field.get`, not `booking.resourceType.field.get`. If the name is written in a different case, the method returns the ["Method Not Found"](#method-not-found) error.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../data-types.md) | Field name, for example, `datePeriod`. The list of names is returned by the [booking.&lt;object&gt;.field.list](./booking-entity-field-list-rest-v3.md) method ||
|| **select**
[`array`](../../data-types.md) | List of description fields to return, for example, `["name", "type"]`. [Description fields](./booking-entity-field-list-rest-v3.md#item).

By default, the method returns all description fields ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.booking.field.get`

{% endnote %}

The examples retrieve the description of the booking `datePeriod` field. For another object, replace the method name according to the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"datePeriod"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.field.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"datePeriod","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.field.get
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        name: string
        type: string
        title: string
        description: string
        validationRules: unknown[]
        requiredGroups: string[]
        filterable: boolean
        sortable: boolean
        editable: boolean
        editableGroups: unknown[]
        multiple: boolean
        elementType: string | null
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.field.get',
        params: {
          name: 'datePeriod',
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
      async function callBookingFieldGet() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.field.get',
            params: {
              name: 'datePeriod',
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

      document.addEventListener('DOMContentLoaded', callBookingFieldGet)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.field.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "name": "datePeriod",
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
                'booking.booking.field.get',
                [
                    'name' => 'datePeriod',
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
        'booking.booking.field.get',
        {
            name: 'datePeriod',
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
        'booking.booking.field.get',
        [
            'name' => 'datePeriod',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.field.get", b24.Params{
    	"name": "datePeriod",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.booking.field.get: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("the response has no item key")
    }

    var item struct {
    	Name            string            `json:"name"`
    	Type            string            `json:"type"`
    	Title           string            `json:"title"`
    	Description     string            `json:"description"`
    	ValidationRules []json.RawMessage `json:"validationRules"`
    	RequiredGroups  []string          `json:"requiredGroups"`
    	Filterable      bool              `json:"filterable"`
    	Sortable        bool              `json:"sortable"`
    	Editable        bool              `json:"editable"`
    	EditableGroups  []json.RawMessage `json:"editableGroups"`
    	Multiple        bool              `json:"multiple"`
    	ElementType     json.RawMessage   `json:"elementType"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "name": "datePeriod",
            "type": "object",
            "title": "datePeriod",
            "description": "from/to: ISO 8601 moments; timeZoneFrom/timeZoneTo: matching IANA timezone names.",
            "validationRules": [],
            "requiredGroups": [
                "add",
                "createFromWaitList"
            ],
            "filterable": false,
            "sortable": false,
            "editable": true,
            "editableGroups": [],
            "multiple": false,
            "elementType": null
        }
    },
    "time": {
        "start": 1797328622.701796,
        "finish": 1797328622.719371,
        "duration": 0.01757502555847168,
        "processing": 0.0021250247955322266,
        "date_start": "2026-12-15T12:57:02+01:00",
        "date_finish": "2026-12-15T12:57:02+01:00",
        "operating_reset_at": 1797329220,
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
[`object`](../../data-types.md) | Field description with the fields from `select`. [Description fields](./booking-entity-field-list-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **404**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_REALISATION_EXCEPTION_FIELDNOTFOUNDEXCEPTION",
        "message": "Field \"foo\" was not found."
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
|| `-` | Field `foo` was not found | Check the name with the [booking.&lt;object&gt;.field.list](./booking-entity-field-list-rest-v3.md) method ||
|#

#### Unknown Field Error {#unknown-field}

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `DtoFieldDto` | Check the names in `select` against the [description fields table](./booking-entity-field-list-rest-v3.md#item) ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.booking.field.Get` was not found | Write the method name in lowercase: `booking.booking.field.get` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./booking-entity-field-list-rest-v3.md)
