# Get a List of Directory Items by Filter crm.status.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: any user with permission to read at least one CRM object

{% note warning "DEPRECATED" %}

The development of this method has been halted. For directories, please use the REST 3.0 method [crm.dictionary.&lt;directory&gt;.list](../rest-v3/dictionaries/crm-dictionary-list-rest-v3.md), for stages of deals and SPAs, use [crm.&lt;type&gt;.category.stage.list](../rest-v3/categories/crm-entity-category-stage-list-rest-v3.md), and for estimate stages, use [crm.quote.stage.list](../rest-v3/categories/crm-quote-stage-list-rest-v3.md). REST 3.0 has no stages of leads and invoices and no call list status directory, so use this method for them.

{% endnote %}

The method `crm.status.list` returns a list of directory items based on the filter. All matching items are returned in a single response: the method has no pagination, ignores the `start` parameter, and `total` equals the number of items in `result`.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **order** 
[`object`](../../data-types.md) | Object format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

- `field_n` — the name of the field by which the directory items will be sorted: `ID`, `ENTITY_ID`, `STATUS_ID`, `NAME`, `SORT`, `SYSTEM`, `CATEGORY_ID`, or `SEMANTICS`. The field name is case-insensitive
- `value_n` — a `string` value equal to:
    - `ASC` — ascending sort
    - `DESC` — descending sort

The value is case-insensitive, and the method treats any value other than `ASC` as `DESC`. By default, items are sorted by `SORT` in ascending order ||
|| **filter** 
[`object`](../../data-types.md) | Object format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

- `field_n` — the name of the field by which the selection of items will be filtered
- `value_n` — the filter value

Supported fields:
- `ENTITY_ID`, `STATUS_ID`, `SORT`, `SEMANTICS`, `ID` — exact match. For the `ENTITY_ID`, `STATUS_ID`, `SORT`, and `SEMANTICS` fields, pass a string: an array causes an error
- `NAME` — case-insensitive search by part of the name: `"call"` finds "Call" and "Callback"
- `SYSTEM` — `Y` or `N`
- `CATEGORY_ID` — pipeline identifier. Deal pipelines and SPA pipelines can have the same identifier, so pass it together with `ENTITY_ID`

The method does not support operator prefixes such as `=` or `%`. Write field names in uppercase ||
|#

{% note warning "" %}

