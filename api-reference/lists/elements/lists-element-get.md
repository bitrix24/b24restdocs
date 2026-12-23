# Get Element Parameters or List of Elements lists.element.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Read" access permission for the required list

The method `lists.element.get` returns an element or a list of elements.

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
- `lists_socnet` — workgroup and project lists, requires the `SOCNET_GROUP_ID` parameter

In the on-premise version, you can also specify the ID of any existing custom information block type. `IBLOCK_ID` or `IBLOCK_CODE` must point to an information block of this type. Access to the operation is determined by the user's standard permissions for the information block, section, or element ||
|| **IBLOCK_ID***
[`integer`](../../data-types.md) | Identifier of the information block.

The identifier can be obtained using the [lists.get](../lists/lists-get.md) method ||
|| **IBLOCK_CODE***
[`string`](../../data-types.md) | Symbolic code of the information block.

The code can be obtained using the [lists.get](../lists/lists-get.md) method

{% note info "" %}

At least one of the parameters must be specified: `IBLOCK_ID` or `IBLOCK_CODE`

{% endnote %} ||
|| **ELEMENT_ID**
[`integer`](../../data-types.md) | Identifier of the element. Pass it to retrieve a single element.

The identifier is returned by the [lists.element.add](./lists-element-add.md) method when the element is created ||
|| **ELEMENT_CODE**
[`string`](../../data-types.md) | Symbolic code of the element. Pass it to retrieve a single element by its code.

If both `ELEMENT_ID` and `ELEMENT_CODE` are passed, the element must match both values ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Identifier of the workgroup or project. Required for the `lists_socnet` type, and the Lists tool must be enabled in the group. Do not pass the parameter for the `lists` and `bitrix_processes` types, otherwise the method returns an access error.

The identifier can be obtained using the [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md), and [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) methods ||
|| **SELECT**
[`array`](../../data-types.md) | List of fields to return. If the parameter is not passed, all list fields and filled properties are returned.

Fields that can always be selected:
- `ID` — element identifier
- `IBLOCK_ID` — list identifier
- `NAME` — element name
- `IBLOCK_SECTION_ID` — identifier of the section the element is in
- `CREATED_BY` — identifier of the user who created the element
- `BP_PUBLISHED` — flag of publication within the workflow
- `CODE` — symbolic code of the element

Fields that are returned only if they are added to the list:
- `DATE_CREATE` — element creation date
- `TIMESTAMP_X` — element modification date
- `MODIFIED_BY` — identifier of the user who modified the element
- `CREATED_USER_NAME`, `USER_NAME` — names of the users who created and modified the element, returned together with the Created by and Modified by fields
- `ACTIVE_FROM`, `ACTIVE_TO` — activity start and end dates
- `SORT` — sort index
- `PREVIEW_TEXT`, `DETAIL_TEXT` — preview text and detailed text
- `PREVIEW_PICTURE`, `DETAIL_PICTURE` — image identifiers

Specify properties in the `PROPERTY_PropertyId` format, where `PropertyId` is the numeric property identifier. The symbolic property code is not supported in `SELECT`. The property identifier can be obtained using the [lists.field.get](../fields/lists-field-get.md) method.

The `ID` field is always returned. The method skips fields and properties that are not in the list without an error ||
|| **FILTER**
[`object`](../../data-types.md) | Element selection conditions in the format `{"field": "value"}`. If `ELEMENT_ID`, `ELEMENT_CODE`, and `FILTER` are not passed, the method returns all elements of the list.

Fields for filtering:
- `ID` — element identifier
- `NAME` — element name
- `SECTION_ID` — section identifier. The `IBLOCK_SECTION_ID` field is not supported in the filter
- `CREATED_BY` — identifier of the user who created the element
- `MODIFIED_BY` — identifier of the user who modified the element
- `DATE_CREATE` — element creation date
- `TIMESTAMP_X` — element modification date
- `SORT` — sort index
- `ACTIVE_FROM`, `ACTIVE_TO` — activity start and end dates
- `PREVIEW_TEXT`, `DETAIL_TEXT` — preview text and detailed text
- `PROPERTY_PropertyId` or `PROPERTY_CODE` — custom property by numeric identifier or symbolic code

