# Create a Digital Workspace v 3.0 crm.automatedsolution.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: a Bitrix24 administrator or a user with the "Edit automation solutions" permission for "Automated solutions" in CRM access permissions

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `crm.automatedsolution.add` method creates a digital workspace and binds SPAs to it.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values of the new digital workspace. [Parameter description](#fields) ||
|#

### The fields Parameter {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **title***
[`string`](../../data-types.md) | Digital workspace name, from 1 to 255 characters. A string of spaces only is treated as empty. The name does not have to be unique ||
|| **description**
[`string`](../../data-types.md) | Digital workspace description, up to 1000 characters.

Default: `null` ||
|| **primarySmartProcessTypeIds**
[`integer[]`](../../data-types.md) | Type identifiers `entityTypeId` of the SPAs for which this workspace becomes primary. Identifiers are returned by the [crm.smartprocess.list](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md) method.

If an SPA is already primary in another workspace, the method moves it to the new workspace without an error.

Default: `[]` ||
|| **additionalSmartProcessTypeIds**
[`integer[]`](../../data-types.md) | Type identifiers `entityTypeId` of the SPAs to additionally place in this workspace. An SPA in this list must already be primary in another workspace: its `primaryCustomSectionId` field is filled in the response of the [crm.smartprocess.get](../rest-v3/smart-process-types/crm-smart-process-get-rest-v3.md) method.

Default: `[]` ||
|#

The same SPA cannot be passed in both `primarySmartProcessTypeIds` and `additionalSmartProcessTypeIds`.

Only a CRM administrator can move an SPA that is currently placed in CRM to a workspace. To move an SPA from another workspace, permission to edit that workspace is required.

A digital workspace without SPAs is not displayed in the left menu, but the [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) method returns it.

The previous version method [crm.automatedsolution.add](./crm-automated-solution-add.md) accepts SPAs in the `typeIds` field by type `id`. The REST 3.0 method does not recognize this field and returns the [unknown field error](#unknown-field).

The method name is written in lowercase: `crm.automatedsolution.add`. For the name `crm.automatedSolution.add`, the method returns the ["Method Not Found"](#method-not-found) error.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.automatedsolution.add`

{% endnote %}

The examples create the "Procurement" digital workspace and make it primary for the SPA with `entityTypeId = 1038`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"title":"Procurement","description":"Vendor requests and contracts","primarySmartProcessTypeIds":[1038]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"title":"Procurement","description":"Vendor requests and contracts","primarySmartProcessTypeIds":[1038]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.automatedsolution.add
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AutomatedSolutionAddResult = {
      id: number
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<AutomatedSolutionAddResult>(
        'crm.automatedsolution.add',
        {
          fields: {
            title: 'Procurement',
            description: 'Vendor requests and contracts',
            primarySmartProcessTypeIds: [1038],
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Automated solution created:', result.id)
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
      async function addAutomatedSolution() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.automatedsolution.add',
            {
              fields: {
                title: 'Procurement',
                description: 'Vendor requests and contracts',
                primarySmartProcessTypeIds: [1038],
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Automated solution created:', result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addAutomatedSolution)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.automatedsolution.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "title": "Procurement",
                    "description": "Vendor requests and contracts",
                    "primarySmartProcessTypeIds": [1038],
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result["id"])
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
                'crm.automatedsolution.add',
                [
                    'fields' => [
                        'title' => 'Procurement',
                        'description' => 'Vendor requests and contracts',
                        'primarySmartProcessTypeIds' => [1038],
                    ],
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
        'crm.automatedsolution.add',
        {
            fields: {
                title: 'Procurement',
                description: 'Vendor requests and contracts',
                primarySmartProcessTypeIds: [1038],
            },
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
        'crm.automatedsolution.add',
        [
            'fields' => [
                'title' => 'Procurement',
                'description' => 'Vendor requests and contracts',
                'primarySmartProcessTypeIds' => [1038],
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
    res, err := client.Core().Call(ctx, "crm.automatedsolution.add", b24.Params{
    	"fields": b24.Params{
    		"title":                      "Procurement",
    		"description":                "Vendor requests and contracts",
    		"primarySmartProcessTypeIds": []int{1038},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.automatedsolution.add: %w", err)
    }

    var created struct {
    	ID int `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &created); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(created.ID)
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "id": 15
    },
    "time": {
        "start": 1796210636,
        "finish": 1796210636.412871,
        "duration": 0.41287112236022949,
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
|| **result.id**
[`integer`](../../data-types.md) | ID of the created digital workspace. The workspace fields and bound SPAs are returned by the [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md) method ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Unknown smart process type: 999999.",
                "field": "INVALID_ARG_VALUE"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `fields` | Required field `fields` is missing | Pass the `fields` object ||
|| `fields` | This request requires data type `object` in field `fields` | Pass `fields` as an object, not as a string or an array ||
|| `fields.title` | Required field `fields.title` is missing | Pass `title` in `fields` ||
|| `fields.title` | This request requires data type `string` in field `fields.title` | Pass the name as a string ||
|| `fields.description` | This request requires data type `string` in field `fields.description` | Pass the description as a string ||
|| `fields.primarySmartProcessTypeIds` | This request requires data type `array` in field `fields.primarySmartProcessTypeIds` | Pass the identifiers as an array, even if there is only one SPA. An error with the same text occurs for `additionalSmartProcessTypeIds` ||
|| `fields.primarySmartProcessTypeIds.0` | This request requires data type `positive integer` in field `fields.primarySmartProcessTypeIds.0` | Pass positive integers in the array. The number in the field name is the position of the invalid value in the array ||
|| `INVALID_ARG_VALUE` | The title must contain between 1 and 255 UTF-8 characters. | Pass a non-empty name of no more than 255 characters ||
|| `INVALID_ARG_VALUE` | Unknown smart process type: 999999. | There is no SPA with this `entityTypeId`. Check the identifier with the [crm.smartprocess.list](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md) method ||
|| `INVALID_ARG_VALUE` | A smart process cannot be both primary and additional in the same automated solution. | Remove the SPA from one of the `primarySmartProcessTypeIds` and `additionalSmartProcessTypeIds` lists ||
|| `INVALID_ARG_VALUE` | An additional smart process requires a primary automated solution. | The SPA from `additionalSmartProcessTypeIds` is placed in CRM. First make it primary in another workspace, or pass it in `primarySmartProcessTypeIds` ||
|| `DESCRIPTION_TOO_LONG` | Description cannot exceed 1000 characters | Shorten `description` to 1000 characters ||
|| `IMPORTED_PRIMARY` | The primary binding of an imported automated solution cannot be changed. | The SPA is primary in a workspace installed from Bitrix24 Market. Such SPAs cannot be moved to another workspace ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | The user does not have the "Edit automation solutions" permission for "Automated solutions" in CRM access permissions. The error also occurs when moving an SPA from CRM without CRM administrator permissions, or from a workspace the user cannot edit ||
|#

#### Unknown Field Error {#unknown-field}

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `typeIds` found in entity `AutomatedSolutionDto` | Pass only the fields from the parameter description in `fields`. Instead of `typeIds` from the previous version method, use `primarySmartProcessTypeIds`. An extra key at the root of the request causes an error with the same text ||
|| `-` | Unknown field `id` found in entity `AutomatedSolutionDto` | Remove `id` from `fields`: the ID is assigned automatically ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.automatedSolution.add` was not found | Write the method name in lowercase: `crm.automatedsolution.add` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-update-rest-v3.md)
- [{#T}](./crm-automated-solution-get-rest-v3.md)
- [{#T}](./crm-automated-solution-list-rest-v3.md)
- [{#T}](./crm-automated-solution-delete-rest-v3.md)
- [{#T}](./crm-automated-solution-add.md)
- [{#T}](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md)
