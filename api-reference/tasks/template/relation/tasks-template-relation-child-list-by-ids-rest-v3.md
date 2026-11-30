# Get Templates with Child Templates by IDs v 3.0 tasks.template.relation.child.listbyids

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`tasks`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to read each template from the request

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The method `tasks.template.relation.child.listbyids` returns templates by their identifiers together with the identifiers of their child templates.

{% note warning "" %}

The method name is written in lowercase: `tasks.template.relation.child.listbyids`. Calling `tasks.template.relation.child.listByIds` returns the `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION` error.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **templateIds***
[`integer[]`](../../../data-types.md) | Array of template identifiers. Pass from 1 to 20 unique identifiers; the method ignores duplicates.

Child template identifiers can be obtained using the [tasks.template.relation.child.ids](./tasks-template-relation-child-ids-rest-v3.md) or [tasks.template.relation.child.list](./tasks-template-relation-child-list-rest-v3.md) method ||
|#

{% note info "" %}

The method returns a fixed set of fields and ignores the `select` parameter. If at least one template is not found or is unavailable, the method returns an error for the entire request.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/tasks.template.relation.child.listbyids`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"templateIds":[117,119]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.template.relation.child.listbyids
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"templateIds":[117,119],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.template.relation.child.listbyids
    ```