Pass dates in ISO 8601 format, for example `2025-01-01T00:00:00+01:00`, or `2025-01-01`.

The prefix before the field name sets the condition:
- no prefix — equal. For strings, you can use the `%` mask: `"laptop%"` finds values that start with "laptop". If you pass an array, the method finds elements with any of the values
- `=` — exact match
- `!` — not equal
- `>`, `>=`, `<`, `<=` — greater than, greater than or equal to, less than, less than or equal to
- `><` — within a range, the value is passed as an array `[from, to]`
- `!><` — outside a range, the value is passed as an array `[from, to]`
- `%` — contains a substring, case-insensitive. The `%` character should not be included in the value
- `!%` — does not contain a substring

The method accepts the `*` prefix without an error, but finds only values that fully match the string, case-insensitive. To search by part of a string, use `%`.

The method does not support the `!=`, `@`, `!@`, `=%`, and `!=%` prefixes and returns the `ERROR_ARGUMENT` error. To select by a list of values, pass an array without a prefix: `{"ID": [6983, 6999]}`
||
|| **ELEMENT_ORDER**
[`object`](../../data-types.md) | Sorting in the format `{"field": "direction"}`. By default, elements are sorted by `ID` in ascending order.

Sorting direction:
- `asc` — ascending
- `desc` — descending
- `nulls,asc`, `asc,nulls`, `nulls,desc`, `desc,nulls` — ascending or descending, with empty values first or last

You can sort by `ID`, system list fields, and single properties. Sorting is not supported for multiple properties, the `IBLOCK_SECTION_ID`, `PREVIEW_TEXT`, `DETAIL_TEXT`, `PREVIEW_PICTURE`, and `DETAIL_PICTURE` fields, the `BIZPROC` Workflows and `COMMENTS` Comments service fields, and properties of the `S:Money` Money, `S:ECrm` Link to CRM elements, `S:map_yandex` Binding to a maps service, and `S:DiskFile` File (Drive) types.

The method skips unsupported fields and directions without an error ||
|| **start**
[`integer`](../../data-types.md) | This parameter is used to manage pagination.

The result page size is always static — 50 records.

