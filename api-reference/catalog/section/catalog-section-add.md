# Add a Section to the Catalog catalog.section.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View product catalog" or "View catalog products" permission, the "Create product" permission, and permission to edit the information block sections

The method `catalog.section.add` adds a section to the catalog.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values for creating a new catalog section ||
|#

### Parameter fields

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **iblockId***
[`catalog_catalog.id`](../data-types.md#catalog_catalog) | Identifier of the information block.

To obtain existing identifiers, use [catalog.catalog.list](../catalog/catalog-catalog-list.md) ||
|| **iblockSectionId**
[`catalog_section.id`](../data-types.md#catalog_section) | Identifier of the parent section.

To obtain existing identifiers, use [catalog.section.list](./catalog-section-list.md).

By default, the top level is selected ||
|| **name***
[`string`](../../data-types.md) | Name of the catalog section ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier.

Can be used to synchronize the current catalog section with a similar position in an external system ||
|| **code**
[`string`](../../data-types.md) | Code of the catalog section. Must be unique ||
|| **sort**
[`integer`](../../data-types.md) | Sorting.

Default is 500 ||
|| **active**
[`string`](../../data-types.md) | Indicator of the catalog section's activity:
- `Y` — active
- `N` — inactive

Default is `Y` ||
|| **description**
[`string`](../../data-types.md) | Description ||
|| **descriptionType**
[`string`](../../data-types.md) | Type of description. Available types: `text`, `html` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "fields": {
            "name": "Children's Toys",
            "iblockId": 14,
            "iblockSectionId": 13,
            "sort": "100",
            "active": "Y",
            "code": "toys",
            "xmlId": "myXmlId",
            "description": "Products for children - toys",
            "descriptionType": "text"
        }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.section.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "fields": {
            "name": "Children's Toys",
            "iblockId": 14,
            "iblockSectionId": 13,
            "sort": "100",
            "active": "Y",
            "code": "toys",
            "xmlId": "myXmlId",
            "description": "Products for children - toys",
            "descriptionType": "text"
        },
        "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/catalog.section.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type SectionAddResult = {
      section: {
        active: string
        code: string | null
        description: string
        descriptionType: string
        iblockId: number
        iblockSectionId: number | null
        id: number
        name: string
        sort: number
        xmlId: string | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<SectionAddResult>({
        method: 'catalog.section.add',
        params: {
          fields: {
            name: "Kids Toys",
            iblockId: 14,
            iblockSectionId: 13,
            sort: '100',
            active: 'Y',
            code: 'toys',
            xmlId: 'myXmlId',
            description: "Products for children - toys",
            descriptionType: "text",
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.section.id, result.section.name)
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
      async function addCatalogSection() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.section.add',
            params: {
              fields: {
                name: "Kids Toys",
                iblockId: 14,
                iblockSectionId: 13,
                sort: '100',
                active: 'Y',
                code: 'toys',
                xmlId: 'myXmlId',
                description: "Products for children - toys",
                descriptionType: "text",
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.section.id, result.section.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addCatalogSection)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.section.add(
            fields={
                "name": "Children's toys",
                "iblockId": 14,
                "sort": "100",
                "active": "Y",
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
        $response = $b24Service
            ->core
            ->call(
                'catalog.section.add',
                [
                    'fields' => [
                        'name'            => 'Children\'s Toys',
                        'iblockId'        => 14,
                        'iblockSectionId' => 13,
                        'sort'            => '100',
                        'active'          => 'Y',
                        'code'            => 'toys',
                        'xmlId'           => 'myXmlId',
                        'description'     => "Products for children - toys",
                        'descriptionType' => "text",
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding catalog section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'catalog.section.add',
        {
            fields: {
                name: 'Children\'s Toys',
                iblockId: 14,
                iblockSectionId: 13,
                sort: '100',
                active: 'Y',
                code: 'toys',
                xmlId: 'myXmlId',
                description: "Products for children - toys",
                descriptionType: "text"
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.section.add',
        [
            'fields' => [
                'name' => 'Children\'s Toys',
                'iblockId' => 14,
                'iblockSectionId' => 13,
                'sort' => '100',
                'active' => 'Y',
                'code' => 'toys',
                'xmlId' => 'myXmlId',
                'description' => 'Products for children - toys',
                'descriptionType' => 'text'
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
    res, err := client.Core().Call(ctx, "catalog.section.add", b24.Params{
    	"fields": b24.Params{
    		"name":            "Children",
    		"iblockId":        14,
    		"iblockSectionId": 13,
    		"sort":            "100",
    		"active":          "Y",
    		"code":            "toys",
    		"xmlId":           "myXmlId",
    		"description":     "Products for children - toys",
    		"descriptionType": "text",
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.section.add: %w", err)
    }

    // The method wraps the response in an object with the "section" key.
    raw, ok := b24.Unwrap(res.Result, "section")
    if !ok {
    	return fmt.Errorf("no section key in the response")
    }

    var item struct {
    	Active          string `json:"active"`
    	Code            string `json:"code"`
    	Description     string `json:"description"`
    	DescriptionType string `json:"descriptionType"`
    	IblockID        b24.ID `json:"iblockId"`
    	IblockSectionID b24.ID `json:"iblockSectionId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Active, item.Code)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "name": "Children's Toys",
            "iblockId": 14,
            "iblockSectionId": 13,
            "sort": "100",
            "active": "Y",
            "code": "toys",
            "xmlId": "myXmlId",
            "description": "Products for children - toys",
            "descriptionType": "text"
        }
    });
    let result: Value = client.call_json("catalog.section.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "section": {
            "active": "Y",
            "code": "toys",
            "description": "Products for children - toys",
            "descriptionType": "text",
            "iblockId": 14,
            "iblockSectionId": 13,
            "id": 31,
            "name": "Children's Toys",
            "sort": 100,
            "xmlId": "myXmlId"
        }
    },
    "time": {
        "start": 1716552521.40908,
        "finish": 1716552521.69852,
        "duration": 0.289434909820557,
        "processing": 0.011207103729248,
        "date_start": "2024-05-24T14:08:41+02:00",
        "date_finish": "2024-05-24T14:08:41+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **result.section**
[`catalog_section`](../data-types.md#catalog_section) | Object containing information about the added catalog section ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: iblockId, name"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `200040300010` | Access Denied | No "View product catalog" or "View catalog products" permission ||
|| `400` | `200040300020` | Access Denied | No "Create product" permission in the catalog ||
|| `400` | `200040300040` | Access Denied | No permission to edit the information block sections ||
|| `400` | `200040300050` | Access Denied | No permission to bind to the parent section from `iblockSectionId` ||
|| `400` | `200700300050` | Iblock is not exists | The information block from `iblockId` or the parent section from `iblockSectionId` was not found ||
|| `400` | `200700300000` | Error text | The section was not saved, for example, the parent section is in a different information block ||
|| `400` | `200700300040` | Duplicate entry for key [code] | A section with this `code` already exists in the information block. The error occurs if uniqueness of the section symbolic code is enabled in the information block settings ||
|| `400` | `100` | Could not find value for parameter {fields} | The required parameter `fields` is not passed ||
|| `400` | `0` | Required fields: iblockId, name | The required fields `iblockId` and `name` are not passed ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-section-update.md)
- [{#T}](./catalog-section-get.md)
- [{#T}](./catalog-section-list.md)
- [{#T}](./catalog-section-delete.md)
- [{#T}](./catalog-section-get-fields.md)