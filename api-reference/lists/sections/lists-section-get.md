# Get section parameters or list of sections using lists.section.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: user with "Read" access permission for the required list

The method `lists.section.get` returns a section or a list of sections.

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
- `lists_socnet` — group lists

In the on-premise version, you can also specify the ID of any existing custom information block type. `IBLOCK_ID` or `IBLOCK_CODE` must point to an information block of this type. Access to the operation is determined by the user's standard permissions for the information block, section, or element ||
|| **IBLOCK_ID***
[`integer`](../../data-types.md) | Identifier of the information block.

The identifier can be obtained using the [lists.get](../lists/lists-get.md) method. ||
|| **IBLOCK_CODE*** 
[`string`](../../data-types.md) | Symbolic code of the information block.

The code can be obtained using the [lists.get](../lists/lists-get.md) method.

{% note info "" %}

At least one of the parameters: `IBLOCK_ID` or `IBLOCK_CODE` must be specified. If neither is passed, the method returns an empty array without an error

{% endnote %} ||
|| **FILTER**
[`object`](../../data-types.md) | Object for filtering sections `{"field_1": "value_1", ... "field_N": "value_N"}`. The filterable field can take the following values:

- `ID` — section identifier  
- `CODE` — symbolic code of the section  
- `XML_ID` — external identifier (XML ID)
- `EXTERNAL_ID` — external section identifier
- `NAME` — section name. To search by part of the name, use the `%` mask in the value, for example `"%marketing%"`
- `SECTION_ID` — parent section identifier. Returns only direct subsections, `0` — top-level sections
- `ACTIVE` — activity status
- `GLOBAL_ACTIVE` — global activity
- `IBLOCK_ACTIVE` — information block activity status
- `IBLOCK_NAME` — information block name
- `IBLOCK_TYPE` — information block type identifier
- `IBLOCK_XML_ID` — external identifier of the information block (XML ID)
- `IBLOCK_EXTERNAL_ID` — external identifier of the information block
- `DEPTH_LEVEL` — nesting level
- `LEFT_MARGIN` — left boundary of the tree
- `RIGHT_MARGIN` — right boundary of the tree
- `LEFT_BORDER` — left boundary
- `RIGHT_BORDER` — right boundary
- `TIMESTAMP_X` — time of the last modification
- `DATE_CREATE` — section creation date  
- `CREATED_BY` — identifier of the user who created the section  
- `MODIFIED_BY` — identifier of the user who modified the section  

Operation prefixes before the field name, for example `!ID`, `>=ID`, or `%NAME`, are not supported: such keys are silently ignored, and the method returns sections without this condition.

By default, records are not filtered. ||
|| **SELECT**
[`array`](../../data-types.md) | Array with fields to select. Available fields:
- `ID` — section identifier
- `CODE` — symbolic code of the section
- `XML_ID` — external identifier (XML ID)
- `EXTERNAL_ID` — external section identifier
- `IBLOCK_SECTION_ID` — identifier of the parent section
- `TIMESTAMP_X` — time of the last modification
- `SORT` — sorting
- `NAME` — section name
- `ACTIVE` — activity status
- `GLOBAL_ACTIVE` — global activity
- `PICTURE` — picture (deprecated)
- `DESCRIPTION` — description (deprecated)
- `DESCRIPTION_TYPE` — description type (deprecated)
- `LEFT_MARGIN` — left boundary of the tree
- `RIGHT_MARGIN` — right boundary of the tree
- `DEPTH_LEVEL` — nesting level
- `SEARCHABLE_CONTENT` — searchable content
- `SECTION_PAGE_URL` — page URL (deprecated)
- `MODIFIED_BY` — identifier of the user who modified the section
- `DATE_CREATE` — section creation date
- `CREATED_BY` — identifier of the user who created the section
- `DETAIL_PICTURE` — detailed picture (deprecated)
  
If `SELECT` is not passed, all section fields are returned, including those not listed above, for example `IBLOCK_ID`, `SOCNET_GROUP_ID`, `LIST_PAGE_URL` ||
|| **start**
[`integer`](../../data-types.md) | Parameter for pagination. The method returns up to 50 sections per request. To get the next page, pass the `next` value from the previous response.

The formula for calculating the `start` value: `start = (N - 1) * 50`, where `N` is the number of the required page ||
|#

{% note info "" %}

