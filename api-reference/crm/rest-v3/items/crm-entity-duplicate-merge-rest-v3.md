# Merge Duplicate CRM Items v 3.0 crm.[type].duplicate.merge

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view all items being merged, to edit the primary item, and to delete the other items

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.duplicate.merge` method merges several CRM items of the same type into one. You choose the primary item yourself: it remains in CRM and receives the data of the other items, and the method deletes the other items. The object type is set by the `<type>` segment of the method name.

## Method Name for the Object Type {#method-names}

#|
|| **Object type** | **Method** | **Fields** ||
|| Deal | `crm.deal.duplicate.merge` | [Deal fields](./fields-deal.md) ||
|| Lead | `crm.lead.duplicate.merge` | [Lead fields](./fields-lead.md) ||
|| Contact | `crm.contact.duplicate.merge` | [Contact fields](./fields-contact.md) ||
|| Company | `crm.company.duplicate.merge` | [Company fields](./fields-company.md) ||
|| Estimate | `crm.quote.duplicate.merge` | [Estimate fields](./fields-quote.md) ||
|| Invoice | `crm.smartinvoice.duplicate.merge` | [Invoice fields](./fields-smart-invoice.md) ||
|| SPA | `crm.smartprocess<entityTypeId>.duplicate.merge`, for example, `crm.smartprocess1038.duplicate.merge` | [SPA fields](./fields-smart-process.md) ||
|#

For an SPA, the method name includes the type ID `entityTypeId`. SPA type IDs are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartprocess1038.duplicate.merge`, not `crm.smartProcess1038.duplicate.merge`. If the name is written in a different case, the method returns the ["Method Not Found"](#method-not-found) error. My companies, vendor contacts, vendor companies, signing contacts, and CRM documents have no merge method.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **primaryId***
[`integer`](../../../data-types.md) | ID of the primary item. It receives the data of the duplicates and remains in CRM ||
|| **sourceIds***
[`integer[]`](../../../data-types.md) | IDs of the duplicates — from 1 to 49 items. The IDs must not repeat or match `primaryId`.

After the merge, the duplicates are deleted. The method fills an empty field of the primary item with the first non-empty value in the order of `sourceIds` ||
|| **fieldSources**
[`object`](../../../data-types.md) | Which item to take a field value from, in the `{"field": ID}` format. The ID is `primaryId` or one of `sourceIds`. Field names are the same as in the [crm.&lt;type&gt;.get](./crm-entity-get-rest-v3.md) response, for example, `{"title": 4527, "opportunity": 4521}`.

For such a field, the method does not compare values but takes the value of the specified item: [how the method merges fields](#how-it-works) ||
|| **conflictPolicy**
[`string`](../../../data-types.md) | How to handle fields in which the items have different values.

Possible values:

- `preferPrimary` — keep the value of the primary item

If the parameter is not passed and the values differ, the method returns the `CONFLICT` status and does not merge the items ||
|#

### How Fields Are Merged {#how-it-works}

The method compares the values of each field in the primary item and the duplicates:

- **Only one item has a value** — the value is transferred to the primary item. For example, the primary deal has an empty comment, and the duplicate has one — the comment is transferred from the duplicate
- **The values match** — the field does not change
- **Multiple field**, such as phone numbers, email addresses, or a multiple custom field — the values of all items are combined
- **The values differ** — this is a conflict:
  - without `conflictPolicy`, the method returns the `CONFLICT` status with a list of conflicts and changes nothing
  - with `conflictPolicy: "preferPrimary"`, the value of the primary item is kept. If the field of the primary item is empty, the primary item receives the first non-empty value in the order of `sourceIds`

For a field from `fieldSources`, the method takes the value of the specified item, and the rules above do not apply to it. This way, you can take the name from a duplicate and resolve the other conflicts with `conflictPolicy`. Choose an item in which the field is filled in: if the field is empty, the method returns the [error](#validation) `Invalid merge request.` Only some fields can be cleared this way, for example, links to contacts and the company and custom fields of the "String" type.

All items must be in the same pipeline. The method does not merge deals from different pipelines: it returns an [access denied error](#access-denied).

After the merge, the duplicates are deleted and go to the [CRM Recycle Bin](../recyclebin/index.md) if it is enabled.

### How to Merge Duplicates

1. Find the duplicates. For leads, contacts, and companies, search by phone number and email address with the [crm.duplicate.findbycomm](../../duplicates/crm-duplicate-find-by-comm.md) method. Find items of other types with the [crm.&lt;type&gt;.list](./crm-entity-list-rest-v3.md) method, for example, by name
2. Call the method without `conflictPolicy` and `fieldSources`. If the values do not differ, the items are merged right away
3. If the `CONFLICT` status is returned, check `conflicts` to see which fields differ and what value each item has. Repeat the call: in `fieldSources`, map the field from `field` to the `id` of the item from `options` whose value you want to keep. To keep the value of the primary item in the other fields, pass `conflictPolicy: "preferPrimary"`
4. Check the primary item with the [crm.&lt;type&gt;.get](./crm-entity-get-rest-v3.md) method

The REST 3.0 method merges the items into the primary item that you specified and returns a list of conflicts so that you can resolve them in the next call. The previous version's method [crm.entity.mergeBatch](../../duplicates/crm-entity-merge-batch.md) makes the first item found the primary one and offers to resolve field conflicts in the interface.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.duplicate.merge`

{% endnote %}

The examples merge two deals. The name is taken from the duplicate `4527`, and the other conflicts are resolved in favor of the primary deal `4521`. For a different object type, replace the method name according to the [table above](#method-names).

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"primaryId":4521,"sourceIds":[4527],"fieldSources":{"title":4527},"conflictPolicy":"preferPrimary"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.duplicate.merge
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"primaryId":4521,"sourceIds":[4527],"fieldSources":{"title":4527},"conflictPolicy":"preferPrimary","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.duplicate.merge
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type MergeResult = {
      status: 'MERGED' | 'CONFLICT'
      primaryId?: number
      mergedIds?: number[]
      conflicts?: Array<{
        field: string
        options: Array<{ id: number, value: unknown }>
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<MergeResult>({
        method: 'crm.deal.duplicate.merge',
        params: {
          primaryId: 4521,
          sourceIds: [4527],
          fieldSources: {
            title: 4527,
          },
          conflictPolicy: 'preferPrimary',
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        if (result.status === 'MERGED') {
          console.info('Merged into', result.primaryId, 'deleted:', result.mergedIds)
        } else {
          result.conflicts?.forEach((conflict) => console.warn('Conflict in', conflict.field))
        }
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
      async function mergeDeals() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.duplicate.merge',
            params: {
              primaryId: 4521,
              sourceIds: [4527],
              fieldSources: {
                title: 4527,
              },
              conflictPolicy: 'preferPrimary',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          if (result.status === 'MERGED') {
            console.info('Merged into', result.primaryId, 'deleted:', result.mergedIds)
          } else {
            result.conflicts.forEach((conflict) => console.warn('Conflict in', conflict.field))
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', mergeDeals)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.duplicate.merge"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "primaryId": 4521,
                "sourceIds": [4527],
                "fieldSources": {
                    "title": 4527,
                },
                "conflictPolicy": "preferPrimary",
            },
            prefer_version=3,
        )
        result = response["result"]
        if result["status"] == "MERGED":
            print("Merged into", result["primaryId"], "deleted:", result["mergedIds"])
        else:
            for conflict in result["conflicts"]:
                print("Conflict in", conflict["field"])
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
                'crm.deal.duplicate.merge',
                [
                    'primaryId' => 4521,
                    'sourceIds' => [4527],
                    'fieldSources' => [
                        'title' => 4527,
                    ],
                    'conflictPolicy' => 'preferPrimary',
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
        'crm.deal.duplicate.merge',
        {
            primaryId: 4521,
            sourceIds: [4527],
            fieldSources: {
                title: 4527,
            },
            conflictPolicy: 'preferPrimary',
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
        'crm.deal.duplicate.merge',
        [
            'primaryId' => 4521,
            'sourceIds' => [4527],
            'fieldSources' => [
                'title' => 4527,
            ],
            'conflictPolicy' => 'preferPrimary',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.deal.duplicate.merge", b24.Params{
    	"primaryId": 4521,
    	"sourceIds": []int{4527},
    	"fieldSources": b24.Params{
    		"title": 4527,
    	},
    	"conflictPolicy": "preferPrimary",
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.duplicate.merge: %w", err)
    }

    var out struct {
    	Status    string `json:"status"`
    	PrimaryID int    `json:"primaryId"`
    	MergedIDs []int  `json:"mergedIds"`
    	Conflicts []struct {
    		Field string `json:"field"`
    	} `json:"conflicts"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    if out.Status == "MERGED" {
    	fmt.Println("Merged into", out.PrimaryID, "deleted:", out.MergedIDs)
    } else {
    	for _, c := range out.Conflicts {
    		fmt.Println("Conflict in", c.Field)
    	}
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "primaryId": 4521,
        "sourceIds": [4527],
        "fieldSources": {"title": 4527},
        "conflictPolicy": "preferPrimary"
    });
    let result: Value = client.call_json("crm.deal.duplicate.merge", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

The items are merged:

```json
{
    "result": {
        "status": "MERGED",
        "primaryId": 4521,
        "mergedIds": [
            4527
        ]
    },
    "time": {
        "start": 1797507286.515844,
        "finish": 1797507287.65799,
        "duration": 1.1421458721160889,
        "processing": 1.0985429286956787,
        "date_start": "2026-12-17T12:34:46+01:00",
        "date_finish": "2026-12-17T12:34:47+01:00",
        "operating_reset_at": 1797507840,
        "operating": 1.2387149333953857
    }
}
```

Conflicts are found — the same call without `fieldSources` and `conflictPolicy`. The status is also **200**, and the items have not changed:

```json
{
    "result": {
        "status": "CONFLICT",
        "conflicts": [
            {
                "field": "title",
                "options": [
                    {
                        "id": 4521,
                        "value": "Equipment supply"
                    },
                    {
                        "id": 4527,
                        "value": "Equipment supply for the warehouse"
                    }
                ]
            },
            {
                "field": "opportunity",
                "options": [
                    {
                        "id": 4521,
                        "value": 150000
                    },
                    {
                        "id": 4527,
                        "value": 175000
                    }
                ]
            }
        ]
    },
    "time": {
        "start": 1797507276.00058,
        "finish": 1797507276.18698,
        "duration": 0.1863999366760254,
        "processing": 0.14078903198242188,
        "date_start": "2026-12-17T12:34:36+01:00",
        "date_finish": "2026-12-17T12:34:36+01:00",
        "operating_reset_at": 1797507840,
        "operating": 0.14048004150390625
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data ||
|| **result.status**
[`string`](../../../data-types.md) | Result of the call:

- `MERGED` — the items are merged, and the duplicates are deleted
- `CONFLICT` — the items have different field values, and nothing has changed ||
|| **result.primaryId**
[`integer`](../../../data-types.md) | ID of the primary item. Only for `MERGED` ||
|| **result.mergedIds**
[`integer[]`](../../../data-types.md) | IDs of the deleted duplicates. Only for `MERGED` ||
|| **result.conflicts**
[`object[]`](../../../data-types.md) | Fields with different values. Only for `CONFLICT`. [Conflict description](#conflict) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Conflict {#conflict}

#|
|| **Name**
`type` | **Description** ||
|| **field**
[`string`](../../../data-types.md) | Field name, as in the [crm.&lt;type&gt;.get](./crm-entity-get-rest-v3.md) response. It can be passed in `fieldSources` ||
|| **options**
[`object[]`](../../../data-types.md) | Field values of the items: `id` — the item ID, `value` — the field value in the same format as in the [crm.&lt;type&gt;.get](./crm-entity-get-rest-v3.md) response ||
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
                "message": "Expected distinct positive donor IDs excluding the primary ID.",
                "field": "sourceIds"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors {#validation}

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

In the `INVALID_ARGUMENT`, `STALE_PLAN`, and `MERGE_FAILED` errors, the `field` field contains the error code instead of a field name.

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `primaryId` | Required field `primaryId` is missing | Pass the ID of the primary item ||
|| `primaryId` | This request requires data type `positive integer` in field `primaryId` | Pass the ID of the primary item as a positive number, not as a string ||
|| `sourceIds` | Required field `sourceIds` is missing | Pass an array of duplicate IDs ||
|| `sourceIds` | Expected a list of 1 to 49 distinct donor IDs. | Pass from 1 to 49 IDs. Merge more duplicates in several calls ||
|| `sourceIds` | Expected distinct positive donor IDs excluding the primary ID. | Remove repeated IDs and `primaryId` from `sourceIds`. Pass the IDs as positive numbers, not as strings ||
|| `fieldSources` | This request requires data type `array` in field `fieldSources` | Pass `fieldSources` as an object `{"field": ID}` ||
|| `fieldSources` | Expected field names mapped to participant IDs. | In the `fieldSources` values, pass `primaryId` or an ID from `sourceIds` ||
|| `fieldSources` | Field selection is not supported. | This object type has no such field, or the field cannot be selected. Check the name against the [crm.&lt;type&gt;.get](./crm-entity-get-rest-v3.md) response ||
|| `conflictPolicy` | Unsupported conflict policy. | Pass `preferPrimary` or do not pass the parameter ||
|| `foo` | Unexpected request field. | Remove the extra key; `field` contains its name ||
|| `INVALID_ARGUMENT` | Invalid merge request. | The value of a field from `fieldSources` cannot be transferred to the primary item. For example, the field of the selected item is empty, or it is a file that is not transferred, such as `photo`. Choose a different item or remove the field from `fieldSources` ||
|| `STALE_PLAN` | Merge data changed. Retry with current values. | The items changed during the merge. Repeat the call ||
|| `MERGE_FAILED` | Merge failed. | The merge was not completed because of an internal error. Check the items with the [crm.&lt;type&gt;.get](./crm-entity-get-rest-v3.md) method and repeat the call ||
|#

#### Merge Rejected {#merge-rejected}

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

CRM can reject the merge after the request has passed validation. The items do not change. `field` contains a numeric code, and `message` contains the reason.

#|
|| **Field** | **Error description** | **How to Fix** ||
|| Numeric code | Text with the reason in the language of the Bitrix24 account, for example, the deal is recurring or the lead is a repeat lead | Fix the cause stated in the error text and repeat the call ||
|#

#### Access Denied {#access-denied}

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

The method returns this error if:

- one of the items does not exist or has already been deleted
- the items are in different pipelines
- the user has no permission to view one of the items, to edit the primary item, or to delete the duplicates
- the items contain fields hidden from the user or links to items the user cannot view
- the deals were created by a CRM form, and the Bitrix24 plan restricts access to form results
- for `crm.lead.duplicate.merge`: leads are disabled in CRM

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | Check the IDs and pipelines of the items with the [crm.&lt;type&gt;.list](./crm-entity-list-rest-v3.md) method. If the items exist, call the method on behalf of a user with permissions for all items being merged ||
|#

#### Insufficient Scope Permissions

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Insufficient access permissions: required scope is missing. | The app's access to CRM is limited to individual fields, and the merge changes all fields of the item. Call the method with full access to the `crm` scope ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.smartProcess1038.duplicate.merge` was not found | Write the method name in lowercase. For an SPA, check `entityTypeId` with the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](../../duplicates/index.md)
- [{#T}](../../duplicates/crm-entity-merge-batch.md)
- [{#T}](../recyclebin/index.md)
- [{#T}](./crm-entity-get-rest-v3.md)
- [{#T}](./crm-entity-list-rest-v3.md)
- [{#T}](./crm-entity-delete-rest-v3.md)
