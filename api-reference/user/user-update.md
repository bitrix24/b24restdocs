# Update user data user.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`user`](../scopes/permissions.md)
>
> Who can execute the method: a user with permission to invite employees or edit all users; a user with permission to edit their own profile, for that profile only

The `user.update` method updates user data.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ID***
[`integer`](../data-types.md) | Positive ID of the user whose data you want to update ||
|| **ACTIVE**
[`boolean`](../data-types.md) | User activity flag:
- `true` or `Y` — active
- `false` or `N` — dismissed

The read methods [user.get](./user-get.md) and [user.current](./user-current.md) return this field as `true` or `false` ||
|| **EMAIL**
[`string`](../data-types.md) | User E-mail ||
|| **NAME**
[`string`](../data-types.md) | First name ||
|| **LAST_NAME**
[`string`](../data-types.md) | Last name ||
|| **SECOND_NAME**
[`string`](../data-types.md) | Middle name ||
|| **PERSONAL_GENDER**
[`string`](../data-types.md) | Gender: `M` — male, `F` — female. Other values are converted to an empty string ||
|| **PERSONAL_PROFESSION**
[`string`](../data-types.md) | Profession ||
|| **PERSONAL_WWW**
[`string`](../data-types.md) | Homepage ||
|| **PERSONAL_BIRTHDAY**
[`date`](../data-types.md) | Date of birth in ISO 8601 format, such as `1990-05-14` ||
|| **PERSONAL_PHOTO**
[`array`](../data-types.md) | Photo, pass an array containing the file name and a [Base64](../files/how-to-upload-files.md) string ||
|| **PERSONAL_ICQ**
[`string`](../data-types.md) | ICQ ||
|| **PERSONAL_PHONE**
[`string`](../data-types.md) | Personal phone ||
|| **PERSONAL_FAX**
[`string`](../data-types.md) | Fax ||
|| **PERSONAL_MOBILE**
[`string`](../data-types.md) | Personal mobile ||
|| **PERSONAL_PAGER**
[`string`](../data-types.md) | Pager ||
|| **PERSONAL_STREET**
[`string`](../data-types.md) | Residential street ||
|| **PERSONAL_CITY**
[`string`](../data-types.md) | Residential city ||
|| **PERSONAL_STATE**
[`string`](../data-types.md) | Region / territory ||
|| **PERSONAL_ZIP**
[`string`](../data-types.md) | Postal code ||
|| **PERSONAL_COUNTRY**
[`string`](../data-types.md) | Country ||
|| **PERSONAL_MAILBOX**
[`string`](../data-types.md) | P.O. Box ||
|| **PERSONAL_NOTES**
[`string`](../data-types.md) | Additional notes ||
|| **WORK_PHONE**
[`string`](../data-types.md) | Company phone ||
|| **WORK_COMPANY**
[`string`](../data-types.md) | Company ||
|| **WORK_POSITION**
[`string`](../data-types.md) | Job title ||
|| **WORK_DEPARTMENT**
[`string`](../data-types.md) | Department ||
|| **WORK_WWW**
[`string`](../data-types.md) | Company website ||
|| **WORK_FAX**
[`string`](../data-types.md) | Work fax ||
|| **WORK_PAGER**
[`string`](../data-types.md) | Work pager ||
|| **WORK_STREET**
[`string`](../data-types.md) | Street and building number of the company address ||
|| **WORK_MAILBOX**
[`string`](../data-types.md) | Company P.O. box ||
|| **WORK_CITY**
[`string`](../data-types.md) | Work city ||
|| **WORK_STATE**
[`string`](../data-types.md) | State or region of the company address ||
|| **WORK_ZIP**
[`string`](../data-types.md) | Company postal code ||
|| **WORK_COUNTRY**
[`string`](../data-types.md) | Country of the company address ||
|| **WORK_PROFILE**
[`string`](../data-types.md) | Company's areas of business ||
|| **WORK_LOGO**
[`array`](../data-types.md) | Company logo. An array of file data ||
|| **WORK_NOTES**
[`string`](../data-types.md) | Additional company notes ||
|| **UF_SKYPE_LINK**
[`string`](../data-types.md) | Skype chat link ||
|| **UF_ZOOM**
[`string`](../data-types.md) | Zoom ||
|| **UF_DEPARTMENT**
[`integer[]`](../data-types.md) | IDs of the user's departments, such as `[1, 2]`. A single ID can be passed without an array. Retrieve IDs using [department.get](../departments/department-get.md) ||
|| **UF_INTERESTS**
[`string`](../data-types.md) | Interests ||
|| **UF_SKILLS**
[`string`](../data-types.md) | Skills ||
|| **UF_WEB_SITES**
[`string`](../data-types.md) | Other websites ||
|| **UF_XING**
[`string`](../data-types.md) | Xing ||
|| **UF_LINKEDIN**
[`string`](../data-types.md) | LinkedIn ||
|| **UF_FACEBOOK**
[`string`](../data-types.md) | Facebook ||
|| **UF_TWITTER**
[`string`](../data-types.md) | Twitter ||
|| **UF_SKYPE**
[`string`](../data-types.md) | Skype ||
|| **UF_DISTRICT**
[`string`](../data-types.md) | District ||
|| **UF_PHONE_INNER**
[`string`](../data-types.md) | Extension number ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```curl
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "ID": 1,
        "NAME": "Administrator",
        "LAST_NAME": "SomeLastName"
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/user.update
    ```

