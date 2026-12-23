# Retrieve Fields of a Timeline Record Binding with a CRM Entity crm.timeline.bindings.fields

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

Retrieves the description of the fields of the binding between a timeline record and a CRM entity.

The method helps check the composition of the fields and whether they are required before adding a binding, and retrieve their names in the interface language.

## Method Parameters

No parameters.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.timeline.bindings.fields
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.timeline.bindings.fields
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldInfo = {
      type: string
      isRequired: boolean
      isReadOnly: boolean
      isImmutable: boolean
      isMultiple: boolean
      isDynamic: boolean
      title: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BindingsFieldsResult = Record<string, FieldInfo>

    try {
      const response = await $b24.actions.v2.call.make<BindingsFieldsResult>({
        method: 'crm.timeline.bindings.fields',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(Object.keys(result), result['OWNER_ID'])
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@2/dist/umd/index.min.js"></script>
    <script>
      async function getTimelineBindingsFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.timeline.bindings.fields',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(Object.keys(result), result['OWNER_ID'])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTimelineBindingsFields)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.timeline.bindings.fields().response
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
        $response = $b24Service
            ->core
            ->call(
                'crm.timeline.bindings.fields'
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching timeline bindings fields: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.timeline.bindings.fields",
        {},
        result => {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.dir(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.timeline.bindings.fields'
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.timeline.bindings.fields", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.timeline.bindings.fields: %w", err)
    }

    keys, ok := b24.Keys(res.Result)
    if !ok {
    	return fmt.Errorf("expected an object in the response")
    }
    fmt.Println("fields in response:", len(keys))
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("crm.timeline.bindings.fields", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "OWNER_ID": {
            "type": "integer",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": true,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Timeline record ID"
        },
        "ENTITY_ID": {
            "type": "integer",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": true,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Element ID"
        },
        "ENTITY_TYPE": {
            "type": "string",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": true,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Element type"
        }
    },
    "time": {
        "start": 1715091541.642592,
        "finish": 1715091541.730599,
        "duration": 0.08800697326660156,
        "date_start": "2024-05-03T17:19:01+03:00",
        "date_finish": "2024-05-03T17:19:01+03:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root element of the response. The key is the name of a binding field from the [fields list](#fields), and the value is an object with the [field description](#field-description) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Fields List {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **OWNER_ID**
[`integer`](../../../data-types.md) | Identifier of the timeline record. Obtain it from the response of the method [crm.timeline.comment.add](../comments/crm-timeline-comment-add.md) or [crm.timeline.logmessage.add](../logmessage/crm-timeline-logmessage-add.md), or retrieve it from the list using the method [crm.timeline.comment.list](../comments/crm-timeline-comment-list.md) or [crm.timeline.logmessage.list](../logmessage/crm-timeline-logmessage-list.md). Required, immutable ||
|| **ENTITY_ID**
[`integer`](../../../data-types.md) | Identifier of the CRM entity to which the timeline record is bound. Required, immutable ||
|| **ENTITY_TYPE**
[`string`](../../../data-types.md) | String code of the CRM object type `entityTypeName` to which the timeline record is bound. Required, immutable. Possible values:
- `lead` — lead
- `deal` — deal
- `contact` — contact
- `company` — company
- `quote` — quote
- `smart_invoice` — invoice
- `order` — order
- `activity` — activity
- `dynamic_<entityTypeId>` — smart process item, for example `dynamic_128`

The method [crm.timeline.bindings.bind](./crm-timeline-bindings-bind.md) also accepts other CRM object types, for example `invoice` — an invoice in the old format. How the string type codes are structured is described in the section [CRM Object Type](../../data-types.md#object_type) ||
|#

The field types describe the values accepted by the method [crm.timeline.bindings.bind](./crm-timeline-bindings-bind.md). In the response of the method [crm.timeline.bindings.list](./crm-timeline-bindings-list.md), the values of all three fields are returned as strings.

#### Field Description {#field-description}

#|
|| **Name**
`type` | **Description** ||
|| **type**
[`string`](../../../data-types.md) | Type of the field value: `integer` or `string` ||
|| **isRequired**
[`boolean`](../../../data-types.md) | Whether the field is required ||
|| **isReadOnly**
[`boolean`](../../../data-types.md) | Whether the field is read-only ||
|| **isImmutable**
[`boolean`](../../../data-types.md) | Whether the field cannot be changed after the binding is created. To change a binding, remove it with the method [crm.timeline.bindings.unbind](./crm-timeline-bindings-unbind.md) and create it again ||
|| **isMultiple**
[`boolean`](../../../data-types.md) | Whether the field is multiple ||
|| **isDynamic**
[`boolean`](../../../data-types.md) | Whether the field is a custom field. For binding fields, it is always `false` ||
|| **title**
[`string`](../../../data-types.md) | Name of the field in the interface language ||
|#

## Error Handling

The method has no errors of its own: it takes no parameters, and the composition of the fields is the same in any Bitrix24. Only system errors are possible, for example, in case of invalid authorization.

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-timeline-bindings-bind.md)
- [{#T}](./crm-timeline-bindings-list.md)
- [{#T}](./crm-timeline-bindings-unbind.md)
- [{#T}](./index.md)
