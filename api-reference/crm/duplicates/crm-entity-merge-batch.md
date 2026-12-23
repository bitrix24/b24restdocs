# Merge Duplicates crm.entity.mergeBatch

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
> 
> Who can execute the method: a user with permission to read and modify the main entity and to read and delete the remaining entities being merged

The method `crm.entity.mergeBatch` merges multiple entities into one.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **params***
[`object`](../../data-types.md) | Object containing the entities to merge [(detailed description)](#params) ||
|#

### Parameter params {#params}

#|
|| **Name**
`type` | **Description** ||
|| **entityTypeId***
[`integer`](../../data-types.md) | Identifier of the [CRM object type](../data-types.md#object_type). Possible values:
- `1` — [lead](../leads/index.md)
- `2` — [deal](../deals/index.md)
- `3` — [contact](../contacts/index.md)
- `4` — [company](../companies/index.md)
- `7` — [estimate](../quote/index.md)
- `31` — [invoice](../universal/invoice.md)
- the identifier of a specific [SPA](../universal/index.md) type, for example `128`. You can find it using the methods [crm.enum.ownertype](../auxiliary/enum/crm-enum-owner-type.md) and [crm.type.list](../universal/user-defined-object-types/crm-type-list.md) ||
|| **entityIds***
[`integer[]`](../../data-types.md) | Array of identifiers of the entities to be merged. Pass at least two distinct identifiers of existing entities ||
|#

### Method Operation Features

You can only merge entities of the same type: lead with lead, contact with contact, SPA element with ID 128 with another SPA element with ID 128.

Full automatic merging is available in several cases:
- the entities are identical
- the entities are not identical, but the differences in field values do not require manual processing. For example, if one entity has a field filled and the other has the same field empty — the value from the filled field will be retained

Identifiers that are not found are excluded from the merge. The first of the remaining entities becomes the main one: information from the other entities is transferred to it. The remaining found entities will be deleted after a successful merge.

Permissions are checked for each entity separately. The main entity requires read and modify permissions, and the remaining ones require read and delete permissions. Permissions are not checked for the administrator.

#### Manual Merging in Case of Conflict

If the method returns a status of `CONFLICT`, you can continue the merge manually in the Bitrix24 interface via the link:

- Contacts: `/crm/contact/merge/?id=1,2,3`
- Companies: `/crm/company/merge/?id=1,2,3`
- Leads: `/crm/lead/merge/?id=1,2,3`
- Deals: `/crm/deal/merge/?id=1,2,3`
  
The `id` parameter contains the identifiers of the entities to be merged, separated by commas.

- Invoices: `/crm/type/31/merge/?id[]=1&id[]=2`
- Estimates: `/crm/type/7/merge/?id[]=1&id[]=2`
- SPAs: `/crm/type/128/merge/?id[]=1&id[]=2`

The `id[]` parameter contains the identifiers of the entities to be merged, passed as a repeating parameter.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"params":{"entityTypeId":3,"entityIds":[100,101,102]}}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.entity.mergeBatch
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"auth":"**put_access_token_here**","params":{"entityTypeId":3,"entityIds":[100,101,102]}}' \
         https://**put_your_bitrix24_address**/rest/crm.entity.mergeBatch
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MergeBatchResult = {
      STATUS: 'SUCCESS' | 'CONFLICT' | 'ERROR' | 'NOT_FOUND'
      ENTITY_IDS?: number[]
    }

    try {
      const response = await $b24.actions.v2.call.make<MergeBatchResult>({
        method: 'crm.entity.mergeBatch',
        params: {
          params: {
            entityTypeId: 3,
            entityIds: [100, 101, 102],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Merge status:', result.STATUS)
        if (result.STATUS === 'SUCCESS') {
          console.info('Entity IDs in merge request:', result.ENTITY_IDS)
        } else {
          console.warn('Merge not completed:', result.STATUS)
        }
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
      async function mergeEntities() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.entity.mergeBatch',
            params: {
              params: {
                entityTypeId: 3,
                entityIds: [100, 101, 102],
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
          console.info('Merge status:', result.STATUS)
          if (result.STATUS === 'SUCCESS') {
            console.info('Entity IDs in merge request:', result.ENTITY_IDS)
          } else {
            console.warn('Merge not completed:', result.STATUS)
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', mergeEntities)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.entity.merge_batch(
            params={
                "entityTypeId": 3,
                "entityIds": [100, 101, 102],
            },
        ).response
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
                'crm.entity.mergeBatch',
                [
                    'params' => [
                        'entityTypeId' => 3,
                        'entityIds'    => [100, 101, 102]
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
        'crm.entity.mergeBatch',
        {
            params: {
                entityTypeId: 3,
                entityIds: [100, 101, 102]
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
        'crm.entity.mergeBatch',
        [
            'params' => [
                'entityTypeId' => 3,
                'entityIds' => [100, 101, 102]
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
    res, err := client.Core().Call(ctx, "crm.entity.mergeBatch", b24.Params{
    	"params": b24.Params{
    		"entityTypeId": 3,
    		"entityIds":    []int{100, 101, 102},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.entity.mergeBatch: %w", err)
    }

    var item struct {
    	Status string `json:"STATUS"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Status)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"params": {"entityTypeId": 3, "entityIds": [100, 101, 102]}});
    let result: Value = client.call_json("crm.entity.mergeBatch", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "STATUS": "SUCCESS",
        "ENTITY_IDS": [101, 102]
    },
    "time": {
        "start": 1750754639.300838,
        "finish": 1750754641.350269,
        "duration": 2.049431085586548,
        "processing": 2.0271031856536865,
        "date_start": "2025-06-24T11:43:59+03:00",
        "date_finish": "2025-06-24T11:44:01+03:00",
        "operating_reset_at": 1750755239,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Merge result [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **STATUS**
[`string`](../../data-types.md) | Status of the operation. Possible values:
- `SUCCESS` — the merge was successful
- `CONFLICT` — a data conflict occurred, automatic merging is not possible
- `ERROR` — an [error](#errors) occurred
- `NOT_FOUND` — the main entity was not found during the repeated check before the merge ||
|| **ENTITY_IDS**
[`integer[]`](../../data-types.md) | Identifiers of the found entities passed for merging with the main entity. A repeated main ID may appear in `ENTITY_IDS` without the entity being deleted; with `NOT_FOUND`, the field is absent ||
|#

## Error Handling

HTTP status: **400** 

```json
{
    "error": "0",
    "error_description": "The parameter entityTypeId is required."
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes {#errors}

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | `Access denied.` | The user is not authorized to work with CRM ||
|| `400` | `0` | `The parameter entityTypeId is required.` | Required parameter `entityTypeId` is not specified ||
|| `400` | `0` | `The parameter entityIds does not contains valid elements.` | An empty `entityIds` array was passed, or none of the passed identifiers match entities to merge ||
|| `400` | `0` | `The parameter entityIds must contains at least two elements.` | At least two elements are required for merging ||
|| `400` | `OWNER_NOT_FOUND` | `Owner was not found` | No CRM object type with the specified `entityTypeId` was found ||
|| `400` | `0` | `Internal server error.` | Internal error, including when the object type is not supported ||
|| `400` | `0` | Localized message `CRM_FEATURE_RESTRICTION_ERROR` | Plan restriction ||
|#

{% include [System errors](./../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-duplicate-find-by-comm.md)
- [{#T}](./volatile-type/index.md) 
- [{#T}](../rest-v3/items/crm-entity-duplicate-merge-rest-v3.md)