- JS (TS)

    The `tasks.template.relation.*` methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ChildListByIdsResult = {
      items: Array<{
        id: number
        title: string
        responsibleId: number
        responsibleCollection: Array<{ id: number }>
        responsibleLastName: string
        tParamType: string
        deadlineAfterTs?: number
        matchesWorkTime: boolean
        subTemplateIds: number[]
      }>
    }

    try {
      // The method name is lowercase: listbyids
      const response = await $b24.getHttpClient(ApiVersion.v3).call<ChildListByIdsResult>(
        'tasks.template.relation.child.listbyids',
        {
          templateIds: [117, 119],
        },
        Text.getUuidRfc4122()
      )

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        for (const item of result.items) {
          console.info(item.id, item.title, item.subTemplateIds)
        }
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    The `tasks.template.relation.*` methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function getTemplatesByIds() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // The method name is lowercase: listbyids
          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'tasks.template.relation.child.listbyids',
            {
              templateIds: [117, 119],
            },
            B24Js.Text.getUuidRfc4122()
          )

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach(item => console.info(item.id, item.title, item.subTemplateIds))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTemplatesByIds)
    </script>
    ```

- Python

    The `tasks.template.relation.*` REST 3.0 methods have no ready-made wrappers in `b24pysdk`, and the SDK sends to REST 3.0 only the methods listed in `Config().api_v3_methods`. Add the method to this list and call it with `bitrix_token.call_method`, passing `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "tasks.template.relation.child.listbyids"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "templateIds": [117, 119],
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["title"], item["subTemplateIds"])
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'tasks.template.relation.child.listbyids',
                [
                    'templateIds' => [117, 119],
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'tasks.template.relation.child.listbyids',
        {
            templateIds: [117, 119],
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.template.relation.child.listbyids',
        [
            'templateIds' => [117, 119],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    // The method name is lowercase: listbyids
    res, err := client.Core().Call(ctx, "tasks.template.relation.child.listbyids", b24.Params{
    	"templateIds": []int{117, 119},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("tasks.template.relation.child.listbyids: %w", err)
    }

    var out struct {
    	Items []struct {
    		ID             int    `json:"id"`
    		Title          string `json:"title"`
    		ResponsibleID  int    `json:"responsibleId"`
    		TParamType     string `json:"tParamType"`
    		SubTemplateIDs []int  `json:"subTemplateIds"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, item := range out.Items {
    	fmt.Println(item.ID, item.Title, item.SubTemplateIDs)
    }
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 117,
                "title": "New employee onboarding",
                "responsibleId": 1269,
                "responsibleCollection": [
                    {
                        "id": 1269
                    }
                ],
                "responsibleLastName": "Schmidt",
                "tParamType": "usual",
                "matchesWorkTime": false,
                "subTemplateIds": [
                    119,
                    121
                ]
            },
            {
                "id": 119,
                "title": "Prepare the workplace",
                "responsibleId": 1269,
                "responsibleCollection": [
                    {
                        "id": 1269
                    }
                ],
                "responsibleLastName": "Schmidt",
                "tParamType": "usual",
                "deadlineAfterTs": 86400,
                "matchesWorkTime": false,
                "subTemplateIds": []
            }
        ]
    },
    "time": {
        "start": 1795429013,
        "finish": 1795429013.547984,
        "duration": 0.5479838848114014,
        "processing": 0,
        "date_start": "2026-11-23T11:16:53+01:00",
        "date_finish": "2026-11-23T11:16:53+01:00",
        "operating_reset_at": 1795429560,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root element of the response. Contains the `items` array ||
|| **items**
[`object[]`](../../../data-types.md) | Array of templates from the request [(detailed description)](#items) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Element of the items Array {#items}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Template identifier ||
|| **title**
[`string`](../../../data-types.md) | Template title ||
|| **responsibleId**
[`integer`](../../../data-types.md) | Assignee identifier ||
|| **responsibleCollection**
[`object[]`](../../../data-types.md) | List of assignees; each element is an object with the `id` key ||
|| **responsibleLastName**
[`string`](../../../data-types.md) | Last name of the first assignee ||
|| **tParamType**
[`string`](../../../data-types.md) | Template type:

- `usual` — regular template
- `new_users` — template for a new employee ||
|| **deadlineAfterTs**
[`integer`](../../../data-types.md) | Number of seconds after a task is created from the template until its deadline. Not returned if no deadline is set ||
|| **matchesWorkTime**
[`boolean`](../../../data-types.md) | Whether working hours are taken into account when calculating deadlines:

- `true` — deadlines are calculated in working hours, excluding weekends and holidays
- `false` — deadlines are calculated in calendar time ||
|| **subTemplateIds**
[`integer[]`](../../../data-types.md) | Identifiers of first-level child templates. An empty array if there are no child templates ||
|#

For a detailed description of the fields, see the [template object description](../fields-rest-v3.md#templatedto).

## Error Handling

HTTP status: **404**

```json
{
    "error": {
        "code": "BITRIX_TASKS_V2_INFRASTRUCTURE_REST_EXCEPTION_TEMPLATE_NOTFOUNDEXCEPTION",
        "message": "Record with ID \"999999\" was not found."
    }
}
```

{% include notitle [error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

HTTP status: **400**

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `templateIds` | Required field `templateIds` is missing | Pass a non-empty array of template identifiers ||
|| `templateIds` | This request requires data type `integer` in field `templateIds` | Pass the identifiers as numbers, not strings ||
|| `templateIds` | This request requires data type `array` in field `templateIds` | Pass an array, not a single number. If the error is returned for an array, check its size: a single request accepts no more than 20 unique identifiers ||
|#

#### Template Not Found

HTTP status: **404**

Error Code: `BITRIX_TASKS_V2_INFRASTRUCTURE_REST_EXCEPTION_TEMPLATE_NOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `templateIds` | Record with ID `999999` was not found | Check the identifiers using the [tasks.template.get](../tasks-template-get-rest-v3.md) method and remove the template that was not found from the request ||
|#

#### Access Error

HTTP status: **403**

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Make sure the user has permission to read each template from `templateIds` ||
|#

#### Method Not Found

HTTP status: **404**

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `tasks.template.relation.child.listByIds` was not found | Write the method name in lowercase: `tasks.template.relation.child.listbyids` ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-template-relation-child-add-rest-v3.md)
- [{#T}](./tasks-template-relation-child-delete-rest-v3.md)
- [{#T}](./tasks-template-relation-child-ids-rest-v3.md)
- [{#T}](./tasks-template-relation-child-list-rest-v3.md)
- [{#T}](../fields-rest-v3.md)
