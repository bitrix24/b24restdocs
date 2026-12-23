# Get a List of Items crm.item.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
> 
> Who can execute the method: any user with "read" permission for the CRM object items

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.&lt;type&gt;.list](../rest-v3/items/crm-entity-list-rest-v3.md). REST 3.0 has no equivalent for CRM documents and B2E documents yet, so use this method for them.

{% endnote %}

The `crm.item.list` method retrieves a list of items of a specific CRM object type. Items that the user does not have read permission for are not included in the selection.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **entityTypeId***
[`integer`](../../data-types.md) | [System](../data-types.md#object_type) or [user type](./user-defined-object-types/index.md) identifier whose items need to be retrieved.

Supported system types: lead — `1`, deal — `2`, contact — `3`, company — `4`, estimate — `7`, invoice — `31`, CRM document — `36`, B2E document — `39`. For other types, such as the old invoice `5`, the method returns the `ENTITY_TYPE_NOT_SUPPORTED` error. All types are listed in the [CRM object type directory](../data-types.md#object_type). The SPA `entityTypeId` can be found using the [crm.type.list](./user-defined-object-types/crm-type-list.md) method ||
|| **select**
[`array`](../../data-types.md) | List of fields that must be populated for the items in the selection.

May contain only item field names or `'*'`.

The list of all available fields for selection can be found using the [`crm.item.fields`](./crm-item-fields.md) method. The list of standard fields is available in the article [CRM Object Fields](./object-fields.md)

The `fm` field (multiple fields: phones, e-mail, messengers) can be requested in `select` by name, for example, `select: ['id', 'fm']`, or retrieved together with all fields via `select: ['*']`. You cannot filter or sort by `fm`
||
|| **filter**
[`object`](../../data-types.md) |Format object:
```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```
where
- `field_n` — the field name by which the items selection will be filtered
- `value_n` — the filter value

The filter can have unlimited nesting and number of conditions.
By default, all conditions are joined together as `AND` (logical AND). If you need to use `OR` (Logical OR), you can pass a special key `logic` with the value `OR`.

A prefix can be added to the `field_n` keys to specify the filter's behavior.
Possible prefix values:
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `@` — IN, an array is passed as the value
- `!@` — NOT IN, an array is passed as the value
- `%` — LIKE, substring search. The symbol `%` does not need to be passed in the filter value. The search looks for a substring in any position of the string
- `=%` — LIKE, substring search. The symbol `%` must be passed in the value. Examples:
    - `"mol%"` — searches for values starting with "mol"
    - `"%mol"` — searches for values ending with "mol"
    - `"%mol%"` — searches for values where "mol" can be in any position
- `%=` — LIKE (similar to `=%`)
- `!%` — NOT LIKE, substring search. The symbol `%` does not need to be passed in the filter value. The search goes from both sides
- `!=%` — NOT LIKE, substring search. The symbol `%` must be passed in the value. Examples:
    - `"mol%"` — searches for values not starting with "mol"
    - `"%mol"` — searches for values not ending with "mol"
    - `"%mol%"` — searches for values where the substring "mol" is not present in any position
- `!%=` — NOT LIKE (similar to `!=%`)
- `=` — equal, exact match (used by default)
- `!=` — not equal
- `!` — not equal

The list of all available fields for filtering can be found using the [`crm.item.fields`](./crm-item-fields.md) method. The list of standard fields is available in the article [CRM object fields](./object-fields.md)

For some predefined relations, the `parentIdN` filter returns the `INVALID_ARG_VALUE` error. For example, when filtering estimates by their relation to a deal, the method returns `Invalid filter: field 'PARENT_ID_2' is not allowed in filter`. For such relations, use the object's own field: `dealId` for estimates.

To filter by custom fields of type `boolean`, pass `1` or `0` values in `filter`, even if when receiving or changing an item, the value of such a field is passed in the format `Y` or `N`. For example, for the field `ufCrm2_1234567890` use the filter `{"ufCrm2_1234567890": 1}`. Format `Y` or `N` in the filter for custom fields of type `boolean` is not supported
||
|| **order**
[`object`](../../data-types.md) |Format object:
```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```
where
- `field_n` — the name of the field by which the items selection will be sorted
- `value_n` — a value of type `string` equal to:
  - `ASC` — ascending sorting
  - `DESC` — descending sorting

A list of all available fields for sorting can be obtained using the [`crm.item.fields`](./crm-item-fields.md) method. The list of standard fields is available in the article [CRM object fields](./object-fields.md)
||
|| **start**
[`integer`](../../data-types.md) | This parameter is used to control pagination.

The page size of results is always static — 50 records.

To select the second page of results, pass the value `50`. To select the third page of results — the value `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N-1) * 50`, where `N` — the number of the desired page
||
|| **useOriginalUfNames**
[`char`](../../data-types.md) | Parameter to control the format of custom field names in the request and response.   
Possible values:

- `Y` — original names of custom fields, e.g., `UF_CRM_2_1639669411830`
- `N` — custom field names in camelCase, e.g., `ufCrm2_1639669411830`

Default is `N` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

Retrieve a list of leads that:

- have a first name or last name filled in
- are at the "In Progress" `IN_PROCESS` or "Unassigned" `NEW` stage
- come from the "Advertising" `ADVERTISING` or "Website" `WEB` source
- are assigned to the user with ID `1` or `6`
- have an amount from 5000 to 20000
- have the amount calculated manually

Sort the selection by last name and first name in ascending order.

Select only the `id`, `title`, `name`, `lastName`, `stageId`, `sourceId`, `assignedById`, `opportunity`, `isManualOpportunity` fields.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":1,"select":["id","title","lastName","name","stageId","sourceId","assignedById","opportunity","isManualOpportunity"],"filter":{"0":{"logic":"OR","0":{"!=name":""},"1":{"!=lastName":""}},"@stageId":["NEW","IN_PROCESS"],"@sourceId":["WEB","ADVERTISING"],"@assignedById":[1,6],">=opportunity":5000,"<=opportunity":20000,"isManualOpportunity":"Y"},"order":{"lastName":"ASC","name":"ASC"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":1,"select":["id","title","lastName","name","stageId","sourceId","assignedById","opportunity","isManualOpportunity"],"filter":{"0":{"logic":"OR","0":{"!=name":""},"1":{"!=lastName":""}},"@stageId":["NEW","IN_PROCESS"],"@sourceId":["WEB","ADVERTISING"],"@assignedById":[1,6],">=opportunity":5000,"<=opportunity":20000,"isManualOpportunity":"Y"},"order":{"lastName":"ASC","name":"ASC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.item.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type CrmItem = {
      id: number
      assignedById: number
      stageId: string
      opportunity: number
      sourceId: string
      title: string
      name: string
      lastName: string | null
      isManualOpportunity: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmItemListResult = {
      items: CrmItem[]
    }

    try {
      // crm.item.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<CrmItemListResult>({
        method: 'crm.item.list',
        params: {
          entityTypeId: 1,
          select: [
            'id',
            'title',
            'lastName',
            'name',
            'stageId',
            'sourceId',
            'assignedById',
            'opportunity',
            'isManualOpportunity',
          ],
          filter: {
            '0': {
              logic: 'OR',
              '0': {
                '!=name': '',
              },
              '1': {
                '!=lastName': '',
              },
            },
            '@stageId': ['NEW', 'IN_PROCESS'],
            '@sourceId': ['WEB', 'ADVERTISING'],
            '@assignedById': [1, 6],
            '>=opportunity': 5000,
            '<=opportunity': 20000,
            isManualOpportunity: 'Y',
          },
          order: {
            lastName: 'ASC',
            name: 'ASC',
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
        console.info('Fetched items:', result.items.length, result.items)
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
      async function getCrmItemList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.item.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'crm.item.list',
            params: {
              entityTypeId: 1,
              select: [
                'id',
                'title',
                'lastName',
                'name',
                'stageId',
                'sourceId',
                'assignedById',
                'opportunity',
                'isManualOpportunity',
              ],
              filter: {
                '0': {
                  logic: 'OR',
                  '0': {
                    '!=name': '',
                  },
                  '1': {
                    '!=lastName': '',
                  },
                },
                '@stageId': ['NEW', 'IN_PROCESS'],
                '@sourceId': ['WEB', 'ADVERTISING'],
                '@assignedById': [1, 6],
                '>=opportunity': 5000,
                '<=opportunity': 20000,
                isManualOpportunity: 'Y',
              },
              order: {
                lastName: 'ASC',
                name: 'ASC',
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
          console.info('Fetched items:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getCrmItemList)
    </script>
    ```

- Python

    Example

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.list(
            entity_type_id=1,
            select=[
                "id",
                "title",
                "lastName",
                "name",
                "stageId",
                "sourceId",
                "assignedById",
                "opportunity",
                "isManualOpportunity",
            ],
            filter={
                "0": {
                    "logic": "OR",
                    "0": {
                        "!=name": "",
                    },
                    "1": {
                        "!=lastName": "",
                    },
                },
                "@stageId": ["NEW", "IN_PROCESS"],
                "@sourceId": ["WEB", "ADVERTISING"],
                "@assignedById": [1, 6],
                ">=opportunity": 5000,
                "<=opportunity": 20000,
                "isManualOpportunity": "Y",
            },
            order={
                "lastName": "ASC",
                "name": "ASC",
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

    Example `as_list`

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.list(
            entity_type_id=1,
            select=[
                "id",
                "title",
                "lastName",
                "name",
                "stageId",
                "sourceId",
                "assignedById",
                "opportunity",
                "isManualOpportunity",
            ],
            filter={
                "0": {
                    "logic": "OR",
                    "0": {
                        "!=name": "",
                    },
                    "1": {
                        "!=lastName": "",
                    },
                },
                "@stageId": ["NEW", "IN_PROCESS"],
                "@sourceId": ["WEB", "ADVERTISING"],
                "@assignedById": [1, 6],
                ">=opportunity": 5000,
                "<=opportunity": 20000,
                "isManualOpportunity": "Y",
            },
            order={
                "lastName": "ASC",
                "name": "ASC",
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
        bitrix_response = client.crm.item.list(
            entity_type_id=1,
            select=[
                "id",
                "title",
                "lastName",
                "name",
                "stageId",
                "sourceId",
                "assignedById",
                "opportunity",
                "isManualOpportunity",
            ],
            filter={
                "0": {
                    "logic": "OR",
                    "0": {
                        "!=name": "",
                    },
                    "1": {
                        "!=lastName": "",
                    },
                },
                "@stageId": ["NEW", "IN_PROCESS"],
                "@sourceId": ["WEB", "ADVERTISING"],
                "@assignedById": [1, 6],
                ">=opportunity": 5000,
                "<=opportunity": 20000,
                "isManualOpportunity": "Y",
            },
            order={
                "lastName": "ASC",
                "name": "ASC",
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
        $entityTypeId = 1;
        $order = [
            'lastName' => 'ASC',
            'name'     => 'ASC',
        ];
        $filter = [
            '0' => [
                'logic' => 'OR',
                '0'     => ['!=name' => ''],
                '1'     => ['!=lastName' => ''],
            ],
            '@stageId'            => ['NEW', 'IN_PROCESS'],
            '@sourceId'           => ['WEB', 'ADVERTISING'],
            '@assignedById'       => [1, 6],
            '>=opportunity'       => 5000,
            '<=opportunity'       => 20000,
            'isManualOpportunity' => 'Y',
        ];
        $select = [
            'id',
            'title',
            'lastName',
            'name',
            'stageId',
            'sourceId',
            'assignedById',
            'opportunity',
            'isManualOpportunity',
        ];
        $startItem = 0;

        $itemsResult = $serviceBuilder
            ->getCRMScope()
            ->item()
            ->list($entityTypeId, $order, $filter, $select, $startItem);

        foreach ($itemsResult->getItems() as $item) {
            print("ID: " . $item->id . PHP_EOL);
            print("Title: " . $item->title . PHP_EOL);
            print("Stage ID: " . $item->stageId . PHP_EOL);
            print("Opportunity: " . $item->opportunity . PHP_EOL);
            print(PHP_EOL);
        }
    } catch (Throwable $e) {
        print("Error: " . $e->getMessage() . PHP_EOL);
    }
    ```

- BX24.js

    ```js
        BX24.callMethod(
            'crm.item.list',
            {
                entityTypeId: 1,
                select: [
                    "id", 
                    "title",
                    "lastName",
                    "name",
                    "stageId", 
                    "sourceId", 
                    "assignedById", 
                    "opportunity", 
                    "isManualOpportunity",
                ],
                filter: {
                    "0": {
                        logic: "OR",
                        "0": {
                            "!=name": "",
                        },
                        "1": {
                            "!=lastName": "",
                        },
                    },
                    "@stageId": ["NEW", "IN_PROCESS"],
                    "@sourceId": ['WEB', "ADVERTISING"],
                    "@assignedById": [1, 6],
                    ">=opportunity": 5000,
                    "<=opportunity": 20000,
                    "isManualOpportunity": "Y",
                },
                order: {
                    lastName: 'ASC',
                    name: 'ASC',
                },
            },
            (result) => {
                if (result.error())
                {
                    console.error(result.error());

                    return;
                }

                console.info(result.data());
            },
        );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.item.list',
        [
            'entityTypeId' => 1,
            'select' => [
                "id",
                "title",
                "lastName",
                "name",
                "stageId",
                "sourceId",
                "assignedById",
                "opportunity",
                "isManualOpportunity",
            ],
            'filter' => [
                "0" => [
                    "logic" => "OR",
                    "0" => [
                        "!=name" => "",
                    ],
                    "1" => [
                        "!=lastName" => "",
                    ],
                ],
                "@stageId" => ["NEW", "IN_PROCESS"],
                "@sourceId" => ['WEB', "ADVERTISING"],
                "@assignedById" => [1, 6],
                ">=opportunity" => 5000,
                "<=opportunity" => 20000,
                "isManualOpportunity" => "Y",
            ],
            'order' => [
                'lastName' => 'ASC',
                'name' => 'ASC',
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.item.list", b24.Params{
    	"entityTypeId": 1,
    	"select":       []string{"id", "title", "lastName", "name", "stageId", "sourceId", "assignedById", "opportunity", "isManualOpportunity"},
    	"filter": b24.Params{
    		"0": b24.Params{
    			"logic": "OR",
    			"0": b24.Params{
    				"!=name": "",
    			},
    			"1": b24.Params{
    				"!=lastName": "",
    			},
    		},
    		"@stageId":            []string{"NEW", "IN_PROCESS"},
    		"@sourceId":           []string{"WEB", "ADVERTISING"},
    		"@assignedById":       []int{1, 6},
    		">=opportunity":       5000,
    		"<=opportunity":       20000,
    		"isManualOpportunity": "Y",
    	},
    	"order": b24.Params{
    		"lastName": "ASC",
    		"name":     "ASC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.item.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID           b24.ID `json:"id"`
    	AssignedByID b24.ID `json:"assignedById"`
    	StageID      string `json:"stageId"`
    	Opportunity  int    `json:"opportunity"`
    	SourceID     string `json:"sourceId"`
    	Title        string `json:"title"`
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
        "entityTypeId": 1,
        "select": [
            "id",
            "title",
            "lastName",
            "name",
            "stageId",
            "sourceId",
            "assignedById",
            "opportunity",
            "isManualOpportunity"
        ],
        "filter": {
            "0": {
                "logic": "OR",
                "0": {"!=name": ""},
                "1": {"!=lastName": ""}
            },
            "@stageId": ["NEW", "IN_PROCESS"],
            "@sourceId": ["WEB", "ADVERTISING"],
            "@assignedById": [1, 6],
            ">=opportunity": 5000,
            "<=opportunity": 20000,
            "isManualOpportunity": "Y"
        },
        "order": {"lastName": "ASC", "name": "ASC"}
    });
    let page = client.call("crm.item.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

### Example Request with Date Filter Using OR Logic

Retrieve deals `entityTypeId = 2` created on either of two dates. For each date, a range from the start to the end of the day is set. Select only the `id`, `title`, and `createdTime` fields.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":2,"select":["id","title","createdTime"],"filter":{"0":{"logic":"OR","0":{">=createdTime":"2025-10-31T00:00:00+02:00","<createdTime":"2025-11-01T00:00:00+02:00"},"1":{">=createdTime":"2025-02-28T00:00:00+02:00","<createdTime":"2025-03-01T00:00:00+02:00"}}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":2,"select":["id","title","createdTime"],"filter":{"0":{"logic":"OR","0":{">=createdTime":"2025-10-31T00:00:00+02:00","<createdTime":"2025-11-01T00:00:00+02:00"},"1":{">=createdTime":"2025-02-28T00:00:00+02:00","<createdTime":"2025-03-01T00:00:00+02:00"}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.item.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type CrmItem = {
      id: number
      title: string
      createdTime: ISODate | null
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmItemListResult = {
      items: CrmItem[]
    }

    try {
      // crm.item.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<CrmItemListResult>({
        method: 'crm.item.list',
        params: {
          entityTypeId: 2,
          select: ['id', 'title', 'createdTime'],
          filter: {
            '0': {
              logic: 'OR',
              '0': {
                '>=createdTime': '2025-10-31T00:00:00+02:00',
                '<createdTime': '2025-11-01T00:00:00+02:00',
              },
              '1': {
                '>=createdTime': '2025-02-28T00:00:00+02:00',
                '<createdTime': '2025-03-01T00:00:00+02:00',
              },
            },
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
        console.info('Fetched items:', result.items.length, result.items)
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
      async function getCrmItemListByDate() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.item.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'crm.item.list',
            params: {
              entityTypeId: 2,
              select: ['id', 'title', 'createdTime'],
              filter: {
                '0': {
                  logic: 'OR',
                  '0': {
                    '>=createdTime': '2025-10-31T00:00:00+02:00',
                    '<createdTime': '2025-11-01T00:00:00+02:00',
                  },
                  '1': {
                    '>=createdTime': '2025-02-28T00:00:00+02:00',
                    '<createdTime': '2025-03-01T00:00:00+02:00',
                  },
                },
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
          console.info('Fetched items:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getCrmItemListByDate)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.list(
            entity_type_id=2,
            select=[
                "id",
                "title",
                "createdTime",
            ],
            filter={
                "0": {
                    "logic": "OR",
                    "0": {
                        ">=createdTime": "2025-10-31T00:00:00+02:00",
                        "<createdTime": "2025-11-01T00:00:00+02:00",
                    },
                    "1": {
                        ">=createdTime": "2025-02-28T00:00:00+02:00",
                        "<createdTime": "2025-03-01T00:00:00+02:00",
                    },
                },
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
        $entityTypeId = 2;
        $order = [];
        $filter = [
            "0" => [
                "logic" => "OR",
                "0" => [
                    ">=createdTime" => "2025-10-31T00:00:00+02:00",
                    "<createdTime" => "2025-11-01T00:00:00+02:00",
                ],
                "1" => [
                    ">=createdTime" => "2025-02-28T00:00:00+02:00",
                    "<createdTime" => "2025-03-01T00:00:00+02:00",
                ],
            ],
        ];
        $select = ['id', 'title', 'createdTime'];
        $startItem = 0;

        $itemsResult = $serviceBuilder
            ->getCRMScope()
            ->item()
            ->list($entityTypeId, $order, $filter, $select, $startItem);

        foreach ($itemsResult->getItems() as $item) {
            print("ID: " . $item->id . PHP_EOL);
            print("Title: " . $item->title . PHP_EOL);
            print("Created Time: " . $item->createdTime->format(DATE_ATOM) . PHP_EOL);
            print(PHP_EOL);
        }
    } catch (Throwable $e) {
        print("Error: " . $e->getMessage() . PHP_EOL);
    }
    ```

- BX24.js

    ```js
        BX24.callMethod(
            'crm.item.list',
            {
                entityTypeId: 2,
                select: ['id', 'title', 'createdTime'],
                filter: {
                    '0': {
                        logic: 'OR',
                        '0': {
                            '>=createdTime': '2025-10-31T00:00:00+02:00',
                            '<createdTime': '2025-11-01T00:00:00+02:00',
                        },
                        '1': {
                            '>=createdTime': '2025-02-28T00:00:00+02:00',
                            '<createdTime': '2025-03-01T00:00:00+02:00',
                        },
                    },
                },
            },
            function (result) {
                if (result.error()) {
                    console.error('crm.item.list error', result.error());
                    return;
                }

                const { items } = result.data();
                items.forEach((item) => {
                    console.log(`Deal #${item.id}: ${item.title} (${item.createdTime})`);
                });

                if (result.more()) {
                    result.next();
                }
            }
        );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.item.list',
        [
            'entityTypeId' => 2,
            'select' => ['id', 'title', 'createdTime'],
            'filter' => [
                "0" => [
                    "logic" => "OR",
                    "0" => [
                        ">=createdTime" => "2025-10-31T00:00:00+02:00",
                        "<createdTime" => "2025-11-01T00:00:00+02:00",
                    ],
                    "1" => [
                        ">=createdTime" => "2025-02-28T00:00:00+02:00",
                        "<createdTime" => "2025-03-01T00:00:00+02:00",
                    ],
                ],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.item.list", b24.Params{
    	"entityTypeId": 2,
    	"select":       []string{"id", "title", "createdTime"},
    	"filter": b24.Params{
    		"0": b24.Params{
    			"logic": "OR",
    			"0": b24.Params{
    				">=createdTime": "2025-10-31T00:00:00+02:00",
    				"<createdTime":  "2025-11-01T00:00:00+02:00",
    			},
    			"1": b24.Params{
    				">=createdTime": "2025-02-28T00:00:00+02:00",
    				"<createdTime":  "2025-03-01T00:00:00+02:00",
    			},
    		},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.item.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID           b24.ID `json:"id"`
    	AssignedByID b24.ID `json:"assignedById"`
    	StageID      string `json:"stageId"`
    	Opportunity  int    `json:"opportunity"`
    	SourceID     string `json:"sourceId"`
    	Title        string `json:"title"`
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
        "entityTypeId": 2,
        "select": ["id", "title", "createdTime"],
        "filter": {
            "0": {
                "logic": "OR",
                "0": {
                    ">=createdTime": "2025-10-31T00:00:00+02:00",
                    "<createdTime": "2025-11-01T00:00:00+02:00"
                },
                "1": {
                    ">=createdTime": "2025-02-28T00:00:00+02:00",
                    "<createdTime": "2025-03-01T00:00:00+02:00"
                }
            }
        }
    });
    let page = client.call("crm.item.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

System fields hidden from the user by [system field visibility settings](../index.md#system-field-visibility) are excluded from the response, even if specified in `select`. `filter` conditions and `order` keys on hidden fields are silently discarded without an error.

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 253,
                "assignedById": 6,
                "stageId": "NEW",
                "opportunity": 19000,
                "sourceId": "WEB",
                "title": "Lead #253",
                "name": "Admin",
                "lastName": null,
                "isManualOpportunity": "Y"
            },
            {
                "id": 255,
                "assignedById": 1,
                "stageId": "NEW",
                "opportunity": 19600,
                "sourceId": "WEB",
                "title": "Lead #255",
                "name": "Klaus",
                "lastName": "Weber",
                "isManualOpportunity": "Y"
            },
            {
                "id": 252,
                "assignedById": 1,
                "stageId": "NEW",
                "opportunity": 12000,
                "sourceId": "ADVERTISING",
                "title": "Lead #252",
                "name": "Klaus",
                "lastName": "Schmidt",
                "isManualOpportunity": "Y"
            },
            {
                "id": 254,
                "assignedById": 6,
                "stageId": "IN_PROCESS",
                "opportunity": 19000,
                "sourceId": "ADVERTISING",
                "title": "Lead #254",
                "name": "Schmidt",
                "lastName": "Schmidt",
                "isManualOpportunity": "Y"
            }
        ]
    },
    "total": 4,
    "time": {
        "start": 1721724354.214286,
        "finish": 1721724354.805263,
        "duration": 0.5909769535064697,
        "processing": 0.24513697624206543,
        "date_start": "2024-07-23T10:45:54+02:00",
        "date_finish": "2024-07-23T10:45:54+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | The root element of the response. Contains a single key `items` ||
|| **items**
[`item[]`](./object-fields.md) | Array with information about the found items.

Returned fields depend on the `select` parameter, [field descriptions](./object-fields.md) ||
|| **total**
[`integer`](../../data-types.md) | The total number of found items ||
|| **next**
[`integer`](../../data-types.md) | Contains the value to be passed in the next request in the `start` parameter to get the next batch of data.

The `next` parameter appears in the response if the number of items matching your request exceeds `50` ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

{% note info " " %}

By default, custom field names are passed and returned in camelCase, for example `ufCrm2_1639669411830`.
When passing the `useOriginalUfNames` parameter with the value `Y`, custom fields will be returned with their original names, for example `UF_CRM_2_1639669411830`.

{% endnote %}

## Error Handling

HTTP status: **400**, **403**

```json
{
    "error": "INVALID_ARG_VALUE",
    "error_description": "Invalid filter: field 'FIELD' is not allowed in filter"
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code**                          | **Description**                                             | **Value**                                          ||
|| `403`      | `allowed_only_intranet_user`     | Action is allowed for intranet users only         | User is not an intranet user       ||
|| `400`      | `ENTITY_TYPE_NOT_SUPPORTED` | CRM entity "Invoice (old version)" is not supported | The `entityTypeId` passed belongs to a type that the `crm.item.*` methods do not work with. The type name in the error text depends on `entityTypeId`; for a nonexistent type it is empty ||
|| `400`      | `NOT_FOUND`                      | Smart Process Automation was not found                                  | There is no SPA with the passed `entityTypeId`    ||
|| `400`      | `100` | Could not find value for parameter {entityTypeId} | The required `entityTypeId` parameter is not passed ||
|| `400`      | `INVALID_ARG_VALUE`              | Invalid filter: field '`field`' is not allowed in filter | The field `field` passed in `filter` is unavailable for filtering ||
|| `400`      | `INVALID_ARG_VALUE`              | Invalid filter: field '`field`' has invalid value        | The value passed for field `field` in `filter` is incorrect ||
|| `400`      | `INVALID_ARG_VALUE`              | Invalid order: field '`field`' is not allowed in order   | The field `field` passed in `order` is unavailable for sorting ||
|| `400`      | `INVALID_ARG_VALUE`              | Invalid order: allowed sort directions are `ASC, DESC`. But got '`orderValue`' for field '`field`' | The value `orderValue` passed for field `field` in the `order` parameter is incorrect ||
|#

{% include [System errors](./../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](crm-item-add.md)
- [{#T}](crm-item-update.md)
- [{#T}](crm-item-get.md)
- [{#T}](crm-item-delete.md)
- [{#T}](crm-item-fields.md)
- [{#T}](./object-fields.md)
- [{#T}](../../../tutorials/tasks/how-to-connect-task-to-spa.md)
- [{#T}](../../../tutorials/crm/how-to-get-lists/how-to-get-elements-by-stage-filter.md)
- [{#T}](../../../tutorials/crm/how-to-get-lists/get-activity-list-by-deals.md)
- [{#T}](../../../tutorials/crm/how-to-get-lists/how-to-get-contractors.md)
