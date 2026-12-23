# Get Description of CRM Status Fields crm.status.fields

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note warning "DEPRECATED" %}

The development of this method has been halted. For directories, please use the REST 3.0 method [crm.dictionary.&lt;directory&gt;.field.list](../rest-v3/dictionaries/index.md#field-methods), for stages, use [crm.&lt;type&gt;.category.stage.field.list](../rest-v3/categories/index.md#field-methods), and for estimate stages, use [crm.quote.stage.field.list](../rest-v3/categories/index.md#field-methods). REST 3.0 has no stages of leads and invoices and no call list status directory, so use this method for them.

{% endnote %}

The method `crm.status.fields` returns the description of CRM directory fields: the field type, whether the field is required, and whether it can be changed. The set of fields is the same for all directories.

## Method Parameters

No parameters.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.status.fields
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.status.fields
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmStatusFields = Record<string, CrmStatusFieldDescription>

    type CrmStatusFieldDescription = {
      type: string
      isRequired: boolean
      isReadOnly: boolean
      isImmutable: boolean
      isMultiple: boolean
      isDynamic: boolean
      title: string
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmStatusFields>({
        method: 'crm.status.fields',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Status fields:', Object.keys(result))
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
      async function getStatusFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.status.fields',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Status fields:', Object.keys(result))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getStatusFields)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.status.fields().response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API Error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK Error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.status.fields',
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

    ```js
    BX24.callMethod(
        "crm.status.fields",
        {},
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
        'crm.status.fields',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.status.fields", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.status.fields: %w", err)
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
    let result = client.statuses().fields().await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "ID": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "ID"
        },
        "ENTITY_ID": {
            "type": "string",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": true,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Entity ID"
        },
        "STATUS_ID": {
            "type": "string",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": true,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Status"
        },
        "SORT": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Sorting"
        },
        "NAME": {
            "type": "string",
            "isRequired": true,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Name"
        },
        "DESCRIPTION": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Description"
        },
        "NAME_INIT": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Default Name"
        },
        "SYSTEM": {
            "type": "char",
            "isRequired": false,
            "isReadOnly": true,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "System"
        },
        "CATEGORY_ID": {
            "type": "integer",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": true,
            "isMultiple": false,
            "isDynamic": false,
            "title": "CATEGORY_ID"
        },
        "COLOR": {
            "type": "string",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "COLOR"
        },
        "SEMANTICS": {
            "type": "char",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": true,
            "isMultiple": false,
            "isDynamic": false,
            "title": "SEMANTICS"
        },
        "EXTRA": {
            "type": "crm_status_extra",
            "isRequired": false,
            "isReadOnly": false,
            "isImmutable": false,
            "isMultiple": false,
            "isDynamic": false,
            "title": "Additional Fields"
        }
    },
    "time": {
        "start": 1752132864.335154,
        "finish": 1752132864.366912,
        "duration": 0.03175783157348633,
        "processing": 0.002053976058959961,
        "date_start": "2025-07-10T08:34:24+01:00",
        "date_finish": "2025-07-10T08:34:24+01:00",
        "operating_reset_at": 1752133464,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with field descriptions [(detailed description)](#result). The key is the field code, and the value is an object with the field attributes:
- `type` — field type. The `crm_status_extra` type denotes the `EXTRA` object
- `isRequired` — the field is required in the [crm.status.add](./crm-status-add.md) method
- `isReadOnly` — the value is set by the system; the add and update methods discard the field
- `isImmutable` — the value is set only on creation; the [crm.status.update](./crm-status-update.md) method discards the field
- `isMultiple` — the field is multiple. Always `false` for directory fields
- `isDynamic` — custom field. Always `false` for directory fields
- `title` — field name in the Bitrix24 language. For the `CATEGORY_ID`, `COLOR`, and `SEMANTICS` fields, the name matches the code ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Fields of the Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../data-types.md) | Directory item identifier, used in the [crm.status.get](./crm-status-get.md), [crm.status.update](./crm-status-update.md), and [crm.status.delete](./crm-status-delete.md) methods. Returned as a string in method responses ||
|| **ENTITY_ID**
[`string`](../../data-types.md) | Directory code, for example `DEAL_STAGE` or `SOURCE`. The [crm.status.entity.types](./crm-status-entity-types.md) method returns the list of codes ||
|| **STATUS_ID**
[`string`](../../data-types.md) | Status value code, used in CRM object methods ||
|| **SORT**
[`integer`](../../data-types.md) | Sort order ||
|| **NAME**
[`string`](../../data-types.md) | Name ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Value description, up to 65,535 characters ||
|| **NAME_INIT**
[`string`](../../data-types.md) | Default name of a system value ||
|| **SYSTEM**
[`char`](../../data-types.md) | System value flag: `Y` or `N`. The [crm.status.add](./crm-status-add.md) method always saves `N` ||
|| **CATEGORY_ID**
[`integer`](../../data-types.md) | Identifier of the pipeline to which the stage belongs. The system determines it from `ENTITY_ID` ||
|| **COLOR**
[`string`](../../data-types.md) | Color of the status stage for Kanban ||
|| **SEMANTICS**
[`char`](../../data-types.md) | Group of stages:
- `"S"` — success
- `"F"` — failure
- `""` — in progress. Returned as `null` in method responses ||
|| **EXTRA**
[`object`](../../data-types.md) | Additional fields of lead, deal, and estimate stages. The object fields are described in the [crm.status.list](./crm-status-list.md#extra) method ||
|#

## Error Handling

The method does not return errors.

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-status-list.md)
- [{#T}](./crm-status-get.md)
- [{#T}](./crm-status-add.md)
- [{#T}](./crm-status-update.md)
- [{#T}](./crm-status-delete.md) 