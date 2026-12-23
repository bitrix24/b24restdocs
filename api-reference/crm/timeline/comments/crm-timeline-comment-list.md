# Get a List of Comments From crm.timeline.comment.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with read access to CRM entities

The method `crm.timeline.comment.list` retrieves a list of comments in the timeline of a specified CRM item.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../../data-types.md) | An array of fields to select: `ID`, `ENTITY_ID`, `ENTITY_TYPE`, `CREATED`, `COMMENT`, `AUTHOR_ID`. The fields are described in the [List of Fields](./crm-timeline-comment-fields.md#fields) section. If the parameter is not passed or an empty array is passed, all the listed fields are returned. The `FILES` field cannot be selected via `select`: it is returned regardless of `select` if the comment has files and the Drive module is available. Specify at least one of the listed fields in `select` — with `select` containing only `FILES`, the `result` array may be empty or incomplete even though `total` is greater than zero ||
|| **filter***
[`object`](../../../data-types.md) | An object for filtering the selected comments in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

The method takes only two fields into account. Pass both to specify the CRM item:
- `ENTITY_ID` — ID of the CRM object to which the comment is attached
- `ENTITY_TYPE` — [type of CRM object](../../data-types.md#object_type), for example: `deal`, `lead`, `contact`, `company`

The method ignores other fields, including `CREATED`: comments cannot be filtered by them. If the CRM item cannot be determined or the user has no access to it, the method may return the `Access denied.` error

To retrieve comments for a period, select all comments of the item, for example using the `select` and `start` parameters, and filter them by the `CREATED` field on the application side
||
|| **order**
[`object`](../../../data-types.md) | An object for sorting the selected comments in the format `{"field_1": "order_1", ... "field_N": "order_N"}`.

Only the fields `ID`, `CREATED`, `AUTHOR_ID` are supported.

Possible values for `order`:

- `ASC` — in ascending order
- `DESC` — in descending order
 ||
|| **start**
[`integer`](../../../data-types.md) | This parameter is used for managing pagination.

The page size for results is always static: 50 records.

If the parameter is not provided, the default value `0` (first page) is used.

To select the second page of results, pass the value `50`. For the third page, pass `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N-1) * 50`, where `N` is the desired page number
||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"ENTITY_ID":10,"ENTITY_TYPE":"deal"},"select":["ID","CREATED","ENTITY_ID","ENTITY_TYPE","AUTHOR_ID","COMMENT"],"start":50}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.timeline.comment.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"ENTITY_ID":10,"ENTITY_TYPE":"deal"},"select":["ID","CREATED","ENTITY_ID","ENTITY_TYPE","AUTHOR_ID","COMMENT"],"start":50,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.timeline.comment.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type CommentFile = {
      id: number
      date: ISODate
      type: string
      name: string
      size: number
      image: { width: number; height: number } | false
      authorId: number
      authorName: string
      urlPreview: string | null
      urlShow: string
      urlDownload: string
    }

    // Shape of each CommentItem returned in result[]
    type CommentItem = {
      ID: string
      ENTITY_ID: number
      ENTITY_TYPE: string
      CREATED: ISODate | null
      COMMENT: string
      AUTHOR_ID: string
      FILES?: Record<string, CommentFile>
    }

    try {
      // crm.timeline.comment.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<CommentItem[]>({
        method: 'crm.timeline.comment.list',
        params: {
          filter: {
            ENTITY_ID: 10,
            ENTITY_TYPE: 'deal',
          },
          select: [
            'ID',
            'CREATED',
            'ENTITY_ID',
            'ENTITY_TYPE',
            'AUTHOR_ID',
            'COMMENT',
          ],
          start: 50,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Comments count:', result.length, 'first comment:', result[0])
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
      async function fetchTimelineComments() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.timeline.comment.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'crm.timeline.comment.list',
            params: {
              filter: {
                ENTITY_ID: 10,
                ENTITY_TYPE: 'deal',
              },
              select: [
                'ID',
                'CREATED',
                'ENTITY_ID',
                'ENTITY_TYPE',
                'AUTHOR_ID',
                'COMMENT',
              ],
              start: 50,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Comments count:', result.length, 'first comment:', result[0])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchTimelineComments)
    </script>
    ```

- Python

    Example

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.timeline.comment.list(
            filter={
                "ENTITY_ID": 10,
                "ENTITY_TYPE": "deal",
            },
            select=[
                "ID",
                "CREATED",
                "ENTITY_ID",
                "ENTITY_TYPE",
                "AUTHOR_ID",
                "COMMENT",
            ],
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
        print(f"Unexpected Error: {error}")
    ```

    Example `as_list`

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.timeline.comment.list(
            filter={
                "ENTITY_ID": 10,
                "ENTITY_TYPE": "deal",
            },
            select=[
                "ID",
                "CREATED",
                "ENTITY_ID",
                "ENTITY_TYPE",
                "AUTHOR_ID",
                "COMMENT",
            ],
        ).as_list().response
        result = bitrix_response.result
        for item in result:
            print(item)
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
        print(f"Unexpected Error: {error}")
    ```

    Example `as_list_fast`

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.timeline.comment.list(
            filter={
                "ENTITY_ID": 10,
                "ENTITY_TYPE": "deal",
            },
            select=[
                "ID",
                "CREATED",
                "ENTITY_ID",
                "ENTITY_TYPE",
                "AUTHOR_ID",
                "COMMENT",
            ],
        ).as_list_fast(descending=True).response
        result = bitrix_response.result
        for item in result:
            print(item)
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
        print(f"Unexpected Error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.timeline.comment.list',
                [
                    'filter' => [
                        'ENTITY_ID'   => 10,
                        'ENTITY_TYPE' => 'deal',
                    ],
                    'select' => [
                        'ID',
                        'CREATED',
                        'ENTITY_ID',
                        'ENTITY_TYPE',
                        'AUTHOR_ID',
                        'COMMENT',
                    ],
                    'start' => 50,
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
        "crm.timeline.comment.list",
        {
            filter: {
                "ENTITY_ID": 10,
                "ENTITY_TYPE": "deal",
            },
            select: [
                "ID",
                "CREATED",
                "ENTITY_ID",
                "ENTITY_TYPE",
                "AUTHOR_ID",
                "COMMENT", 
            ],
            start: 50,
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

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.timeline.comment.list',
        [
            'filter' => [
                'ENTITY_ID' => 10,
                'ENTITY_TYPE' => 'deal',
            ],
            'select' => [
                'ID',
                'CREATED',
                'ENTITY_ID',
                'ENTITY_TYPE',
                'AUTHOR_ID',
                'COMMENT',
            ],
            'start' => 50,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.timeline.comment.list", b24.Params{
    	"filter": b24.Params{
    		"ENTITY_ID":   10,
    		"ENTITY_TYPE": "deal",
    	},
    	"select": []string{"ID", "CREATED", "ENTITY_ID", "ENTITY_TYPE", "AUTHOR_ID", "COMMENT"},
	"start": 50,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.timeline.comment.list: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	EntityID   b24.ID `json:"ENTITY_ID"`
    	EntityType string `json:"ENTITY_TYPE"`
    	Created    string `json:"CREATED"`
    	Comment    string `json:"COMMENT"`
    	AuthorID   b24.ID `json:"AUTHOR_ID"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.EntityID)
    }

    // Total and Next are filled in by list methods; for a full
    // list traversal, use client.Core().Pages and Scan.
    if res.Total != nil {
    	fmt.Println("total:", *res.Total)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "filter": {"ENTITY_ID": 10, "ENTITY_TYPE": "deal"},
        "select": [
            "ID",
            "CREATED",
            "ENTITY_ID",
            "ENTITY_TYPE",
            "AUTHOR_ID",
            "COMMENT"
        ],
        "start": 50
    });
    let page = client.call("crm.timeline.comment.list", &params).await?;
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
            "ID": "999",
            "ENTITY_ID": 2,
            "ENTITY_TYPE": "deal",
            "CREATED": "2020-03-02T12:00:00+03:00",
            "COMMENT": "New comment was added",
            "AUTHOR_ID": "1",
            "FILES": {
                "930": {
                    "id": 930,
                    "date": "2020-03-02T12:00:00+03:00",
                    "type": "image",
                    "name": "1.gif",
                    "size": 43,
                    "image": {
                        "width": 1,
                        "height": 1
                    },
                    "authorId": 1,
                    "authorName": "John Dou",
                    "urlPreview": "https://my.bitrix24.com/disk/showFile/930/?&ncc=1&width=640&height=640&signature=292f450929833cd881070155e05a2c41b5bb265ea8c8c1bc2108dbcbb56f667f&ts=1718366521&filename=1.gif",
                    "urlShow": "https://my.bitrix24.com/disk/showFile/930/?&ncc=1&ts=1718366521&filename=1.gif",
                    "urlDownload": "https://my.bitrix24.com/disk/downloadFile/930/?&ncc=1&filename=1.gif"
                },
                "931": {
                    "id": 931,
                    "date": "2020-03-02T12:00:00+03:00",
                    "type": "image",
                    "name": "2.gif",
                    "size": 43,
                    "image": {
                        "width": 1,
                        "height": 1
                    },
                    "authorId": 1,
                    "authorName": "John Dou",
                    "urlPreview": "https://my.bitrix24.com/disk/showFile/931/?&ncc=1&width=640&height=640&signature=118de010a40eff06fb9d691ee9235e2ef809a17780e46927bf8b12f8dc3224db&ts=1718366521&filename=2.gif",
                    "urlShow": "https://my.bitrix24.com/disk/showFile/931/?&ncc=1&ts=1718366521&filename=2.gif",
                    "urlDownload": "https://my.bitrix24.com/disk/downloadFile/931/?&ncc=1&filename=2.gif"
                }
            }
        },
        {
            "ID": "1000",
            "ENTITY_ID": 2,
            "ENTITY_TYPE": "deal",
            "CREATED": "2020-03-02T12:00:00+03:00",
            "COMMENT": "Test comment",
            "AUTHOR_ID": "1"
        }
    ],
    "total": 2,
    "time": {
        "start": 1715091541.642592,
        "finish": 1715091541.730599,
        "duration": 0.08800697326660156,
        "date_start": "2024-05-07T17:19:01+03:00",
        "date_finish": "2024-05-07T17:19:01+03:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../../data-types.md) | An array of [comment objects](#result) ||
|| **total**
[`integer`](../../../data-types.md) | The total number of records found ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Comment Object {#result}

An element of the `result` array contains the fields selected via `select` and may contain `FILES`. The full description of the comment fields is in the [List of Fields](./crm-timeline-comment-fields.md#fields) section.

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../../data-types.md) | Comment identifier. Returned as a string in the response ||
|| **ENTITY_ID**
[`integer`](../../../data-types.md) | CRM item identifier. Returned as a number in the response ||
|| **ENTITY_TYPE**
[`string`](../../../data-types.md) | CRM item type ||
|| **CREATED**
[`datetime`](../../../data-types.md) | Comment creation date ||
|| **COMMENT**
[`string`](../../../data-types.md) | Comment text ||
|| **AUTHOR_ID**
[`integer`](../../../data-types.md) | Identifier of the comment author. Returned as a string in the response ||
|| **FILES**
[`object`](../../../data-types.md) | An object of files keyed by file identifiers on Drive. The values are [file objects](#comment-file). May be returned regardless of `select` if the comment has files and the Drive module is available. If there are no files or their data could not be retrieved, the field is absent ||
|#

#### File Object in FILES {#comment-file}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | File identifier on Drive ||
|| **date**
[`datetime`](../../../data-types.md) | File creation date ||
|| **type**
[`string`](../../../data-types.md) | Content type: `image`, `video`, or `file` ||
|| **name**
[`string`](../../../data-types.md) | File name ||
|| **size**
[`integer`](../../../data-types.md) | File size in bytes ||
|| **image**
[`object`](../../../data-types.md) or `false` | Dimensions of the image or video preview: `width` is the width in pixels, `height` is the height in pixels. Both values are integers. For other files — `false` ||
|| **authorId**
[`integer`](../../../data-types.md) | Identifier of the user who created the file ||
|| **authorName**
[`string`](../../../data-types.md) | Name of the user who created the file ||
|| **urlPreview**
[`string`](../../../data-types.md) or `null` | File preview URL. If no preview is available — `null` ||
|| **urlShow**
[`string`](../../../data-types.md) | URL to view an image or download a file of another type ||
|| **urlDownload**
[`string`](../../../data-types.md) | File download URL ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "Access denied."
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | Access denied. | No access to the specified CRM item. The error is also possible if the item cannot be determined because the `ENTITY_ID` and `ENTITY_TYPE` filter fields are missing or invalid ||
|| `400` | Empty value | Parameter 'filter' must be array. | The `filter` parameter is passed a value that is neither an array nor an object ||
|| `400` | Empty value | Parameter 'order' must be array. | The `order` parameter is passed a value that is neither an array nor an object ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-timeline-comment-add.md)
- [{#T}](./crm-timeline-comment-update.md)
- [{#T}](./crm-timeline-comment-get.md)
- [{#T}](./crm-timeline-comment-delete.md)
- [{#T}](./crm-timeline-comment-fields.md)
