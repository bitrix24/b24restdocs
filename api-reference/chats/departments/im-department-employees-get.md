# Get a List of Employees from Departments im.department.employees.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Who can execute the method: any intranet user, except bots

The method `im.department.employees.get` retrieves a list of employees from the specified departments.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ID***
[`array`](../../data-types.md) | An array of department IDs. You can pass a string with a JSON array of IDs.

Employees of nested departments are not included in the response — to retrieve the entire department, pass the IDs of the department and all its subdepartments.

You can obtain the department identifier using the [get department list method](../../departments/department-get.md) or the [search departments by name method](../search/im-search-department-list.md) ||
|| **USER_DATA**
[`string`](../../data-types.md) | Return detailed user data.

Possible values:
- `Y` — yes
- `N` — no

Default: `N` ||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"ID":[3,7],"USER_DATA":"Y"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.department.employees.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"ID":[3,7],"USER_DATA":"Y","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.department.employees.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type UserData = {
      id: number
      active: boolean
      name: string
      first_name: string
      last_name: string
      work_position: string | null
      color: string
      avatar: string
      avatar_hr: string
      gender: string
      birthday: string
      extranet: boolean
      network: boolean
      bot: boolean
      connector: boolean
      external_auth_id: string
      internal_account: boolean
      intranet_user: boolean
      status: string
      idle: boolean
      last_activity_date: ISODate | false
      mobile_last_date: ISODate | false
      desktop_last_date: ISODate | false
      absent: ISODate | false
      departments: number[]
      phones: { work_phone?: string; personal_mobile?: string; personal_phone?: string; inner_phone?: string } | false
      bot_data: object | null
      type: string
      website: string
      email: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DepartmentEmployeesResult = Record<string, UserData[]>

    try {
      const response = await $b24.actions.v2.call.make<DepartmentEmployeesResult>({
        method: 'im.department.employees.get',
        params: {
          ID: [3, 7],
          USER_DATA: 'Y',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Departments with employees:', Object.keys(result))
        console.info('First department employees:', result[Object.keys(result)[0]])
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
      async function getDepartmentEmployees() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.department.employees.get',
            params: {
              ID: [3, 7],
              USER_DATA: 'Y',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Departments with employees:', Object.keys(result))
          console.info('First department employees:', result[Object.keys(result)[0]])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDepartmentEmployees)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.department.employees.get(
            bitrix_id=[
                3,
                7,
            ],
            user_data=True,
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
                'im.department.employees.get',
                [
                    'ID' => [3, 7],
                    'USER_DATA' => 'Y',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.department.employees.get',
        {
            ID: [3, 7],
            USER_DATA: 'Y'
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
        'im.department.employees.get',
        [
            'ID' => [3, 7],
            'USER_DATA' => 'Y',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "im.department.employees.get", b24.Params{
    	"ID":        []int{3, 7},
    	"USER_DATA": "Y",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("im.department.employees.get: %w", err)
    }

    // The response shape is shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ID": [3, 7], "USER_DATA": "Y"});
    let result: Value = client.call_json("im.department.employees.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

- When `USER_DATA = 'N'`:

    ```json
    {
        "result": {
            "7": [3,67,61,103],
            "3": [278,517,13]
        },
        "time": {
            "start": 1772519829,
            "finish": 1772519829.456118,
            "duration": 0.456118106842041,
            "processing": 0,
            "date_start": "2026-03-03T09:37:09+01:00",
            "date_finish": "2026-03-03T09:37:09+01:00",
            "operating_reset_at": 1772520429,
            "operating": 0.18364310264587402
        }
    }
    ```

- When `USER_DATA = 'Y'`:

    ```json
    {
        "result": {
            "7": [
                {
                    "id": 3,
                    "active": true,
                    "name": "John Smith",
                    "first_name": "John",
                    "last_name": "Smith",
                    "work_position": "System Administrator",
                    "color": "#4ba984",
                    "avatar": "https://mysite.com/upload/avatars/john-smith.jpg",
                    "avatar_hr": "https://mysite.com/upload/avatars/john-smith.jpg",
                    "gender": "M",
                    "birthday": "",
                    "extranet": false,
                    "network": false,
                    "bot": false,
                    "connector": false,
                    "external_auth_id": "socservices",
                    "internal_account": true,
                    "intranet_user": true,
                    "status": "online",
                    "idle": false,
                    "last_activity_date": "2015-02-16T19:41:09+01:00",
                    "mobile_last_date": false,
                    "desktop_last_date": false,
                    "absent": false,
                    "departments": [
                        7
                    ],
                    "phones": {
                        "inner_phone": "42"
                    },
                    "bot_data": null,
                    "type": "user",
                    "website": "",
                    "email": "john.smith@mysite.com"
                }
            ],
            "3": [
                {
                    "id": 278,
                    "active": true,
                    "name": "Maria Brown",
                    "first_name": "Maria",
                    "last_name": "Brown",
                    "work_position": "Manager",
                    "color": "#df532d",
                    "avatar": "",
                    "avatar_hr": "",
                    "gender": "F",
                    "birthday": "",
                    "extranet": false,
                    "network": false,
                    "bot": false,
                    "connector": false,
                    "external_auth_id": "default",
                    "internal_account": true,
                    "intranet_user": true,
                    "status": "online",
                    "idle": false,
                    "last_activity_date": "2026-03-03T09:36:00+01:00",
                    "mobile_last_date": false,
                    "desktop_last_date": false,
                    "absent": false,
                    "departments": [
                        3
                    ],
                    "phones": false,
                    "bot_data": null,
                    "type": "user",
                    "website": "",
                    "email": "maria.brown@mysite.com"
                }
            ]
        },
        "time": {
            "start": 1772519820,
            "finish": 1772519820.48721,
            "duration": 0.4872100353240967,
            "processing": 0,
            "date_start": "2026-03-03T09:37:00+01:00",
            "date_finish": "2026-03-03T09:37:00+01:00",
            "operating_reset_at": 1772520420,
            "operating": 0.18364310264587402
        }
    }
    ```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | The root object where the key is the department ID, and the value:
- when `USER_DATA = 'N'` contains an array of employee IDs,
- when `USER_DATA = 'Y'` contains an array of objects describing users [(detailed description)](#user-object)

Departments without employees are not included in `result`. If none of the provided departments has employees, `result` is an empty array `[]` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### User Object {#user-object}

#| 
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | User ID ||
|| **active**
[`boolean`](../../data-types.md) | User activity status ||
|| **name**
[`string`](../../data-types.md) | User's full name ||
|| **first_name**
[`string`](../../data-types.md) | User's first name ||
|| **last_name**
[`string`](../../data-types.md) | User's last name ||
|| **work_position**
[`string`](../../data-types.md) | User's job title or `null` if it is not specified ||
|| **color**
[`string`](../../data-types.md) | User's color in hex format ||
|| **avatar**
[`string`](../../data-types.md) | Link to the avatar ||
|| **avatar_hr**
[`string`](../../data-types.md) | Link to the high-resolution avatar ||
|| **gender**
[`string`](../../data-types.md) | User's gender. Possible values:
- `F` — female
- `M` — male or not specified ||
|| **birthday**
[`string`](../../data-types.md) | Birthday in `DD-MM` format or an empty string ||
|| **extranet**
[`boolean`](../../data-types.md) | External user status ||
|| **network**
[`boolean`](../../data-types.md) | Bitrix24 Network user status ||
|| **bot**
[`boolean`](../../data-types.md) | Bot status ||
|| **connector**
[`boolean`](../../data-types.md) | Open Channels user status ||
|| **external_auth_id**
[`string`](../../data-types.md) | External authorization code ||
|| **internal_account**
[`boolean`](../../data-types.md) | Indicates a regular Bitrix24 account. `false` for service users: chatbots, Open Channels users, and guests ||
|| **intranet_user**
[`boolean`](../../data-types.md) | Indicates a user from the company structure. `true` if the user belongs to a department. A chatbot added to a department also gets `true` ||
|| **status**
[`string`](../../data-types.md) | Always `online`. The actual status of the current user is returned by the [im.user.status.get](../users/im-user-status-get.md) method ||
|| **idle**
[`boolean`](../../data-types.md) | Always `false` ||
|| **last_activity_date**
[`datetime`](../../data-types.md) | User's last activity date, or `false` if the user has never logged in to Bitrix24. For chatbots, `false` ||
|| **mobile_last_date**
[`datetime`](../../data-types.md) | User's last activity date in the mobile app or `false` ||
|| **desktop_last_date**
[`datetime`](../../data-types.md) | User's last activity date in the desktop app or `false` ||
|| **absent**
[`datetime`](../../data-types.md) | User's absence end date or `false` ||
|| **departments**
[`array`](../../data-types.md) | Array of department IDs ||
|| **phones**
[`object`](../../data-types.md) | User's phones [(detailed description)](#phones). The object includes only the phone numbers that are specified. If none are specified, `false` ||
|| **bot_data**
[`object`](../../data-types.md) | Chatbot data: code, type, and settings. For a user who is not a chatbot, `null` ||
|| **type**
[`string`](../../data-types.md) | User type. Possible values:
- `user` — employee or Open Channels user
- `bot` — chatbot
- `extranet` — extranet user
- `collaber` — collab user
- `guest` — guest ||
|| **website**
[`string`](../../data-types.md) | User's website ||
|| **email**
[`string`](../../data-types.md) | User's email ||
|#

#### Phones Object {#phones}

#| 
|| **Name**
`type` | **Description** ||
|| **personal_mobile**
[`string`](../../data-types.md) | Mobile phone ||
|| **personal_phone**
[`string`](../../data-types.md) | Personal phone ||
|| **inner_phone**
[`string`](../../data-types.md) | Internal phone ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ID_EMPTY",
    "error_description": "Department ID can't be empty"
}
```

{% include notitle [Error Handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ID_EMPTY` | Department ID can't be empty | The required parameter `ID` is missing, incorrectly provided, or empty ||
|| `403` | `ACCESS_ERROR` | Only intranet users have access to this method. | The method is not available for extranet users and bots ||
|#

{% include [System Errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./im-department-get.md)
- [{#T}](./im-department-managers-get.md)
- [{#T}](./im-department-colleagues-list.md)
- [{#T}](./index.md)