# Modify a Digital Workspace v 3.0 crm.automatedsolution.update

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

The `crm.automatedsolution.update` method changes the name, description, and SPA bindings of a digital workspace by the `id` identifier.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Digital workspace ID.

The ID is returned by the [crm.automatedsolution.add](./crm-automated-solution-add-rest-v3.md) method when the workspace is created. IDs of existing workspaces are returned by the [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) method ||
|| **fields***
[`object`](../../data-types.md) | Object with new field values. [Parameter description](#fields) ||
|#

### The fields Parameter {#fields}

Pass only the fields you need to change. Fields not included in `fields` retain their current values. If `fields` is an empty object, the method returns `true` and changes nothing.

#|
|| **Name**
`type` | **Description** ||
|| **title**
[`string`](../../data-types.md) | Digital workspace name, from 1 to 255 characters. The method does not accept an empty string, a string of spaces only, or `null` ||
|| **description**
[```string | null```](../../data-types.md) | Digital workspace description, up to 1000 characters. To remove the description, pass `null` or an empty string — the method stores `null` ||
|| **primarySmartProcessTypeIds**
[`integer[]`](../../data-types.md) | Type identifiers `entityTypeId` of the SPAs for which this workspace must be primary. Identifiers are returned by the [crm.smartprocess.list](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md) method, and current bindings by the [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md) method ||
|| **additionalSmartProcessTypeIds**
[`integer[]`](../../data-types.md) | Type identifiers `entityTypeId` of the SPAs to additionally place in this workspace. An SPA in this list must already be primary in another workspace ||
|#

{% note warning "" %}

The `primarySmartProcessTypeIds` and `additionalSmartProcessTypeIds` lists are overwritten entirely: pass the full set of required SPAs. An empty array `[]` unbinds all SPAs of that list. If a list is not passed, its bindings do not change. The lists do not accept `null`.

{% endnote %}

How the method changes SPA bindings:

- if an SPA is already primary in another workspace, the method moves it to this workspace without an error
- if an SPA is removed from `primarySmartProcessTypeIds` and has no additional workspaces, it returns to CRM
- if an SPA is removed from `primarySmartProcessTypeIds` but is placed in other workspaces as an additional SPA, one of those workspaces becomes primary for it
- if an SPA is removed from `additionalSmartProcessTypeIds`, it remains in its primary workspace

An SPA cannot be both primary and additional in the same workspace. The check takes current bindings into account: to make an SPA that is currently additional in this workspace primary, pass the new `primarySmartProcessTypeIds` and an `additionalSmartProcessTypeIds` without this SPA in the same request.

Only a CRM administrator can remove an SPA from its primary workspace or move an SPA from CRM to a workspace. To move an SPA from another workspace, permission to edit that workspace is required.

The previous version method [crm.automatedsolution.update](./crm-automated-solution-update.md) accepts SPAs in the `typeIds` field by type `id`. The REST 3.0 method does not recognize this field and returns the [unknown field error](#unknown-field).

The method name is written in lowercase: `crm.automatedsolution.update`. For the name `crm.automatedSolution.update`, the method returns the ["Method Not Found"](#method-not-found) error.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.automatedsolution.update`

{% endnote %}

The examples change the description of the digital workspace with `id = 15` and set its primary SPAs with `entityTypeId` `1038` and `1046`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"fields":{"description":"Vendor requests, contracts, and invoices","primarySmartProcessTypeIds":[1038,1046]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"fields":{"description":"Vendor requests, contracts, and invoices","primarySmartProcessTypeIds":[1038,1046]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.automatedsolution.update
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AutomatedSolutionUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<AutomatedSolutionUpdateResult>(
        'crm.automatedsolution.update',
        {
          id: 15,
          fields: {
            description: 'Vendor requests, contracts, and invoices',
            primarySmartProcessTypeIds: [1038, 1046],
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Automated solution updated:', result.result)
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
      async function updateAutomatedSolution() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.automatedsolution.update',
            {
              id: 15,
              fields: {
                description: 'Vendor requests, contracts, and invoices',
                primarySmartProcessTypeIds: [1038, 1046],
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Automated solution updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateAutomatedSolution)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.automatedsolution.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 15,
                "fields": {
                    "description": "Vendor requests, contracts, and invoices",
                    "primarySmartProcessTypeIds": [1038, 1046],
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result["result"])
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
                'crm.automatedsolution.update',
                [
                    'id' => 15,
                    'fields' => [
                        'description' => 'Vendor requests, contracts, and invoices',
                        'primarySmartProcessTypeIds' => [1038, 1046],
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
        'crm.automatedsolution.update',
        {
            id: 15,
            fields: {
                description: 'Vendor requests, contracts, and invoices',
                primarySmartProcessTypeIds: [1038, 1046],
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
        'crm.automatedsolution.update',
        [
            'id' => 15,
            'fields' => [
                'description' => 'Vendor requests, contracts, and invoices',
                'primarySmartProcessTypeIds' => [1038, 1046],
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
    res, err := client.Core().Call(ctx, "crm.automatedsolution.update", b24.Params{
    	"id": 15,
    	"fields": b24.Params{
    		"description":                "Vendor requests, contracts, and invoices",
    		"primarySmartProcessTypeIds": []int{1038, 1046},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.automatedsolution.update: %w", err)
    }

    var updated struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &updated); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(updated.Result)
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1796210636,
        "finish": 1796210636.385214,
        "duration": 0.38521409034729004,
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
|| **result.result**
[`boolean`](../../data-types.md) | `true` if the changes are saved. The new field values and SPA bindings are returned by the [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md) method ||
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
                "message": "A smart process cannot be both primary and additional in the same automated solution.",
                "field": "INVALID_ARG_VALUE"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Entity Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `99999` was not found | There is no digital workspace with this `id`, or the user has no access to it. Check the `id` with the [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) method ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the digital workspace `id` ||
|| `id` | Field value must be 1 or greater | Pass a positive ID ||
|| `id` | This request requires data type `int` in field `id` | Pass the ID as a number, not a string ||
|| `fields` | Required field `fields` is missing | Pass the `fields` object ||
|| `fields.title` | This request requires data type `string` in field `fields.title` | Pass the name as a string. The field does not accept `null` ||
|| `fields.description` | This request requires data type `string` in field `fields.description` | Pass the description as a string or `null` ||
|| `fields.primarySmartProcessTypeIds` | This request requires data type `array` in field `fields.primarySmartProcessTypeIds` | Pass the identifiers as an array. To unbind all SPAs, pass `[]`, not `null`. An error with the same text occurs for `additionalSmartProcessTypeIds` ||
|| `fields.primarySmartProcessTypeIds.0` | This request requires data type `positive integer` in field `fields.primarySmartProcessTypeIds.0` | Pass positive integers in the array. The number in the field name is the position of the invalid value in the array ||
|| `INVALID_ARG_VALUE` | The title must contain between 1 and 255 UTF-8 characters. | Pass a non-empty name of no more than 255 characters ||
|| `INVALID_ARG_VALUE` | Unknown smart process type: 999999. | There is no SPA with this `entityTypeId`. Check the identifier with the [crm.smartprocess.list](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md) method ||
|| `INVALID_ARG_VALUE` | A smart process cannot be both primary and additional in the same automated solution. | The SPA ends up in both lists, taking current bindings into account. Pass both lists in the same request so that the SPA is in only one of them ||
|| `INVALID_ARG_VALUE` | An additional smart process requires a primary automated solution. | The SPA from `additionalSmartProcessTypeIds` is placed in CRM. First make it primary in another workspace ||
|| `INVALID_ARG_VALUE` | The intranet custom section is unavailable. | The Bitrix24 section that hosts the workspace is unavailable. Check that digital workspaces are available on your plan ||
|| `DESCRIPTION_TOO_LONG` | Description cannot exceed 1000 characters | Shorten `description` to 1000 characters ||
|| `IMPORTED_PRIMARY` | The primary binding of an imported automated solution cannot be changed. | The workspace was installed from Bitrix24 Market: its primary SPAs cannot be unbound or moved to another workspace ||
|| `RESTRICTED_BY_TARIFF` | This automated solution is restricted by the tariff. | The workspace is not available on your current plan. Change your plan ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | The user has no permission to edit this workspace. The error also occurs when unbinding a primary SPA or moving an SPA from CRM without CRM administrator permissions, and when moving an SPA from a workspace the user cannot edit ||
|#

#### Unknown Field Error {#unknown-field}

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `typeIds` found in entity `AutomatedSolutionDto` | Pass only the fields from the parameter description in `fields`. Instead of `typeIds` from the previous version method, use `primarySmartProcessTypeIds`. An extra key at the root of the request causes an error with the same text ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.automatedSolution.update` was not found | Write the method name in lowercase: `crm.automatedsolution.update` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-add-rest-v3.md)
- [{#T}](./crm-automated-solution-get-rest-v3.md)
- [{#T}](./crm-automated-solution-list-rest-v3.md)
- [{#T}](./crm-automated-solution-delete-rest-v3.md)
- [{#T}](./crm-automated-solution-update.md)
- [{#T}](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md)
