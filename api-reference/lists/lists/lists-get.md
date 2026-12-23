# Retrieve Data from Universal List or Array of Lists: lists.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Read" access permission for lists

The `lists.get` method returns a single universal list by identifier or code, or all lists of the specified type page by page.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **IBLOCK_TYPE_ID*** 
[`string`](../../data-types.md) | Information block type ID.

Standard types:
- `lists` — universal lists
- `bitrix_processes` — processes
- `lists_socnet` — workgroup and project lists

Without `IBLOCK_ID` and `IBLOCK_CODE`, the method accepts only types registered in the Universal Lists module. In the on-premise version, with `IBLOCK_ID` or `IBLOCK_CODE` you can specify any existing information block type; in that case, access is determined by the user's permissions for the information block.

You can retrieve the type of an existing list using the [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) method ||
|| **IBLOCK_ID**
[`integer`](../../data-types.md) | Identifier of the list. If passed, the method returns only this list.

The identifier can be obtained from the result of the [lists.add](./lists-add.md) method or from a `lists.get` response without `IBLOCK_ID` ||
|| **IBLOCK_CODE**
[`string`](../../data-types.md) | Symbolic code of the list. If passed, the method returns only lists with this code.

If neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed, the method returns all lists of the specified type available to the user ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Identifier of the workgroup or project. Required for the `lists_socnet` type. Do not pass this parameter for other types, otherwise the method returns an access error.

The identifier can be obtained using the [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md), and [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) methods ||
|| **IBLOCK_ORDER**
[`object`](../../data-types.md) | Sorting of lists in the `{"field": "direction"}` format, for example `{"SORT": "asc", "NAME": "asc"}`.

Allowed fields:
- `ID` — list identifier
- `IBLOCK_TYPE` — information block type
- `NAME` — list name
- `ACTIVE` — activity
- `CODE` — symbolic code of the list
- `SORT` — sort index
- `ELEMENT_CNT` — number of elements
- `TIMESTAMP_X` — date of the last modification

Sorting direction:
- `asc` — ascending
- `desc` — descending

Specify the direction in lowercase. The method skips pairs with any other field or direction without an error.

The default is `{"ID": "desc"}`. If `ID` is not among the passed fields, the method adds descending sorting by `ID` last ||
|| **start** 
[`integer`](../../data-types.md) | Parameter used for pagination control.

The result page size is always static — 50 records.

To select the second page of results, you need to pass the value `50`. To select the third page of results — the value `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N - 1) * 50`, where `N` is the desired page number ||
|#

{% note info "" %}

The method returns only active lists with `ACTIVE` = `Y`. A list deactivated using the [lists.update](./lists-update.md) method is not included in the selection, even when requested by `IBLOCK_ID`.

