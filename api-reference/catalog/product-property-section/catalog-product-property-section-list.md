# Get a List of Section Settings for catalog.productPropertySection.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View product catalog" access permission

The method `catalog.productPropertySection.list` returns a list of section settings for product properties and variations based on a filter.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name** 
`type` | **Description** ||
|| **select** 
[`array`](../../data-types.md) | An array containing the list of fields to be selected.

Available fields:

- `displayExpanded` — whether the property is displayed expanded in the filter
- `displayType` — the type of property in the smart filter
- `filterHint` — hint in the smart filter for visitors
- `propertyId` — the identifier of the product or variation property
- `smartFilter` — whether the property is displayed in the smart filter

By default, all available fields are returned. The method skips unknown fields without an error, and if `select` contains no available fields, it returns all fields ||
|| **filter** 
[`object`](../../data-types.md) | An object for filtering the selected settings in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

Possible values for `field` correspond to the fields available in the `select` parameter.

An additional prefix can be assigned to the key to specify the filter behavior. Possible prefix values:
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `%` — LIKE, substring search. The `%` symbol should not be included in the filter value
- `=%` — LIKE, substring search. The `%` symbol should be included in the value
- `%=` — LIKE (similar to `=%`)
- `!%` — NOT LIKE, substring search. The `%` symbol should not be included in the filter value
- `!=%` — NOT LIKE, substring search. The `%` symbol should be included in the value
- `!%=` — NOT LIKE (similar to `!=%`)
- `=` — equal, exact match (used by default)
- `!=` — not equal
- `!` — not equal

The method skips unknown fields in the filter without an error and returns settings regardless of such a condition.

If `propertyId` is not provided, the method selects section settings for all properties in the trade catalogs. If a `propertyId` is provided that does not exist or does not belong to the trade catalog, the method will return an empty list. ||
|| **order** 
[`object`](../../data-types.md) | An object for sorting the selected settings in the format `{"field_1": "order_1", ... "field_N": "order_N"}`.

Possible values for `field` correspond to the fields available in the `select` parameter.

Possible values for `order`:
- `ASC` — in ascending order
- `DESC` — in descending order

If the parameter is not provided, the records are sorted by the trade catalog identifier, not by `propertyId`. The method skips unknown fields without an error ||
|| **start** 
[`integer`](../../data-types.md) | The parameter is used to control pagination.

The page size of results is always static — 50 records.

To select the second page of results, pass the value `50`. To select the third page of results — `100`, and so on.

The formula for calculating the `start` parameter value: `start = (N - 1) * 50`, where `N` is the desired page number.

