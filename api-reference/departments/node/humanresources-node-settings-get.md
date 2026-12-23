# Get Department Settings humanresources.node.settings.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View departments" or "View teams" permission

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `humanresources.node.settings.get` returns the configurations of a department or team — the head authorities: who approves workflow results and who receives work reports. For a team, the method also returns the participants who do not submit work reports.

You can change the settings using the [humanresources.node.settings.update](./humanresources-node-settings-update.md) method.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the department or team, a positive number.

The identifier can be obtained using the [humanresources.node.list](./humanresources-node-list.md) method ||
|| **select**
[`array`](../../data-types.md) | Settings to return.

Possible values:

- `businessProcAuthority` — who approves workflow results
- `reportsAuthority` — who receives work reports
- `teamReportExceptions` — team participants who do not submit work reports

If the parameter is not passed, the method returns all settings ||
|#

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.settings.get`

{% endnote %}

The examples retrieve the settings of department `15`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.settings.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Authorization: Bearer **put_access_token_here**" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.settings.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeSettingsGetResult = {
      item: {
        id: number
        businessProcAuthority: string[]
        reportsAuthority: string[]
        teamReportExceptions?: number[]
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeSettingsGetResult>({
        method: 'humanresources.node.settings.get',
        params: {
          id: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info('Business processes:', item.businessProcAuthority, 'reports:', item.reportsAuthority)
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
      async function getNodeSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.settings.get',
            params: {
              id: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info('Business processes:', item.businessProcAuthority, 'reports:', item.reportsAuthority)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getNodeSettings)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via the client token's `call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.settings.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 15,
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["businessProcAuthority"], item["reportsAuthority"])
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
                'humanresources.node.settings.get',
                [
                    'id' => 15,
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting node settings: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'humanresources.node.settings.get',
        {
            id: 15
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
        'humanresources.node.settings.get',
        [
            'id' => 15
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.settings.get", b24.Params{
    	"id": 15,
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.settings.get: %w", err)
    }

    var settings struct {
    	Item struct {
    		ID                    b24.ID   `json:"id"`
    		BusinessProcAuthority []string `json:"businessProcAuthority"`
    		ReportsAuthority      []string `json:"reportsAuthority"`
    		TeamReportExceptions  []b24.ID `json:"teamReportExceptions"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &settings); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(settings.Item.BusinessProcAuthority, settings.Item.ReportsAuthority)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 15});
    let result: Value = client.call_json("humanresources.node.settings.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "item": {
            "id": 15,
            "businessProcAuthority": ["DEPUTY_HEAD", "HEAD"],
            "reportsAuthority": ["HEAD"]
        }
    },
    "time": {
        "start": 1797329712,
        "finish": 1797329712.196874,
        "duration": 0.19687390327453613,
        "processing": 0.14562106132507324,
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
[`object`](../../data-types.md) | Object containing the response data ||
|| **item**
[`object`](../../data-types.md) | Settings of the department or team [(detailed description)](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Item Object {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the department or team ||
|| **businessProcAuthority**
[`array`](../../data-types.md) | Roles that approve workflow results of the department or team. For the values, see [Roles in Settings](./humanresources-node-settings-update.md#roles) ||
|| **reportsAuthority**
[`array`](../../data-types.md) | Roles that receive work reports from employees of the department or team. For the values, see [Roles in Settings](./humanresources-node-settings-update.md#roles) ||
|| **teamReportExceptions**
[`array`](../../data-types.md) | Identifiers of team participants who do not submit work reports. The field is present only for a team ||
|#

An empty array means that the setting is not saved for this department or team. The method does not return which authorities apply by default.

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID `15` was not found"
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Required field `id` is not specified | Add `id` to the request body ||
|| `id` | Field `id` requires data type `positive integer` for this request | Pass the identifier as a positive integer ||
|| `-` | Only id and select are allowed. | Remove other parameters from the request ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | The user does not have permission to view the department or team ||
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

#### Errors in the `select` Parameter

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `select` | Unknown field `#FIELD#` found in entity `NodeSettingsDto` | Pass only `businessProcAuthority`, `reportsAuthority`, or `teamReportExceptions` in `select` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-node-settings-update.md)
- [{#T}](./humanresources-node-get.md)
- [{#T}](./index.md)
