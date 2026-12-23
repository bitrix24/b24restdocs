# Get the list of call lists crm.calllist.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `crm.calllist.list` returns a list of call lists: the identifier, creation date, author, CRM form, and participant type.

An administrator receives all call lists in Bitrix24; other users receive only the ones they created.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **SELECT**
[`array`](../../data-types.md) | Array of fields to retrieve. By default, all fields are returned.
List of fields to retrieve:
- `ID`
- `DATE_CREATE`
- `CREATED_BY_ID`
- `WEBFORM_ID`
- `ENTITY_TYPE_ID` ||
|| **FILTER**
[`object`](../../data-types.md) | Object format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

- `field_n` — name of the field by which the call list will be filtered
- `value_n` — filter value

List of fields for filtering:
- `ID`
- `CREATED_BY_ID`
- `WEBFORM_ID`
- `ENTITY_TYPE_ID`

An additional prefix can be assigned to the field to specify the filter behavior. Possible prefix values:
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `@` — IN, an array is passed as the value
- `=` — equal, exact match, used by default

The method does not accept other prefixes, for example `!` and `!=`, and returns the `ERROR_ARGUMENT` error ||
|| **ORDER**
[`object`](../../data-types.md) | Object format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

- `field_n` — name of the field by which the call list will be sorted
- `value_n` — value of type `string`, equal to:
    - `ASC` — ascending sort
    - `DESC` — descending sort

List of fields for sorting:
- `ID`
- `DATE_CREATE`
- `CREATED_BY_ID`
- `WEBFORM_ID`
- `ENTITY_TYPE_ID` ||
|| **start**
[`integer`](../../data-types.md) | This parameter is used to control pagination.

The page size of results is always static — 50 records.

To select the second page of results, pass the value `50`. To select the third page of results — the value `100`, and so on.

