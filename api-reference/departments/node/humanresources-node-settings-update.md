# Update Department Settings humanresources.node.settings.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Edit auxiliary administrative duties" permission in departments or the "Manage team auxiliary functions" permission in teams

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `humanresources.node.settings.update` changes the configurations of a department or team — the head authorities: who approves workflow results and who receives work reports. For a team, you can also specify the participants who do not submit work reports.

How the method changes the settings:

- each passed list fully replaces the previous values of the setting
- an empty list `[]` clears the setting
- a setting that is not in the request does not change
- duplicates in a list are retained once
- if at least one value is invalid, the method does not change any setting

The current settings are returned by the [humanresources.node.settings.get](./humanresources-node-settings-get.md) method.

The method works only when called directly with a JSON request body. In a batch request, it returns the `DIRECT_REST_REQUIRED` error.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the department or team, a positive number.

The identifier can be obtained using the [humanresources.node.list](./humanresources-node-list.md) method ||
|| **fields***
[`object`](../../data-types.md) | Settings to change. Pass at least one. [Description of the object](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **businessProcAuthority**
[`array`](../../data-types.md) | Roles that approve workflow results of the department or team, for example, `["HEAD", "DEPUTY_HEAD"]`. For the allowed roles, see [Roles in Settings](#roles) ||
|| **reportsAuthority**
[`array`](../../data-types.md) | Roles that receive work reports from employees of the department or team. For the allowed roles, see [Roles in Settings](#roles) ||
|| **teamReportExceptions**
[`array`](../../data-types.md) | Identifiers of team participants who do not submit work reports, for example, `[7, 12]`. Teams only. Each user must be an active participant of this team, not of its child team.

Team participants are returned by the [humanresources.node.member.list](../node-member/humanresources-node-member-list.md) method ||
|#

### Roles in Settings {#roles}

- `HEAD` — department head
- `DEPUTY_HEAD` — deputy department head
- `ALL_DEPARTMENT_HEADS` — all department heads
- `TEAM_HEAD` — team leader
- `TEAM_DEPUTY` — deputy team leader
- `TEAM_EMPLOYEE` — team member

The `EMPLOYEE` role is not accepted in settings.

The allowed roles depend on the setting and on whether it is a department or a team:

#|
|| **Setting** | **Department** | **Team** ||
|| `businessProcAuthority` | `HEAD`, `DEPUTY_HEAD` | `HEAD`, `TEAM_HEAD`, `TEAM_EMPLOYEE` ||
|| `reportsAuthority` | `HEAD`, `DEPUTY_HEAD` | `HEAD`, `DEPUTY_HEAD`, `ALL_DEPARTMENT_HEADS`, `TEAM_HEAD`, `TEAM_DEPUTY`, `TEAM_EMPLOYEE` ||
|#

The deputy roles in teams — `DEPUTY_HEAD` and `TEAM_DEPUTY` — are not available on every Bitrix24. If a role is unavailable, the method returns the `Invalid node setting values.` error

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.settings.update`

{% endnote %}

The examples assign the head and the deputy head of department `15` to approve workflow results, and the head to receive work reports.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"fields":{"businessProcAuthority":["HEAD","DEPUTY_HEAD"],"reportsAuthority":["HEAD"]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.settings.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Authorization: Bearer **put_access_token_here**" \
    -d '{"id":15,"fields":{"businessProcAuthority":["HEAD","DEPUTY_HEAD"],"reportsAuthority":["HEAD"]}}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.settings.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeSettingsUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeSettingsUpdateResult>({
        method: 'humanresources.node.settings.update',
        params: {
          id: 15,
          fields: {
            businessProcAuthority: ['HEAD', 'DEPUTY_HEAD'],
            reportsAuthority: ['HEAD'],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Settings updated:', result.result)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function updateNodeSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.settings.update',
            params: {
              id: 15,
              fields: {
                businessProcAuthority: ['HEAD', 'DEPUTY_HEAD'],
                reportsAuthority: ['HEAD'],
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
          console.info('Settings updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateNodeSettings)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via the client token's `call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.settings.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 15,
                "fields": {
                    "businessProcAuthority": ["HEAD", "DEPUTY_HEAD"],
                    "reportsAuthority": ["HEAD"],
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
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

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'humanresources.node.settings.update',
                [
                    'id' => 15,
                    'fields' => [
                        'businessProcAuthority' => ['HEAD', 'DEPUTY_HEAD'],
                        'reportsAuthority' => ['HEAD'],
                    ],
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating node settings: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'humanresources.node.settings.update',
        {
            id: 15,
            fields: {
                businessProcAuthority: ['HEAD', 'DEPUTY_HEAD'],
                reportsAuthority: ['HEAD']
            }
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.node.settings.update',
        [
            'id' => 15,
            'fields' => [
                'businessProcAuthority' => ['HEAD', 'DEPUTY_HEAD'],
                'reportsAuthority' => ['HEAD']
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.settings.update", b24.Params{
    	"id": 15,
    	"fields": b24.Params{
    		"businessProcAuthority": []string{"HEAD", "DEPUTY_HEAD"},
    		"reportsAuthority":      []string{"HEAD"},
    	},
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.settings.update: %w", err)
    }

    var updated struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &updated); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(updated.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 15,
        "fields": {
            "businessProcAuthority": ["HEAD", "DEPUTY_HEAD"],
            "reportsAuthority": ["HEAD"]
        }
    });
    let result: Value = client.call_json("humanresources.node.settings.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1797329712,
        "finish": 1797329712.296874,
        "duration": 0.29687390327453613,
        "processing": 0.24562106132507324,
        "date_start": "2026-12-15T11:15:12+01:00",
        "date_finish": "2026-12-15T11:15:12+01:00",
        "operating_reset_at": 1797330312,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response.

Contains an object with the `result` key and the value `true` if the settings are saved ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating the request object",
        "validation": [
            {
                "message": "Invalid node setting values.",
                "field": "INVALID_NODE_SETTINGS"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

For some errors, the `field` key of the `validation` object contains a reason code rather than a parameter name.

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id`
`fields` | Required field `#FIELD#` is not specified | Add the specified field to the request body ||
|| `id` | Field `id` requires data type `positive integer` for this request | Pass the identifier as a positive integer ||
|| `fields` | Field `fields` requires data type `non-empty object` for this request | Pass at least one setting in `fields` ||
|| `businessProcAuthority`
`reportsAuthority` | Field `#FIELD#` requires data type `array` for this request | Pass the roles as an array, for example, `["HEAD"]` ||
|| `teamReportExceptions` | Field `teamReportExceptions` requires data type `array of positive integers` for this request | Pass user identifiers as numbers, not strings ||
|| `INVALID_NODE_SETTINGS` | Invalid node setting values. | The role is not suitable for this department or team setting. Check the roles in [Roles in Settings](#roles) ||
|| `teamReportExceptions` | Report exceptions are only available for teams. | The `teamReportExceptions` setting is available only for a team. Remove it from the request for a department ||
|| `teamReportExceptions` | Expected active, direct team members. | Pass only active participants of this team ||
|| `DIRECT_REST_REQUIRED` | Updating node settings requires a direct REST JSON request. | Call the method with a direct request, not in a batch request ||
|| `body` | Field `body` requires data type `object` for this request | Pass the request body as a JSON object ||
|| `-` | Only id and fields are allowed. | Remove other parameters from the request ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | The user does not have permission to change the head authorities of this department or team ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Insufficient access permissions: required scope is missing | Check the `humanresources` scope ||
|#

#### Data Not Found Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `#ID#` was not found | There is no department or team with this `id`. Check the identifier using the [humanresources.node.list](./humanresources-node-list.md) method ||
|#

#### Errors in the `fields` Parameter

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `fields` | Unknown field `#FIELD#` found in entity `NodeSettingsDto` | Pass only `businessProcAuthority`, `reportsAuthority`, or `teamReportExceptions` in `fields` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-node-settings-get.md)
- [{#T}](./humanresources-node-add.md)
- [{#T}](./index.md)
