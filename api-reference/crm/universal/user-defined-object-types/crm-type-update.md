# Update User Type crm.type.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a CRM administrator or a user with the "Manage Smart Process Automation" permission in the CRM access permissions. For SPAs in an automated solution — the administrator of that automated solution or a user with the same permission in it

The `crm.type.update` method updates an existing SPA by its identifier `id`.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Identifier of the SPA. Can be obtained using the methods: [`crm.type.list`](./crm-type-list.md), [`crm.type.add`](./crm-type-add.md) ||
|| **fields**
[`object`](../../../data-types.md)  | Field values (detailed description provided [below](#parameter-fields)) for updating the SPA ||
|#

### Parameter fields

#|
|| **Name**
`type` | **Description** ||
|| **title** 
[`string`](../../../data-types.md)  | Title of the SPA. An empty title is not allowed ||
|| **code**
[`string`](../../../data-types.md) | Symbolic code of the SPA. Maximum length is 255 characters ||
|| **relations**
[`object`](../../../data-types.md)  | An object containing links to other CRM objects. The structure is described by the object [`type.relations`](../../data-types.md#typerelations). For `isChildrenListEnabled`, pass the string `"true"` or `"false"`: only `"true"` enables the list, any other value disables it. The response contains `Y` or `N` ||
|| **isUseInUserfieldEnabled**
[`boolean`](../../../data-types.md) | Is the use of the SPA in the user field enabled ||
|| **linkedUserFields**       
[`object`](../../../data-types.md)  | A set of user fields in which the SPA should be displayed when `isUseInUserfieldEnabled` is enabled. The structure is described by the object [`type.linkedUserFields`](../../data-types.md#typelinkeduserfields). Pass the values as the strings `"true"` or `"false"`: only `"true"` enables the display, any other value disables it. The response contains `Y` or `N` ||
|| **isAutomationEnabled**    
[`boolean`](../../../data-types.md) | Are automation rules and triggers enabled ||
|| **isBeginCloseDatesEnabled**
[`boolean`](../../../data-types.md) | Are the **Start Date** and **End Date** fields enabled ||
|| **isBizProcEnabled**       
[`boolean`](../../../data-types.md) | Is the use of the business process designer enabled ||
|| **isCategoriesEnabled**    
[`boolean`](../../../data-types.md) | Are custom Sales Funnels and sales tunnels enabled. They can be disabled only if the SPA has fewer than two pipelines ||
|| **isClientEnabled**        
[`boolean`](../../../data-types.md) | Is the **Client** field enabled. When this option is enabled, the SPA has a preset link to **Contacts** and **Companies** ||
|| **isDocumentsEnabled**     
[`boolean`](../../../data-types.md) | Is document printing enabled ||
|| **isLinkWithProductsEnabled**
[`boolean`](../../../data-types.md) | Is the link to catalog products enabled ||
|| **isMycompanyEnabled**     
[`boolean`](../../../data-types.md) | Is the **Your Company Details** field enabled ||
|| **isObserversEnabled**     
[`boolean`](../../../data-types.md) | Is the **Observers** field enabled ||
|| **isRecyclebinEnabled**    
[`boolean`](../../../data-types.md) | Is the use of the recycle bin enabled. Before disabling it, remove all items of this SPA from the recycle bin ||
|| **isSetOpenPermissions**   
[`boolean`](../../../data-types.md) | Should new funnels be made available to everyone ||
|| **isSourceEnabled**        
[`boolean`](../../../data-types.md) | Are the **Source** and **Additional Information about Source** fields enabled ||
|| **isStagesEnabled**        
[`boolean`](../../../data-types.md) | Is the use of custom stages and Kanban enabled ||
|| **daysBeforeClose**
[`integer`](../../../data-types.md) | The number of days from creation allotted to an item until completion: from `0` to `365`. To remove the deadline, pass `null` ||
|| **isRecurringEnabled**
[`boolean`](../../../data-types.md) | Is the **Recurring** field enabled ||
|| **isMultifieldsEnabled**
[`boolean`](../../../data-types.md) | Are communication fields enabled: phone, email, and others ||
|| **isPaymentsEnabled**
[`boolean`](../../../data-types.md) | Is accepting payments enabled ||
|| **isCountersEnabled**
[`boolean`](../../../data-types.md) | Are the Activities view mode and counters enabled ||
|| **isPersonEnabled**
[`boolean`](../../../data-types.md) | Is person tracking enabled. It can be enabled only for SPAs with a predefined data schema; otherwise, the method returns the `BX_ERROR` error ||
|| **isExternal**
[`boolean`](../../../data-types.md) | Ignored on update. This parameter is deprecated. For working with automated solutions, use the methods [`crm.automatedsolution.*`](../../automated-solution/index.md) ||
|| **customSectionId**
[`integer`](../../../data-types.md) | Identifier of the automated solution. This parameter is deprecated. For working with automated solutions, use the methods [`crm.automatedsolution.*`](../../automated-solution/index.md) ||
|| **customSections**
[`array`](../../../data-types.md)   | Array of automated solutions. This parameter is deprecated. For working with automated solutions, use the methods [`crm.automatedsolution.*`](../../automated-solution/index.md) ||
|#

{% note info %}

SPA settings fields that are not passed retain their values.

For example, if you need to disable document printing functionality for the SPA with `id = 128`, you would pass the following parameters:

```json
{
    "id": 128,
    "fields": {
        "isDocumentsEnabled": "N"
    }
}
```

{% endnote %}

### Relations

- Pass the full list of links for each `parent` or `child` group you change: the passed list replaces the existing links of that group. If a group is not passed, its links remain unchanged.
- You cannot change the settings of predefined links (`isPredefined: "Y"`). These settings can be omitted in the request.
- If an error occurs while saving the links, the method returns an error. The SPA fields are saved before the links are processed.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

1. For the SPA with `id = 20`:
    * Disable the following settings:
        - Automation rules and triggers
        - **Start Date** and **End Date** fields
        - **Client** field
        - **Observers** field
    * Enable the following settings:
        - **Source** and **Additional Information about Source** fields
        - Use of custom stages and Kanban
    * Enable display of the SPA in the **Tasks** field

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"id":20,"fields":{"isAutomationEnabled":"N","isBeginCloseDatesEnabled":"N","isClientEnabled":"N","isObserversEnabled":"N","isSourceEnabled":"Y","isStagesEnabled":"Y","isUseInUserfieldEnabled":"Y","linkedUserFields":{"TASKS_TASK|UF_CRM_TASK":"true"}}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.type.update
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"id":20,"fields":{"isAutomationEnabled":"N","isBeginCloseDatesEnabled":"N","isClientEnabled":"N","isObserversEnabled":"N","isSourceEnabled":"Y","isStagesEnabled":"Y","isUseInUserfieldEnabled":"Y","linkedUserFields":{"TASKS_TASK|UF_CRM_TASK":"true"}},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.type.update
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        type SmartProcessType = {
          id: number
          title: string
          entityTypeId: number
        }

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type TypeUpdateResult = {
          type: SmartProcessType
        }

        try {
          const response = await $b24.actions.v2.call.make<TypeUpdateResult>({
            method: 'crm.type.update',
            params: {
              id: 20,
              fields: {
                isAutomationEnabled: 'N',
                isBeginCloseDatesEnabled: 'N',
                isClientEnabled: 'N',
                isObserversEnabled: 'N',
                isSourceEnabled: 'Y',
                isStagesEnabled: 'Y',
                isUseInUserfieldEnabled: 'Y',
                linkedUserFields: {
                  'TASKS_TASK|UF_CRM_TASK': 'true',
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
            console.info(`Updated smart process #${result.type.id} (${result.type.title})`)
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
          async function updateSmartProcessSettings() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              const response = await $b24.actions.v2.call.make({
                method: 'crm.type.update',
                params: {
                  id: 20,
                  fields: {
                    isAutomationEnabled: 'N',
                    isBeginCloseDatesEnabled: 'N',
                    isClientEnabled: 'N',
                    isObserversEnabled: 'N',
                    isSourceEnabled: 'Y',
                    isStagesEnabled: 'Y',
                    isUseInUserfieldEnabled: 'Y',
                    linkedUserFields: {
                      'TASKS_TASK|UF_CRM_TASK': 'true',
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
              console.info(`Updated smart process #${result.type.id} (${result.type.title})`)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', updateSmartProcessSettings)
        </script>
        ```

    - Python

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.type.update(
                bitrix_id=20,
                fields={
                    "isAutomationEnabled": "N",
                    "isBeginCloseDatesEnabled": "N",
                    "isClientEnabled": "N",
                    "isObserversEnabled": "N",
                    "isSourceEnabled": "Y",
                    "isStagesEnabled": "Y",
                    "isUseInUserfieldEnabled": "Y",
                    "linkedUserFields": {
                        "TASKS_TASK|UF_CRM_TASK": "true",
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
        require_once('crest.php');

        $result = CRest::call(
            'crm.type.update',
            [
                'id' => 20,
                'fields' => [
                    'isAutomationEnabled' => "N",
                    'isBeginCloseDatesEnabled' => "N",
                    'isClientEnabled' => "N",
                    'isObserversEnabled' => "N",
                    'isSourceEnabled' => "Y",
                    'isStagesEnabled' => "Y",
                    'isUseInUserfieldEnabled' => "Y",
                    'linkedUserFields' => [
                        "TASKS_TASK|UF_CRM_TASK" => "true",
                    ],
                ]
            ]
        );

        echo '<PRE>';
        print_r($result);
        echo '</PRE>';
        ```

    - Go

        ```go
        // client and ctx are already created — see the Go SDK section
        res, err := client.Core().Call(ctx, "crm.type.update", b24.Params{
        	"id": 20,
        	"fields": b24.Params{
        		"isAutomationEnabled":      "N",
        		"isBeginCloseDatesEnabled": "N",
        		"isClientEnabled":          "N",
        		"isObserversEnabled":       "N",
        		"isSourceEnabled":          "Y",
        		"isStagesEnabled":          "Y",
        		"isUseInUserfieldEnabled":  "Y",
        		"linkedUserFields": b24.Params{
        			"TASKS_TASK|UF_CRM_TASK": "true",
        		},
        	},
        })
        if err != nil {
        	return fmt.Errorf("crm.type.update: %w", err)
        }

        // The response arrives as json.RawMessage — unmarshal it
        // into a struct matching the response shape shown below on this page.
        fmt.Printf("%s\n", res.Result)
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({
            "id": 20,
            "fields": {
                "isAutomationEnabled": "N",
                "isBeginCloseDatesEnabled": "N",
                "isClientEnabled": "N",
                "isObserversEnabled": "N",
                "isSourceEnabled": "Y",
                "isStagesEnabled": "Y",
                "isUseInUserfieldEnabled": "Y",
                "linkedUserFields": {"TASKS_TASK|UF_CRM_TASK": "true"}
            }
        });
        let result: Value = client.call_json("crm.type.update", &params).await?;
        ```

    {% endlist %}

2. Suppose for the SPA with `id = 20` you need to:
    * Remove all objects linked to the SPA (`relations.parent`)
    * Enable "show in detail form" for `Leads` linked to the SPA

    Initial **relations** in the SPA:

    ```json
    {
        "relations": {
            "parent": [
                {
                    "entityTypeId": 31,
                    "isChildrenListEnabled": "N",
                    "isPredefined": "N"
                }
            ],
            "child": [
                {
                    "entityTypeId": 1,
                    "isChildrenListEnabled": "N",
                    "isPredefined": "N"
                },
                {
                    "entityTypeId": 2,
                    "isChildrenListEnabled": "N",
                    "isPredefined": "N"
                }
            ]
        }
    }
    ```

    **Final request:**

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"id":20,"fields":{"relations":{"parent":[],"child":[{"entityTypeId":1,"isChildrenListEnabled":"true"},{"entityTypeId":2,"isChildrenListEnabled":"false"}]}}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.type.update
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"id":20,"fields":{"relations":{"parent":[],"child":[{"entityTypeId":1,"isChildrenListEnabled":"true"},{"entityTypeId":2,"isChildrenListEnabled":"false"}]}},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.type.update
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        type SmartProcessType = {
          id: number
          title: string
          entityTypeId: number
        }

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type TypeUpdateResult = {
          type: SmartProcessType
        }

        try {
          const response = await $b24.actions.v2.call.make<TypeUpdateResult>({
            method: 'crm.type.update',
            params: {
              id: 20,
              fields: {
                relations: {
                  parent: [],
                  child: [
                    {
                      entityTypeId: 1,
                      isChildrenListEnabled: 'true',
                    },
                    {
                      entityTypeId: 2,
                      isChildrenListEnabled: 'false',
                    },
                  ],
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
            console.info(`Updated smart process #${result.type.id} (${result.type.title})`)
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
          async function updateSmartProcessRelations() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              const response = await $b24.actions.v2.call.make({
                method: 'crm.type.update',
                params: {
                  id: 20,
                  fields: {
                    relations: {
                      parent: [],
                      child: [
                        {
                          entityTypeId: 1,
                          isChildrenListEnabled: 'true',
                        },
                        {
                          entityTypeId: 2,
                          isChildrenListEnabled: 'false',
                        },
                      ],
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
              console.info(`Updated smart process #${result.type.id} (${result.type.title})`)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', updateSmartProcessRelations)
        </script>
        ```

    - Python

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.type.update(
                bitrix_id=20,
                fields={
                    "relations": {
                        "parent": [],
                        "child": [
                            {
                                "entityTypeId": 1,
                                "isChildrenListEnabled": "true",
                            },
                            {
                                "entityTypeId": 2,
                                "isChildrenListEnabled": "false",
                            },
                        ],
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
        require_once('crest.php');

        $result = CRest::call(
            'crm.type.update',
            [
                'id' => 20,
                'fields' => [
                    'relations' => [
                        'parent' => [],
                        'child' => [
                            [
                                "entityTypeId" => 1,
                                "isChildrenListEnabled" => "true",
                            ],
                            [
                                "entityTypeId" => 2,
                                "isChildrenListEnabled" => "false",
                            ]
                        ],
                    ],
                ]
            ]
        );

        echo '<PRE>';
        print_r($result);
        echo '</PRE>';
        ```

    - Go

        ```go
        // client and ctx are already created — see the Go SDK section
        res, err := client.Core().Call(ctx, "crm.type.update", b24.Params{
        	"id": 20,
        	"fields": b24.Params{
        		"relations": b24.Params{
        			"parent": []any{},
        			"child": []b24.Params{
        				{
        					"entityTypeId":          1,
        					"isChildrenListEnabled": "true",
        				},
        				{
        					"entityTypeId":          2,
        					"isChildrenListEnabled": "false",
        				},
        			},
        		},
        	},
        })
        if err != nil {
        	return fmt.Errorf("crm.type.update: %w", err)
        }

        // The method wraps the response in an object with the "type" key.
        raw, ok := b24.Unwrap(res.Result, "type")
        if !ok {
        	return fmt.Errorf("no type key in the response")
        }

        var item struct {
        	ID                  b24.ID `json:"id"`
        	Title               string `json:"title"`
        	Code                string `json:"code"`
        	CreatedBy           int    `json:"createdBy"`
        	EntityTypeID        b24.ID `json:"entityTypeId"`
        	IsCategoriesEnabled string `json:"isCategoriesEnabled"`
        }
        if err := json.Unmarshal(raw, &item); err != nil {
        	return fmt.Errorf("parse response: %w", err)
        }
        fmt.Println(item.ID, item.Title)
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({
            "id": 20,
            "fields": {
                "relations": {
                    "parent": [],
                    "child": [
                        {
                            "entityTypeId": 1,
                            "isChildrenListEnabled": "true"
                        },
                        {
                            "entityTypeId": 2,
                            "isChildrenListEnabled": "false"
                        }
                    ]
                }
            }
        });
        let result: Value = client.call_json("crm.type.update", &params).await?;
        ```

    {% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "type": {
            "id": 20,
            "title": "SPA #3",
            "code": "",
            "createdBy": 1,
            "entityTypeId": 1222,
            "customSectionId": null,
            "isCategoriesEnabled": "Y",
            "isStagesEnabled": "Y",
            "isBeginCloseDatesEnabled": "N",
            "isClientEnabled": "N",
            "isUseInUserfieldEnabled": "Y",
            "isLinkWithProductsEnabled": "N",
            "isMycompanyEnabled": "Y",
            "isDocumentsEnabled": "N",
            "isSourceEnabled": "Y",
            "isObserversEnabled": "N",
            "isRecyclebinEnabled": "N",
            "isAutomationEnabled": "N",
            "isBizProcEnabled": "N",
            "isSetOpenPermissions": "Y",
            "isPaymentsEnabled": "N",
            "isCountersEnabled": "N",
            "createdTime": "2024-07-08T17:24:47+02:00",
            "updatedTime": "2024-07-09T20:55:37+02:00",
            "updatedBy": 1,
            "relations": {
                "parent": [],
                "child": [
                    {
                        "entityTypeId": 1,
                        "isChildrenListEnabled": "Y",
                        "isPredefined": "N"
                    },
                    {
                        "entityTypeId": 2,
                        "isChildrenListEnabled": "N",
                        "isPredefined": "N"
                    }
                ]
            },
            "linkedUserFields": {
                "CALENDAR_EVENT|UF_CRM_CAL_EVENT": "N",
                "TASKS_TASK|UF_CRM_TASK": "Y",
                "TASKS_TASK_TEMPLATE|UF_CRM_TASK": "N"
            },
            "customSections": []
        }
    },
    "time": {
        "start": 1720551426.116454,
        "finish": 1720551426.816224,
        "duration": 0.6997702121734619,
        "processing": 0.20451998710632324,
        "date_start": "2024-07-09T20:57:06+02:00",
        "date_finish": "2024-07-09T20:57:06+02:00",
        "operating": 0.2044668197631836
    }
}
```

After `linkedUserFields` is changed, the response may contain the previous values of this field. To retrieve the saved values, call [`crm.type.get`](./crm-type-get.md).

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root element of the response. Contains the `type` object ||
|| **time**
[`time`](../../../data-types.md) | Information about the request execution time ||
|#

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **type**
[`type`](../../data-types.md#type) | Information about the updated SPA ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "Smart Process Automation was not found"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have the permissions listed in the "Who can execute the method" block ||
|| `403` | `allowed_only_intranet_user` | This action is available only to Intranet users | The user is not an intranet user and does not have Bitrix24 administrator permissions ||
|| `400` | `UPDATE_DYNAMIC_TYPE_RESTRICTED` | You cannot edit Smart Process Automation settings due to your current plan's restrictions | SPAs are not available on your plan ||
|| `400` | `0` | Smart Process Automation was not found | An SPA with the specified `id` does not exist ||
|| `400` | `0` | SPA from an automated solution installed from Automated solution gallery cannot be used with another automated solution | The SPA is linked to an automated solution from the Automated solution gallery, and the passed `customSectionId` differs from the current one. If `customSectionId` is omitted, the other fields of this SPA can be updated ||
|| `400` | `BX_EMPTY_REQUIRED` | The field Name is required | An empty SPA title is passed ||
|| `400` | `BX_INVALID_VALUE` | Planned SPA item cycle length must be in range 0 to 365 days inclusive | The `daysBeforeClose` value is outside the range from `0` to `365` ||
|| `400` | `ADDRESS_BUSY` | Another address change is still being saved. Please try again | The section address is locked by a concurrent operation while the SPA is being moved to a section or a section is being added ||
|| `400` | `BX_ERROR` | Cannot enable communication fields because the SPA data structure was not updated | Enabling `isMultifieldsEnabled` was rejected because the SPA data schema is not ready. Contact technical support ||
|| `400` | `BX_ERROR` | — | `isPersonEnabled = 'Y'` is passed for an SPA without a predefined data schema ||
|| `400` | `BX_ERROR` | You cannot disable pipelines if there more than one of them | An attempt to disable pipelines when the SPA has more than one ||
|| `400` | `BX_ERROR` | Remove all items of this type from the Recycle Bin before disabling it | An attempt to disable the Recycle Bin when it contains SPA items ||
|#

{% include [system errors](./../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](../../rest-v3/smart-process-types/crm-smart-process-update-rest-v3.md)
- [{#T}](./crm-type-add.md)
- [{#T}](./crm-type-get.md)
- [{#T}](./crm-type-get-by-entity-type-id.md)
- [{#T}](./crm-type-list.md)
- [{#T}](./crm-type-delete.md)
- [{#T}](./crm-type-fields.md)
- [{#T}](./index.md)
