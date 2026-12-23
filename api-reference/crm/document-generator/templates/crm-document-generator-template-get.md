# Get Information About Document Template by Id crm.documentgenerator.template.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify document generator templates and permission to modify the specified template

The method `crm.documentgenerator.template.get` returns information about a template by its identifier.

The method also returns a template with `isDeleted = Y` if its record was retained because of linked documents. A physically deleted template cannot be retrieved.

The file of a template marked as deleted has been removed and cannot be downloaded.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id**^*^
[`integer`](../../../data-types.md) | Template identifier. You can pass `templateId` instead of `id` ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

Example of retrieving a document template, where:
- template identifier — `41`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":41}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.documentgenerator.template.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":41,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.documentgenerator.template.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TemplateGetResult = {
      template: {
        id: string
        name: string
        region: string
        code: string | null
        download: string
        downloadMachine: string
        timezone?: string | null
        titlePattern?: string | null
        active: string
        moduleId: string
        numeratorId: string
        withStamps: string
        users: Record<string, string> | []
        isDeleted: string
        sort: string
        entityTypeId: string[]
        createTime: ISODate
        updateTime: ISODate
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<TemplateGetResult>({
        method: 'crm.documentgenerator.template.get',
        params: {
          id: 41,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.template.id, result.template.name, result.template.active)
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
      async function getTemplate() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.documentgenerator.template.get',
            params: {
              id: 41,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.template.id, result.template.name, result.template.active)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTemplate)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.documentgenerator.template.get(bitrix_id=41).response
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
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.documentgenerator.template.get',
                [
                    'id' => 41,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo '<pre>';
        print_r($result);
        echo '</pre>';

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting template: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.documentgenerator.template.get',
        {
            id: 41,
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.documentgenerator.template.get',
        [
            'id' => 41,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.documentgenerator.template.get", b24.Params{
    	"id": 41,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.documentgenerator.template.get: %w", err)
    }

    // The method wraps the response in an object with the "template" key.
    raw, ok := b24.Unwrap(res.Result, "template")
    if !ok {
    	return fmt.Errorf("no template key in the response")
    }

    var item struct {
    	ID              b24.ID `json:"id"`
    	Name            string `json:"name"`
    	Region          string `json:"region"`
    	Download        string `json:"download"`
    	DownloadMachine string `json:"downloadMachine"`
    	Active          string `json:"active"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 41});
    let result: Value = client.call_json("crm.documentgenerator.template.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "template": {
            "id": "41",
            "name": "Template from file (updated)",
            "region": "de",
            "code": null,
            "download": "https://mysite.com/bitrix/services/main/ajax.php?action=crm.documentgenerator.template.download&SITE_ID=s1&id=41",
            "downloadMachine": "https://mysite.com/rest/crm.documentgenerator.template.download.json?auth=***&token=***",
            "active": "Y",
            "moduleId": "crm",
            "numeratorId": "49",
            "withStamps": "N",
            "users": {
                "UA": "UA"
            },
            "isDeleted": "N",
            "sort": "500",
            "entityTypeId": [
                "2"
            ],
            "createTime": "2026-03-18T15:54:20+03:00",
            "updateTime": "2026-03-18T17:26:29+03:00",
            "timezone": null
        }
    },
    "time": {
        "start": 1773846100,
        "finish": 1773846100.102531,
        "duration": 0.10253095626831055,
        "processing": 0,
        "date_start": "2026-03-18T18:01:40+03:00",
        "date_finish": "2026-03-18T18:01:40+03:00",
        "operating_reset_at": 1773846700,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root element of the response. Contains the object [`template`](#template) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Template Type {#template}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../../data-types.md) | Identifier of the template ||
|| **name**
[`string`](../../../data-types.md) | Template name ||
|| **region**
[`string`](../../../data-types.md) | Template region ||
|| **code**
```string | null``` | Symbolic code of the template ||
|| **download**
[`string`](../../../data-types.md) | Link to download the template file via the Bitrix24 web interface ||
|| **downloadMachine**
[`string`](../../../data-types.md) | Link to download the template file via the REST API ||
|| **active**
[`char`](../../../data-types.md) | Template activity: `Y` or `N` ||
|| **moduleId**
[`string`](../../../data-types.md) | Module identifier ||
|| **numeratorId**
[`string`](../../../data-types.md) | The identifier of the numerator ||
|| **withStamps**
[`char`](../../../data-types.md) | Include stamp and signature: `Y` or `N` ||
|| **users**
```object | array``` | Access permission codes in the format `{"UA":"UA"}`. If there are no codes, an empty array `[]` is returned ||
|| **isDeleted**
[`char`](../../../data-types.md) | Template deletion flag: `Y` or `N` ||
|| **sort**
[`string`](../../../data-types.md) | Sorting index ||
|| **entityTypeId**
[`array`](../../../data-types.md) | Array of CRM object type identifiers for which the template is available. The value may include a qualifier, for example `2_category_0` ||
|| **createTime**
[`datetime`](../../../data-types.md) | Date and time of template creation ||
|| **updateTime**
[`datetime`](../../../data-types.md) | Date and time of the last template update ||
|| **timezone**
```string | null``` | Template time zone. Returned when time zone support is enabled ||
|| **titlePattern**
```string | null``` | Document title pattern. Returned when title pattern support is enabled ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "Template not found"
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Template was not found | Template with the specified `id` not found ||
|| `400` | `0` | You do not have permissions to modify templates | Insufficient permissions to modify document generator templates ||
|| `400` | `0` | Module documentgenerator is not installed | The `documentgenerator` module is not available ||
|| `400` | `0` | You do not have permissions to modify this template | Insufficient permissions to modify the specified template ||
|| `400` | `100` | Could not find value for parameter {templateId} | Template identifier not provided ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-document-generator-template-add.md)
- [{#T}](./crm-document-generator-template-update.md)
- [{#T}](./crm-document-generator-template-list.md)
- [{#T}](./crm-document-generator-template-delete.md)
- [Get Document Template Fields crm.documentgenerator.template.getfields](./crm-document-generator-template-get-fields.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-generate-documents.md)