To select the second page of results, you must pass the value `50`. To select the third page of results — the value `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N - 1) * 50`, where `N` — the desired page number ||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"SELECT":["ID","CODE","NAME","IBLOCK_SECTION_ID","DATE_CREATE","PROPERTY_951","PROPERTY_1003"],"FILTER":{"NAME":"%laptop%","<=DATE_CREATE":"2025-12-31",">=DATE_CREATE":"2025-01-01"},"ELEMENT_ORDER":{"NAME":"asc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.element.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"SELECT":["ID","CODE","NAME","IBLOCK_SECTION_ID","DATE_CREATE","PROPERTY_951","PROPERTY_1003"],"FILTER":{"NAME":"%laptop%","<=DATE_CREATE":"2025-12-31",">=DATE_CREATE":"2025-01-01"},"ELEMENT_ORDER":{"NAME":"asc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.element.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each element returned in result[]
    type ElementData = {
      ID: string
      NAME: string
      CODE: string | null
      IBLOCK_SECTION_ID: string | null
      // Comes only if the list has the "Created on" field
      DATE_CREATE?: string
      // Properties without values are not returned
      PROPERTY_951?: Record<string, string>
      PROPERTY_1003?: Record<string, string>
    }

    try {
      // lists.element.get returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<ElementData[]>({
        method: 'lists.element.get',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 47,
          SELECT: [
            'ID',
            'CODE',
            'NAME',
            'IBLOCK_SECTION_ID',
            'DATE_CREATE',
            'PROPERTY_951',
            'PROPERTY_1003',
          ],
          FILTER: {
            NAME: '%laptop%',
            '>=DATE_CREATE': '2025-01-01',
            '<=DATE_CREATE': '2025-12-31',
          },
          ELEMENT_ORDER: {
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
        console.info('Fetched elements:', result.length, result[0]?.ID, result[0]?.NAME)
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
      async function getListElements() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // lists.element.get returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'lists.element.get',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 47,
              SELECT: [
                'ID',
                'CODE',
                'NAME',
                'IBLOCK_SECTION_ID',
                'DATE_CREATE',
                'PROPERTY_951',
                'PROPERTY_1003',
              ],
              FILTER: {
                NAME: '%laptop%',
                '>=DATE_CREATE': '2025-01-01',
                '<=DATE_CREATE': '2025-12-31',
              },
              ELEMENT_ORDER: {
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
          console.info('Fetched elements:', result.length, result[0]?.ID, result[0]?.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getListElements)
    </script>
    ```

- Python

    Example

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    select = [
        "ID",
        "CODE",
        "NAME",
        "IBLOCK_SECTION_ID",
        "DATE_CREATE",
        "PROPERTY_951",
        "PROPERTY_1003",
    ]

    element_filter = {
        "NAME": "%laptop%",
        "<=DATE_CREATE": "2025-12-31",
        ">=DATE_CREATE": "2025-01-01",
    }

    element_order = {
        "NAME": "asc",
    }

    try:
        bitrix_response = client.lists.element.get(
            iblock_type_id='lists',
            iblock_id=47,
            select=select,
            filter=element_filter,
            element_order=element_order,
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

    `as_list` example: retrieving all pages as one list

    ```python
    bitrix_response = client.lists.element.get(
        iblock_type_id='lists',
        iblock_id=47,
        select=select,
        filter=element_filter,
        element_order=element_order,
    ).as_list().response

    for element in bitrix_response.result:
        print(element["ID"], element["NAME"])
    ```

    `as_list_fast` example: iterating by `ID` without custom sorting

    ```python
    # Do not pass ELEMENT_ORDER and start: the SDK sets the order and pages
    bitrix_response = client.lists.element.get(
        iblock_type_id='lists',
        iblock_id=47,
        select=select,
        filter=element_filter,
    ).as_list_fast(descending=True).response

    for element in bitrix_response.result:
        print(element["ID"], element["NAME"])
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'lists.element.get',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 47,
                    'SELECT' => [
                        'ID',
                        'CODE',
                        'NAME',
                        'IBLOCK_SECTION_ID',
                        'DATE_CREATE',
                        'PROPERTY_951',
                        'PROPERTY_1003'
                    ],
                    'FILTER' => [
                        'NAME' => '%laptop%',
                        '>=DATE_CREATE' => '2025-01-01',
                        '<=DATE_CREATE' => '2025-12-31'
                    ],
                    'ELEMENT_ORDER' => [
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
        echo 'Error fetching list element: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "lists.element.get",
        {
            IBLOCK_TYPE_ID: 'lists',
            IBLOCK_ID: 47,
            SELECT: [
                'ID',
                'CODE',
                'NAME',
                'IBLOCK_SECTION_ID',
                'DATE_CREATE',
                'PROPERTY_951',
                'PROPERTY_1003'
            ],
            FILTER: {
                NAME: '%laptop%',
                '>=DATE_CREATE': '2025-01-01',
                '<=DATE_CREATE': '2025-12-31'
            },
            ELEMENT_ORDER: {
                NAME: 'asc'
            },
            start: 0
        },
        function(res) {
            if (res.error()) {
                console.error(res.error());
            } else {
                console.log(res.data());

                if (res.more()) {
                    res.next();
                }
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.element.get',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 47,
            'SELECT' => [
                'ID',
                'CODE',
                'NAME',
                'IBLOCK_SECTION_ID',
                'DATE_CREATE',
                'PROPERTY_951',
                'PROPERTY_1003'
            ],
            'FILTER' => [
                'NAME' => '%laptop%',
                '>=DATE_CREATE' => '2025-01-01',
                '<=DATE_CREATE' => '2025-12-31'
            ],
            'ELEMENT_ORDER' => [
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
    res, err := client.Core().Call(ctx, "lists.element.get", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      47,
    	"SELECT":         []string{"ID", "CODE", "NAME", "IBLOCK_SECTION_ID", "DATE_CREATE", "PROPERTY_951", "PROPERTY_1003"},
    	"FILTER": b24.Params{
    		"NAME":          "%laptop%",
    		"<=DATE_CREATE": "2025-12-31",
    		">=DATE_CREATE": "2025-01-01",
    	},
    	"ELEMENT_ORDER": b24.Params{
    		"NAME": "asc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.element.get: %w", err)
    }

    var items []struct {
    	ID              b24.ID            `json:"ID"`
    	Name            string            `json:"NAME"`
    	Code            *string           `json:"CODE"`
    	IblockSectionID *string           `json:"IBLOCK_SECTION_ID"`
    	DateCreate      string            `json:"DATE_CREATE,omitempty"`
    	Property951     map[string]string `json:"PROPERTY_951,omitempty"`
    	Property1003    map[string]string `json:"PROPERTY_1003,omitempty"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Name)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": 47,
        "SELECT": [
            "ID",
            "CODE",
            "NAME",
            "IBLOCK_SECTION_ID",
            "DATE_CREATE",
            "PROPERTY_951",
            "PROPERTY_1003"
        ],
        "FILTER": {
            "NAME": "%laptop%",
            "<=DATE_CREATE": "2025-12-31",
            ">=DATE_CREATE": "2025-01-01"
        },
        "ELEMENT_ORDER": {"NAME": "asc"},
        "start": 0
    });
    let result: Value = client.call_json("lists.element.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ID": "6999",
            "NAME": "Laptop purchase",
            "IBLOCK_SECTION_ID": null,
            "CODE": "laptop_purchase",
            "DATE_CREATE": "11/19/2025 01:59:20 pm",
            "PROPERTY_1003": {
                "3747": "12/31/2024 11:59:59 pm"
            },
            "PROPERTY_951": {
                "3743": "15",
                "3745": "27"
            }
        },
        {
            "ID": "7011",
            "NAME": "Laptop purchase for accounting",
            "IBLOCK_SECTION_ID": "13",
            "CODE": "laptop_purchase_accounting",
            "DATE_CREATE": "11/18/2025 10:15:42 am",
            "PROPERTY_951": {
                "3761": "15"
            }
        }
    ],
    "total": 2,
    "time": {
        "start": 1763656328,
        "finish": 1763656328.442951,
        "duration": 0.442950963973999,
        "processing": 0,
        "date_start": "2025-11-19T14:32:08+01:00",
        "date_finish": "2025-11-19T14:32:08+01:00",
        "operating_reset_at": 1763656928,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | An array of elements. If `ELEMENT_ID` or `ELEMENT_CODE` is passed, the array contains one element [(detailed description)](#element).

An empty array means that there are no elements in the list, the elements do not match the filter, or there is no element with the specified `ELEMENT_ID` or `ELEMENT_CODE`. For a nonexistent element, an empty array is returned to a user with permission to read the entire list. If the user has permissions only for individual elements, the method returns the `ACCESS_DENIED` error ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next page. Returned if more elements are found than fit on the current page ||
|| **total**
[`integer`](../../data-types.md) | Total number of elements found. If there are no elements, the field is not returned ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### Element of the result Array {#element}

The set of fields depends on `SELECT` and on the fields added to the list. If `SELECT` is not passed, the response contains the `ID`, `IBLOCK_ID`, `NAME`, `IBLOCK_SECTION_ID`, `CREATED_BY`, `BP_PUBLISHED`, and `CODE` fields, the other system fields of the list, and all properties that have values. Field values are returned as strings.

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Element identifier ||
|| **IBLOCK_ID**
[`string`](../../data-types.md) | List identifier ||
|| **NAME**
[`string`](../../data-types.md) | Element name ||
|| **IBLOCK_SECTION_ID**
[`string`](../../data-types.md) | Identifier of the list section. `null` if the element is not in a section ||
|| **CREATED_BY**
[`string`](../../data-types.md) | Identifier of the user who created the element ||
|| **CREATED_USER_NAME**
[`string`](../../data-types.md) | Name of the user who created the element. Returned if the list has the "Created by" field ||
|| **MODIFIED_BY**
[`string`](../../data-types.md) | Identifier of the user who modified the element. Returned if the list has the "Modified by" field ||
|| **USER_NAME**
[`string`](../../data-types.md) | Name of the user who modified the element. Returned together with `MODIFIED_BY` ||
|| **BP_PUBLISHED**
[`string`](../../data-types.md) | Indicates whether the element is published within a workflow:
- `Y` — published
- `N` — not published ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the element. `null` or an empty string if the code is not set ||
|| **DATE_CREATE**
[`string`](../../data-types.md) | Element creation date in the Bitrix24 format, for example `12/09/2025 12:49:30 pm`. Returned if the list has the "Create date" field ||
|| **PROPERTY_PropertyId**
[`object`](../../data-types.md) | Values of the custom property with the `PropertyId` identifier [(detailed description)](#property) ||
|#

The `TIMESTAMP_X`, `ACTIVE_FROM`, `ACTIVE_TO`, `SORT`, `PREVIEW_TEXT`, `DETAIL_TEXT`, `PREVIEW_PICTURE`, and `DETAIL_PICTURE` fields are returned if they are added to the list.

If a property is specified in `ELEMENT_ORDER`, the service sorting fields `PROPERTY_PropertyId_VALUE` and `PROPERTY_PropertyId_VALUE_ID` are added to each element, and for a Number property also `PROPERTY_PropertyId_VALUE_NUM`. They are returned even if the property is not in `SELECT`.

#### Property Values PROPERTY_PropertyId {#property}

Property values are returned as an object: the key is the identifier of the property value, and the value is the value itself. A single-value property has one key in the object, and a multiple-value property has a key for each value. You need the value identifiers to update or delete a specific value with the [lists.element.update](./lists-element-update.md) method.

```json
{
    "PROPERTY_951": {
        "3743": "15",
        "3745": "27"
    }
}
```

In the example, property `951` of the "Bind to employee" type stores two values: employees `15` and `27`. The values have the identifiers `3743` and `3745`.

The value format depends on the property type:
- `S`, `N`, `L`, `E`, `S:employee`, `S:ECrm` — a string with the value or the identifier of the list option, element, employee, or CRM object. A number is returned as a string with a dot, for example `"12.5"`
- `S:Date`, `S:DateTime` — a string with a date in the Bitrix24 format
- `F` — a string with the file identifier. The [lists.element.get.file.url](./lists-element-get-file-url.md) method returns a link to the file
- `S:DiskFile` — an array of identifiers of attached Drive files

Properties without values are not included in the response. The [lists.field.get](../fields/lists-field-get.md) method returns the types of the list properties.

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ERROR_ARGUMENT",
    "error_description": "Filter operation not allowed: @"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | The `IBLOCK_TYPE_ID` parameter is not passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | The list with the specified `IBLOCK_ID` or `IBLOCK_CODE` is not found ||
|| `400` | `0` | Incorrect information block type. | The type from `IBLOCK_TYPE_ID` does not exist or does not match the list type, or `SOCNET_GROUP_ID` is passed for a list whose type is not `lists_socnet` ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have permission to read list elements or the element with the specified `ELEMENT_ID` or `ELEMENT_CODE` ||
|| `400` | `ACCESS_DENIED` | Lists are disabled for this workgroup. | The Lists tool is disabled in the group from `SOCNET_GROUP_ID` ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view the lists of the group from `SOCNET_GROUP_ID` or of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|| `400` | `ERROR_ARGUMENT` | Filter operation not allowed: @ | An unsupported prefix is passed in `FILTER`. The error text contains the passed prefix ||
|| `400` | `ERROR_ARGUMENT` | Filter field not allowed: IBLOCK_SECTION_ID | A field that cannot be used for filtering is passed in `FILTER`. The error text contains the field name ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./lists-element-add.md)
- [{#T}](./lists-element-update.md)
- [{#T}](./lists-element-delete.md)
- [{#T}](./lists-element-get-file-url.md)
