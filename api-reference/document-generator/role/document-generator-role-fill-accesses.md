# Bind Users to Roles documentgenerator.role.fillaccesses

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Who can execute the method: a Bitrix24 administrator or a user with the "Edit" permission for the Document Generator settings

The method `documentgenerator.role.fillaccesses` replaces the bindings of all roles to access codes with the passed list.

{% note warning "" %}

Before writing, the method deletes the bindings of all roles, not only the roles in `accesses`. Role methods do not return the current bindings, so pass in `accesses` the complete list of bindings for all roles that must remain assigned.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **accesses**
[`array`](../../data-types.md) | An array of role bindings to access codes [(detailed description)](#accesses).

If the parameter is not passed or an empty array is passed, the method deletes the bindings of all roles and returns `null` ||
|#

### Array Element accesses {#accesses}

#|
|| **Name**
`type` | **Description** ||
|| **roleId***
[`integer`](../../data-types.md) | Role identifier.

You can obtain the identifier after [creating a role](./document-generator-role-add.md) or by using the [get list of roles](./document-generator-role-list.md) method.

The method does not check whether a role with this identifier exists ||
|| **accessCode***
[`string`](../../data-types.md) | Access code for a user, group, or department.

Possible values:

- `U{id}` — user
- `G{id}` — user group
- `AU` — all authorized users
- `UA` — all users
- `D{id}` — department
- `DR{id}` — department with sub-departments
- `SG{id}` — workgroup or project
- `SG{id}_A` — owner of the workgroup or project
- `SG{id}_E` — moderators of the workgroup or project
- `SG{id}_K` — all members of the workgroup or project

The method does not check whether a user, department, or group with this code exists ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "accesses": [
        {
          "roleId": 9,
          "accessCode": "U1"
        },
        {
          "roleId": 9,
          "accessCode": "D1"
        },
        {
          "roleId": 9,
          "accessCode": "AU"
        },
        {
          "roleId": 1,
          "accessCode": "U1"
        }
      ]
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.role.fillaccesses
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "accesses": [
        {
          "roleId": 9,
          "accessCode": "U1"
        },
        {
          "roleId": 9,
          "accessCode": "D1"
        },
        {
          "roleId": 9,
          "accessCode": "AU"
        },
        {
          "roleId": 1,
          "accessCode": "U1"
        }
      ],
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/documentgenerator.role.fillaccesses
  ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<null>({
        method: 'documentgenerator.role.fillaccesses',
        params: {
          accesses: [
            {
              roleId: 9,
              accessCode: 'U1',
            },
            {
              roleId: 9,
              accessCode: 'D1',
            },
            {
              roleId: 9,
              accessCode: 'AU',
            },
            {
              roleId: 1,
              accessCode: 'U1',
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Role accesses applied successfully, result:', result)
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
      async function fillRoleAccesses() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'documentgenerator.role.fillaccesses',
            params: {
              accesses: [
                {
                  roleId: 9,
                  accessCode: 'U1',
                },
                {
                  roleId: 9,
                  accessCode: 'D1',
                },
                {
                  roleId: 9,
                  accessCode: 'AU',
                },
                {
                  roleId: 1,
                  accessCode: 'U1',
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Role accesses applied successfully, result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fillRoleAccesses)
    </script>
    ```

- Python

  ```python
  from b24pysdk.errors import BitrixAPIError, BitrixSDKException

  try:
      bitrix_response = client.documentgenerator.role.fillaccesses(
          accesses=[
              {
                  "roleId": 9,
                  "accessCode": "U1",
              },
              {
                  "roleId": 9,
                  "accessCode": "D1",
              },
              {
                  "roleId": 9,
                  "accessCode": "AU",
              },
              {
                  "roleId": 1,
                  "accessCode": "U1",
              },
          ],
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
          'documentgenerator.role.fillaccesses',
          [
              'accesses' => [
                  [
                      'roleId' => 9,
                      'accessCode' => 'U1',
                  ],
                  [
                      'roleId' => 9,
                      'accessCode' => 'D1',
                  ],
                  [
                      'roleId' => 9,
                      'accessCode' => 'AU',
                  ],
                  [
                      'roleId' => 1,
                      'accessCode' => 'U1',
                  ],
              ],
          ]
      );

      $result = $response->getResponseData()->getResult();
      var_dump($result);
  } catch (Throwable $e) {
      echo $e->getMessage();
  }
  ```

- BX24.js

  ```js
  BX24.callMethod(
      'documentgenerator.role.fillaccesses',
      {
          accesses: [
              {
                  roleId: 9,
                  accessCode: 'U1'
              },
              {
                  roleId: 9,
                  accessCode: 'D1'
              },
              {
                  roleId: 9,
                  accessCode: 'AU'
              },
              {
                  roleId: 1,
                  accessCode: 'U1'
              }
          ]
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
      'documentgenerator.role.fillaccesses',
      [
          'accesses' => [
              [
                  'roleId' => 9,
                  'accessCode' => 'U1',
              ],
              [
                  'roleId' => 9,
                  'accessCode' => 'D1',
              ],
              [
                  'roleId' => 9,
                  'accessCode' => 'AU',
              ],
              [
                  'roleId' => 1,
                  'accessCode' => 'U1',
              ],
          ],
      ]
  );

  print_r($result);
  ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "documentgenerator.role.fillaccesses", b24.Params{
    	"accesses": []b24.Params{
    		{
    			"roleId":     9,
    			"accessCode": "U1",
    		},
    		{
    			"roleId":     9,
    			"accessCode": "D1",
    		},
    		{
    			"roleId":     9,
    			"accessCode": "AU",
    		},
    		{
    			"roleId":     1,
    			"accessCode": "U1",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("documentgenerator.role.fillaccesses: %w", err)
    }

    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "accesses": [
            {"roleId": 9, "accessCode": "U1"},
            {"roleId": 9, "accessCode": "D1"},
            {"roleId": 9, "accessCode": "AU"},
            {"roleId": 1, "accessCode": "U1"}
        ]
    });
    let result: Value = client.call_json("documentgenerator.role.fillaccesses", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": null,
    "time": {
        "start": 1773914210,
        "finish": 1773914211.747039,
        "duration": 1.7470390796661377,
        "processing": 1,
        "date_start": "2026-03-19T12:56:50+02:00",
        "date_finish": "2026-03-19T12:56:51+02:00",
        "operating_reset_at": 1773914810,
        "operating": 1.222714900970459
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
`null` | The method deletes the previous bindings of all roles, writes the passed ones, and returns `null`.

Also returns `null` without errors:
- if the `accesses` parameter is not provided — all bindings are deleted in this case
- if a non-existent `roleId` is provided
- if a non-existent `accessCode` is provided ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "0",
    "error_description": "You do not have permissions to modify settings"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `BX_EMPTY_REQUIRED` | The field ROLE_ID is required | In one of the `accesses` elements, `roleId` is not provided. By this point, the previous bindings have already been deleted, and the remaining `accesses` elements are written ||
|| `400` | `BX_EMPTY_REQUIRED` | The field ACCESS_CODE is required | In one of the `accesses` elements, `accessCode` is not provided. By this point, the previous bindings have already been deleted, and the remaining `accesses` elements are written ||
|| `400` | `0` | You do not have permissions to modify settings | Insufficient rights to modify document generator settings ||
|| `403` | `DOCGEN_ACCESS_ERROR` | Your plan does not support this operation | The plan does not allow for permission differentiation for the document generator ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./document-generator-role-add.md)
- [{#T}](./document-generator-role-update.md)
- [{#T}](./document-generator-role-get.md)
- [{#T}](./document-generator-role-list.md)
- [{#T}](./document-generator-role-delete.md)