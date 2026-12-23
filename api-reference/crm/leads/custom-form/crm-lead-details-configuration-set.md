# Set Parameters for crm.lead.details.configuration.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method:
>  - any user can set their own personal settings
>  - a user with the "Manage CRM item form layout" or "Edit CRM preferences" permission in CRM can set the shared settings
>  - a CRM administrator with the "Edit CRM preferences" permission can set other users' personal settings
>
> Both permissions are granted for the entire CRM and cannot be granted for leads separately.

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.lead.detailpagelayout.update](../../rest-v3/detail-page-layout/crm-entity-detail-page-layout-update-rest-v3.md).

{% endnote %}

The method `crm.lead.details.configuration.set` sets the settings for lead cards. The passed `data` value replaces the entire configuration of the selected view: sections missing from `data` disappear from the card.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **data***
[`section[]`](#section) | A non-empty array of sections in the card. Each section contains a set of fields that will be displayed in the lead card. ||
|| **userId**
[`user`](../../../data-types.md) | The identifier of the user for whom to save the personal configuration.

If the parameter is not provided, or its value converted to an integer is less than or equal to zero, the current user's identifier is used.

This is only required when setting personal settings. ||
|| **scope**
[`string`](../../../data-types.md) | The scope of the settings. Possible values:
- `'P'` — personal settings
- `'C'` — shared settings

The default is `P`. Any value other than `C` selects personal settings `P` ||
|| **extras**
[`object`](../../../data-types.md) | Additional parameters for selecting the lead type. The structure is described [below](#extras) ||
|#

### Parameter section {#section}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../data-types.md) | Unique name of the section. ||
|| **title***
[`string`](../../../data-types.md) | Title of the section. ||
|| **type**
[`string`](../../../data-types.md) | Type of the section. The allowed value is `section`. If the parameter is not passed or an empty string is passed, `section` is used ||
|| **elements**
[`section_element[]`](#section_element) | A list of fields displayed in the section. ||
|#

### Parameter section_element {#section_element}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../data-types.md) | Identifier of the lead field. A list of available fields can be obtained using the [crm.lead.fields](../crm-lead-fields.md) method. ||
|| **optionFlags**
[`integer`](../../../data-types.md) | Whether to always show the field:
- `1` — yes
- `0` — no

The default value is `0`. ||
|| **options**
[`object`](../../../data-types.md) | Additional options for the field. The set of options depends on the field type. ||
|#

### Parameter extras {#extras}

#|
|| **Name**
`type` | **Description** ||
|| **leadCustomerType**
[`integer`](../../../data-types.md) | Type of lead. Possible values:
- `1` — simple lead
- `2` — repeat lead

If `extras` or the `leadCustomerType` key is not passed, the method sets the simple lead card settings ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"scope":"P","userId":1,"extras":{"leadCustomerType":2},"data":[{"name":"main","title":"About the Lead","type":"section","elements":[{"name":"TITLE"},{"name":"STATUS_ID"},{"name":"SOURCE_ID"},{"name":"NAME"},{"name":"PHONE","optionFlags":1}]},{"name":"additional","title":"Additional Information","type":"section","elements":[{"name":"ASSIGNED_BY_ID"},{"name":"COMMENTS"}]}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.lead.details.configuration.set
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"scope":"P","userId":1,"extras":{"leadCustomerType":2},"data":[{"name":"main","title":"About the Lead","type":"section","elements":[{"name":"TITLE"},{"name":"STATUS_ID"},{"name":"SOURCE_ID"},{"name":"NAME"},{"name":"PHONE","optionFlags":1}]},{"name":"additional","title":"Additional Information","type":"section","elements":[{"name":"ASSIGNED_BY_ID"},{"name":"COMMENTS"}]}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.lead.details.configuration.set
  ```

- JS (TS)

  ```ts
  // This snippet is an ES module: top-level await requires type="module" or a bundler.
  // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
  import { Text } from '@bitrix24/b24jssdk'
  import type { B24Frame } from '@bitrix24/b24jssdk'

  declare const $b24: B24Frame

  try {
    const response = await $b24.actions.v2.call.make<boolean>({
      method: 'crm.lead.details.configuration.set',
      params: {
        scope: 'P',
        userId: 1,
        extras: {
          leadCustomerType: 2,
        },
        data: [
          {
            name: 'main',
            title: 'About the Lead',
            type: 'section',
            elements: [
              { name: 'TITLE' },
              { name: 'STATUS_ID' },
              { name: 'SOURCE_ID' },
              { name: 'NAME' },
              { name: 'PHONE', optionFlags: 1 },
            ],
          },
          {
            name: 'additional',
            title: 'Additional Information',
            type: 'section',
            elements: [
              { name: 'ASSIGNED_BY_ID' },
              { name: 'COMMENTS' },
            ],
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
      console.info('Configuration saved:', result)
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
    async function setLeadCardConfiguration() {
      try {
        // Initialize the SDK inside a Bitrix24 frame
        const $b24 = await B24Js.initializeB24Frame()

        const response = await $b24.actions.v2.call.make({
          method: 'crm.lead.details.configuration.set',
          params: {
            scope: 'P',
            userId: 1,
            extras: {
              leadCustomerType: 2,
            },
            data: [
              {
                name: 'main',
                title: 'About the Lead',
                type: 'section',
                elements: [
                  { name: 'TITLE' },
                  { name: 'STATUS_ID' },
                  { name: 'SOURCE_ID' },
                  { name: 'NAME' },
                  { name: 'PHONE', optionFlags: 1 },
                ],
              },
              {
                name: 'additional',
                title: 'Additional Information',
                type: 'section',
                elements: [
                  { name: 'ASSIGNED_BY_ID' },
                  { name: 'COMMENTS' },
                ],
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
        console.info('Configuration saved:', result)
      } catch (error) {
        // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
        console.error(error)
      }
    }

    document.addEventListener('DOMContentLoaded', setLeadCardConfiguration)
  </script>
  ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.lead.details.configuration.set(
            scope="P",
            user_id=1,
            extras={"leadCustomerType": 2},
            data=[
                {
                    "name": "main",
                    "title": "About the Lead",
                    "type": "section",
                    "elements": [
                        {"name": "TITLE"},
                        {"name": "STATUS_ID"},
                        {"name": "SOURCE_ID"},
                        {"name": "NAME"},
                        {"name": "PHONE", "optionFlags": 1},
                    ],
                },
                {
                    "name": "additional",
                    "title": "Additional Information",
                    "type": "section",
                    "elements": [
                        {"name": "ASSIGNED_BY_ID"},
                        {"name": "COMMENTS"},
                    ],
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
      $response = $b24Service
          ->core
          ->call(
              'crm.lead.details.configuration.set',
              [
                  'scope' => 'P',
                  'userId' => 1,
                  'extras' => [
                      'leadCustomerType' => 2,
                  ],
                  'data' => [
                      [
                          'name' => 'main',
                          'title' => 'About the Lead',
                          'type' => 'section',
                          'elements' => [
                              ['name' => 'TITLE'],
                              ['name' => 'STATUS_ID'],
                              ['name' => 'SOURCE_ID'],
                              ['name' => 'NAME'],
                              ['name' => 'PHONE', 'optionFlags' => 1],
                          ],
                      ],
                      [
                          'name' => 'additional',
                          'title' => 'Additional Information',
                          'type' => 'section',
                          'elements' => [
                              ['name' => 'ASSIGNED_BY_ID'],
                              ['name' => 'COMMENTS'],
                          ],
                      ],
                  ],
              ]
          );

      $result = $response
          ->getResponseData()
          ->getResult();

      echo 'Result: ' . print_r($result, true);
  } catch (Throwable $e) {
      error_log($e->getMessage());
      echo 'Error: ' . $e->getMessage();
  }
  ```

- BX24.js

  ```javascript
  BX24.callMethod(
      'crm.lead.details.configuration.set',
      {
          scope: 'P',
          userId: 1,
          extras: {
              leadCustomerType: 2
          },
          data: [
              {
                  name: 'main',
                  title: 'About the Lead',
                  type: 'section',
                  elements: [
                      { name: 'TITLE' },
                      { name: 'STATUS_ID' },
                      { name: 'SOURCE_ID' },
                      { name: 'NAME' },
                      { name: 'PHONE', optionFlags: 1 }
                  ]
              },
              {
                  name: 'additional',
                  title: 'Additional Information',
                  type: 'section',
                  elements: [
                      { name: 'ASSIGNED_BY_ID' },
                      { name: 'COMMENTS' }
                  ]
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
      'crm.lead.details.configuration.set',
      [
          'scope' => 'P',
          'userId' => 1,
          'extras' => [
              'leadCustomerType' => 2,
          ],
          'data' => [
              [
                  'name' => 'main',
                  'title' => 'About the Lead',
                  'type' => 'section',
                  'elements' => [
                      ['name' => 'TITLE'],
                      ['name' => 'STATUS_ID'],
                      ['name' => 'SOURCE_ID'],
                      ['name' => 'NAME'],
                      ['name' => 'PHONE', 'optionFlags' => 1],
                  ],
              ],
              [
                  'name' => 'additional',
                  'title' => 'Additional Information',
                  'type' => 'section',
                  'elements' => [
                      ['name' => 'ASSIGNED_BY_ID'],
                      ['name' => 'COMMENTS'],
                  ],
              ],
          ],
      ]
  );

  echo '<PRE>';
  print_r($result);
  echo '</PRE>';
  ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.lead.details.configuration.set", b24.Params{
    	"scope":  "P",
    	"userId": 1,
    	"extras": b24.Params{
    		"leadCustomerType": 2,
    	},
    	"data": []b24.Params{
    		{
    			"name":  "main",
    			"title": "About the Lead",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name": "TITLE",
    				},
    				{
    					"name": "STATUS_ID",
    				},
    				{
    					"name": "SOURCE_ID",
    				},
    				{
    					"name": "NAME",
    				},
    				{
    					"name":        "PHONE",
    					"optionFlags": 1,
    				},
    			},
    		},
    		{
    			"name":  "additional",
    			"title": "Additional Information",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name": "ASSIGNED_BY_ID",
    				},
    				{
    					"name": "COMMENTS",
    				},
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.lead.details.configuration.set: %w", err)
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
    let params = json!({
        "scope": "P",
        "userId": 1,
        "extras": {"leadCustomerType": 2},
        "data": [
            {
                "name": "main",
                "title": "About the Lead",
                "type": "section",
                "elements": [
                    {"name": "TITLE"},
                    {"name": "STATUS_ID"},
                    {"name": "SOURCE_ID"},
                    {"name": "NAME"},
                    {"name": "PHONE", "optionFlags": 1}
                ]
            },
            {
                "name": "additional",
                "title": "Additional Information",
                "type": "section",
                "elements": [{"name": "ASSIGNED_BY_ID"}, {"name": "COMMENTS"}]
            }
        ]
    });
    let result: Value = client.call_json("crm.lead.details.configuration.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1720728468.828951,
        "finish": 1720728469.214046,
        "duration": 0.38509488105773926,
        "processing": 0.018099069595336914,
        "date_start": "2024-07-11T22:54:28+02:00",
        "date_finish": "2024-07-11T22:54:29+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | The root element of the response. Returns `true` if the settings were successfully saved. ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request. ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "Element at index 0 in section at index 1 does not have name."
}
```

{% include notitle [Error Handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | Access denied | Insufficient permissions. ||
|| `400` | Empty value | Parameter 'data' must be array | The `data` parameter is not an array. ||
|| `400` | Empty value | The data must be indexed array | The `data` parameter is not an indexed array. ||
|| `400` | Empty value | There are no data to write | An empty array was passed in `data`. ||
|| `400` | Empty value | Section at index `i` have type '`data[i].type`'. The expected type is 'section' | A value other than `'section'` was passed in `data[i].type`. ||
|| `400` | Empty value | Section at index `i` does not have name | An empty value was passed in `data[i].name`. ||
|| `400` | Empty value | Section at index `i` does not have title | `data[i].title` is not a string. ||
|| `400` | Empty value | Element at index `j` in section at index `i` does not have name | An empty value was passed in `data[i].elements[j].name`. ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-lead-details-configuration-get.md)
- [{#T}](./crm-lead-details-configuration-reset.md)
- [{#T}](./crm-lead-details-configuration-force-common-scope-for-all.md)