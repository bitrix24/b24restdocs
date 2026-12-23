# Get File Path lists.element.get.file.url

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Read" access permission for the required list

The method `lists.element.get.file.url` returns download links for files from an element property of the File or File (Drive) type.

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
|| **ELEMENT_ID***
[`integer`](../../data-types.md) | Identifier of the element.

The identifier can be obtained using the [lists.element.get](./lists-element-get.md) method ||
|| **ELEMENT_CODE***
[`string`](../../data-types.md) | Symbolic code of the element.

If both `ELEMENT_ID` and `ELEMENT_CODE` are passed, the element must match both values, otherwise the method returns the `ERROR_ELEMENT_NOT_FOUND` error.

The code can be obtained using the [lists.element.get](./lists-element-get.md) method

{% note info "" %}

At least one of the parameters must be specified: `ELEMENT_ID` or `ELEMENT_CODE`

{% endnote %} ||
|| **FIELD_ID***
[`integer`](../../data-types.md) | Numeric identifier of a File or File (Drive) property without the `PROPERTY_` prefix, for example `1005` for the `PROPERTY_1005` property. Property identifiers and types are returned by the [lists.field.get](../fields/lists-field-get.md) method.

The method does not validate this parameter: if it is not passed, passed with the `PROPERTY_` prefix, or points to a property of another type, the method returns an empty array without an error ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Identifier of the workgroup or project. Required for the `lists_socnet` type, and the Lists tool must be enabled in the group. Do not pass the parameter for the `lists` and `bitrix_processes` types, otherwise the method returns an access error. For group lists, the group identifier is also inserted into the file link.

The identifier can be obtained using the [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md), and [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) methods ||
|#

## Code Examples

{% include [Note about examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_ID":6999,"FIELD_ID":1005}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.element.get.file.url
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_ID":6999,"FIELD_ID":1005,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.element.get.file.url
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<string[]>({
        method: 'lists.element.get.file.url',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 47,
          ELEMENT_ID: 6999,
          FIELD_ID: 1005,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('File URLs:', result)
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
      async function getFileUrl() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.element.get.file.url',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 47,
              ELEMENT_ID: 6999,
              FIELD_ID: 1005,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('File URLs:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getFileUrl)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.lists.element.get.file.url(
            iblock_type_id="lists",
            iblock_id=47,
            element_id=6999,
            field_id=1005,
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
                'lists.element.get.file.url',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 47,
                    'ELEMENT_ID' => 6999,
                    'FIELD_ID' => 1005
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'File URL: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching file URL: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.element.get.file.url',
        {
            IBLOCK_TYPE_ID: 'lists',
            IBLOCK_ID: 47,
            ELEMENT_ID: 6999,
            FIELD_ID: 1005 // File property
        },
        function(res) {
            if (res.error()) {
                console.error(res.error());
            } else {
                const result = res.data();
                console.log('File URL:', result);
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.element.get.file.url',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 47,
            'ELEMENT_ID' => 6999,
            'FIELD_ID' => 1005
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "lists.element.get.file.url", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      47,
    	"ELEMENT_ID":     6999,
    	"FIELD_ID":       1005,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.element.get.file.url: %w", err)
    }

    var items []string
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("received:", len(items))
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": 47,
        "ELEMENT_ID": 6999,
        "FIELD_ID": 1005
    });
    let result: Value = client.call_json("lists.element.get.file.url", &params).await?;
    ```

{% endlist %}

## Response Handling

### Example Response for File Property Type

Response to the request from the code examples: `FIELD_ID` `1005` is a File property.

HTTP Status: **200**

```json
{
    "result": [
        "/company/lists/47/file/0/6999/PROPERTY_1005/32521/?ncc=y&download=y&_esd=dJk8GF49aN0Dc..."
    ],
    "time": {
        "start": 1763553912,
        "finish": 1763553912.124893,
        "duration": 0.1248929500579834,
        "processing": 0,
        "date_start": "2025-11-19T13:05:12+01:00",
        "date_finish": "2025-11-19T13:05:12+01:00",
        "operating_reset_at": 1763554512,
        "operating": 0
    }
}
```

### Example Response for File (Drive) Property Type

Response for the same element with `FIELD_ID` `1007`, a File (Drive) property.

HTTP Status: **200**

```json
{
    "result": [
        "/bitrix/tools/disk/uf.php?attachedId=103&action=download&ncc=1"
    ],
    "time": {
        "start": 1763554000,
        "finish": 1763554000.617248,
        "duration": 0.6172480583190918,
        "processing": 0,
        "date_start": "2025-11-19T13:06:40+01:00",
        "date_finish": "2025-11-19T13:06:40+01:00",
        "operating_reset_at": 1763554600,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | Array of relative links for downloading files, one for each file of the property. To get the full address, prepend the Bitrix24 address to the link, for example `https://example.bitrix24.com`.

The link format depends on the property type:
- File — `/company/lists/<IBLOCK_ID>/file/<section>/<ELEMENT_ID>/PROPERTY_<FIELD_ID>/<file ID>/` with the parameters `?ncc=y&download=y&_esd=<signature>`. For group lists and processes, the link starts with the address of the group lists section or the processes section
- File (Drive) — `/bitrix/tools/disk/uf.php?attachedId=<attachment ID>&action=download&ncc=1`

The links work for an authorized Bitrix24 user with access to the element.

An empty array means that the property has no files or `FIELD_ID` does not point to a File or File (Drive) property ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ERROR_ELEMENT_NOT_FOUND",
    "error_description": "Element not found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | The `IBLOCK_TYPE_ID` parameter is not passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "ELEMENT_ID" is missing | Neither `ELEMENT_ID` nor `ELEMENT_CODE` is passed ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | The list with the specified `IBLOCK_ID` or `IBLOCK_CODE` is not found ||
|| `400` | `0` | Incorrect information block type. | The type from `IBLOCK_TYPE_ID` does not exist or does not match the list type, or `SOCNET_GROUP_ID` is passed for a list whose type is not `lists_socnet` ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have access to the list or permission to read the element ||
|| `400` | `ACCESS_DENIED` | Lists are disabled for this workgroup. | The Lists tool is disabled in the group from `SOCNET_GROUP_ID` ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view the lists of the group from `SOCNET_GROUP_ID` or of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|| `400` | `ERROR_ELEMENT_PARAM_VALUE` | Value of the "ELEMENT_CODE" is not correct | An array or an object is passed in `ELEMENT_CODE` instead of a string ||
|| `400` | `ERROR_ELEMENT_NOT_FOUND` | Element not found | The element with the specified `ELEMENT_ID` or `ELEMENT_CODE` is not found ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./lists-element-add.md)
- [{#T}](./lists-element-update.md)
- [{#T}](./lists-element-get.md)
- [{#T}](./lists-element-delete.md)
