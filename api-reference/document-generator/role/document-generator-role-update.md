# Change Role documentgenerator.role.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Who can execute the method: a Bitrix24 administrator or a user with the "Edit" permission for the Document Generator settings

The method `documentgenerator.role.update` updates a role by its identifier.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Role identifier.

You can obtain the identifier after [creating a role](./document-generator-role-add.md) or by using the [get list of roles method](./document-generator-role-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Set of fields to update [(detailed description)](#fields).

Pass only the fields you need to change. Fields that are not passed retain their current values ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | New role name. An empty string is not allowed ||
|| **code**
[`string`](../../data-types.md) | New symbolic code for the role ||
|| **permissions**
[`object`](../../data-types.md) | New set of role permissions [(detailed description)](#permissions).

The set replaces the current permissions entirely: an action that is not passed within `permissions` gets the `""` access level. If `permissions` is not passed, the role permissions do not change ||
|#

{% note warning "" %}

Keys within `permissions` are case-sensitive: pass `SETTINGS`, `TEMPLATES`, `DOCUMENTS`, `MODIFY`, and `VIEW` in uppercase only. If keys are provided in lowercase, the role permissions will be reset to empty values.

The method does not validate access level values: a value outside the list is saved as is.

{% endnote %}

#### Object permissions {#permissions}

#|
|| **Name**
`type` | **Description** ||
|| **SETTINGS**
[`object`](../../data-types.md) | Permissions for settings [(detailed description)](#permissions-settings) ||
|| **TEMPLATES**
[`object`](../../data-types.md) | Permissions for templates [(detailed description)](#permissions-templates) ||
|| **DOCUMENTS**
[`object`](../../data-types.md) | Permissions for documents [(detailed description)](#permissions-documents) ||
|#

#### Object settings {#permissions-settings}

#|
|| **Name**
`type` | **Description** ||
|| **MODIFY**
[`string`](../../data-types.md) | Access level to settings. Possible values:
- `""` — no access
- `X` — full access ||
|#

#### Object templates {#permissions-templates}

#|
|| **Name**
`type` | **Description** ||
|| **MODIFY**
[`string`](../../data-types.md) | Access level to templates. Possible values:
- `""` — no access
- `A` — only own items
- `D` — own and department colleagues' items
- `X` — full access ||
|#

#### Object documents {#permissions-documents}

#|
|| **Name**
`type` | **Description** ||
|| **MODIFY**
[`string`](../../data-types.md) | Access level to modify documents. Possible values:
- `""` — no access
- `X` — full access ||
|| **VIEW**
[`string`](../../data-types.md) | Access level to view documents. Possible values:
- `""` — no access
- `X` — full access ||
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
      "id": 9,
      "fields": {
        "name": "Own Template Editors",
        "permissions": {
          "SETTINGS": {
            "MODIFY": ""
          },
          "TEMPLATES": {
            "MODIFY": "A"
          },
          "DOCUMENTS": {
            "MODIFY": "X",
            "VIEW": "X"
          }
        }
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.role.update
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "id": 9,
      "fields": {
        "name": "Own Template Editors",
        "permissions": {
          "SETTINGS": {
            "MODIFY": ""
          },
          "TEMPLATES": {
            "MODIFY": "A"
          },
          "DOCUMENTS": {
            "MODIFY": "X",
            "VIEW": "X"
          }
        }
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/documentgenerator.role.update
  ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type RoleUpdateResult = {
      role: {
        id: number
        name: string
        code: string
        permissions: {
          settings: { modify: string }
          templates: { modify: string }
          documents: { modify: string; view: string }
        }
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<RoleUpdateResult>({
        method: 'documentgenerator.role.update',
        params: {
          id: 9,
          fields: {
            name: 'Own Template Editors',
            permissions: {
              SETTINGS: {
                MODIFY: '',
              },
              TEMPLATES: {
                MODIFY: 'A',
              },
              DOCUMENTS: {
                MODIFY: 'X',
                VIEW: 'X',
              },
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.role.id, result.role.name, result.role.code)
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
      async function updateRole() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'documentgenerator.role.update',
            params: {
              id: 9,
              fields: {
                name: 'Own Template Editors',
                permissions: {
                  SETTINGS: {
                    MODIFY: '',
                  },
                  TEMPLATES: {
                    MODIFY: 'A',
                  },
                  DOCUMENTS: {
                    MODIFY: 'X',
                    VIEW: 'X',
                  },
                },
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
          console.info(result.role.id, result.role.name, result.role.code)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateRole)
    </script>
    ```

- Python

  ```python
  from b24pysdk.errors import BitrixAPIError, BitrixSDKException

  try:
      bitrix_response = client.documentgenerator.role.update(
          bitrix_id=9,
          fields={
              "name": "Own Template Editors",
              "permissions": {
                  "SETTINGS": {
                      "MODIFY": "",
                  },
                  "TEMPLATES": {
                      "MODIFY": "A",
                  },
                  "DOCUMENTS": {
                      "MODIFY": "X",
                      "VIEW": "X",
                  },
              },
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
      $response = $b24Service->core->call(
          'documentgenerator.role.update',
          [
              'id' => 9,
              'fields' => [
                  'name' => 'Own Template Editors',
                  'permissions' => [
                      'SETTINGS' => [
                          'MODIFY' => '',
                      ],
                      'TEMPLATES' => [
                          'MODIFY' => 'A',
                      ],
                      'DOCUMENTS' => [
                          'MODIFY' => 'X',
                          'VIEW' => 'X',
                      ],
                  ],
              ],
          ]
      );

      $result = $response->getResponseData()->getResult();
      print_r($result);
  } catch (Throwable $e) {
      echo $e->getMessage();
  }
  ```

- BX24.js

  ```js
  BX24.callMethod(
      'documentgenerator.role.update',
      {
          id: 9,
          fields: {
              name: 'Own Template Editors',
              permissions: {
                  SETTINGS: {
                      MODIFY: ''
                  },
                  TEMPLATES: {
                      MODIFY: 'A'
                  },
                  DOCUMENTS: {
                      MODIFY: 'X',
                      VIEW: 'X'
                  }
              }
          }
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
      'documentgenerator.role.update',
      [
          'id' => 9,
          'fields' => [
              'name' => 'Own Template Editors',
              'permissions' => [
                  'SETTINGS' => [
                      'MODIFY' => '',
                  ],
                  'TEMPLATES' => [
                      'MODIFY' => 'A',
                  ],
                  'DOCUMENTS' => [
                      'MODIFY' => 'X',
                      'VIEW' => 'X',
                  ],
              ],
          ],
      ]
  );

  print_r($result);
  ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "documentgenerator.role.update", b24.Params{
    	"id": 9,
    	"fields": b24.Params{
    		"name": "Own Template Editors",
    		"permissions": b24.Params{
    			"SETTINGS": b24.Params{
    				"MODIFY": "",
    			},
    			"TEMPLATES": b24.Params{
    				"MODIFY": "A",
    			},
    			"DOCUMENTS": b24.Params{
    				"MODIFY": "X",
    				"VIEW":   "X",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("documentgenerator.role.update: %w", err)
    }

    // The method wraps the response in an object with the "role" key.
    raw, ok := b24.Unwrap(res.Result, "role")
    if !ok {
    	return fmt.Errorf("no role key in the response")
    }

    var item struct {
    	ID   b24.ID `json:"id"`
    	Name string `json:"name"`
    	Code string `json:"code"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 9,
        "fields": {
            "name": "Own Template Editors",
            "permissions": {
                "SETTINGS": {"MODIFY": ""},
                "TEMPLATES": {"MODIFY": "A"},
                "DOCUMENTS": {"MODIFY": "X", "VIEW": "X"}
            }
        }
    });
    let result: Value = client.call_json("documentgenerator.role.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "role": {
            "id": 9,
            "name": "Own Template Editors",
            "code": "DOCGEN_TEMPLATE_EDITORS",
            "permissions": {
                "settings": {
                    "modify": ""
                },
                "templates": {
                    "modify": "A"
                },
                "documents": {
                    "modify": "X",
                    "view": "X"
                }
            }
        }
    },
    "time": {
        "start": 1774014410,
        "finish": 1774014410.602927,
        "duration": 0.6029269695281982,
        "processing": 0,
        "date_start": "2026-03-20T16:46:50+02:00",
        "date_finish": "2026-03-20T16:46:50+02:00",
        "operating_reset_at": 1774015010,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **role**
[`object`](../../data-types.md) | Data of the updated role [(detailed description)](#result-role) ||
|#

#### Object role {#result-role}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Role identifier ||
|| **name**
[`string`](../../data-types.md) | Role name ||
|| **code**
[`string`](../../data-types.md) | Symbolic code for the role ||
|| **permissions**
[`object`](../../data-types.md) | Role permissions [(detailed description)](#result-role-permissions) ||
|#

#### Object permissions {#result-role-permissions}

#|
|| **Name**
`type` | **Description** ||
|| **settings**
[`object`](../../data-types.md) | Permissions for settings [(detailed description)](#result-role-permissions-settings) ||
|| **templates**
[`object`](../../data-types.md) | Permissions for templates [(detailed description)](#result-role-permissions-templates) ||
|| **documents**
[`object`](../../data-types.md) | Permissions for documents [(detailed description)](#result-role-permissions-documents) ||
|#

#### Object settings {#result-role-permissions-settings}

#|
|| **Name**
`type` | **Description** ||
|| **modify**
[`string`](../../data-types.md) | Access level to settings. Possible values:
- `""` — no access
- `X` — full access ||
|#

#### Object templates {#result-role-permissions-templates}

#|
|| **Name**
`type` | **Description** ||
|| **modify**
[`string`](../../data-types.md) | Access level to templates. Possible values:
- `""` — no access
- `A` — only own items
- `D` — own and department colleagues' items
- `X` — full access ||
|#

#### Object documents {#result-role-permissions-documents}

#|
|| **Name**
`type` | **Description** ||
|| **modify**
[`string`](../../data-types.md) | Access level to modify documents. Possible values:
- `""` — no access
- `X` — full access ||
|| **view**
[`string`](../../data-types.md) | Access level to view documents. Possible values:
- `""` — no access
- `X` — full access ||
|#

## Error Handling

HTTP status: **400**, **403**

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
|| `400` | `100` | Could not find value for parameter {id} | Required parameter `id` not provided ||
|| `400` | `100` | Could not construct parameter {role} | The role with the passed `id` is not found, or `id` is not a number ||
|| `400` | `100` | Could not find value for parameter {fields} | Required parameter `fields` not provided or provided empty ||
|| `400` | `BX_EMPTY_REQUIRED` | The field NAME is required | An empty string is passed in the `name` field ||
|| `400` | `0` | You do not have permissions to modify settings | Insufficient permissions to modify document generator settings ||
|| `403` | `DOCGEN_ACCESS_ERROR` | Your plan does not support this operation | The plan does not support permission management for the document generator ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./document-generator-role-add.md)
- [{#T}](./document-generator-role-get.md)
- [{#T}](./document-generator-role-list.md)
- [{#T}](./document-generator-role-delete.md)
- [{#T}](./document-generator-role-fill-accesses.md)