If the value `-1` is passed, the response will not include the `total` field. ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"select":["propertyId","smartFilter","displayType","displayExpanded","filterHint"],"filter":{"propertyId":901},"order":{"propertyId":"ASC"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.productPropertySection.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"select":["propertyId","smartFilter","displayType","displayExpanded","filterHint"],"filter":{"propertyId":901},"order":{"propertyId":"ASC"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/catalog.productPropertySection.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ProductPropertySectionListResult = {
      productPropertySections: {
        displayExpanded: 'Y' | null
        displayType: string | null
        filterHint: string | null
        propertyId: number
        smartFilter: 'Y' | null
      }[]
    }

    try {
      // catalog.productPropertySection.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<ProductPropertySectionListResult>({
        method: 'catalog.productPropertySection.list',
        params: {
          select: ['propertyId', 'smartFilter', 'displayType', 'displayExpanded', 'filterHint'],
          filter: { propertyId: 901 },
          order: { propertyId: 'ASC' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.productPropertySections.length, result.productPropertySections)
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
      async function listProductPropertySections() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // catalog.productPropertySection.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'catalog.productPropertySection.list',
            params: {
              select: ['propertyId', 'smartFilter', 'displayType', 'displayExpanded', 'filterHint'],
              filter: { propertyId: 901 },
              order: { propertyId: 'ASC' },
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
          console.info(result.productPropertySections.length, result.productPropertySections)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listProductPropertySections)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.product_property_section.list(
            select=[
                "propertyId",
                "smartFilter",
                "displayType",
                "displayExpanded",
                "filterHint",
            ],
            filter={
                "propertyId": 901,
            },
            order={
                "propertyId": "ASC",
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
                'catalog.productPropertySection.list',
                [
                    'select' => ['propertyId', 'smartFilter', 'displayType', 'displayExpanded', 'filterHint'],
                    'filter' => [
                        'propertyId' => 901,
                    ],
                    'order' => ['propertyId' => 'ASC'],
                ]
            );

        print_r($response->getResponseData()->getResult());
    } catch (\Throwable $exception) {
        echo $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'catalog.productPropertySection.list',
        {
            select: ['propertyId', 'smartFilter', 'displayType', 'displayExpanded', 'filterHint'],
            filter: {
                propertyId: 901
            },
            order: { propertyId: 'ASC' }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.productPropertySection.list',
        [
            'select' => ['propertyId', 'smartFilter', 'displayType', 'displayExpanded', 'filterHint'],
            'filter' => ['propertyId' => 901],
            'order' => ['propertyId' => 'ASC'],
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "catalog.productPropertySection.list", b24.Params{
    	"select": []string{"propertyId", "smartFilter", "displayType", "displayExpanded", "filterHint"},
    	"filter": b24.Params{
    		"propertyId": 901,
    	},
    	"order": b24.Params{
    		"propertyId": "ASC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("catalog.productPropertySection.list: %w", err)
    }

    // The method wraps the response in an object with the "productPropertySections" key.
    raw, ok := b24.Unwrap(res.Result, "productPropertySections")
    if !ok {
    	return fmt.Errorf("no productPropertySections key in the response")
    }

    var items []struct {
    	DisplayExpanded string `json:"displayExpanded"`
    	DisplayType     string `json:"displayType"`
    	FilterHint      string `json:"filterHint"`
    	PropertyID      b24.ID `json:"propertyId"`
    	SmartFilter     string `json:"smartFilter"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.DisplayExpanded)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": [
            "propertyId",
            "smartFilter",
            "displayType",
            "displayExpanded",
            "filterHint"
        ],
        "filter": {"propertyId": 901},
        "order": {"propertyId": "ASC"}
    });
    let page = client.call("catalog.productPropertySection.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "productPropertySections": [
        {
            "displayExpanded": "N",
            "displayType": "F",
            "filterHint": "Filter hint",
            "propertyId": 901,
            "smartFilter": "Y"
        }
        ]
    },
    "total": 1,
    "time": {
        "start": 1774266816,
        "finish": 1774266816.883621,
        "duration": 0.8836209774017334,
        "processing": 0,
        "date_start": "2026-03-23T14:53:36+01:00",
        "date_finish": "2026-03-23T14:53:36+01:00",
        "operating_reset_at": 1774267416,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name** 
`type` | **Description** ||
|| **result** 
[`object`](../../data-types.md) | The root object of the response ||
|| **result.productPropertySections**
[`catalog_product_property_section[]`](../data-types.md#catalog_product_property_section) | An array of objects for section property settings. If a property is linked to several sections, several records with identical fields are returned for it: the section identifier is not included in the response ||
|| **next** 
[`integer`](../../data-types.md) | Offset for the next page. The field is returned if there are more records ||
|| **total** 
[`integer`](../../data-types.md) | Total number of records. The field is not returned if the request is executed with `start = -1` ||
|| **time** 
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "Access Denied"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Access Denied | Insufficient rights to view the catalog ||
|| `400` | `100` | Invalid value {wrong_type} to match with parameter {filter}. Should be value of type array. | Invalid data type for the `filter` parameter value ||
|| `400` | `100` | Invalid value {wrong_type} to match with parameter {select}. Should be value of type array. | Invalid data type for the `select` parameter value ||
|| `400` | `100` | Invalid value {wrong_type} to match with parameter {order}. Should be value of type array. | Invalid data type for the `order` parameter value ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-product-property-section-set.md)
- [{#T}](./catalog-product-property-section-get.md)