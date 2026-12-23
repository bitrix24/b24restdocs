# Set Contact Card Parameters crm.contact.details.configuration.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method:
>  - any user can set their own personal settings
>  - a user with the "Manage CRM item form layout" or "Edit CRM preferences" access permission in CRM can set the shared settings
>  - a user with the "Edit CRM preferences" access permission in CRM can set another user's personal settings

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.contact.detailpagelayout.update](../../rest-v3/detail-page-layout/crm-entity-detail-page-layout-update-rest-v3.md).

{% endnote %}

The `crm.contact.details.configuration.set` method sets the contact card settings: it writes personal settings for the specified user or shared settings for all users.

{% note warning "" %}

The provided configuration completely replaces the settings of the selected card view. Sections and fields that are not included in `data` are removed from this configuration. Before making changes, retrieve the current configuration using [crm.contact.details.configuration.get](./crm-contact-details-configuration-get.md).

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../../data-types.md) | The scope of the settings. 

Possible values:
- **P** — personal settings
- **C** — shared settings

Default — `P`. Any value other than `C` selects the personal settings `P`
||
|| **userId**
[`user`](../../../data-types.md) | User identifier. Required only when setting personal settings.

If the parameter is not specified or its value is less than or equal to zero after conversion to an integer, the current user's identifier is used
||
|| **data***
[`section[]`](#section) | The list of `section` describes the configuration of field sections in the contact card ||
|#

### section

Describes an individual section with fields within the contact card.

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../data-types.md) | Unique name of the section ||
|| **title***
[`string`](../../../data-types.md) | Title of the section.

Displayed in the contact card ||
|| **type**
[`string`](../../../data-types.md) | Type of the section. The allowed value is `section`. If the parameter is omitted or an empty string is passed, including a string containing only spaces, `section` is used ||
|| **elements**
[`section_element[]`](#section_element) | The array `section_element` describes the configuration of fields in the section ||
|#

#### section_element

Configuration of an individual field within the section.

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../data-types.md) | Field identifier.

The list of available fields can be obtained using [`crm.contact.fields`](../crm-contact-fields.md) ||
|| **optionFlags**
[`integer`](../../../data-types.md) | Should the field always be displayed:
- `1` — yes
- `0` — no

