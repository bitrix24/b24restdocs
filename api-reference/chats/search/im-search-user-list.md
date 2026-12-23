# Find Users im.search.user.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `im.search.user.list` allows you to search for users by first name, last name, job title, and department.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`Type` | **Description** ||
|| **FIND***
[`string`](../../data-types.md) | Search phrase. The minimum number of characters for the search is `2` ||
|| **BUSINESS**
[`string`](../../data-types.md) | Search only among business users. The filter applies only if the plan limits the number of business users; otherwise, the method searches among all users.

Allowed values:
- `Y` — yes
- `N` — no

Default value is `N` ||
|| **OFFSET**
[`integer`](../../data-types.md) | Offset for the user selection. Default is `0` ||
|| **LIMIT**
[`integer`](../../data-types.md) | Number of items in the selection. Default is `10`. Maximum value is `50` ||
|#

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"FIND":"John","BUSINESS":"N","OFFSET":0,"LIMIT":10}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.search.user.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"FIND":"John","BUSINESS":"N","OFFSET":0,"LIMIT":10,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.search.user.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each user in result. result is an object keyed by user ID,
    // or an empty array when nothing is found
    type UserResult = {
      id: number
      name: string
      first_name: string
      last_name: string
      work_position: string | null
      color: string
      avatar: string | null
      gender: 'M' | 'F'
      birthday: string | false
      extranet: boolean
      network: boolean
      bot: boolean
      connector: boolean
      external_auth_id: string
      status: string | null
      idle: ISODate | false
      last_activity_date: ISODate | false
      mobile_last_date: ISODate | false
      departments: number[]
      absent: ISODate | false
      phones?: {
        work_phone?: string
        personal_mobile?: string
        personal_phone?: string
        inner_phone?: string
      }
    }

    type SearchUserResult = Record<string, UserResult> | []

    try {
      const response = await $b24.actions.v2.call.make<SearchUserResult>({
        method: 'im.search.user.list',
        params: {
          FIND: 'John',
          BUSINESS: 'N',
          OFFSET: 0,
          LIMIT: 10,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        // result is an object keyed by user ID, not an array
        const users = Object.values(response.getData()!.result)
        console.info('Found users:', users.length, users[0]?.name)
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
      async function searchUserList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.search.user.list',
            params: {
              FIND: 'John',
              BUSINESS: 'N',
              OFFSET: 0,
              LIMIT: 10,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          // result is an object keyed by user ID, not an array
          const users = Object.values(response.getData().result)
          console.info('Found users:', users.length, users[0]?.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', searchUserList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.search.user.list(
            find="Klaus",
            business=False,
            offset=0,
            limit=10,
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
            'im.search.user.list',
            [
                'FIND' => 'John',
                'BUSINESS' => 'N',
                'OFFSET' => 0,
                'LIMIT' => 10,
            ]
        );

        $result = $response->getResponseData()->getResult();

        print_r($result);
    } catch (Throwable $exception) {
        echo $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.search.user.list',
        {
            FIND: 'John',
            BUSINESS: 'N',
            OFFSET: 0,
            LIMIT: 10,
        },
        function(result) {
            if (result.error()) {
                console.error(result.error().ex);
            } else {
                console.log(result.data(), result.total(), result.next());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'im.search.user.list',
        [
            'FIND' => 'John',
            'BUSINESS' => 'N',
            'OFFSET' => 0,
            'LIMIT' => 10,
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        var_dump($result['result']);
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "im.search.user.list", b24.Params{
    	"FIND":     "John",
    	"BUSINESS": "N",
    	"OFFSET":   0,
    	"LIMIT":    10,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("im.search.user.list: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"FIND": "John", "BUSINESS": "N", "OFFSET": 0, "LIMIT": 10});
    let page = client.call("im.search.user.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "103": {
            "id": 103,
            "name": "Emily Smith",
            "first_name": "Emily",
            "last_name": "Smith",
            "work_position": "IT Department Head",
            "color": "#4ba984",
            "avatar": "https://example.bitrix24.com/upload/main/avatar.png",
            "gender": "F",
            "birthday": "08-03",
            "extranet": false,
            "network": false,
            "bot": false,
            "connector": false,
            "external_auth_id": "socservices",
            "status": "online",
            "idle": false,
            "last_activity_date": "2026-03-04T15:40:56+01:00",
            "mobile_last_date": false,
            "departments": [1, 7],
            "absent": false,
            "phones": {
                "work_phone": "19123456789",
                "personal_mobile": "12123456789",
                "inner_phone": "78"
            }
        }
    },
    "total": 1,
    "time": {
        "start": 1772628089,
        "finish": 1772628089.061656,
        "duration": 0.06165599822998047,
        "processing": 0,
        "date_start": "2026-03-04T15:41:29+01:00",
        "date_finish": "2026-03-04T15:41:29+01:00",
        "operating_reset_at": 1772628689,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`Type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Found users. The key of each element equals the user identifier. If nothing is found, the method returns an empty array.

The structure of the user object is described in detail [below](#user-object) ||
|| **total**
[`integer`](../../data-types.md) | Total number of found users ||
|| **next**
[`integer`](../../data-types.md) | Offset for the next page. This field is returned if there is a next page ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### User Object {#user-object}

#|
|| **Name**
`Type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | User identifier ||
|| **name**
[`string`](../../data-types.md) | User's full name ||
|| **first_name**
[`string`](../../data-types.md) | User's first name ||
|| **last_name**
[`string`](../../data-types.md) | User's last name ||
|| **work_position**
[`string`](../../data-types.md) | User's job title, or `null` if the job title is not specified ||
|| **color**
[`string`](../../data-types.md) | User's color in HEX format ||
|| **avatar**
[`string`](../../data-types.md) 
[`null`](../../data-types.md) | Link to the user's avatar ||
|| **gender**
[`string`](../../data-types.md) | User's gender: `M` or `F` ||
|| **birthday**
[`string`](../../data-types.md) 
[`boolean`](../../data-types.md) | Birthday in `DD-MM` format or `false` ||
|| **extranet**
[`boolean`](../../data-types.md) | Indicator of extranet user ||
|| **network**
[`boolean`](../../data-types.md) | Indicator of Bitrix24 Network user ||
|| **bot**
[`boolean`](../../data-types.md) | Indicator of bot user ||
|| **connector**
[`boolean`](../../data-types.md) | Indicator of open channels connector user ||
|| **external_auth_id**
[`string`](../../data-types.md) | External authorization identifier. If it is not set, `default` ||
|| **status**
[`string`](../../data-types.md)
[`null`](../../data-types.md) | Saved status of the user, for example, `online` or `dnd`. If the user has never changed the status, `null` is returned. Other chat methods always return `online` in this field ||
|| **idle**
[`string`](../../data-types.md) 
[`boolean`](../../data-types.md) | Time of transition to "Away" status in ISO 8601 (RFC3339) format or `false` ||
|| **last_activity_date**
[`string`](../../data-types.md) 
[`boolean`](../../data-types.md) | Time of the last activity in the mobile app in ISO 8601 (RFC3339) format or `false`. In this method, the values of `last_activity_date` and `mobile_last_date` are swapped: the overall last activity time is returned in `mobile_last_date` ||
|| **mobile_last_date**
[`string`](../../data-types.md) 
[`boolean`](../../data-types.md) | Time of the user's last activity in Bitrix24 in ISO 8601 (RFC3339) format or `false`. The [im.user.get](../users/im-user-get.md) method returns the same value in `last_activity_date` ||
|| **departments**
[`array`](../../data-types.md) | Array of department identifiers ||
|| **absent**
[`string`](../../data-types.md) 
[`boolean`](../../data-types.md) | Date of absence end in ISO 8601 (RFC3339) format or `false` ||
|| **phones**
[`object`](../../data-types.md) | User's phone numbers [(detailed description)](#phones). The object includes only populated phone number fields. If none are populated, the `phones` field is absent from the response ||
|#

#### Phones Object {#phones}

#|
|| **Name**
`Type` | **Description** ||
|| **work_phone**
[`string`](../../data-types.md) | Work phone ||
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
    "error": "FIND_SHORT",
    "error_description": "Too short a search phrase."
}
```

{% include notitle [Error Handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `FIND_SHORT` | Too short a search phrase. | The `FIND` parameter is not provided or the phrase is shorter than two characters ||
|#

{% include [System Errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./im-search-chat-list.md)
- [{#T}](./im-search-department-list.md)
- [{#T}](./im-search-last-add.md)
- [{#T}](./im-search-last-get.md)
- [{#T}](./im-search-last-delete.md)
- [{#T}](./index.md)