- cURL (OAuth)

    ```curl
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "ID": 1,
        "NAME": "Administrator",
        "LAST_NAME": "SomeLastName",
        "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/user.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UserUpdateResult = boolean

    try {
      const response = await $b24.actions.v2.call.make<UserUpdateResult>({
        method: 'user.update',
        params: {
          ID: 1,
          NAME: 'Administrator',
          LAST_NAME: 'SomeLastName',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('User updated successfully:', result)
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
      async function updateUser() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'user.update',
            params: {
              ID: 1,
              NAME: 'Administrator',
              LAST_NAME: 'SomeLastName',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('User updated successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateUser)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.user.update(
            fields={
                "ID": 1,
                "NAME": "Administrator",
                "LAST_NAME": "SomeLastName",
            },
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
                'user.update',
                [
                    'ID'       => 1,
                    'NAME'     => 'Administrator',
                    'LAST_NAME' => 'SomeLastName',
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

    ```js
    BX24.callMethod(
        "user.update",
        {
            "ID": 1,
            "NAME": "Administrator",
            "LAST_NAME": "SomeLastName"
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'user.update',
        [
            'ID' => 1,
            'NAME' => 'Administrator',
            'LAST_NAME' => 'SomeLastName'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "user.update", b24.Params{
    	"ID":        1,
    	"NAME":      "Administrator",
    	"LAST_NAME": "SomeLastName",
    })
    if err != nil {
    	return fmt.Errorf("user.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ID": 1, "NAME": "Administrator", "LAST_NAME": "SomeLastName"});
    let result: Value = client.call_json("user.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
    {
        "result": true,
        "time": {
            "start": 1721807581.02493,
            "finish": 1721807581.20039,
            "duration": 0.17546010017395,
            "processing": 0.133708000183105,
            "date_start": "2024-07-24T07:53:01+00:00",
            "date_finish": "2024-07-24T07:53:01+00:00",
            "operating": 0.133685827255249
        }
    }
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../data-types.md) | `true` if the method completed without an error. The updated profile is not included in the response ||
|| **time**
[`time`](../data-types.md) | Request execution time information ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_CORE",
    "error_description": "access_denied"
}
```

{% include notitle [Error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `insufficient_scope` | The request requires higher privileges than provided by the access token | The `user` scope is required; `user_brief` and `user_basic` do not suffice ||
|| `400` | `ERROR_CORE` | access_denied | `ID` is missing or is not a positive number ||
|| `400` | `ERROR_CORE` | access_denied | Insufficient permission to change the specified user's data ||
|| `400` | `ERROR_ARGUMENT` | invalid_type_field | An array or object is passed in a string field. The field name is returned in the `argument` response field.

The following are string fields: `NAME`, `LAST_NAME`, `SECOND_NAME`, `EMAIL`, `TITLE`, `XML_ID`, `TIME_ZONE`, and the `WORK_*` and `PERSONAL_*` fields, except `PERSONAL_PHOTO` and `WORK_LOGO`. Custom fields `UF_*` accept arrays ||
|| `400` | `ERROR_CORE` | Error text depends on the cause | Could not save the profile changes. The method returns a message describing the cause ||
|#

{% include [System errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./user-add.md)
- [{#T}](./user-get.md)
- [{#T}](./user-current.md)
- [{#T}](./user-search.md)
- [{#T}](./user-fields.md)
