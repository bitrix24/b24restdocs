# Get a list of payer types sale.persontype.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.persontype.list` retrieves a list of payer types.

{% note info "" %}

The method returns payer types for online store orders. For old CRM invoices, the list of payer types is returned by the [crm.persontype.list](../../crm/outdated/invoice/crm-person-type-list.md) method.

{% endnote %}

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | An array of fields to retrieve: `id`, `name`, `code`, `sort`, `active`, `xmlId`. The fields are described in the [sale_person_type](../data-types.md#sale_person_type) object.

If the parameter is not passed or an empty array is passed, all fields are returned. Unknown fields are ignored: if the array contains no known fields, all fields are returned ||
|| **filter**
[`object`](../../data-types.md) | An object for filtering payer types in the format `{"field_1": "value_1", ... "field_N": "value_N"}`, such as `{"=active": "Y"}`.

Possible values for `field`: `id`, `name`, `code`, `sort`, `active`, `xmlId`. Conditions on unknown fields are ignored. Without a filter by `active`, both active and inactive types are returned.

An additional prefix can be assigned to the key to clarify the filter behavior. Possible prefix values:
- `=` — equals (works with arrays as well)
- `%` — LIKE, substring search in any position of the string. The % symbol in the filter value does not need to be passed
- `>` — greater than
- `<` — less than
- `!=` — not equal
- `!%` — NOT LIKE, substring search in any position of the string. The % symbol in the filter value does not need to be passed
- `>=` — greater than or equal to
- `<=` — less than or equal to
- `=%` — LIKE, substring search. The % symbol needs to be passed in the value. Examples: 
    - `"mol%"` — searching for values starting with "mol"
    - `"%mol"` — searching for values ending with "mol"
    - `"%mol%"` — searching for values where "mol" can be in any position
- `%=` — same as `=%`
- `!=%` — NOT LIKE, substring search. The % symbol needs to be passed in the value. Examples:
    - `"mol%"` — searching for values not starting with "mol"
    - `"%mol"` — searching for values not ending with "mol"
    - `"%mol%"` — searching for values where the substring "mol" is not present in any position
- `!%=` — same as `!=%`
 ||
|| **order**
[`object`](../../data-types.md) | An object for sorting payer types in the format `{"field_1": "order_1", ... "field_N": "order_N"}`, such as `{"sort": "ASC"}`.

Possible values for `field`: `id`, `name`, `code`, `sort`, `active`, `xmlId`. Unknown fields are ignored.

Possible values for `order`:

- `asc` — in ascending order
- `desc` — in descending order

The value is case-insensitive. By default, the list is sorted by `id` in ascending order ||
|| **start**
[`integer`](../../data-types.md) | This parameter is used to control pagination.
 
The page size of results is always static: 50 records.
 
To select the second page of results, you need to pass the value `50`. To select the third page of results, the value is `100`, and so on.
 
The formula for calculating the `start` parameter value:
 
`start = (N-1) * 50`, where `N` — the desired page number
 ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id", "name", "sort"],"filter":{"=active":"Y"},"order":{"sort":"ASC"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.persontype.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id", "name", "sort"],"filter":{"=active":"Y"},"order":{"sort":"ASC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.persontype.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PersonTypeResult = {
      personTypes: Array<{
        id: number
        name: string
        sort: string
      }>
    }

    try {
      // sale.persontype.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<PersonTypeResult>({
        method: 'sale.persontype.list',
        params: {
          select: ['id', 'name', 'sort'],
          filter: { '=active': 'Y' },
          order: { sort: 'ASC' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Person types:', result.personTypes, 'Count:', result.personTypes.length)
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
      async function fetchPersonTypeList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.persontype.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.persontype.list',
            params: {
              select: ['id', 'name', 'sort'],
              filter: { '=active': 'Y' },
              order: { sort: 'ASC' },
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
          console.info('Person types:', result.personTypes, 'Count:', result.personTypes.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchPersonTypeList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.persontype.list(
            select=[
                "id",
                "name",
                "sort",
            ],
            filter={
                "=active": "Y",
            },
            order={
                "sort": "ASC",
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

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'sale.persontype.list',
                [
                    'select' => ["id", "name", "sort"],
                    'filter' => ['=active' => 'Y'],
                    'order'  => ['sort' => 'ASC']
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
        'sale.persontype.list',
        {
            select: ["id", "name", "sort"],
            filter: {'=active': 'Y'},
            order: {'sort': 'ASC'}
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.persontype.list',
        [
            'select' => ["id", "name", "sort"],
            'filter' => ['=active' => 'Y'],
            'order' => ['sort' => 'ASC']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.persontype.list", b24.Params{
    	"select": []string{"id", "name", "sort"},
    	"filter": b24.Params{
    		"=active": "Y",
    	},
    	"order": b24.Params{
    		"sort": "ASC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.persontype.list: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["id", "name", "sort"],
        "filter": {"=active": "Y"},
        "order": {"sort": "ASC"}
    });
    let page = client.call("sale.persontype.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "personTypes": [
            {
                "id": 5,
                "name": "Individual",
                "sort": "100"
            },
            {
                "id": 7,
                "name": "Legal entity",
                "sort": "110"
            },
            {
                "id": 9,
                "name": "Wholesale client",
                "sort": "200"
            }
        ]
    },
    "total": 3,
    "time": {
        "start": 1798537476.929517,
        "finish": 1798537476.96239,
        "duration": 0.032872915267944336,
        "processing": 0.0034110546112060547,
        "date_start": "2026-12-29T10:44:36+01:00",
        "date_finish": "2026-12-29T10:44:36+01:00",
        "operating_reset_at": 1798538040,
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
|| **personTypes**
[`sale_person_type[]`](../data-types.md#sale_person_type) | Array of payer types. Nested in `result`. Each element contains the fields from `select`, or all fields if `select` is not passed. If nothing is found, an empty array is returned ||
|| **total**
[`integer`](../../data-types.md) | Total number of records found ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next page. Returned if more records are found than fit on the current page ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "100",
    "error_description": "Invalid order \"WRONG\""
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Invalid order "WRONG" | A sort direction other than `asc` and `desc` is passed in `order` ||
|| `400` | `200040300010` | Access Denied | No permission to read data in the Online Store module ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-person-type-add.md)
- [{#T}](./sale-person-type-update.md)
- [{#T}](./sale-person-type-get.md)
- [{#T}](./sale-person-type-delete.md)
- [{#T}](./sale-person-type-get-fields.md)

