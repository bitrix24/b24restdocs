# Get Stage History with crm.stagehistory.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../scopes/permissions.md)
>
> Who can execute the method: `any user`

The method `crm.stagehistory.list` returns records of item creation, stage transitions, and pipeline changes. Each record is one transition of one item. The method works with items of:
- [leads](./leads/index.md)
- [deals](./deals/index.md)
- [old invoices](./outdated/invoice/index.md)
- [new invoices](./universal/invoice.md)
- [SPAs](./universal/user-defined-object-types/index.md)

The method returns records only for items the user can read.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **entityTypeId***
[`integer`](../data-types.md) | Identifier of the object type. Can take the following values:
- `1` — lead
- `2` — deal
- `5` — invoice (old)
- `31` — invoice (new)
- numeric identifier of a [custom type](./universal/user-defined-object-types/index.md#id), for example `130`

For other types, such as contacts, companies, and estimates, the method returns the `ENTITY_TYPE_NOT_SUPPORTED` error.

The object type determines which fields you can pass in `order`, `filter`, and `select`:
- for all types — `ID`, `TYPE_ID`, `OWNER_ID`, `CREATED_TIME`
- for leads and old invoices, also `STATUS_SEMANTIC_ID` and `STATUS_ID`
- for deals, new invoices, and SPAs, also `CATEGORY_ID`, `STAGE_SEMANTIC_ID`, and `STAGE_ID`

Field values are described in [Object items](#items) ||
|| **order**
[`object`](../data-types.md)| Sorting, where the key is a field and the value is `ASC` or `DESC`, for example `{"ID": "DESC"}`. The direction is case-insensitive.

The method skips unknown fields without an error and treats any direction other than `DESC` as `ASC` ||
|| **filter**
[`object`](../data-types.md) | Filter by record fields, for example `{"OWNER_ID": 1}` — the history of the item with ID `1`. If you pass a field that the selected object type does not have, the method returns the `INVALID_ARG_VALUE` error. Pass the `CREATED_TIME` value in ISO 8601 format, for example `2026-01-01T00:00:00+01:00`.

The filter supports the use of exact values, arrays of values, and modifiers:
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `@` — IN, an array is passed as the value
- `!@` — NOT IN, an array is passed as the value
- `%` — LIKE, substring search. The `%` symbol in the filter value does not need to be passed. The search looks for the substring in any position of the string
- `=%` — LIKE, substring search. The `%` symbol needs to be passed in the value. Examples:
	- `"mol%"` — searches for values starting with "mol"
	- `"%mol"` — searches for values ending with "mol"
	- `"%mol%"` — searches for values where "mol" can be in any position
- `%=` — LIKE (similar to `=%`)
- `!%` — NOT LIKE, substring search. The `%` symbol in the filter value does not need to be passed. The search goes from both sides
- `!=%` — NOT LIKE, substring search. The `%` symbol needs to be passed in the value. Examples:
	- `"mol%"` — searches for values not starting with "mol"
	- `"%mol"` — searches for values not ending with "mol"
	- `"%mol%"` — searches for values where the substring "mol" is not present in any position
- `!%=` — NOT LIKE (similar to `!=%`)
- `=` — equals, exact match (used by default)
- `!=` — not equal
- `!` — not equal
||
|| **select**
[`array`](../data-types.md)| List of fields to retrieve, for example `["ID", "STAGE_ID", "CREATED_TIME"]`. The method always returns the `ID` field.

The method skips unknown fields without an error. If you omit `select` or pass only unknown fields, the method returns all fields of the selected object type ||
|| **start**
[`integer`](../data-types.md) | Offset for pagination, `0` by default. The method returns up to 50 records per call. To retrieve the next ones, pass the value from the `next` field of the response. The pagination logic is standard for [list methods](../../settings/how-to-call-rest-api/list-methods-pecularities.md) ||
|#

## Code Examples

{% include [Examples Note](../../_includes/examples.md) %}

Get stage movement history for the deal with `ID=1`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":2,"order":{"ID":"ASC"},"filter":{"OWNER_ID":1},"select":["ID","STAGE_ID","CREATED_TIME"]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.stagehistory.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":2,"order":{"ID":"ASC"},"filter":{"OWNER_ID":1},"select":["ID","STAGE_ID","CREATED_TIME"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.stagehistory.list
    ```

- JS

    ```js
    // callListMethod: Retrieves all data at once. Use only for small selections (< 1000 items) due to high memory usage.
    
    const parameters = {
        entityTypeId: 2,
        order: { "ID": "ASC" },
        filter: { "OWNER_ID": 1 },
        select: [ "ID", "STAGE_ID", "CREATED_TIME" ]
    };
    
    try {
      const response = await $b24.callListMethod(
        'crm.stagehistory.list',
        parameters,
        (progress) => { console.log('Progress:', progress) }
      )
      const items = response.getData() || []
      for (const entity of items) { console.log('Entity:', entity) }
    } catch (error) {
      console.error('Request failed', error)
    }
    
    // fetchListMethod: Retrieves data in parts using an iterator. Use it for large data volumes to optimize memory usage.
    
    try {
      const generator = $b24.fetchListMethod('crm.stagehistory.list', parameters, 'ID')
      for await (const page of generator) {
        for (const entity of page) { console.log('Entity:', entity) }
      }
    } catch (error) {
      console.error('Request failed', error)
    }
    
    // callMethod: Manually controls pagination through the start parameter. Use it for precise control of request batches. For large datasets, it is less efficient than fetchListMethod.
    
    try {
      const response = await $b24.callMethod('crm.stagehistory.list', parameters, 0)
      const result = response.getData().result || []
      for (const entity of result) { console.log('Entity:', entity) }
    } catch (error) {
      console.error('Request failed', error)
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.stagehistory.list(
            entity_type_id=2,
            order={
                "ID": "ASC",
            },
            filter={
                "OWNER_ID": 1,
            },
            select=[
                "ID",
                "STAGE_ID",
                "CREATED_TIME",
            ],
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
        bitrix_response = client.crm.stagehistory.list(
            entity_type_id=2,
            order={
                "ID": "ASC",
            },
            filter={
                "OWNER_ID": 1,
            },
            select=[
                "ID",
                "STAGE_ID",
                "CREATED_TIME",
            ],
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
        bitrix_response = client.crm.stagehistory.list(
            entity_type_id=2,
            order={
                "ID": "ASC",
            },
            filter={
                "OWNER_ID": 1,
            },
            select=[
                "ID",
                "STAGE_ID",
                "CREATED_TIME",
            ],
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
                'crm.stagehistory.list',
                [
                    'entityTypeId' => 2,
                    'order' => ['ID' => 'ASC'],
                    'filter' => ['OWNER_ID' => 1],
                    'select' => ['ID', 'STAGE_ID', 'CREATED_TIME'],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error listing stage history: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.stagehistory.list",
        {
            entityTypeId: 2,
            order: { "ID": "ASC" },
            filter: { "OWNER_ID": 1 },
            select: [ "ID", "STAGE_ID", "CREATED_TIME" ]
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
            {
                console.dir(result.data());
                if(result.more())
                    result.next();
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.stagehistory.list',
        [
            'entityTypeId' => 2,
            'order' => ['ID' => 'ASC'],
            'filter' => ['OWNER_ID' => 1],
            'select' => ['ID', 'STAGE_ID', 'CREATED_TIME']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.stagehistory.list", b24.Params{
    	"entityTypeId": 2,
    	"order": b24.Params{
    		"ID": "ASC",
    	},
    	"filter": b24.Params{
    		"OWNER_ID": 1,
    	},
    	"select": []string{"ID", "STAGE_ID", "CREATED_TIME"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.stagehistory.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID              b24.ID `json:"ID"`
    	TypeID          b24.ID `json:"TYPE_ID"`
    	OwnerID         b24.ID `json:"OWNER_ID"`
    	CreatedTime     string `json:"CREATED_TIME"`
    	CategoryID      b24.ID `json:"CATEGORY_ID"`
    	StageSemanticID string `json:"STAGE_SEMANTIC_ID"`
    	StageID         string `json:"STAGE_ID"`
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
        "order": {"ID": "ASC"},
        "filter": {"OWNER_ID": 1},
        "select": ["ID", "STAGE_ID", "CREATED_TIME"]
    });
    let page = client.call("crm.stagehistory.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

Get stage movement history for the SPA with `entityTypeId=130` and element `OWNER_ID=29`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":130,"order":{"ID":"ASC"},"filter":{"OWNER_ID":29},"select":["ID","STAGE_ID","CREATED_TIME"]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.stagehistory.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":130,"order":{"ID":"ASC"},"filter":{"OWNER_ID":29},"select":["ID","STAGE_ID","CREATED_TIME"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.stagehistory.list
    ```

- JS

    ```js
    // callListMethod: Retrieves all data at once. Use only for small selections (< 1000 items) due to high memory usage.
    
    const parameters = {
        entityTypeId: 130,
        order: { "ID": "ASC" },
        filter: { "OWNER_ID": 29 },
        select: [ "ID", "STAGE_ID", "CREATED_TIME" ]
    };
    
    try {
      const response = await $b24.callListMethod(
        'crm.stagehistory.list',
        parameters,
        (progress) => { console.log('Progress:', progress) }
      )
      const items = response.getData() || []
      for (const entity of items) { console.log('Entity:', entity) }
    } catch (error) {
      console.error('Request failed', error)
    }
    
    // fetchListMethod: Retrieves data in parts using an iterator. Use it for large data volumes to optimize memory usage.
    
    try {
      const generator = $b24.fetchListMethod('crm.stagehistory.list', parameters, 'ID')
      for await (const page of generator) {
        for (const entity of page) { console.log('Entity:', entity) }
      }
    } catch (error) {
      console.error('Request failed', error)
    }
    
    // callMethod: Manually controls pagination through the start parameter. Use it for precise control of request batches. For large datasets, it is less efficient than fetchListMethod.
    
    try {
      const response = await $b24.callMethod('crm.stagehistory.list', parameters, 0)
      const result = response.getData().result || []
      for (const entity of result) { console.log('Entity:', entity) }
    } catch (error) {
      console.error('Request failed', error)
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.stagehistory.list(
            entity_type_id=130,
            select=[
                "ID",
                "STAGE_ID",
                "CREATED_TIME",
            ],
            filter={
                "OWNER_ID": 29,
            },
            order={
                "ID": "ASC",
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
        bitrix_response = client.crm.stagehistory.list(
            entity_type_id=130,
            select=[
                "ID",
                "STAGE_ID",
                "CREATED_TIME",
            ],
            filter={
                "OWNER_ID": 29,
            },
            order={
                "ID": "ASC",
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
        bitrix_response = client.crm.stagehistory.list(
            entity_type_id=130,
            select=[
                "ID",
                "STAGE_ID",
                "CREATED_TIME",
            ],
            filter={
                "OWNER_ID": 29,
            },
            order={
                "ID": "ASC",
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
                'crm.stagehistory.list',
                [
                    'entityTypeId' => 130,
                    'order' => ['ID' => 'ASC'],
                    'filter' => ['OWNER_ID' => 29],
                    'select' => ['ID', 'STAGE_ID', 'CREATED_TIME'],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error listing stage history: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.stagehistory.list",
        {
            entityTypeId: 130,
            order: { "ID": "ASC" },
            filter: { "OWNER_ID": 29 },
            select: [ "ID", "STAGE_ID", "CREATED_TIME" ]
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
            {
                console.dir(result.data());
                if(result.more())
                    result.next();
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.stagehistory.list',
        [
            'entityTypeId' => 130,
            'order' => ['ID' => 'ASC'],
            'filter' => ['OWNER_ID' => 29],
            'select' => ['ID', 'STAGE_ID', 'CREATED_TIME']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.stagehistory.list", b24.Params{
    	"entityTypeId": 130,
    	"order": b24.Params{
    		"ID": "ASC",
    	},
    	"filter": b24.Params{
    		"OWNER_ID": 29,
    	},
    	"select": []string{"ID", "STAGE_ID", "CREATED_TIME"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.stagehistory.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID              b24.ID `json:"ID"`
    	TypeID          b24.ID `json:"TYPE_ID"`
    	OwnerID         b24.ID `json:"OWNER_ID"`
    	CreatedTime     string `json:"CREATED_TIME"`
    	CategoryID      b24.ID `json:"CATEGORY_ID"`
    	StageSemanticID string `json:"STAGE_SEMANTIC_ID"`
    	StageID         string `json:"STAGE_ID"`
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
        "entityTypeId": 130,
        "order": {"ID": "ASC"},
        "filter": {"OWNER_ID": 29},
        "select": ["ID", "STAGE_ID", "CREATED_TIME"]
    });
    let page = client.call("crm.stagehistory.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "items": [
        {
            "ID": 35,
            "TYPE_ID": 1,
            "OWNER_ID": 21,
            "CREATED_TIME": "2024-04-25T12:59:11+01:00",
            "CATEGORY_ID": 0,
            "STAGE_SEMANTIC_ID": "P",
            "STAGE_ID": "NEW"
        }
        ]
    },
    "total": 1,
    "time": {
        "start": 1724106224.858572,
        "finish": 1724106225.344968,
        "duration": 0.48639607429504395,
        "processing": 0.11864185333251953,
        "date_start": "2024-08-15T22:15:44+00:00",
        "date_finish": "2024-08-15T22:15:45+00:00",
        "operating": 0.11855506896972656
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Root element of the response. Contains the `items` array of records, the record fields are described [below](#items) ||
|| **total**
[`integer`](../data-types.md) | Total number of records matching the filter ||
|| **next**
[`integer`](../data-types.md) | The `start` value for the next page. Present if there are more than 50 records ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Object items {#items}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | Record identifier ||
|| **TYPE_ID**
[`integer`](../data-types.md) | Record type. Can take the following values:
- `1` — creation of an item
- `2` — transfer to an intermediate stage
- `3` — transfer to a final stage
- `5` — pipeline change ||
|| **OWNER_ID**
[`integer`](../data-types.md) | Identifier of the object in which the stage changed ||
|| **CREATED_TIME**
[`datetime`](../data-types.md) | Date and time of the record: item creation, stage transfer, or pipeline change. Returned in the account time zone, for example `2024-04-25T12:59:11+01:00` ||
|#

Additionally, there are fields specific to different object types:

{% list tabs %}

- for leads and old invoices

    #|
    || **Name**
    `type` | **Description** ||
    || **STATUS_SEMANTIC_ID**
    [`string`](../data-types.md) | Stage semantics:
    - `P` — intermediate stage
    - `S` — successful stage
    - `F` — failed stage ||
    || **STATUS_ID**
    [`crm_status`](./data-types.md) | Identifier of the lead or invoice stage, for example `NEW`. The list of stages is returned by the [crm.status.list](./status/crm-status-list.md) method ||
    |#

- for deals, new invoices, and SPAs

    #|
    || **Name**
    `type` | **Description** ||
    || **CATEGORY_ID**
    [`integer`](../data-types.md) | Identifier of the pipeline. The default deal pipeline has `0` ||
    || **STAGE_SEMANTIC_ID**
    [`string`](../data-types.md) | Stage semantics:
    - `P` — intermediate stage
    - `S` — successful stage
    - `F` — failed stage ||
    || **STAGE_ID**
    [`crm_status`](./data-types.md) | Identifier of the stage, for example `C9:NEW`. The list of stages is returned by the [crm.status.list](./status/crm-status-list.md) method ||
    |#

{% endlist %}

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ENTITY_TYPE_NOT_SUPPORTED",
    "error_description": "CRM entity \"Contact\" is not supported."
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `100` | `Could not find value for parameter {entityTypeId}` | The `entityTypeId` parameter is not passed ||
|| `ENTITY_TYPE_NOT_SUPPORTED` | `CRM entity "Contact" is not supported` | The object type in `entityTypeId` is not supported by the method or does not exist ||
|| `INVALID_ARG_VALUE` | `Invalid filter: field 'FOO' is not allowed in filter` | A field that the selected object type does not have is passed in `filter` ||
|| `INVALID_ARG_VALUE` | `Invalid filter: field '>ID' has invalid value` | An array is passed in `filter` with a modifier that does not accept arrays, for example `>ID`. You can pass an array without a modifier or with `=`, `!=`, `@`, `!@` ||
|| `WRONG_DATETIME_FORMAT` | `Incorrect date format` | The `CREATED_TIME` value in `filter` is not recognized as a date ||
|| `allowed_only_intranet_user` | `Action is allowed only for intranet users` | The method is called by a user who is not an employee, for example an extranet user ||
|#

{% include [system errors](./../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./rest-v3/history/crm-entity-stage-history-list-rest-v3.md)
- [{#T}](./index.md)
- [{#T}](./main-entities-fields.md)
