# Get a list of property groups sale.propertygroup.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access to the Online Store

The method `sale.propertygroup.list` retrieves a list of property groups with filtering, sorting, and pagination.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | An array of fields to return. Available fields:
- `id` — group identifier
- `name` — group name
- `personTypeId` — payer type identifier
- `sort` — display order of the group

If the parameter is not passed, is an empty array, or the array contains no known fields, all fields are returned ||
|| **filter**
[`object`](../../data-types.md) | An object for filtering property groups in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

The available fields are the same as in `select`. Pass field names in camelCase: unknown fields and uppercase fields, for example `PERSON_TYPE_ID`, are silently skipped, and the method returns groups without this condition.

A prefix can be set for the key to clarify the filter behavior:
- no prefix — equal, exact match
- `!` — not equal
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `@` — in the list, the value is passed as an array
- `!@` — not in the list, the value is passed as an array
- `%` — contains a substring, case-insensitive, the `%` symbol does not need to be passed in the value
- `+` — equal or the value is not set (`null`)

Other prefixes, for example `!=`, `~`, `=%`, `><`, are not supported: the condition is silently skipped. The `!%` prefix works as `%`, the negation is not applied ||
|| **order**
[`object`](../../data-types.md) | An object for sorting property groups in the format `{"field_1": "order_1", ... "field_N": "order_N"}`.

The available fields are the same as in `select`. By default, sorting is by `id` in ascending order.

Possible values for `order`:
- `asc` — in ascending order
- `desc` — in descending order

Unknown fields are silently skipped. Any value other than `asc` sorts in descending order without an error. If `order` or `filter` is not passed as an object, the parameter is silently ignored ||
|| **start**
[`integer`](../../data-types.md) | This parameter is used to manage pagination.

The page size of results is always static: 50 records.

To select the second page of results, pass the value `50`. To select the third page of results, pass `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N-1) * 50`, where `N` is the desired page number.

The value for the next page is returned in the `next` field of the response. If the response has no `next` field, the current page is the last one.

A value that is not a multiple of 50 is rounded down to the start of the page: `start = 70` returns the second page. With `start = -1`, the method returns the first 50 records without calculating `total` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","name","personTypeId","sort"],"filter":{"personTypeId":7},"order":{"name":"asc","id":"desc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.propertygroup.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","name","personTypeId","sort"],"filter":{"personTypeId":7},"order":{"name":"asc","id":"desc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.propertygroup.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type PropertyGroup = {
      id: number
      name: string
      personTypeId: number
      sort: number | null
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PropertyGroupListResult = {
      propertyGroups: PropertyGroup[]
    }

    try {
      // sale.propertygroup.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<PropertyGroupListResult>({
        method: 'sale.propertygroup.list',
        params: {
          select: ['id', 'name', 'personTypeId', 'sort'],
          filter: {
            personTypeId: 7,
          },
          order: {
            name: 'asc',
            id: 'desc',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.propertyGroups.length, result.propertyGroups)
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
      async function fetchPropertyGroups() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.propertygroup.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.propertygroup.list',
            params: {
              select: ['id', 'name', 'personTypeId', 'sort'],
              filter: {
                personTypeId: 7,
              },
              order: {
                name: 'asc',
                id: 'desc',
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.propertyGroups.length, result.propertyGroups)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchPropertyGroups)
    </script>
    ```

- Python

    Example

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.propertygroup.list(
            select=[
                "id",
                "name",
                "personTypeId",
                "sort",
            ],
            filter={
                "personTypeId": 7,
            },
            order={
                "name": "asc",
                "id": "desc",
            },
            start=0,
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

    Example `as_list`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.propertygroup.list(
            select=[
                "id",
                "name",
                "personTypeId",
                "sort",
            ],
            filter={
                "personTypeId": 7,
            },
            order={
                "name": "asc",
                "id": "desc",
            },
        ).as_list().response
        result = bitrix_response.result
        for item in result:
            print(item)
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

    Example `as_list_fast`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.propertygroup.list(
            select=[
                "id",
                "name",
                "personTypeId",
                "sort",
            ],
            filter={
                "personTypeId": 7,
            },
        ).as_list_fast(descending=True).response
        result = bitrix_response.result
        for item in result:
            print(item)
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
                'sale.propertygroup.list',
                [
                    'select' => ['id', 'name', 'personTypeId', 'sort'],
                    'filter' => [
                        'personTypeId' => 7,
                    ],
                    'order' => [
                        'name' => 'asc',
                        'id'   => 'desc',
                    ],
                    'start' => 0,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your logic for processing data
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching property groups: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.propertygroup.list", {
            "select": ["id", "name", "personTypeId", "sort"],
            "filter": {
                "personTypeId": 7,
            },
            "order": {
                "name": "asc",
                "id": "desc",
            },
            "start": 0
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.propertygroup.list',
        [
            'select' => ['id', 'name', 'personTypeId', 'sort'],
            'filter' => ['personTypeId' => 7],
            'order' => [
                'name' => 'asc',
                'id' => 'desc',
            ],
            'start' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.propertygroup.list", b24.Params{
    	"select": []string{"id", "name", "personTypeId", "sort"},
    	"filter": b24.Params{
    		"personTypeId": 7,
    	},
    	"order": b24.Params{
    		"name": "asc",
    		"id":   "desc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.propertygroup.list: %w", err)
    }

    // The method wraps the response in an object with the "propertyGroups" key.
    raw, ok := b24.Unwrap(res.Result, "propertyGroups")
    if !ok {
    	return fmt.Errorf("no propertyGroups key in the response")
    }

    var items []struct {
    	ID           b24.ID `json:"id"`
    	Name         string `json:"name"`
    	PersonTypeID b24.ID `json:"personTypeId"`
    	Sort         *int   `json:"sort"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["id", "name", "personTypeId", "sort"],
        "filter": {"personTypeId": 7},
        "order": {"name": "asc", "id": "desc"},
        "start": 0
    });
    let page = client.call("sale.propertygroup.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "propertyGroups": [
            {
                "id": 14,
                "name": "Company Information",
                "personTypeId": 7,
                "sort": 300
            },
            {
                "id": 15,
                "name": "Contact Information",
                "personTypeId": 7,
                "sort": 400
            }
        ]
    },
    "total": 2,
    "time": {
        "start": 1796891328,
        "finish": 1796891328.632952,
        "duration": 0.6329519748687744,
        "processing": 0,
        "date_start": "2026-12-10T09:28:48+01:00",
        "date_finish": "2026-12-10T09:28:48+01:00",
        "operating_reset_at": 1796891880,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **propertyGroups**
[`sale_order_property_group[]`](../data-types.md#sale_order_property_group) | Array of objects with property group data. Specifics:
- each object contains the fields from `select`
- if nothing is found, the array is empty
- the list may contain groups of payer types that no longer exist in [sale.persontype.list](../person-type/sale-person-type-list.md)
- to filter groups whose `sort` is returned as `null`, pass `"sort": 0` in the filter ||
|| **total**
[`integer`](../../data-types.md) | Total number of groups found. Not returned when `start = -1` ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next page. Returned only if more records are found than returned in the response ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "200040300010",
    "error_description": "Access Denied"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Internal server error. | `select` is a string instead of an array ||
|| `400` | `200040300010` | Access Denied | No permission to read data in the Online Store module ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-property-group-add.md)
- [{#T}](./sale-property-group-update.md)
- [{#T}](./sale-property-group-get.md)
- [{#T}](./sale-property-group-delete.md)
- [{#T}](./sale-property-group-get-fields.md)

