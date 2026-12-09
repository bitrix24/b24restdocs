# Get a Digital Workspace by ID v 3.0 crm.automatedsolution.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: a Bitrix24 administrator, a user with the "Edit automation solutions" permission for "Automated solutions" in CRM access permissions, or an administrator of this digital workspace

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `crm.automatedsolution.get` method returns a digital workspace and the SPAs linked to it by the `id` identifier.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Digital workspace ID. IDs are returned by the [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) method ||
|| **select**
[`array`](../../data-types.md) | List of fields to return, for example, `["id","title","primarySmartProcessTypeIds"]`.

Available fields:

- `id` — digital workspace ID
- `title` — name
- `description` — description
- `primarySmartProcessTypeIds` — SPAs for which this workspace is primary
- `additionalSmartProcessTypeIds` — SPAs additionally placed in this workspace

If the parameter is not passed, the method returns all fields ||
|#

The method returns SPAs as type identifiers `entityTypeId`, not as the type `id` returned in the `typeIds` field by the previous version method [crm.automatedsolution.get](./crm-automated-solution-get.md). Type data by `entityTypeId` is returned by the [crm.smartprocess.get](../rest-v3/smart-process-types/crm-smart-process-get-rest-v3.md) method.

If the user has no access to the workspace, the method responds the same way as for a nonexistent `id`: with the ["Entity Not Found"](#not-found) error.

The method name is written in lowercase: `crm.automatedsolution.get`. For the name `crm.automatedSolution.get`, the method returns the ["Method Not Found"](#method-not-found) error.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.automatedsolution.get`

{% endnote %}

The examples retrieve the digital workspace with `id = 1`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.automatedsolution.get
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AutomatedSolutionResult = {
      item: {
        id: number
        title: string
        description: string | null
        primarySmartProcessTypeIds: number[]
        additionalSmartProcessTypeIds: number[]
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<AutomatedSolutionResult>(
        'crm.automatedsolution.get',
        {
          id: 1,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info('Automated solution:', item.title, item.primarySmartProcessTypeIds)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function getAutomatedSolution() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.automatedsolution.get',
            {
              id: 1,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info('Automated solution:', item.title, item.primarySmartProcessTypeIds)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAutomatedSolution)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.automatedsolution.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 1,
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["title"], item["primarySmartProcessTypeIds"])
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.automatedsolution.get',
                [
                    'id' => 1,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'crm.automatedsolution.get',
        {
            id: 1,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.automatedsolution.get',
        [
            'id' => 1,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.automatedsolution.get", b24.Params{
    	"id": 1,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.automatedsolution.get: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("response has no item key")
    }

    var item struct {
    	ID                            int     `json:"id"`
    	Title                         string  `json:"title"`
    	Description                   *string `json:"description"`
    	PrimarySmartProcessTypeIDs    []int   `json:"primarySmartProcessTypeIds"`
    	AdditionalSmartProcessTypeIDs []int   `json:"additionalSmartProcessTypeIds"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Title, item.PrimarySmartProcessTypeIDs)
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 1,
            "title": "Procurement",
            "description": null,
            "primarySmartProcessTypeIds": [
                174,
                156,
                164
            ],
            "additionalSmartProcessTypeIds": []
        }
    },
    "time": {
        "start": 1796210636,
        "finish": 1796210636.174929,
        "duration": 0.17492890357971191,
        "processing": 0,
        "date_start": "2026-12-02T12:23:56+01:00",
        "date_finish": "2026-12-02T12:23:56+01:00",
        "operating_reset_at": 1796211180,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with response data ||
|| **result.item**
[`object`](../../data-types.md) | Digital workspace. The set of fields is defined by the `select` parameter. [Object description](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### The item Object {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Digital workspace ID ||
|| **title**
[`string`](../../data-types.md) | Digital workspace name ||
|| **description**
[```string | null```](../../data-types.md) | Digital workspace description. If no description is set, `null` ||
|| **primarySmartProcessTypeIds**
[`integer[]`](../../data-types.md) | Type identifiers `entityTypeId` of the SPAs for which this workspace is primary. For these types, the [crm.smartprocess.get](../rest-v3/smart-process-types/crm-smart-process-get-rest-v3.md) method returns the workspace ID in the `primaryCustomSectionId` field. If there are no such SPAs, an empty array ||
|| **additionalSmartProcessTypeIds**
[`integer[]`](../../data-types.md) | Type identifiers `entityTypeId` of the SPAs placed in this workspace in addition to their primary one. If there are no such SPAs, an empty array ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 999 was not found."
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Entity Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `999` was not found | There is no digital workspace with this `id`, or the user has no access to it. Check the `id` with the [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) method ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the digital workspace `id` ||
|| `id` | Field value must be 1 or greater | Pass a positive ID ||
|| `id` | This request requires data type `int` in field `id` | Pass the ID as a number, not a string ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `typeIds` found in entity `AutomatedSolutionDto` | Pass the fields from the parameter description in `select`. There is no `typeIds` field from the previous version method: use `primarySmartProcessTypeIds` ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.automatedSolution.get` was not found | Write the method name in lowercase: `crm.automatedsolution.get` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-list-rest-v3.md)
- [{#T}](./crm-automated-solution-get.md)
- [{#T}](../rest-v3/smart-process-types/crm-smart-process-get-rest-v3.md)
- [{#T}](./crm-automated-solution-field-list-rest-v3.md)
- [{#T}](./crm-automated-solution-update-rest-v3.md)