To retrieve data for a single section, specify its identifier in FILTER. Without a filter, the method will return a list of all sections.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":95,"FILTER":{"ACTIVE":"Y","NAME":"%marketing%"},"SELECT":["ID","CODE","XML_ID","EXTERNAL_ID","IBLOCK_SECTION_ID","TIMESTAMP_X","SORT","NAME","ACTIVE","GLOBAL_ACTIVE","LEFT_MARGIN","RIGHT_MARGIN","DEPTH_LEVEL","SEARCHABLE_CONTENT","MODIFIED_BY","DATE_CREATE","CREATED_BY"]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.section.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":95,"FILTER":{"ACTIVE":"Y","NAME":"%marketing%"},"SELECT":["ID","CODE","XML_ID","EXTERNAL_ID","IBLOCK_SECTION_ID","TIMESTAMP_X","SORT","NAME","ACTIVE","GLOBAL_ACTIVE","LEFT_MARGIN","RIGHT_MARGIN","DEPTH_LEVEL","SEARCHABLE_CONTENT","MODIFIED_BY","DATE_CREATE","CREATED_BY"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.section.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each SectionItem returned in result[]
    type SectionItem = {
      ID: string
      CODE: string
      XML_ID: string
      EXTERNAL_ID: string
      IBLOCK_SECTION_ID: string | null
      TIMESTAMP_X: string
      SORT: string
      NAME: string
      ACTIVE: string
      GLOBAL_ACTIVE: string
      LEFT_MARGIN: string
      RIGHT_MARGIN: string
      DEPTH_LEVEL: string
      SEARCHABLE_CONTENT: string
      MODIFIED_BY: string
      DATE_CREATE: string
      CREATED_BY: string
    }

    try {
      const response = await $b24.actions.v2.call.make<SectionItem[]>({
        method: 'lists.section.get',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 95,
          FILTER: {
            ACTIVE: 'Y',
            NAME: '%marketing%',
          },
          SELECT: [
            'ID',
            'CODE',
            'XML_ID',
            'EXTERNAL_ID',
            'IBLOCK_SECTION_ID',
            'TIMESTAMP_X',
            'SORT',
            'NAME',
            'ACTIVE',
            'GLOBAL_ACTIVE',
            'LEFT_MARGIN',
            'RIGHT_MARGIN',
            'DEPTH_LEVEL',
            'SEARCHABLE_CONTENT',
            'MODIFIED_BY',
            'DATE_CREATE',
            'CREATED_BY',
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Retrieved sections:', result.length, result[0]?.NAME)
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
      async function getListSections() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.section.get',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 95,
              FILTER: {
                ACTIVE: 'Y',
                NAME: '%marketing%',
              },
              SELECT: [
                'ID',
                'CODE',
                'XML_ID',
                'EXTERNAL_ID',
                'IBLOCK_SECTION_ID',
                'TIMESTAMP_X',
                'SORT',
                'NAME',
                'ACTIVE',
                'GLOBAL_ACTIVE',
                'LEFT_MARGIN',
                'RIGHT_MARGIN',
                'DEPTH_LEVEL',
                'SEARCHABLE_CONTENT',
                'MODIFIED_BY',
                'DATE_CREATE',
                'CREATED_BY',
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Retrieved sections:', result.length, result[0]?.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getListSections)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    filter = {
        "ACTIVE": "Y",
        "NAME": "%marketing%",
    }

    select = [
        "ID",
        "CODE",
        "XML_ID",
        "EXTERNAL_ID",
        "IBLOCK_SECTION_ID",
        "TIMESTAMP_X",
        "SORT",
        "NAME",
        "ACTIVE",
        "GLOBAL_ACTIVE",
        "LEFT_MARGIN",
        "RIGHT_MARGIN",
        "DEPTH_LEVEL",
        "SEARCHABLE_CONTENT",
        "MODIFIED_BY",
        "DATE_CREATE",
        "CREATED_BY",
    ]

    try:
        bitrix_response = client.lists.section.get(
            iblock_type_id='lists',
            iblock_id=95,
            filter=filter,
            select=select,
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
                'lists.section.get',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 95,
                    'FILTER' => [
                        'ACTIVE' => 'Y',
                        'NAME' => '%marketing%',
                    ],
                    'SELECT' => [
                        'ID',
                        'CODE',
                        'XML_ID',
                        'EXTERNAL_ID',
                        'IBLOCK_SECTION_ID',
                        'TIMESTAMP_X',
                        'SORT',
                        'NAME',
                        'ACTIVE',
                        'GLOBAL_ACTIVE',
                        'LEFT_MARGIN',
                        'RIGHT_MARGIN',
                        'DEPTH_LEVEL',
                        'SEARCHABLE_CONTENT',
                        'MODIFIED_BY',
                        'DATE_CREATE',
                        'CREATED_BY',
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error retrieving section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
    'lists.section.get',
    {
        IBLOCK_TYPE_ID: 'lists',
        IBLOCK_ID: 95,
        
        FILTER: {
            'ACTIVE': 'Y',
            'NAME': '%marketing%',
        },

        SELECT: [
            'ID',
            'CODE',
            'XML_ID',
            'EXTERNAL_ID',
            'IBLOCK_SECTION_ID',
            'TIMESTAMP_X',
            'SORT',
            'NAME',
            'ACTIVE',
            'GLOBAL_ACTIVE',
            'LEFT_MARGIN',
            'RIGHT_MARGIN',
            'DEPTH_LEVEL',
            'SEARCHABLE_CONTENT',
            'MODIFIED_BY',
            'DATE_CREATE',
            'CREATED_BY',
        ]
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
        'lists.section.get',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 95,
            'FILTER' => [
                'ACTIVE' => 'Y',
                'NAME' => '%marketing%',
            ],
            'SELECT' => [
                'ID',
                'CODE',
                'XML_ID',
                'EXTERNAL_ID',
                'IBLOCK_SECTION_ID',
                'TIMESTAMP_X',
                'SORT',
                'NAME',
                'ACTIVE',
                'GLOBAL_ACTIVE',
                'LEFT_MARGIN',
                'RIGHT_MARGIN',
                'DEPTH_LEVEL',
                'SEARCHABLE_CONTENT',
                'MODIFIED_BY',
                'DATE_CREATE',
                'CREATED_BY',
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "lists.section.get", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      95,
    	"FILTER": b24.Params{
    		"ACTIVE": "Y",
    		"NAME":   "%marketing%",
    	},
    	"SELECT": []string{"ID", "CODE", "XML_ID", "EXTERNAL_ID", "IBLOCK_SECTION_ID", "TIMESTAMP_X", "SORT", "NAME", "ACTIVE", "GLOBAL_ACTIVE", "LEFT_MARGIN", "RIGHT_MARGIN", "DEPTH_LEVEL", "SEARCHABLE_CONTENT", "MODIFIED_BY", "DATE_CREATE", "CREATED_BY"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.section.get: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	Code       string `json:"CODE"`
    	XMLID      string `json:"XML_ID"`
    	ExternalID string `json:"EXTERNAL_ID"`
    	TimestampX string `json:"TIMESTAMP_X"`
    	Sort       string `json:"SORT"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Code)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": 95,
        "FILTER": {
            "ACTIVE": "Y",
            "NAME": "%marketing%"
        },
        "SELECT": [
            "ID",
            "CODE",
            "XML_ID",
            "EXTERNAL_ID",
            "IBLOCK_SECTION_ID",
            "TIMESTAMP_X",
            "SORT",
            "NAME",
            "ACTIVE",
            "GLOBAL_ACTIVE",
            "LEFT_MARGIN",
            "RIGHT_MARGIN",
            "DEPTH_LEVEL",
            "SEARCHABLE_CONTENT",
            "MODIFIED_BY",
            "DATE_CREATE",
            "CREATED_BY"
        ]
    });
    let result: Value = client.call_json("lists.section.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [
        {
            "ID": "169",
            "CODE": "marketing_documents",
            "XML_ID": "ext_marketing_docs_002",
            "EXTERNAL_ID": "ext_marketing_docs_002",
            "IBLOCK_SECTION_ID": null,
            "TIMESTAMP_X": "10/27/2025 12:00:30 pm",
            "SORT": "600",
            "NAME": "Updated Marketing Documents",
            "ACTIVE": "Y",
            "GLOBAL_ACTIVE": "Y",
            "LEFT_MARGIN": "17",
            "RIGHT_MARGIN": "18",
            "DEPTH_LEVEL": "1",
            "SEARCHABLE_CONTENT": "UPDATED MARKETING DOCUMENTS\r\n",
            "MODIFIED_BY": "1269",
            "DATE_CREATE": "10/27/2025 11:36:56 am",
            "CREATED_BY": "1269"
        }
    ],
    "total": 1,
    "time": {
        "start": 1761556287,
        "finish": 1761556287.844517,
        "duration": 0.8445169925689697,
        "processing": 0,
        "date_start": "2025-10-27T12:11:27+02:00",
        "date_finish": "2025-10-27T12:11:27+02:00",
        "operating_reset_at": 1761556887,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | Array of sections. The fields of each section are set by the `SELECT` parameter, and the list of fields is in the description of this parameter. Without `SELECT`, all fields are returned.

An empty array means that there are no sections in the list, the sections do not match the filter, or neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed.

Numeric values are returned as strings. Top-level sections have `IBLOCK_SECTION_ID` equal to `null` ||
|| **total**
[`integer`](../../data-types.md) | Total number of sections found by the filter ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for getting the next page. Returned if more sections are found than in the current response ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request. ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "Incorrect information block type."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Incorrect information block type. | The type from `IBLOCK_TYPE_ID` is not passed, does not exist, or does not match the list type ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have permission to read sections of the list ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view lists of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./lists-section-add.md)
- [{#T}](./lists-section-update.md)
- [{#T}](./lists-section-delete.md)
