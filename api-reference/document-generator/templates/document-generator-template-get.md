# Get Template by ID documentgenerator.template.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify document generator templates

The method `documentgenerator.template.get` returns information about a template by its ID.

{% note info "" %}

The method works only with templates uploaded via the REST API, which have `moduleId` set to `rest`. For CRM templates and templates of other modules, the method returns the `DOCGEN_ACCESS_ERROR` error.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Template ID.

You can obtain the template ID after [creating a template](./document-generator-template-add.md) or by using the [get template list method](./document-generator-template-list.md).

The method also returns templates marked as deleted: their `isDeleted` field is `Y` ||
|#

{% note info "" %}

Instead of `id`, you can pass the `templateId` parameter with the same value. If neither is passed, the method returns an error with code `100`.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":325}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.template.get
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":325,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/documentgenerator.template.get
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
        code: string
        download: string
        active: string
        moduleId: string
        numeratorId: string
        withStamps: string
        providers: Record<string, string>
        users: Record<string, string>
        isDeleted: string
        sort: string
        createTime: ISODate | null
        updateTime: ISODate | null
        timezone: string | null
        downloadMachine: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<TemplateGetResult>({
        method: 'documentgenerator.template.get',
        params: {
          id: 325,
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
            method: 'documentgenerator.template.get',
            params: {
              id: 325,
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
      bitrix_response = client.documentgenerator.template.get(
          bitrix_id=325,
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
      $response = $b24Service->core->call(
          'documentgenerator.template.get',
          [
              'id' => 325,
          ]
      );

      $result = $response->getResponseData()->getResult();
      print_r($result);
  } catch (Throwable $e) {
      echo $e->getMessage();
  }
  ```

- BX24.js

  ```js
  BX24.callMethod(
      'documentgenerator.template.get',
      {
          id: 325
      },
      function(result)
      {
          if (result.error())
          {
              console.error(result.error());
          }
          else
          {
              console.log(result.data());
          }
      }
  );
  ```

- PHP CRest

  ```php
  require_once('crest.php');

  $result = CRest::call(
      'documentgenerator.template.get',
      [
          'id' => 325,
      ]
  );

  print_r($result);
  ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "documentgenerator.template.get", b24.Params{
    	"id": 325,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("documentgenerator.template.get: %w", err)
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
    	Code     string `json:"code"`
    	Download string `json:"download"`
    	Active   string `json:"active"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 325});
    let result: Value = client.call_json("documentgenerator.template.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "template": {
            "id": "325",
            "name": "Supply contract",
            "region": "de",
            "code": "TEST_DG_GET",
            "download": "https://mysite.com/bitrix/services/main/ajax.php?action=documentgenerator.api.template.download&SITE_ID=s1&id=325&ts=1794393617",
            "active": "Y",
            "moduleId": "rest",
            "numeratorId": "1",
            "withStamps": "N",
            "providers": {
                "bitrix\\documentgenerator\\dataprovider\\rest": "bitrix\\documentgenerator\\dataprovider\\rest"
            },
            "users": {
                "UA": "UA"
            },
            "isDeleted": "N",
            "sort": "500",
            "createTime": "2026-11-11T13:38:10+01:00",
            "updateTime": "2026-11-11T13:40:17+01:00",
            "timezone": null,
            "downloadMachine": "https://mysite.com/rest/1/xxxxxxxxxxxxxxxx/documentgenerator.api.template.download/?token=documentgenerator%7CYWN0aW9uPWRvY3VtZW50Z2VuZXJhdG9yLmFwaS50ZW1wbGF0ZS5kb3dubG9hZCZTSVRFX0lEPXMxJmlkPTMyNSZ0cz0xNzk0MzkzNjE3Jl89S01PNnhjOHFVakZ1QmpjUlI3dXFvS1B4ZmNrME1nZHA%3D%7C..."
        }
    },
    "time": {
        "start": 1794393619,
        "finish": 1794393619.555549,
        "duration": 0.555548906326294,
        "processing": 0,
        "date_start": "2026-11-11T13:40:19+01:00",
        "date_finish": "2026-11-11T13:40:19+01:00",
        "operating_reset_at": 1794394200,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **template**
[`object`](../../data-types.md) | Template data [(detailed description)](#template) ||
|#

#### Template Object {#template}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../data-types.md) | Template ID ||
|| **name**
[`string`](../../data-types.md) | Template name ||
|| **region**
[`string`](../../data-types.md) | Template region, for example `de`. The list of regions is returned by the [documentgenerator.region.list](../region/document-generator-region-list.md) method ||
|| **code**
[`string`](../../data-types.md) | Template symbolic code ||
|| **download**
[`string`](../../data-types.md) | Link to download the template file in a browser under a Bitrix24 user's authorization ||
|| **downloadMachine**
[`string`](../../data-types.md) | Link to download the template file via the REST API. Contains the webhook address or the application authorization and a signed `token` ||
|| **active**
[`char`](../../data-types.md) | Template activity. Possible values:
- `Y` — active
- `N` — inactive
||
|| **moduleId**
[`string`](../../data-types.md) | Module code to which the template is linked. For templates uploaded via the REST API, it is always `rest` ||
|| **numeratorId**
[`string`](../../data-types.md) | Numerator ID. The numerator data is returned by the [documentgenerator.numerator.get](../numerators/document-generator-numerator-get.md) method ||
|| **withStamps**
[`char`](../../data-types.md) | Include stamps and signatures. Possible values:
- `Y` — yes
- `N` — no
||
|| **providers**
[`object`](../../data-types.md) | Template data providers. Key and value are equal to the provider class name in lowercase.

For templates uploaded via the REST API, the object contains a single provider, `bitrix\documentgenerator\dataprovider\rest` ||
|| **users**
[`object`](../../data-types.md) | Access codes for the template. Key and value are equal to the access code.

Possible codes:
- `U{id}` — user
- `G{id}` — user group
- `AU` — all authorized users
- `UA` — all users
- `D{id}` — department
- `DR{id}` — department with subdepartments
- `SG{id}` — workgroup or project
- `SG{id}_A` — owner of the workgroup or project
- `SG{id}_E` — moderators of the workgroup or project
- `SG{id}_K` — all members of the workgroup or project
||
|| **isDeleted**
[`char`](../../data-types.md) | Template deletion flag. Possible values:
- `Y` — deleted. A template is marked as deleted if documents had already been created from it when [documentgenerator.template.delete](./document-generator-template-delete.md) was called. The file of such a template is detached, and its fields cannot be retrieved with [documentgenerator.template.getfields](./document-generator-template-get-fields.md)
- `N` — not deleted
||
|| **sort**
[`string`](../../data-types.md) | Sort index ||
|| **createTime**
[`datetime`](../../data-types.md) | Template creation date and time ||
|| **updateTime**
[`datetime`](../../data-types.md) | Template last update date and time ||
|| **timezone**
[`string`](../../data-types.md) | Template time zone in IANA format, for example `Europe/Berlin`.

`null` means the template has no time zone of its own: dates are displayed in the shared time zone set in the document template settings, or in the server time zone if none is selected ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "Template was not found."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {templateId} | Required parameter `id` or `templateId` not provided ||
|| `400` | `0` | Template was not found | A template with the specified `id` does not exist, or `id` is not a positive integer, for example `0` or `"abc"` ||
|| `400` | `DOCGEN_ACCESS_ERROR` | Access denied | The template does not belong to the `rest` module, for example it is a CRM template ||
|| `400` | `0` | You do not have permissions to modify templates | The user does not have permission to modify document generator templates ||
|| `400` | `0` | You do not have permissions to modify this template | The user does not have permission to modify this template ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./document-generator-template-add.md)
- [{#T}](./document-generator-template-update.md)
- [{#T}](./document-generator-template-list.md)
- [{#T}](./document-generator-template-delete.md)
- [{#T}](./document-generator-template-get-fields.md)