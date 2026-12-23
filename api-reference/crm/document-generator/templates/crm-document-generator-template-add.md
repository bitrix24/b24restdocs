# Add a New Template crm.documentgenerator.template.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify document generator templates

The method `crm.documentgenerator.template.add` adds a new document template.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields**^*^
[`object`](../../../data-types.md) | Object with template parameters [(more details)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name**^*^
[`string`](../../../data-types.md) | Template name ||
|| **file**^*^
[`file`](../../../data-types.md) | Template file in the format `["file_name.docx", "base64_content"]`. Can be sent in `base64` or `multipart/form-data`. More details: [How to Upload Files](../../../files/how-to-upload-files.md) ||
|| **numeratorId**^*^
[`integer`](../../../data-types.md) | Identifier of the numerator. A list of available numerators can be obtained using the method [crm.documentgenerator.numerator.list](../numerator/crm-document-generator-numerator-list.md) ||
|| **region**^*^
[`string`](../../../data-types.md) | Template region, for example `ru`. Available region codes are returned by [documentgenerator.region.list](../../../document-generator/region/document-generator-region-list.md) ||
|| **entityTypeId**^*^
[`array`](../../../data-types.md) | Array of CRM object type identifiers for which the template is available.

The method ignores identifiers that do not match an available data provider. Pass at least one supported identifier.

Standard type values are listed in the [CRM Object Type](../../data-types.md#object_type) table.

For objects with pipelines, a pipeline suffix is added, for example:
- `2_category_0` — deal, pipeline `0`
- `31_1` — invoice, pipeline `1`

For SPAs, specify `entityTypeId` of the type from [crm.type.list](../../universal/user-defined-object-types/crm-type-list.md) or [crm.enum.ownertype](../../auxiliary/enum/crm-enum-owner-type.md), for example:
- `177` — SPA element with `entityTypeId = 177`
- `177_1` — SPA element with pipeline `1` ||
|| **users**
[`array`](../../../data-types.md) | Array of access permission codes, for example `["UA"]`

Supported access codes:
- `UA` — all users
- `U<id>` — user
- `G<id>` — user group
- `D<id>` — department
- `DR<id>` — department with sub-departments
- `IU<id>` — intranet user
- `SG<id>`, `SG<id>_A`, `SG<id>_E`, `SG<id>_K` — workgroup/project
- `SU<id>`, `SU<id>_M` — social network user
- `CHAT<id>` — chat
- `AD`, `AE`, `AT`, `ATD`, `ATE`, `ATT` (and variants with identifier) — role in the structure
- `SND<id>`, `SNDR<id>`, `SNT<id>`, `SNTR<id>` — structural codes of departments and teams

If the parameter is not provided or is empty, the current user (`U<id>`) is automatically added to access permissions ||
|| **active**
[`char`](../../../data-types.md) | Template activity: `Y` or `N`. Default is `Y` ||
|| **withStamps**
[`char`](../../../data-types.md) | Include stamp and signature: `Y` or `N`. Default is `N` ||
|| **sort**
[`integer`](../../../data-types.md) | Sorting index ||
|| **timezone**
```string | null``` | Template time zone: a canonical IANA identifier, for example `Europe/Berlin`. An empty string or `null` resets the value. Used when time zone support is enabled ||
|| **titlePattern**
```string | null``` | Document title pattern. An empty string or `null` resets the value. Used when title pattern support is enabled ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

Example of adding a document template where:
- template name — REST Proposal Template
- numerator identifier — `49`
- template region — `ru`
- CRM object type identifiers — `2` and `2_category_0`
- access permission code — `UA`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"REST Proposal Template","file":["template.docx","**base64_encoded_content**"],"numeratorId":49,"region":"de","entityTypeId":["2","2_category_0"],"users":["UA"],"active":"Y","withStamps":"N","sort":500}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.documentgenerator.template.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"REST Proposal Template","file":["template.docx","**base64_encoded_content**"],"numeratorId":49,"region":"de","entityTypeId":["2","2_category_0"],"users":["UA"],"active":"Y","withStamps":"N","sort":500},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.documentgenerator.template.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TemplateAddResult = {
      template: {
        id: string,
        name: string,
        region: string,
        code: string | null,
        download: string,
        downloadMachine: string,
        timezone?: string | null,
        titlePattern?: string | null,
        active: string,
        moduleId: string,
        numeratorId: string,
        withStamps: string,
        users: Record<string, string>,
        isDeleted: string,
        sort: string,
        entityTypeId: string[],
        createTime: ISODate,
        updateTime: ISODate,
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<TemplateAddResult>({
        method: 'crm.documentgenerator.template.add',
        params: {
          fields: {
            name: 'REST Proposal Template',
            file: ['template.docx', '**base64_encoded_content**'],
            numeratorId: 49,
            region: 'de',
            entityTypeId: ['2', '2_category_0'],
            users: ['UA'],
            active: 'Y',
            withStamps: 'N',
            sort: 500,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.template.id, result.template.name)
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
      async function addTemplate() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.documentgenerator.template.add',
            params: {
              fields: {
                name: 'REST Proposal Template',
                file: ['template.docx', '**base64_encoded_content**'],
                numeratorId: 49,
                region: 'de',
                entityTypeId: ['2', '2_category_0'],
                users: ['UA'],
                active: 'Y',
                withStamps: 'N',
                sort: 500,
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
          console.info(result.template.id, result.template.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTemplate)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.documentgenerator.template.add(
            fields={
                "name": "REST Proposal Template",
                "file": ["template.docx", "**base64_encoded_content**"],
                "numeratorId": 49,
                "region": "de",
                "entityTypeId": ["2", "2_category_0"],
                "users": ["UA"],
                "active": "Y",
                "withStamps": "N",
                "sort": 500,
            },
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

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.documentgenerator.template.add',
                [
                    'fields' => [
                        'name' => 'REST Proposal Template',
                        'file' => [
                            'template.docx',
                            '**base64_encoded_content**',
                        ],
                        'numeratorId' => 49,
                        'region' => 'de',
                        'entityTypeId' => ['2', '2_category_0'],
                        'users' => ['UA'],
                        'active' => 'Y',
                        'withStamps' => 'N',
                        'sort' => 500,
                    ],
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
        echo 'Error adding template: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.documentgenerator.template.add',
        {
            fields: {
                name: 'REST Proposal Template',
                file: ['template.docx', '**base64_encoded_content**'],
                numeratorId: 49,
                region: 'de',
                entityTypeId: ['2', '2_category_0'],
                users: ['UA'],
                active: 'Y',
                withStamps: 'N',
                sort: 500,
            },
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
        'crm.documentgenerator.template.add',
        [
            'fields' => [
                'name' => 'REST Proposal Template',
                'file' => [
                    'template.docx',
                    '**base64_encoded_content**',
                ],
                'numeratorId' => 49,
                'region' => 'de',
                'entityTypeId' => ['2', '2_category_0'],
                'users' => ['UA'],
                'active' => 'Y',
                'withStamps' => 'N',
                'sort' => 500,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.documentgenerator.template.add", b24.Params{
    	"fields": b24.Params{
    		"name":         "REST Proposal Template",
    		"file":         []string{"template.docx", "**base64_encoded_content**"},
    		"numeratorId":  49,
    		"region":       "ru",
    		"entityTypeId": []string{"2", "2_category_0"},
    		"users":        []string{"UA"},
    		"active":       "Y",
    		"withStamps":   "N",
    		"sort":         500,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.documentgenerator.template.add: %w", err)
    }

    // The method wraps the response in an object with the "template" key.
    raw, ok := b24.Unwrap(res.Result, "template")
    if !ok {
    	return fmt.Errorf("no template key in the response")
    }

    var item struct {
    	ID       b24.ID `json:"id"`
    	Name     string `json:"name"`
    	Region   string `json:"region"`
    	Download string `json:"download"`
    	Active   string `json:"active"`
    	ModuleID string `json:"moduleId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "name": "REST Proposal Template",
            "file": ["template.docx", std::env::var("B24_FILE_BASE64")?],
            "numeratorId": 49,
            "region": "de",
            "entityTypeId": ["2", "2_category_0"],
            "users": ["UA"],
            "active": "Y",
            "withStamps": "N",
            "sort": 500
        }
    });
    let result: Value = client.call_json("crm.documentgenerator.template.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "template": {
            "id": "41",
            "name": "REST Proposal Template",
            "region": "de",
            "code": null,
            "download": "https://mysite.com/bitrix/services/main/ajax.php?action=crm.documentgenerator.template.download&SITE_ID=s1&id=41",
            "active": "Y",
            "moduleId": "crm",
            "numeratorId": "49",
            "withStamps": "N",
            "users": {
                "UA": "UA"
            },
            "isDeleted": "N",
            "sort": "500",
            "downloadMachine": "https://mysite.com/rest/crm.documentgenerator.template.download.json?...",
            "entityTypeId": [
                "2",
                "2_category_0"
            ],
            "createTime": "2026-03-18T15:54:20+03:00",
            "updateTime": "2026-03-18T15:54:20+03:00"
        }
    },
    "time": {
        "start": 1773838459,
        "finish": 1773838460.813945,
        "duration": 1.8139450550079346,
        "processing": 1,
        "date_start": "2026-03-18T15:54:19+03:00",
        "date_finish": "2026-03-18T15:54:20+03:00",
        "operating_reset_at": 1773839059,
        "operating": 1.0305089950561523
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
[`string`](../../../data-types.md) | Link to download the template file ||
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
[`object`](../../../data-types.md) | Object of access permission codes in the format `{"UA":"UA"}` ||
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
    "error_description": "Empty required fields: numeratorId"
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `TITLE_PATTERN_INVALID` | Title pattern must be a string | The value passed in `titlePattern` is not a string ||
|| `400` | `TITLE_PATTERN_INVALID` | Invalid document title pattern. Check the placeholders and make sure the pattern is no longer than 255 characters | The `titlePattern` value failed placeholder or length validation ||
|| `400` | `100` | Could not find value for parameter {fields} | Required parameter `fields` not provided ||
|| `400` | `100` | Invalid value {...} to match with parameter {fields}. Should be value of type array. | Parameter `fields` not provided as an object ||
|| `400` | `0` | Empty required fields: name, numeratorId, region, entityTypeId | Required fields not provided in the `fields` object ||
|| `400` | `0` | Invalid file content | Template file not provided in `fields.file`, or an empty value was passed ||
|| `400` | `0` | Empty required fields: providers | None of the `entityTypeId` identifiers matches an available data provider ||
|| `400` | `0` | Could not save file | Failed to save the template file ||
|| `400` | `0` | You do not have permissions to modify templates | Insufficient permissions to modify document generator templates ||
|| `400` | `0` | Module documentgenerator is not installed | The `documentgenerator` module is not available ||
|| `400` | `TIMEZONE_INVALID` | Timezone must be a canonical IANA identifier. | An invalid time zone identifier was passed in `timezone` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-document-generator-template-update.md)
- [{#T}](./crm-document-generator-template-get.md)
- [{#T}](./crm-document-generator-template-list.md)
- [{#T}](./crm-document-generator-template-delete.md)
- [{#T}](./crm-document-generator-template-get-fields.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-generate-documents.md)
