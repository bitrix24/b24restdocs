# Get Basic Information About the Current User Profile

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`basic`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The `profile` method retrieves basic information about the current user. For a webhook call, this is the user who created the webhook. With an OAuth token, this is the user for whom the token was issued. When called from an application frame, this is the user who opened the application. Unlike [user.current](../../user/user-current.md), `profile` does not require a separate scope.

When an application is opened, Bitrix24 passes `AUTH_ID` and `DOMAIN` to it in a POST request. To call the method directly, pass `AUTH_ID` in the `auth` parameter. When using BX24.js or B24Frame, the token is supplied automatically.

Select the method based on your task:

- the current user's extended profile — [user.current](../../user/user-current.md)
- another user's profile by ID — [user.get](../../user/user-get.md)
- search for other users by profile fields — [user.search](../../user/user-search.md)

For the `user.*` methods, the fields returned and available for filtering depend on the [user scope version](../../user/user-scope.md). E-mail and personal and work phone numbers are returned only with the `user_basic` or `user` scope. With `user_brief`, these fields are omitted, and filtering by e-mail is ignored.

## Method Parameters

No parameters.

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```curl
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/profile
    ```

- cURL (OAuth)

    ```curl
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/profile
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ProfileResult = {
      ID: string,
      ADMIN: boolean,
      NAME: string,
      LAST_NAME: string,
      PERSONAL_GENDER: string,
      TIME_ZONE: string | null,
      PERSONAL_PHOTO?: string,
    }

    try {
      const response = await $b24.actions.v2.call.make<ProfileResult | []>({
        method: 'profile',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        // An inactive user gets an empty array instead of an object
        if (Array.isArray(result)) {
          console.info('User is inactive')
        } else {
          console.info(result.ID, result.NAME, result.LAST_NAME, result.ADMIN)
        }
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
      async function fetchProfile() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'profile',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          // An inactive user gets an empty array instead of an object
          if (Array.isArray(result)) {
            console.info('User is inactive')
            return
          }

          console.info(result.ID, result.NAME, result.LAST_NAME, result.ADMIN)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchProfile)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.profile().response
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
                'profile',
                []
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

    ```js
    BX24.callMethod(
        "profile",
        {},
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'profile',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Rust

    ```rust
    // REST v1
    let result = client.user().profile().await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "ID": "1",
        "ADMIN": true,
        "NAME": "Klaus",
        "LAST_NAME": "Weber",
        "PERSONAL_GENDER": "M",
        "TIME_ZONE": "Europe/Berlin",
        "PERSONAL_PHOTO": "https://example.bitrix24.com/upload/main/c7b/c7bd44b1babaa5448125dd97d038ce1b/photo.jpg"
    },
    "time": {
        "start": 1722848182.67776,
        "finish": 1722848182.71787,
        "duration": 0.0401120185852051,
        "processing": 0.00115704536437988,
        "date_start": "2024-08-05T08:56:22+00:00",
        "date_finish": "2024-08-05T08:56:22+00:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | An object with the basic data of the current user.

The structure is described [below](#profile).

If the user is inactive, an empty array `[]` is returned instead of an object. Check the type of `result` before accessing its fields to avoid treating the array as an object ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

### Object result {#profile}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Identifier of the current user ||
|| **ADMIN**
[`boolean`](../../data-types.md) | Bitrix24 administrator flag: `true` — administrator, `false` — not an administrator. Matches the result of the [user.admin](./user-admin.md) method ||
|| **NAME**
[`string`](../../data-types.md) | First name of the user ||
|| **LAST_NAME**
[`string`](../../data-types.md) | Last name of the user ||
|| **PERSONAL_GENDER**
[`string`](../../data-types.md) | Gender: `M` — male, `F` — female. If the gender is not specified, an empty string is returned ||
|| **TIME_ZONE**
[`string`](../../data-types.md) | Time zone of the user, for example `Europe/Berlin`. If the time zone is not set, an empty string or `null` is returned ||
|| **PERSONAL_PHOTO**
[`string`](../../data-types.md) | Absolute link to the original file of the user's photo. The field is returned only if a photo has been uploaded ||
|#

## Error Handling

HTTP Status: **403**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Access denied! User authorization required"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `ACCESS_DENIED` | Access denied! User authorization required | The request was made without an authorized user ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./user-admin.md)
- [{#T}](./user-access.md)
- [{#T}](../../user/user-current.md)
- [{#T}](../../user/user-get.md)
- [{#T}](../../user/user-search.md)