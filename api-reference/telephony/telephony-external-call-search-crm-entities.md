# Find a Client in CRM by Phone Number telephony.externalCall.searchCrmEntities

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`telephony`](../scopes/permissions.md)
>
> Who can execute the method: any user

The method `telephony.externalCall.searchCrmEntities` returns CRM entities based on the client's phone number and the details of the responsible employee. For leads, the method returns only an active lead available to the current user.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **PHONE_NUMBER***
[`string`](../data-types.md) | The client's phone number ||
|#

## Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"PHONE_NUMBER":"19062195047"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/telephony.externalCall.searchCrmEntities
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"PHONE_NUMBER":"19062195047","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/telephony.externalCall.searchCrmEntities
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each CRM object returned in result[]
    type CrmEntityResult = {
      CRM_ENTITY_TYPE: string
      CRM_ENTITY_ID: number
      ASSIGNED_BY_ID: number
      NAME: string
      ASSIGNED_BY: {
        ID: string
        TIMEMAN_STATUS: string
        USER_PHONE_INNER: string | null
        WORK_PHONE: string | null
        PERSONAL_PHONE: string | null
        PERSONAL_MOBILE: string | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmEntityResult[]>({
        method: 'telephony.externalCall.searchCrmEntities',
        params: {
          PHONE_NUMBER: '14155550123',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('CRM entities found:', result.length, result)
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
      async function searchCrmEntities() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'telephony.externalCall.searchCrmEntities',
            params: {
              PHONE_NUMBER: '14155550123',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('CRM entities found:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', searchCrmEntities)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.telephony.external_call.search_crm_entities(
            phone_number="14155550123",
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
                'telephony.externalCall.searchCrmEntities',
                [
                    'PHONE_NUMBER' => '19062195047'
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error searching CRM entities: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "telephony.externalCall.searchCrmEntities",
        {
            PHONE_NUMBER: '19062195047'
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error(), result.error_description());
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
        'telephony.externalCall.searchCrmEntities',
        [
            'PHONE_NUMBER' => '19062195047'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "telephony.externalCall.searchCrmEntities", b24.Params{
    	"PHONE_NUMBER": "14155550123",
    })
    if err != nil {
    	return fmt.Errorf("telephony.externalCall.searchCrmEntities: %w", err)
    }

    var items []struct {
    	CRMEntityType string `json:"CRM_ENTITY_TYPE"`
    	CRMEntityID   b24.ID `json:"CRM_ENTITY_ID"`
    	AssignedByID  b24.ID `json:"ASSIGNED_BY_ID"`
    	Name          string `json:"NAME"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.CRMEntityType, it.CRMEntityID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"PHONE_NUMBER": "19062195047"});
    let result: Value = client.call_json("telephony.externalCall.searchCrmEntities", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
        "CRM_ENTITY_TYPE": "CONTACT",
        "CRM_ENTITY_ID": 651,
        "ASSIGNED_BY_ID": 99,
        "NAME": "John Doe",
        "ASSIGNED_BY": {
            "ID": "99",
            "TIMEMAN_STATUS": "CLOSED",
            "USER_PHONE_INNER": null,
            "WORK_PHONE": null,
            "PERSONAL_PHONE": null,
            "PERSONAL_MOBILE": "19062195047"
        }
        },
        {
        "CRM_ENTITY_TYPE": "COMPANY",
        "CRM_ENTITY_ID": 643,
        "ASSIGNED_BY_ID": 99,
        "NAME": "Daisy LLC",
        "ASSIGNED_BY": {
            "ID": "99",
            "TIMEMAN_STATUS": "CLOSED",
            "USER_PHONE_INNER": null,
            "WORK_PHONE": null,
            "PERSONAL_PHONE": null,
            "PERSONAL_MOBILE": "19062195047"
        }
        }
    ],
    "time": {
        "start": 1772808159,
        "finish": 1772808159.397228,
        "duration": 0.3972280025482178,
        "processing": 0,
        "date_start": "2026-03-06T17:42:39+02:00",
        "date_finish": "2026-03-06T17:42:39+02:00",
        "operating_reset_at": 1772808759,
        "operating": 0.25037074089050293
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../data-types.md) | An array of found CRM objects [(detailed description)](#result).

Order of elements: contacts, lead, companies. If no objects are found, an empty array is returned ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Result Array Element {#result}

#|
|| **Name**
`type` | **Description** ||
|| **CRM_ENTITY_TYPE**
[`string`](../data-types.md) | Type of the CRM object.

Possible values:
- `CONTACT` — contact
- `LEAD` — active lead available to the current user
- `COMPANY` — company ||
|| **CRM_ENTITY_ID**
[`integer`](../data-types.md) | Identifier of the CRM object ||
|| **ASSIGNED_BY_ID**
[`integer`](../data-types.md) | Identifier of the responsible employee ||
|| **NAME**
[`string`](../data-types.md) | Name or full name of the found CRM object. Returned if the name could be retrieved ||
|| **ASSIGNED_BY**
[`object`](../data-types.md) | Data of the responsible employee [(detailed description)](#result-assigned-by) ||
|#

#### ASSIGNED_BY Object {#result-assigned-by}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../data-types.md) | Identifier of the employee. The number is returned as a string ||
|| **TIMEMAN_STATUS**
[`string`](../data-types.md) | Status of the employee's working time.

Possible values:
- `OPENED` — workday started
- `CLOSED` — workday ended
- `PAUSED` — break
- `EXPIRED` — workday expired
- `UNAVAILABLE` — time tracking is disabled for the employee
- `NOT_INSTALLED` — time tracking module is not installed ||
|| **USER_PHONE_INNER**
[`string`](../data-types.md) | Employee's internal number. `null` if not filled in ||
|| **WORK_PHONE**
[`string`](../data-types.md) | Employee's work phone. `null` if not filled in ||
|| **PERSONAL_PHONE**
[`string`](../data-types.md) | Employee's personal phone. `null` if not filled in ||
|| **PERSONAL_MOBILE**
[`string`](../data-types.md) | Employee's mobile phone. `null` if not filled in ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "PHONE_NUMBER is empty"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | PHONE_NUMBER is empty | The required parameter `PHONE_NUMBER` was not provided ||
|| `400` | Empty value | CRM is not installed. | The CRM module is not installed on the account ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./telephony-external-call-register.md)
- [{#T}](./telephony-external-call-show.md)
- [{#T}](./telephony-external-call-hide.md)
- [{#T}](./telephony-external-call-finish.md)