The method silently skips filter keys that are not in the list above: a lowercase key, for example `entity_id`, or a key with a prefix, for example `=ENTITY_ID`. If there are no other conditions, the method returns the items of all directories, and a Bitrix24 account can have hundreds of them. The method also ignores the `select` parameter and always returns all fields.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"order":{"SORT":"ASC"},"filter":{"ENTITY_ID":"DEAL_STAGE"}}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.status.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"SORT":"ASC"},"filter":{"ENTITY_ID":"DEAL_STAGE"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.status.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each status object returned in result[]
    type CrmStatusListItem = {
      ID: string
      ENTITY_ID: string
      STATUS_ID: string
      NAME: string
      NAME_INIT: string
      SORT: string
      SYSTEM: string
      CATEGORY_ID: string | null
      COLOR: string | null
      SEMANTICS: string | null
      DESCRIPTION: string
      EXTRA?: {
        SEMANTICS: string
        COLOR: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmStatusListItem[]>({
        method: 'crm.status.list',
        params: {
          order: {
            SORT: 'ASC',
          },
          filter: {
            ENTITY_ID: 'DEAL_STAGE',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Statuses:', result.length, result)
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
      async function listStatuses() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.status.list',
            params: {
              order: {
                SORT: 'ASC',
              },
              filter: {
                ENTITY_ID: 'DEAL_STAGE',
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
          console.info('Statuses:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listStatuses)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.status.list(
            order={
                "SORT": "ASC",
            },
            filter={
                "ENTITY_ID": "DEAL_STAGE",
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
                'crm.status.list',
                [
                    'order' => ['SORT' => 'ASC'],
                    'filter' => ['ENTITY_ID' => 'DEAL_STAGE'],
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
        "crm.status.list",
        {
            order: { SORT: "ASC" },
            filter: { ENTITY_ID: "DEAL_STAGE" }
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
        'crm.status.list',
        [
            'order' => [ 'SORT' => 'ASC' ],
            'filter' => [ 'ENTITY_ID' => 'DEAL_STAGE' ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.status.list", b24.Params{
    	"order": b24.Params{
    		"SORT": "ASC",
    	},
    	"filter": b24.Params{
    		"ENTITY_ID": "DEAL_STAGE",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.status.list: %w", err)
    }

    var items []struct {
        ID         string  `json:"ID"`
        EntityID   string  `json:"ENTITY_ID"`
        StatusID   string  `json:"STATUS_ID"`
        Name       string  `json:"NAME"`
        NameInit   string  `json:"NAME_INIT"`
        Sort       string  `json:"SORT"`
        System     string  `json:"SYSTEM"`
        CategoryID *string `json:"CATEGORY_ID"`
        Color      string  `json:"COLOR"`
        Semantics  *string `json:"SEMANTICS"`
        Extra      struct {
            Semantics string `json:"SEMANTICS"`
            Color     string `json:"COLOR"`
        } `json:"EXTRA"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.EntityID)
    }

    // The method returns all items in a single response; Total equals their number.
    if res.Total != nil {
    	fmt.Println("total:", *res.Total)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"order": {"SORT": "ASC"}, "filter": {"ENTITY_ID": "DEAL_STAGE"}});
    let page = client.call("crm.status.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [
        {
            "ID": "101",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "NEW",
            "NAME": "New",
            "NAME_INIT": "New",
            "SORT": "10",
            "SYSTEM": "Y",
            "CATEGORY_ID": null,
            "COLOR": "#39A8EF",
            "SEMANTICS": null,
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "process",
                "COLOR": "#39A8EF"
            }
        },
        {
            "ID": "103",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "PREPARATION",
            "NAME": "Document preparation",
            "NAME_INIT": "",
            "SORT": "20",
            "SYSTEM": "N",
            "CATEGORY_ID": null,
            "COLOR": "#2FC6F6",
            "SEMANTICS": null,
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "process",
                "COLOR": "#2FC6F6"
            }
        },
        {
            "ID": "105",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "PREPAYMENT_INVOICE",
            "NAME": "Prepayment invoice",
            "NAME_INIT": "",
            "SORT": "30",
            "SYSTEM": "N",
            "CATEGORY_ID": null,
            "COLOR": "#55D0E0",
            "SEMANTICS": null,
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "process",
                "COLOR": "#55D0E0"
            }
        },
        {
            "ID": "107",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "EXECUTING",
            "NAME": "In progress",
            "NAME_INIT": "",
            "SORT": "40",
            "SYSTEM": "N",
            "CATEGORY_ID": null,
            "COLOR": "#47E4C2",
            "SEMANTICS": null,
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "process",
                "COLOR": "#47E4C2"
            }
        },
        {
            "ID": "109",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "FINAL_INVOICE",
            "NAME": "Final invoice",
            "NAME_INIT": "",
            "SORT": "50",
            "SYSTEM": "N",
            "CATEGORY_ID": null,
            "COLOR": "#FFA900",
            "SEMANTICS": null,
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "process",
                "COLOR": "#FFA900"
            }
        },
        {
            "ID": "111",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "WON",
            "NAME": "Deal successful",
            "NAME_INIT": "Deal successful",
            "SORT": "60",
            "SYSTEM": "Y",
            "CATEGORY_ID": null,
            "COLOR": "#7BD500",
            "SEMANTICS": "S",
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "success",
                "COLOR": "#7BD500"
            }
        },
        {
            "ID": "113",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "LOSE",
            "NAME": "Deal failed",
            "NAME_INIT": "Deal failed",
            "SORT": "70",
            "SYSTEM": "Y",
            "CATEGORY_ID": null,
            "COLOR": "#FF5752",
            "SEMANTICS": "F",
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "failure",
                "COLOR": "#FF5752"
            }
        },
        {
            "ID": "115",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "APOLOGY",
            "NAME": "Failure reason analysis",
            "NAME_INIT": "",
            "SORT": "80",
            "SYSTEM": "N",
            "CATEGORY_ID": null,
            "COLOR": "#FF5752",
            "SEMANTICS": "F",
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "apology",
                "COLOR": "#FF5752"
            }
        }
    ],
    "total": 8,
    "time": {
        "start": 1752146147.312812,
        "finish": 1752146147.354549,
        "duration": 0.04173684120178223,
        "processing": 0.00507807731628418,
        "date_start": "2025-07-10T12:15:47+01:00",
        "date_finish": "2025-07-10T12:15:47+01:00",
        "operating_reset_at": 1752146747,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | An array of objects with information about directory items [(detailed description)](#result) ||
|| **total**
[`integer`](../../data-types.md) | The total number of found items ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### `result` Object Fields {#result}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Directory item ID. It is accepted by the [crm.status.get](./crm-status-get.md), [crm.status.update](./crm-status-update.md), and [crm.status.delete](./crm-status-delete.md) methods ||
|| **ENTITY_ID**
[`string`](../../data-types.md) | Directory code, for example `DEAL_STAGE` or `SOURCE` ||
|| **STATUS_ID**
[`string`](../../data-types.md) | Status value code. It is passed to the fields of CRM items, for example to the deal `STAGE_ID` ||
|| **NAME**
[`string`](../../data-types.md) | Name ||
|| **NAME_INIT**
[`string`](../../data-types.md) | Default name of a system value. An empty string for non-system values ||
|| **SORT**
[`string`](../../data-types.md) | Sorting. The number is returned as a string ||
|| **SYSTEM**
[`string`](../../data-types.md) | System value flag:

- `Y` — system value
- `N` — custom value ||
|| **CATEGORY_ID**
[`string`](../../data-types.md) | ID of the pipeline that the stage is linked to. For values without a pipeline, `0` or `null` is returned ||
|| **COLOR**
[`string`](../../data-types.md) | Stage color for Kanban in HEX format. Can be an empty string or `null` ||
|| **SEMANTICS**
[`string`](../../data-types.md) | Stage group:

- `S` — successful stage
- `F` — failed stage
- `null` — stage in progress or a value of a directory without stages ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Value description. An empty string if there is no description ||
|| **EXTRA**
[`object`](../../data-types.md) | Additional stage fields [(detailed description)](#extra). Returned only for lead, deal, and estimate stages ||
|#

#### EXTRA Object {#extra}

#|
|| **Name**
`type` | **Description** ||
|| **SEMANTICS**
[`string`](../../data-types.md) | Stage semantics for the interface:
- `process` — stage in progress
- `success` — successful stage
- `failure` — main failed stage, for example `LOSE`
- `apology` — additional failed stage ||
|| **COLOR**
[`string`](../../data-types.md) | Stage color for the interface in HEX format ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "Filter by ENTITY_ID must be a string"
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Meaning** ||
|| `400` | Empty value | `Access denied.` | The user does not have permission to read CRM objects ||
|| `400` | Empty value | `Parameter 'order' must be array.` | The `order` parameter received a value that is not an object ||
|| `400` | Empty value | `Parameter 'filter' must be array.` | The `filter` parameter received a value that is not an object ||
|| `400` | Empty value | `Filter by ENTITY_ID must be a string` | An array was passed in the `ENTITY_ID` filter ||
|| `400` | Empty value | `Filter by STATUS_ID must be a string` | An array was passed in the `STATUS_ID` filter ||
|| `400` | Empty value | `Filter by SORT must be a string` | An array was passed in the `SORT` filter ||
|| `400` | Empty value | `Filter by SEMANTICS must be a string` | An array was passed in the `SEMANTICS` filter ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-status-fields.md)
- [{#T}](./crm-status-get.md)
- [{#T}](./crm-status-add.md)
- [{#T}](./crm-status-update.md)
- [{#T}](./crm-status-delete.md) 
- [{#T}](../../../tutorials/crm/how-to-get-lists/how-to-get-elements-by-stage-filter.md)
- [{#T}](../../../tutorials/crm/how-to-get-lists/how-to-get-stages-with-semantics.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-category-to-spa.md)
