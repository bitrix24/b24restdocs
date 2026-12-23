# Update the catalog section catalog.section.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View product catalog" or "View catalog products" permission, the "Edit product" permission, and permission to edit the section in the information block

The method `catalog.section.update` modifies a section of the catalog.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`catalog_section.id`](../data-types.md#catalog_section) | Identifier of the catalog section ||
|| **fields***
[`object`](../../data-types.md) | Field values for updating the catalog section ||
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

To obtain existing identifiers, use [catalog.section.list](./catalog-section-list.md)
||
|| **name***
[`string`](../../data-types.md) | Name of the catalog section ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier.

Can be used to synchronize the current catalog section with a similar position in an external system ||
|| **code**
[`string`](../../data-types.md) | Code of the catalog section. Must be unique ||
|| **sort**
[`integer`](../../data-types.md) | Sorting ||
|| **active**
[`string`](../../data-types.md) | Indicator of the catalog section's activity:
- `Y` — active
- `N` — inactive ||
|| **description**
[`string`](../../data-types.md) | Description of the catalog section ||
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
        "id": 32,
        "fields": {
            "iblockId": 14,
            "name": "Children's Toys",
            "description": "<H1>Children's Toys</H1> <p>Products for kids</p>",
            "descriptionType": "html"
        }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.section.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "id": 32,
        "fields": {
            "iblockId": 14,
            "name": "Children's Toys",
            "description": "<H1>Children's Toys</H1> <p>Products for kids</p>",
            "descriptionType": "html"
        },
        "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/catalog.section.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CatalogSectionUpdateResult = {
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
      const response = await $b24.actions.v2.call.make<CatalogSectionUpdateResult>({
        method: 'catalog.section.update',
        params: {
          id: 32,
          fields: {
            iblockId: 14,
            name: 'Toy products for children',
            description: '<H1>Toy products for children</H1> <p>Products for kids</p>',
            descriptionType: 'html',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated section:', result.section.id, result.section.name)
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
      async function updateCatalogSection() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.section.update',
            params: {
              id: 32,
              fields: {
                iblockId: 14,
                name: 'Toy products for children',
                description: '<H1>Toy products for children</H1> <p>Products for kids</p>',
                descriptionType: 'html',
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
          console.info('Updated section:', result.section.id, result.section.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateCatalogSection)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.section.update(
            bitrix_id=32,
            fields={
                "iblockId": 14,
                "name": "Children's toys",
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
                'catalog.section.update',
                [
                    'id' => 32,
                    'fields' => [
                        'iblockId'        => 14,
                        'name'            => 'Children\'s Toys',
                        'description'     => "<H1>Children's Toys</H1> <p>Products for kids</p>",
                        'descriptionType' => "html",
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating catalog section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'catalog.section.update',
        {
            id: 32,
            fields: {
                iblockId: 14,
                name: 'Children\'s Toys',
                description: "<H1>Children's Toys</H1> <p>Products for kids</p>",
                descriptionType: "html"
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
        'catalog.section.update',
        [
            'id' => 32,
            'fields' => [
                'iblockId' => 14,
                'name' => 'Children\'s Toys',
                'description' => '<H1>Children\'s Toys</H1> <p>Products for kids</p>',
                'descriptionType' => 'html'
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
    res, err := client.Core().Call(ctx, "catalog.section.update", b24.Params{
    	"id": 32,
    	"fields": b24.Params{
    		"iblockId":        14,
    		"name":            "Children",
    		"description":     "<H1>Children",
    		"descriptionType": "html",
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.section.update: %w", err)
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
        "id": 32,
        "fields": {
            "iblockId": 14,
            "name": "Children's Toys",
            "description": "<H1>Children's Toys</H1> <p>Products for kids</p>",
            "descriptionType": "html"
        }
    });
    let result: Value = client.call_json("catalog.section.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "section": {
            "active": "Y",
            "code": "toys1",
            "description": "<H1>Children's Toys</H1> <p>Products for kids</p>",
            "descriptionType": "html",
            "iblockId": 14,
            "iblockSectionId": 13,
            "id": 32,
            "name": "Children's Toys",
            "sort": 100,
            "xmlId": "myXmlId"
        }
    },
    "time": {
        "start": 1712327086.69665,
        "finish": 1712327086.95303,
        "duration": 0.256376028060913,
        "processing": 0.0112268924713135,
        "date_start": "2024-04-05T16:24:46+02:00",
        "date_finish": "2024-04-05T16:24:46+02:00",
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
[`catalog_section`](../data-types.md#catalog_section) | Object with information about the updated catalog section ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "200700300030",
    "error_description": "section does not exist."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `200040300010` | Access Denied | No "View product catalog" or "View catalog products" permission ||
|| `400` | `200040300020` | Access Denied | No "Edit product" permission in the catalog ||
|| `400` | `200040300040` | Access Denied | No permission to edit the section in the information block ||
|| `400` | `200040300050` | Access Denied | No permission to bind to the parent section from `iblockSectionId` ||
|| `400` | `200700300030` | section does not exist. | The section with the specified `id` does not exist ||
|| `400` | `200700300050` | Iblock is not exists | The parent section from `iblockSectionId` was not found ||
|| `400` | `200700300010` | Error text | The section was not saved, for example, the parent section is in a different information block ||
|| `400` | `200700300040` | Duplicate entry for key [code] | A section with this `code` already exists in the information block. The error occurs if uniqueness of the section symbolic code is enabled in the information block settings ||
|| `400` | `100` | Could not find value for parameter {id} | The required parameter `id` is not passed ||
|| `400` | `100` | Could not find value for parameter {fields} | The required parameter `fields` is not passed ||
|| `400` | `0` | Required fields: iblockId, name | The required fields `iblockId` or `name` are not passed in `fields` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-section-add.md)
- [{#T}](./catalog-section-get.md)
- [{#T}](./catalog-section-list.md)
- [{#T}](./catalog-section-delete.md)
- [{#T}](./catalog-section-get-fields.md)