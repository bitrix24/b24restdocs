# Get a List of Custom Field Values for Inventory Accounting Documents catalog.userfield.document.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View" permission for documents of this type, as well as the "View product catalog" and "View Inventory Management area" permissions

The method `catalog.userfield.document.list` returns the custom field values of inventory accounting documents of one type with filtering, sorting, and pagination.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select***
[`array`](../../data-types.md) | An array containing the list of fields to select (see the fields of the [catalog_userfield_document](../data-types.md#catalog_userfield_document) object): `documentId`, `documentType`, and custom fields in the `fieldN` format, where `N` is the field identifier, for example `field7097`.

Make sure to include `documentType` — the [inventory accounting document type](../enum/catalog-enum-get-store-document-types.md). The method skips unknown fields without an error ||
|| **filter***
[`object`](../../data-types.md) | An object for filtering the selected records in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

Possible values for `field` correspond to the fields of the [catalog_userfield_document](../data-types.md#catalog_userfield_document) object.

You must specify `documentType` — [the type of inventory accounting document](../enum/catalog-enum-get-store-document-types.md).

You can add an additional prefix to the key to clarify the filter's behavior. Possible prefix values:
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `@` — IN, an array is passed as the value
- `!@` — NOT IN, an array is passed as the value
- `%` — LIKE, substring search. The `%` symbol should not be included in the filter value
- `=%` — LIKE, substring search. The `%` symbol should be included in the value
- `%=` — LIKE (similar to `=%`)
- `!%` — NOT LIKE, substring search. The `%` symbol should not be included in the filter value
- `!=%` — NOT LIKE, substring search. The `%` symbol should be included in the value
- `!%=` — NOT LIKE (similar to `!=%`)
- `=` — equal, exact match, used by default
- `!=` — not equal
- `!` — not equal

An array without a prefix works as IN: `{"documentId": [3, 351]}` returns both documents. The NOT LIKE conditions `!%`, `!=%`, and `!%=` do not match documents where the field is empty.

If the document type does not exist, for example `{"documentType": "Z"}`, the method returns `"result": null` without an error. The method skips unknown fields in the filter without an error
||
|| **order**
[`object`](../../data-types.md) | A sorting object in the format `{"field_1": "order_1", ..., "field_N": "order_N"}`.

Possible values for `field` correspond to the fields of the [catalog_userfield_document](../data-types.md#catalog_userfield_document) object.

Possible values for `order`:

- `asc` — in ascending order
- `desc` — in descending order

If the parameter is not passed, the method does not set an explicit sort order. For a stable order when paginating, pass a sort order, for example `{"documentId": "asc"}`. The direction is case-insensitive ||
|| **start**
[`integer`](../../data-types.md)| This parameter is used to manage pagination.

The page size for results is always static — 50 records.

To select the second page of results, pass the value `50`. To select the third page of results — the value `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N-1) * 50`, where `N` is the desired page number.

If `start` exceeds the number of records found, the method returns an empty `documents` array
||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["documentType","documentId","field7097"],"filter":{"documentType":"A","documentId":351},"order":{"documentId":"ASC"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.userfield.document.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["documentType","documentId","field7097"],"filter":{"documentType":"A","documentId":351},"order":{"documentId":"ASC"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.userfield.document.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UserfieldDocumentListResult = {
      documents: Array<{
        documentId: number
        documentType: string
        field7097: string | null
      }>
    }

    // catalog.userfield.document.list returns a single page (max 50 records). For the whole result set
    // use a list helper: $b24.actions.v2.callList.make() returns every record as one
    // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
    // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
    // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
    try {
      const response = await $b24.actions.v2.call.make<UserfieldDocumentListResult>({
        method: 'catalog.userfield.document.list',
        params: {
          select: ['documentType', 'documentId', 'field7097'],
          filter: { documentType: 'A', documentId: 351 },
          order: { documentId: 'ASC' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.documents, `page size: ${result.documents.length}`)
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
      async function listUserfieldDocuments() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // catalog.userfield.document.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'catalog.userfield.document.list',
            params: {
              select: ['documentType', 'documentId', 'field7097'],
              filter: { documentType: 'A', documentId: 351 },
              order: { documentId: 'ASC' },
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
          console.info(result.documents, `page size: ${result.documents.length}`)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listUserfieldDocuments)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.userfield.document.list(
            select=[
                "documentType",
                "documentId",
                "field7097",
            ],
            filter={
                "documentType": "A",
                "documentId": 351,
            },
            order={
                "documentId": "ASC",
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
                'catalog.userfield.document.list',
                [
                    'select' => ['documentType', 'documentId', 'field7097'],
                    'filter' => ['documentType' => 'A', 'documentId' => 351],
                    'order' => ['documentId' => 'ASC'],
                    'start' => 0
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
        'catalog.userfield.document.list',
        {
            select: ['documentType', 'documentId', 'field7097'],
            filter: { documentType: 'A', documentId: 351 },
            order:  { documentId: 'ASC' }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());

                if (result.more()) {
                    result.next();
                }
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.userfield.document.list',
        [
            'select' => ['documentType', 'documentId', 'field7097'],
            'filter' => ['documentType' => 'A', 'documentId' => 351],
            'order' => ['documentId' => 'ASC'],
            'start' => 0
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "catalog.userfield.document.list", b24.Params{
    	"select": []string{"documentType", "documentId", "field7097"},
    	"filter": b24.Params{
    		"documentType": "A",
    		"documentId":   351,
    	},
    	"order": b24.Params{
    		"documentId": "ASC",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("catalog.userfield.document.list: %w", err)
    }

    // The method wraps the response in an object with the "documents" key.
    raw, ok := b24.Unwrap(res.Result, "documents")
    if !ok {
    	return fmt.Errorf("no documents key in the response")
    }

    var items []struct {
    	DocumentID   b24.ID  `json:"documentId"`
    	DocumentType string  `json:"documentType"`
    	Field7097    *string `json:"field7097"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.DocumentID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["documentType", "documentId", "field7097"],
        "filter": {"documentType": "A", "documentId": 351},
        "order": {"documentId": "ASC"},
        "start": 0
    });
    let page = client.call("catalog.userfield.document.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "documents": [
            {
                "documentId": 351,
                "documentType": "A",
                "field7097": "Delivery under contract No. 15"
            }
        ]
    },
    "total": 1,
    "time": {
        "start": 1793875713,
        "finish": 1793875713.347841,
        "duration": 0.3478410243988037,
        "processing": 0,
        "date_start": "2026-11-05T13:48:33+03:00",
        "date_finish": "2026-11-05T13:48:33+03:00",
        "operating_reset_at": 1793875920,
        "operating": 0.12599587440490723
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | The root element of the response ||
|| **result.documents**
[`catalog_userfield_document[]`](../data-types.md#catalog_userfield_document) | A list of objects with values of custom fields for documents. The composition of fields depends on the `select` parameter ||
|| **next**
[`integer`](../../data-types.md) | Offset for the next page. This field is returned if there are more records ||
|| **total**
[`integer`](../../data-types.md) | The total number of records. This field is not returned if the request is executed with `start = -1` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "The documentType field is not specified in the filter parameter"
}
```

{% include notitle [Error Handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | The documentType field is not specified in the select parameter | `documentType` is not specified in the `select` parameter ||
|| `400` | `0` | The documentType field is not specified in the filter parameter | `documentType` is not specified in the `filter` parameter ||
|| `400` | `0` | Access Denied | The user lacks the "View" permission for documents of this type, or the "View product catalog" or "View Inventory Management area" permission ||
|| `400` | `100` | Invalid order "BAD" | A direction other than `asc` and `desc` is passed in `order`. The error text shows the direction in uppercase ||
|#

{% include [System Errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-userfield-document-update.md)
- [{#T}](../enum/catalog-enum-get-store-document-types.md)
- [{#T}](../../crm/universal/userfieldconfig/userfieldconfig-list.md)