{% endnote %}

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ORDER":{"SORT":"asc","NAME":"asc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ORDER":{"SORT":"asc","NAME":"asc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each list item returned in result[]
    type ListItem = {
      ID: string
      TIMESTAMP_X: string
      IBLOCK_TYPE_ID: string
      LID: string
      CODE: string | null
      API_CODE: string | null
      NAME: string
      ACTIVE: string
      SORT: string
      SOCNET_GROUP_ID: string | null
    }

    try {
      // lists.get returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<ListItem[]>({
        method: 'lists.get',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ORDER: {
            SORT: 'asc',
            NAME: 'asc',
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
        console.info('Fetched lists:', result.length, result[0]?.NAME)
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
      async function fetchLists() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // lists.get returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'lists.get',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ORDER: {
                SORT: 'asc',
                NAME: 'asc',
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
          console.info('Fetched lists:', result.length, result[0]?.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchLists)
    </script>
    ```

- Python

    Example

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.lists.get(
            iblock_type_id="lists",
            iblock_order={
                "SORT": "asc",
                "NAME": "asc",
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

    `as_list` example: retrieving all pages as a single list

    ```python
    bitrix_response = client.lists.get(
        iblock_type_id="lists",
        iblock_order={
            "SORT": "asc",
            "NAME": "asc",
        },
    ).as_list().response

    for list_item in bitrix_response.result:
        print(list_item["ID"], list_item["NAME"])
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'lists.get',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ORDER' => [
                        'SORT' => 'asc',
                        'NAME' => 'asc'
                    ],
                    'start' => 0
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching lists: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
      'lists.get',
      {
         IBLOCK_TYPE_ID: 'lists',
         IBLOCK_ORDER: {
           SORT: 'asc',
           NAME: 'asc'
         }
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
        'lists.get',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ORDER' => [
                'SORT' => 'asc',
                'NAME' => 'asc'
            ],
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
    res, err := client.Core().Call(ctx, "lists.get", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ORDER": b24.Params{
    		"SORT": "asc",
    		"NAME": "asc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.get: %w", err)
    }

    var items []struct {
    	ID           b24.ID `json:"ID"`
    	TimestampX   string `json:"TIMESTAMP_X"`
    	IblockTypeID string `json:"IBLOCK_TYPE_ID"`
    	Lid          string `json:"LID"`
    	Name         string `json:"NAME"`
    	Active       string `json:"ACTIVE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.TimestampX)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ORDER": {"SORT": "asc", "NAME": "asc"},
        "start": 0
    });
    let result: Value = client.call_json("lists.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ID": "253",
            "TIMESTAMP_X": "12/08/2026 04:56:55 pm",
            "IBLOCK_TYPE_ID": "lists",
            "LID": "s1",
            "CODE": "contracts",
            "API_CODE": null,
            "NAME": "Contracts",
            "ACTIVE": "Y",
            "SORT": "300",
            "LIST_PAGE_URL": null,
            "DETAIL_PAGE_URL": null,
            "SECTION_PAGE_URL": null,
            "CANONICAL_PAGE_URL": null,
            "PICTURE": null,
            "DESCRIPTION": "Register of contracts with counterparties",
            "DESCRIPTION_TYPE": "text",
            "RSS_TTL": "24",
            "RSS_ACTIVE": "Y",
            "RSS_FILE_ACTIVE": "N",
            "RSS_FILE_LIMIT": null,
            "RSS_FILE_DAYS": null,
            "RSS_YANDEX_ACTIVE": "N",
            "XML_ID": null,
            "TMP_ID": null,
            "INDEX_ELEMENT": "Y",
            "INDEX_SECTION": "N",
            "WORKFLOW": "N",
            "BIZPROC": "Y",
            "SECTION_CHOOSER": "L",
            "LIST_MODE": null,
            "RIGHTS_MODE": "E",
            "SECTION_PROPERTY": null,
            "PROPERTY_INDEX": null,
            "VERSION": "1",
            "LAST_CONV_ELEMENT": "0",
            "SOCNET_GROUP_ID": null,
            "EDIT_FILE_BEFORE": null,
            "EDIT_FILE_AFTER": null,
            "SECTIONS_NAME": "Sections",
            "SECTION_NAME": "Section",
            "ELEMENTS_NAME": "Contracts",
            "ELEMENT_NAME": "Contract",
            "REST_ON": "N",
            "FULLTEXT_INDEX": "N",
            "EXTERNAL_ID": null,
            "LANG_DIR": "/",
            "SERVER_NAME": null
        }
    ],
    "total": 1,
    "time": {
        "start": 1796745423,
        "finish": 1796745423.143397,
        "duration": 0.14339709281921387,
        "processing": 0,
        "date_start": "2026-12-08T16:57:03+01:00",
        "date_finish": "2026-12-08T16:57:03+01:00",
        "operating_reset_at": 1796746023,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result** 
[`array`](../../data-types.md) | Array of lists. Each element is an object with list fields [(detailed description)](#result).

When requested by `IBLOCK_ID` or `IBLOCK_CODE`, the array contains the list found. An empty array means that no lists were found, the list is inactive, or the group from `SOCNET_GROUP_ID` has no lists ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for retrieving the next page. Returned if there are more than 50 lists ||
|| **total** 
[`integer`](../../data-types.md) | Total number of lists matching the request. If there are no lists, the field is not returned ||
|| **time** 
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### Element of the result Array {#result}

The method returns the fields of the information block that stores the list. All values are passed as strings or `null`; numbers are also strings, for example `"253"`. Flags take the values `Y` — yes, `N` — no.

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Identifier of the list. Use it in the `IBLOCK_ID` parameter of `lists.*` methods ||
|| **TIMESTAMP_X**
[`string`](../../data-types.md) | Date and time of the last change to the list settings in the Bitrix24 date format, for example `12/08/2026 04:56:55 pm` ||
|| **IBLOCK_TYPE_ID**
[`string`](../../data-types.md) | Identifier of the information block type: `lists`, `bitrix_processes`, `lists_socnet` ||
|| **LID**
[`string`](../../data-types.md) | Identifier of the site the list is linked to, for example `s1` ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the list. Use it in the `IBLOCK_CODE` parameter. `null` if the code is not set ||
|| **API_CODE**
[`string`](../../data-types.md) | Symbolic code of the information block for the Information Blocks module API. `null` if not set ||
|| **NAME**
[`string`](../../data-types.md) | Name of the list ||
|| **ACTIVE**
[`string`](../../data-types.md) | List activity. The method returns only active lists, so the value is always `Y` ||
|| **SORT**
[`string`](../../data-types.md) | Sort index, `500` by default ||
|| **LIST_PAGE_URL**
[`string`](../../data-types.md) | URL template of the list page on the site. Usually `null` for universal lists ||
|| **DETAIL_PAGE_URL**
[`string`](../../data-types.md) | URL template of the element detail page. Usually `null` for universal lists ||
|| **SECTION_PAGE_URL**
[`string`](../../data-types.md) | URL template of the section page. Usually `null` for universal lists ||
|| **CANONICAL_PAGE_URL**
[`string`](../../data-types.md) | Canonical URL template of the element. Usually `null` for universal lists ||
|| **PICTURE**
[`string`](../../data-types.md) | Identifier of the list picture file. `null` if no picture is uploaded ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the list ||
|| **DESCRIPTION_TYPE**
[`string`](../../data-types.md) | Description format: `text` — text, `html` — HTML ||
|| **RSS_TTL**
[`string`](../../data-types.md) | RSS export setting of the information block: channel lifetime in hours. Not used in universal lists ||
|| **RSS_ACTIVE**
[`string`](../../data-types.md) | RSS export setting: whether RSS export is allowed. Not used in universal lists ||
|| **RSS_FILE_ACTIVE**
[`string`](../../data-types.md) | RSS export setting: whether to export RSS to a file. Not used in universal lists ||
|| **RSS_FILE_LIMIT**
[`string`](../../data-types.md) | RSS export setting: number of elements in the file. Not used in universal lists ||
|| **RSS_FILE_DAYS**
[`string`](../../data-types.md) | RSS export setting: for how many days to export elements. Not used in universal lists ||
|| **RSS_YANDEX_ACTIVE**
[`string`](../../data-types.md) | RSS export setting for a search engine–specific format. Not used in universal lists ||
|| **XML_ID**
[`string`](../../data-types.md) | External code of the list. `null` if not set ||
|| **TMP_ID**
[`string`](../../data-types.md) | Internal temporary identifier ||
|| **INDEX_ELEMENT**
[`string`](../../data-types.md) | Whether to index list elements for search ||
|| **INDEX_SECTION**
[`string`](../../data-types.md) | Whether to index list sections for search ||
|| **WORKFLOW**
[`string`](../../data-types.md) | Whether the document flow of the Information Blocks module is enabled. The `lists.add` and `lists.update` methods always set `N` ||
|| **BIZPROC**
[`string`](../../data-types.md) | Whether business processes are enabled for list elements ||
|| **SECTION_CHOOSER**
[`string`](../../data-types.md) | Section selection method in the element form:
- `L` — list
- `D` — drop-down lists
- `P` — search window ||
|| **LIST_MODE**
[`string`](../../data-types.md) | Display mode of sections and elements in the admin area: `S` — separately, `C` — together. `null` — according to the module settings ||
|| **RIGHTS_MODE**
[`string`](../../data-types.md) | Access permission mode: `E` — extended, `S` — simple. Lists created using `lists.add` use `E` ||
|| **SECTION_PROPERTY**
[`string`](../../data-types.md) | Whether property bindings to sections are used. `null` if not configured ||
|| **PROPERTY_INDEX**
[`string`](../../data-types.md) | Faceted index status: `N` — disabled, `Y` — enabled, `I` — needs to be rebuilt. `null` if not configured ||
|| **VERSION**
[`string`](../../data-types.md) | Field value storage method: `1` — in a shared table, `2` — in a separate table of the list ||
|| **LAST_CONV_ELEMENT**
[`string`](../../data-types.md) | Internal field: the last element processed when changing the storage method ||
|| **SOCNET_GROUP_ID**
[`string`](../../data-types.md) | Identifier of the workgroup or project for lists of the `lists_socnet` type. `null` for other lists ||
|| **EDIT_FILE_BEFORE**
[`string`](../../data-types.md) | Path to the file included before an element is saved in the admin area. `null` if not set ||
|| **EDIT_FILE_AFTER**
[`string`](../../data-types.md) | Path to the file of a custom element edit form in the admin area. `null` if not set ||
|| **SECTIONS_NAME**
[`string`](../../data-types.md) | Plural label for sections ||
|| **SECTION_NAME**
[`string`](../../data-types.md) | Label for a single section ||
|| **ELEMENTS_NAME**
[`string`](../../data-types.md) | Plural label for elements ||
|| **ELEMENT_NAME**
[`string`](../../data-types.md) | Label for a single element ||
|| **REST_ON**
[`string`](../../data-types.md) | Whether access to list elements is open through the REST 3.0 methods [iblock.element.*](../../iblock/index.md) ||
|| **FULLTEXT_INDEX**
[`string`](../../data-types.md) | Whether the full-text index is enabled for elements ||
|| **EXTERNAL_ID**
[`string`](../../data-types.md) | External code of the list, same as `XML_ID` ||
|| **LANG_DIR**
[`string`](../../data-types.md) | Folder of the site the list is linked to, for example `/` ||
|| **SERVER_NAME**
[`string`](../../data-types.md) | Domain name of the site the list is linked to. `null` if not set ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Insufficient permission to view and edit the list."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | Possible reasons:
- `IBLOCK_TYPE_ID` is not passed, or the passed type is not registered in the Universal Lists module
- a list with the passed `IBLOCK_ID` does not exist or belongs to another type
- for the `lists_socnet` type, `SOCNET_GROUP_ID` is not passed
- `SOCNET_GROUP_ID` is passed for the `lists` or `bitrix_processes` type
- the user does not have permission to read the list ||
|| `400` | `ACCESS_DENIED` | Lists are disabled for this workgroup. | `IBLOCK_ID` is passed, and the Lists tool is disabled in the group from `SOCNET_GROUP_ID`. Without `IBLOCK_ID`, the method returns the error "Insufficient permission to view and edit the list." in this case ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view lists of the group from `SOCNET_GROUP_ID` or of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./lists-add.md)
- [{#T}](./lists-update.md)
- [{#T}](./lists-delete.md)
- [{#T}](./lists-get-iblock-type-id.md)
- [{#T}](../fields/lists-field-get.md)
- [{#T}](../elements/lists-element-get.md)