Default — `0` ||
|| **options**
[`object`](../../../data-types.md) | Additional [list of options](#options) for the field ||
|#

#### section_element.options {#options}

#|
|| **Name**
`type` | **Fields where the option is available** | **Description** ||
|| **defaultAddressType**
[`integer`](../../../data-types.md) | `ADDRESS` | Identifier for the default address type. To find possible address types, use [`crm.enum.addresstype`](../../auxiliary/enum/crm-enum-address-type.md) ||
|| **defaultCountry**
[`string`](../../../data-types.md) |
`PHONE`
`COMPANY` | Country code for the default phone number format — a string of two Latin letters.

For example, `"DE"` ||
|#


## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

The example sets a personal contact card configuration for the user with `id = 1`:

- Section 1 — **Personal Data**
    - **First Name** — always show
    - **Last Name** — always show
    - **Middle Name**
    - **Date of Birth**
    - **Phone** — always show, default country: **United Kingdom (+44)**
    - **Address** — always show, default address type: **Registration Address** (the [`crm.enum.addresstype`](../../auxiliary/enum/crm-enum-address-type.md) method returns the address types)
- Section 2 — **Main Information**
    - **Contact Type**
    - **Source**
    - **Position**
- Section 3 — **Additional Information**
    - **Photo**
    - **Comment**
    - **Custom Field #1** — in the example, `UF_CRM_1720697698689`. Replace it with the code of a custom contact field in your Bitrix24


{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"userId":1,"data":[{"name":"section_1","title":"Personal Data","type":"section","elements":[{"name":"NAME","optionFlags":1},{"name":"LAST_NAME","optionFlags":1},{"name":"SECOND_NAME"},{"name":"BIRTHDATE"},{"name":"PHONE","optionFlags":1,"options":{"defaultCountry":"GB"}},{"name":"ADDRESS","optionFlags":1,"options":{"defaultAddressType":4}}]},{"name":"section_2","title":"Main Information","type":"section","elements":[{"name":"TYPE_ID"},{"name":"SOURCE_ID"},{"name":"POST"}]},{"name":"section_3","title":"Additional Information","type":"section","elements":[{"name":"PHOTO"},{"name":"COMMENTS"},{"name":"UF_CRM_1720697698689"}]}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.contact.details.configuration.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"userId":1,"data":[{"name":"section_1","title":"Personal Data","type":"section","elements":[{"name":"NAME","optionFlags":1},{"name":"LAST_NAME","optionFlags":1},{"name":"SECOND_NAME"},{"name":"BIRTHDATE"},{"name":"PHONE","optionFlags":1,"options":{"defaultCountry":"GB"}},{"name":"ADDRESS","optionFlags":1,"options":{"defaultAddressType":4}}]},{"name":"section_2","title":"Main Information","type":"section","elements":[{"name":"TYPE_ID"},{"name":"SOURCE_ID"},{"name":"POST"}]},{"name":"section_3","title":"Additional Information","type":"section","elements":[{"name":"PHOTO"},{"name":"COMMENTS"},{"name":"UF_CRM_1720697698689"}]}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.contact.details.configuration.set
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
        method: 'crm.contact.details.configuration.set',
        params: {
          userId: 1,
          data: [
            {
              name: 'section_1',
              title: 'Personal Data',
              type: 'section',
              elements: [
                {
                  name: 'NAME',
                  optionFlags: 1,
                },
                {
                  name: 'LAST_NAME',
                  optionFlags: 1,
                },
                {
                  name: 'SECOND_NAME',
                },
                {
                  name: 'BIRTHDATE',
                },
                {
                  name: 'PHONE',
                  optionFlags: 1,
                  options: {
                    defaultCountry: 'GB',
                  },
                },
                {
                  name: 'ADDRESS',
                  optionFlags: 1,
                  options: {
                    defaultAddressType: 4,
                  },
                },
              ],
            },
            {
              name: 'section_2',
              title: 'Main Information',
              type: 'section',
              elements: [
                { name: 'TYPE_ID' },
                { name: 'SOURCE_ID' },
                { name: 'POST' },
              ],
            },
            {
              name: 'section_3',
              title: 'Additional Information',
              type: 'section',
              elements: [
                { name: 'PHOTO' },
                { name: 'COMMENTS' },
                { name: 'UF_CRM_1720697698689' },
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
      async function setContactDetailsConfiguration() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.contact.details.configuration.set',
            params: {
              userId: 1,
              data: [
                {
                  name: 'section_1',
                  title: 'Personal Data',
                  type: 'section',
                  elements: [
                    {
                      name: 'NAME',
                      optionFlags: 1,
                    },
                    {
                      name: 'LAST_NAME',
                      optionFlags: 1,
                    },
                    {
                      name: 'SECOND_NAME',
                    },
                    {
                      name: 'BIRTHDATE',
                    },
                    {
                      name: 'PHONE',
                      optionFlags: 1,
                      options: {
                        defaultCountry: 'GB',
                      },
                    },
                    {
                      name: 'ADDRESS',
                      optionFlags: 1,
                      options: {
                        defaultAddressType: 4,
                      },
                    },
                  ],
                },
                {
                  name: 'section_2',
                  title: 'Main Information',
                  type: 'section',
                  elements: [
                    { name: 'TYPE_ID' },
                    { name: 'SOURCE_ID' },
                    { name: 'POST' },
                  ],
                },
                {
                  name: 'section_3',
                  title: 'Additional Information',
                  type: 'section',
                  elements: [
                    { name: 'PHOTO' },
                    { name: 'COMMENTS' },
                    { name: 'UF_CRM_1720697698689' },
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

      document.addEventListener('DOMContentLoaded', setContactDetailsConfiguration)
    </script>
    ```

- PHP


    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.contact.details.configuration.set',
                [
                    'userId' => 1,
                    'data'   => [
                        [
                            'name'     => "section_1",
                            'title'    => "Personal Data",
                            'type'     => "section",
                            'elements' => [
                                [
                                    'name'        => "NAME",
                                    'optionFlags' => 1,
                                ],
                                [
                                    'name'        => "LAST_NAME",
                                    'optionFlags' => 1,
                                ],
                                [
                                    'name' => "SECOND_NAME",
                                ],
                                [
                                    'name' => "BIRTHDATE",
                                ],
                                [
                                    'name'    => "PHONE",
                                    'optionFlags' => 1,
                                    'options' => [
                                        'defaultCountry' => "GB",
                                    ],
                                ],
                                [
                                    'name'    => "ADDRESS",
                                    'optionFlags' => 1,
                                    'options' => [
                                        'defaultAddressType' => 4,
                                    ],
                                ],
                            ],
                        ],
                        [
                            'name'     => "section_2",
                            'title'    => "Main Information",
                            'type'     => "section",
                            'elements' => [
                                ['name' => "TYPE_ID"],
                                ['name' => "SOURCE_ID"],
                                ['name' => "POST"],
                            ],
                        ],
                        [
                            'name'     => "section_3",
                            'title'    => "Additional Information",
                            'type'     => "section",
                            'elements' => [
                                ['name' => "PHOTO"],
                                ['name' => "COMMENTS"],
                                ['name' => "UF_CRM_1720697698689"],
                            ],
                        ],
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        if ($response->getError()) {
            echo 'Error: ' . $response->getError();
        } else {
            echo 'Success: ' . print_r($result, true);
            // Your data processing logic here
            processData($result);
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error setting contact details configuration: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.contact.details.configuration.set',
        {
            userId: 1,
            data: [
                {
                    name: "section_1",
                    title: "Personal Data",
                    type: "section",
                    elements: [
                        {
                            name: "NAME",
                            optionFlags: 1,
                        },
                        {
                            name: "LAST_NAME",
                            optionFlags: 1,
                        },
                        {
                            name: "SECOND_NAME",
                        },
                        {
                            name: "BIRTHDATE",
                        },
                        {
                            name: "PHONE",
                            optionFlags: 1,
                            options: {
                                defaultCountry: "GB",
                            },
                        },
                        {
                            name: "ADDRESS",
                            optionFlags: 1,
                            options: {
                                defaultAddressType: 4,
                            },
                        },
                    ],
                },
                {
                    name: "section_2",
                    title: "Main Information",
                    type: "section",
                    elements: [
                        { name: "TYPE_ID" },
                        { name: "SOURCE_ID" },
                        { name: "POST" },
                    ],
                },
                {
                    name: "section_3",
                    title: "Additional Information",
                    type: "section",
                    elements: [
                        { name: "PHOTO" },
                        { name: "COMMENTS" },
                        { name: "UF_CRM_1720697698689" },
                    ],
                },
            ],
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.contact.details.configuration.set',
        [
            'userId' => 1,
            'data' => [
                [
                    'name' => 'section_1',
                    'title' => 'Personal Data',
                    'type' => 'section',
                    'elements' => [
                        [
                            'name' => 'NAME',
                            'optionFlags' => 1,
                        ],
                        [
                            'name' => 'LAST_NAME',
                            'optionFlags' => 1,
                        ],
                        [
                            'name' => 'SECOND_NAME',
                        ],
                        [
                            'name' => 'BIRTHDATE',
                        ],
                        [
                            'name' => 'PHONE',
                            'optionFlags' => 1,
                            'options' => [
                                'defaultCountry' => 'GB',
                            ],
                        ],
                        [
                            'name' => 'ADDRESS',
                            'optionFlags' => 1,
                            'options' => [
                                'defaultAddressType' => 4,
                            ],
                        ],
                    ],
                ],
                [
                    'name' => 'section_2',
                    'title' => 'Main Information',
                    'type' => 'section',
                    'elements' => [
                        ['name' => 'TYPE_ID'],
                        ['name' => 'SOURCE_ID'],
                        ['name' => 'POST'],
                    ],
                ],
                [
                    'name' => 'section_3',
                    'title' => 'Additional Information',
                    'type' => 'section',
                    'elements' => [
                        ['name' => 'PHOTO'],
                        ['name' => 'COMMENTS'],
                        ['name' => 'UF_CRM_1720697698689'],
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
    res, err := client.Core().Call(ctx, "crm.contact.details.configuration.set", b24.Params{
    	"userId": 1,
    	"data": []b24.Params{
    		{
    			"name":  "section_1",
    			"title": "Personal Data",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name":        "NAME",
    					"optionFlags": 1,
    				},
    				{
    					"name":        "LAST_NAME",
    					"optionFlags": 1,
    				},
    				{
    					"name": "SECOND_NAME",
    				},
    				{
    					"name": "BIRTHDATE",
    				},
    				{
    					"name":        "PHONE",
    					"optionFlags": 1,
    					"options": b24.Params{
    						"defaultCountry": "GB",
    					},
    				},
    				{
    					"name":        "ADDRESS",
    					"optionFlags": 1,
    					"options": b24.Params{
    						"defaultAddressType": 4,
    					},
    				},
    			},
    		},
    		{
    			"name":  "section_2",
    			"title": "Main Information",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name": "TYPE_ID",
    				},
    				{
    					"name": "SOURCE_ID",
    				},
    				{
    					"name": "POST",
    				},
    			},
    		},
    		{
    			"name":  "section_3",
    			"title": "Additional Information",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name": "PHOTO",
    				},
    				{
    					"name": "COMMENTS",
    				},
    				{
    					"name": "UF_CRM_1720697698689",
    				},
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.contact.details.configuration.set: %w", err)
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
        "userId": 1,
        "data": [
            {
                "name": "section_1",
                "title": "Personal Data",
                "type": "section",
                "elements": [
                    {"name": "NAME", "optionFlags": 1},
                    {"name": "LAST_NAME", "optionFlags": 1},
                    {"name": "SECOND_NAME"},
                    {"name": "BIRTHDATE"},
                    {
                        "name": "PHONE",
                        "optionFlags": 1,
                        "options": {"defaultCountry": "GB"}
                    },
                    {
                        "name": "ADDRESS",
                        "optionFlags": 1,
                        "options": {"defaultAddressType": 4}
                    }
                ]
            },
            {
                "name": "section_2",
                "title": "Main Information",
                "type": "section",
                "elements": [
                    {"name": "TYPE_ID"},
                    {"name": "SOURCE_ID"},
                    {"name": "POST"}
                ]
            },
            {
                "name": "section_3",
                "title": "Additional Information",
                "type": "section",
                "elements": [
                    {"name": "PHOTO"},
                    {"name": "COMMENTS"},
                    {"name": "UF_CRM_1720697698689"}
                ]
            }
        ]
    });
    let result: Value = client.call_json("crm.contact.details.configuration.set", &params).await?;
    ```

{% endlist %}


## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1724677217.639681,
        "finish": 1724677217.986853,
        "duration": 0.3471717834472656,
        "processing": 0.01840806007385254,
        "date_start": "2024-08-26T15:00:17+02:00",
        "date_finish": "2024-08-26T15:00:17+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | The root element of the response.

Returns `true` on success ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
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
|| `400` | Empty value | Access denied. | The user does not have permission to set the selected card settings ||
|| `400` | Empty value | Parameter 'data' must be array. | The `data` parameter was not provided or is not an array ||
|| `400` | Empty value | The data must be indexed array. | A non-indexed array was passed in `data` ||
|| `400` | Empty value | There are no data to write. | An empty array was passed in `data` ||
|| `400` | Empty value | Section at index `i` have type '`data[i].type`'. The expected type is 'section'. | A value other than `'section'` is found in `data[i].type` ||
|| `400` | Empty value | Section at index `i` does not have name. | An empty value was passed in `data[i].name` ||
|| `400` | Empty value | Section at index `i` does not have title. | A non-string value was passed in `data[i].title` ||
|| `400` | Empty value | Element at index `j` in section at index `i` does not have name. | An empty value was passed in `data[i].elements[j].name` ||
|#

{% include [System Errors](./../../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./index.md)
- [{#T}](./crm-contact-details-configuration-get.md)
- [{#T}](./crm-contact-details-configuration-reset.md)
- [{#T}](./crm-contact-details-configuration-force-common-scope-for-all.md)