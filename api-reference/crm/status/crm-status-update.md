# Update CRM Status Element crm.status.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: User with CRM administrator rights

{% note warning "DEPRECATED" %}

The development of this method has been halted. For directories, please use the REST 3.0 method [crm.dictionary.&lt;directory&gt;.update](../rest-v3/dictionaries/crm-dictionary-update-rest-v3.md), for stages of deals and SPAs, use [crm.&lt;type&gt;.category.stage.update](../rest-v3/categories/crm-entity-category-stage-update-rest-v3.md), and for estimate stages, use [crm.quote.stage.update](../rest-v3/categories/crm-quote-stage-update-rest-v3.md). REST 3.0 has no stages of leads and invoices and no call list status directory, so use this method for them.

{% endnote %}

The method `crm.status.update` updates the name, sorting, color, and description of an existing CRM status element.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id*** 
[`integer`](../../data-types.md) | Identifier of the status element to be updated. You can get the list using the method [crm.status.list](./crm-status-list.md) ||
|| **fields**
[`object`](../../data-types.md) | Object with fields to update. The list of available fields is described [below](#fields). Fields that are not passed remain unchanged.

If you pass an empty object or do not pass `fields`, the method returns `true` and changes nothing ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **NAME**
[`string`](../../data-types.md) | Name. The method does not accept an empty string or a string of spaces ||
|| **SORT**
[`integer`](../../data-types.md) | Sorting. If you pass `0` or a negative number, the method saves `10` ||
|| **COLOR**
[`string`](../../data-types.md) | Hex color code, for example `#39A8EF`. If you pass a code without `#`, the method adds it ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Value description, up to 65,535 characters. To clear the description, pass an empty string ||
|#

The method silently discards all other fields. The `STATUS_ID` code, the `ENTITY_ID` directory, the `CATEGORY_ID` pipeline, and the `SEMANTICS` stage group cannot be changed. To change the code or the group, create a new element using the [crm.status.add](./crm-status-add.md) method and move the CRM items to it.

{% note warning "" %}

The method does not check the stage order when `SORT` is changed. If you place an "In Progress" stage after the successful stage, the group order in the directory is broken. The ordering rules are described in the [crm.status.add](./crm-status-add.md#sort) method.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"id":123,"fields":{"NAME":"New name","COLOR":"#00A9F4"}}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.status.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":123,"fields":{"NAME":"New name","COLOR":"#00A9F4"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.status.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'crm.status.update',
        params: {
          id: 123,
          fields: {
            NAME: 'New name',
            COLOR: '#00A9F4',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Status updated:', result)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function updateStatus() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.status.update',
            params: {
              id: 123,
              fields: {
                NAME: 'New name',
                COLOR: '#00A9F4',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Status updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateStatus)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.status.update(
            bitrix_id=123,
            fields={
                "NAME": "New name",
                "COLOR": "#00A9F4",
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
        $response = $b24Service
            ->core
            ->call(
                'crm.status.update',
                [
                    'id' => 123,
                    'fields' => [
                        'NAME' => 'New name',
                        'COLOR' => '#00A9F4'
                    ]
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

    ```js
    BX24.callMethod(
        "crm.status.update",
        {
            id: 123,
            fields: {
                NAME: "New name",
                COLOR: "#00A9F4"
            }
        },
        function(result) {
            if(result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.status.update',
        [
            'id' => 123,
            'fields' => [
                'NAME' => 'New name',
                'COLOR' => '#00A9F4'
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
    res, err := client.Core().Call(ctx, "crm.status.update", b24.Params{
    	"id": 123,
    	"fields": b24.Params{
    		"NAME":  "New name",
    		"COLOR": "#00A9F4",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.status.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 123, "fields": {"NAME": "New name", "COLOR": "#00A9F4"}});
    let result: Value = client.call_json("crm.status.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1752149050.805837,
        "finish": 1752149050.842422,
        "duration": 0.036585092544555664,
        "processing": 0.009345054626464844,
        "date_start": "2025-07-10T13:04:10+01:00",
        "date_finish": "2025-07-10T13:04:10+01:00",
        "operating_reset_at": 1752149650,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Root element of the response, contains `true` in case of success ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "Status is not found."
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `ID is not defined or invalid.` | `id` was not passed or is not a number ||
|| `400` | Empty value | `Status is not found.` | No element with this `id` exists ||
|| `400` | Empty value | `Parameter 'fields' must be array.` | The `fields` parameter received a value that is not an object ||
|| `400` | Empty value | `The field Title is required.` | `NAME` received an empty string or a string of spaces ||
|| `400` | Empty value | `The field DESCRIPTION must be a string.` | The `DESCRIPTION` field received a value that is not a string ||
|| `400` | `ERROR_CORE` | `Description must not exceed 65535 characters.<br>` | The `DESCRIPTION` field is longer than 65,535 characters ||
|| `400` | Empty value | `Access denied.` | The user does not have the permission to modify CRM settings ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-status-fields.md)
- [{#T}](./crm-status-list.md)
- [{#T}](./crm-status-get.md)
- [{#T}](./crm-status-add.md)
- [{#T}](./crm-status-delete.md) 
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-category-to-spa.md)