The method does not return `total` and `next`. Request the next pages until the response contains fewer than 50 records ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST -H "Content-Type: application/json" -H "Accept: application/json" -d '{"SELECT":["ID","CREATED_BY_ID"],"FILTER":{"ENTITY_TYPE_ID":3},"ORDER":{"ID":"DESC"}}' https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.calllist.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST -H "Content-Type: application/json" -H "Accept: application/json" -d '{"SELECT":["ID","CREATED_BY_ID"],"FILTER":{"ENTITY_TYPE_ID":3},"ORDER":{"ID":"DESC"},"auth":"**put_access_token_here**"}' https://**put_your_bitrix24_address**/rest/crm.calllist.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each item returned in result[]
    type CallListItem = {
      ID: string
      CREATED_BY_ID: string
    }

    // crm.calllist.list returns a single page (max 50 records). For the whole result set
    // use a list helper: $b24.actions.v2.callList.make() returns every record as one
    // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
    // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
    // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
    try {
      const response = await $b24.actions.v2.call.make<CallListItem[]>({
        method: 'crm.calllist.list',
        params: {
          SELECT: ['ID', 'CREATED_BY_ID'],
          FILTER: { ENTITY_TYPE_ID: 3 },
          ORDER: { ID: 'DESC' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Call lists fetched:', result.length, result)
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
      async function fetchCallLists() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.calllist.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'crm.calllist.list',
            params: {
              SELECT: ['ID', 'CREATED_BY_ID'],
              FILTER: { ENTITY_TYPE_ID: 3 },
              ORDER: { ID: 'DESC' },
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
          console.info('Call lists fetched:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchCallLists)
    </script>
    ```

- Python

    Example

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.calllist.list(
            select=["ID", "CREATED_BY_ID"],
            filter={"ENTITY_TYPE_ID": 3},
            order={"ID": "DESC"},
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
        bitrix_response = client.crm.calllist.list(
            select=["ID", "CREATED_BY_ID"],
            filter={"ENTITY_TYPE_ID": 3},
            order={"ID": "DESC"},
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

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.calllist.list',
                [
                    'SELECT' => ['ID', 'CREATED_BY_ID'],
                    'FILTER' => ['ENTITY_TYPE_ID' => 3],
                    'ORDER'  => ['ID' => 'DESC'],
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
        echo 'Error fetching call list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.calllist.list",
        {
            SELECT: ["ID", "CREATED_BY_ID"],
            FILTER: { "ENTITY_TYPE_ID": 3 },
            ORDER: { "ID": "DESC" }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.dir(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.calllist.list',
        [
            'SELECT' => ['ID', 'CREATED_BY_ID'],
            'FILTER' => ['ENTITY_TYPE_ID' => 3],
            'ORDER' => ['ID' => 'DESC']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.calllist.list", b24.Params{
    	"SELECT": []string{"ID", "CREATED_BY_ID"},
    	"FILTER": map[string]any{"ENTITY_TYPE_ID": 3},
    	"ORDER":  map[string]string{"ID": "DESC"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.calllist.list: %w", err)
    }

    var items []struct {
    	ID          b24.ID `json:"ID"`
    	CreatedByID b24.ID `json:"CREATED_BY_ID"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.CreatedByID)
    }

    // crm.calllist.list does not return total and next: request the next page
    // with start = 50, 100, and so on, until fewer than 50 records are returned.
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "SELECT": ["ID", "CREATED_BY_ID"],
        "FILTER": {"ENTITY_TYPE_ID": 3},
        "ORDER": {"ID": "DESC"}
    });
    let result: Value = client.call_json("crm.calllist.list", &params).await?;
    // If you received 50 records, increase start by 50 and repeat the request.
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [
        {
            "ID": "13",
            "CREATED_BY_ID": "29"
        },
        {
            "ID": "9",
            "CREATED_BY_ID": "1"
        },
        {
            "ID": "3",
            "CREATED_BY_ID": "131"
        },
        {
            "ID": "1",
            "CREATED_BY_ID": "131"
        }
    ],
    "time": {
        "start": 1752475786.965766,
        "finish": 1752475787.035008,
        "duration": 0.06924200057983398,
        "processing": 0.016666889190673828,
        "date_start": "2025-07-14T09:49:46+02:00",
        "date_finish": "2025-07-14T09:49:47+02:00",
        "operating_reset_at": 1752476387,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | Array of call lists [(detailed description)](#result). The set of fields depends on the `SELECT` parameter ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### Element of the result Array {#result}

Numeric values are returned as strings.

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Identifier of the call list ||
|| **DATE_CREATE**
[`string`](../../data-types.md) | Date and time of creation in the format `YYYY-MM-DD HH:MM:SS` ||
|| **CREATED_BY_ID**
[`string`](../../data-types.md) | Identifier of the user who created the call list ||
|| **WEBFORM_ID**
[`string`](../../data-types.md) | Identifier of the call list CRM form. If no form is attached — `null` ||
|| **ENTITY_TYPE_ID**
[`string`](../../data-types.md) | Identifier of the participant type: `3` — contacts, `4` — companies ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_ARGUMENT",
    "error_description": "Select field not allowed: TITLE"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_ARGUMENT` | `Select field not allowed: FIELD`, `Filter field not allowed: FIELD`, `Order field not allowed: FIELD` | The `SELECT`, `FILTER`, or `ORDER` parameter received a field that is not in the list of available fields ||
|| `400` | `ERROR_ARGUMENT` | `Filter operation not allowed: !=` | The `FILTER` parameter received an unsupported prefix ||
|| `400` | `ERROR_ARGUMENT` | `The filter is not an array.` | `FILTER` was passed not as an object ||
|| `400` | `ERROR_ARGUMENT` | `The order is not an array.` | `ORDER` was passed not as an object ||
|| `400` | `ERROR_ARGUMENT` | `Order direction should be one of {ASC\|DESC}` | The `ORDER` parameter received a direction other than `ASC` and `DESC` ||
|| `400` | `ERROR_ARGUMENT` | `Order value should be a field name or a direction` | The `ORDER` parameter received a value that is not a string ||
|| `400` | `ERROR_ARGUMENT` | `Select should be a list of field names` | `SELECT` was passed not as a list of field names ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-calllist-add.md)
- [{#T}](./crm-calllist-get.md)
- [{#T}](./crm-calllist-items-get.md)
- [{#T}](./crm-calllist-statuslist.md)
- [{#T}](./crm-calllist-update.md)
- [{#T}](./index.md)

