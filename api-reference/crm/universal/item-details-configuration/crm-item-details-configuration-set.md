# Set Parameters For crm.item.details.configuration.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: access rights during method execution depend on the provided data:
>   - Any user has the right to set their personal settings
>   - A user can set common and others' settings only if they are an administrator

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.&lt;type&gt;.detailpagelayout.update](../../rest-v3/detail-page-layout/crm-entity-detail-page-layout-update-rest-v3.md).

{% endnote %}


The method `crm.item.details.configuration.set` saves the personal or common configuration of the sections of a CRM object detail form. The passed `data` completely replaces the current configuration: sections and fields that are not in `data` disappear from the detail form.

{% include [Extras Notice](./_includes/extras_notice.md) %}

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **entityTypeId***
[`integer`](../../../data-types.md) | Identifier of the [system](./../../index.md) or [custom type](./../user-defined-object-types/index.md) of CRM entities ||
|| **data***
[`section[]`](#section) | Array of detail form sections in display order [(detailed description)](#section).

Pass the entire configuration, not only the changes: the method does not merge `data` with the saved configuration. To change one section, retrieve the current configuration using the [crm.item.details.configuration.get](./crm-item-details-configuration-get.md) method, modify it, and pass it in full ||
|| **userId**
[`user`](../../../data-types.md) | Identifier of the user for whom you want to set the configuration.

If the parameter is not provided, the `userId` of the user calling this method will be used.

Required only when requesting personal settings
||
|| **scope**
[`string`](../../../data-types.md) | Scope of the settings. Acceptable values:
- `'P'` — personal settings
- `'C'` — shared settings

By default, the value is `'P'`

||
|| **extras**
[`object`](../../../data-types.md) | Additional parameters. Possible values and their structure are described [below](#parameter-extras) ||
|#

### Section

Describes a specific section with fields within the item card.

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../data-types.md) | Unique name of the section ||
|| **title***
[`string`](../../../data-types.md) | Title of the section. Displayed in the item card ||
|| **type**
[`string`](../../../data-types.md) | Type of the section. Only the `section` value is allowed.

If the parameter is not passed, `section` is used ||
|| **elements**
[`section_element[]`](#section_element) | Array of the section's fields in display order [(detailed description)](#section_element).

If the parameter is not passed, the section is saved without fields ||
|#

#### Section_Element

Configuration of a specific field within the section.

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../data-types.md) | Field identifier. A list of available fields can be obtained using [`crm.item.fields`](../crm-item-fields.md) ||
|| **optionFlags**
[`integer`](../../../data-types.md) | Should the field always be displayed:
- `1` — yes
- `0` — no

By default, the value is `0` ||
|| **options**
[`object`](../../../data-types.md) | Additional [list of options](#section_elementoptions) for the field ||
|#

#### section_element.options

#|
|| **Name**
`type` | **Fields where the option is available** | **Description** | **Default** ||
|| **defaultAddressType**
[`integer`](../../../data-types.md) | `ADDRESS` | Default address type identifier. To find possible address types, use [`crm.enum.addresstype`](../../auxiliary/enum/crm-enum-address-type.md) | `Calculated` ||
|| **defaultCountry** 
[`string`](../../../data-types.md) | `PHONE`
`CLIENT`
`COMPANY`
`CONTACT`
`MYCOMPANY_ID` | Country code for the default phone number format — a string of two Latin letters. For example `"GB"`              | `Calculated` ||
|| **isPayButtonVisible**
[`boolean`](../../../data-types.md) | `OPPORTUNITY_WITH_CURRENCY` | Whether the payment acceptance button is shown.

Possible values:
- `'true'` — shown
- `'false'` — hidden 
| `'true'` ||
|| **isPaymentDocumentsVisible**
[`boolean`](../../../data-types.md) | `OPPORTUNITY_WITH_CURRENCY` | Whether the "Payment and Delivery" block is shown.

Possible values: 
- `'true'` — shown
- `'false'` — hidden 
| `'true'` ||
|#

### Parameter extras

The parameter in `extras` depends on the CRM object.

#|
|| **CRM Object** | **Name** | **Description** ||
|| **SPA** | `categoryId` | Identifier of the SPA funnel. Can be obtained using [`crm.category.list`](./../category/crm-category-list.md).

If not specified, the default funnel identifier for this SPA is used ||
|| **Deal** | `dealCategoryId` | Identifier of the deal funnel. Can be obtained using [`crm.category.list`](./../category/crm-category-list.md).

If not specified, the default funnel identifier for deals is used ||
|| **Lead** | `leadCustomerType` | Type of leads. 

Possible values:
- `1` — simple leads
- `2` — repeat leads
||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

For a user with `id = 1`, set the following configuration for item cards

- Section 1 - **Personal information**
    - **First Name**
        - Always show
    - **Last Name**
        - Always show
    - **Middle Name**
    - **Date of Birth**
    - **Phone**
        - Always show
        - Default country: **United Kingdom (+44)**
    - **Address**
        - Always show
        - Default address type: **Registration Address** (see [`crm.enum.addresstype`](../../auxiliary/enum/crm-enum-address-type.md))
- Section 2 - **Basic Information**
    - **Contact Type**
    - **Source**
    - **Position**
- Section 3 - **Additional information**
    - **Photo**
    - **Comment**
    - **Custom Field #1**

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":3,"userId":1,"data":[{"name":"section_1","title":"Personal Data","type":"section","elements":[{"name":"NAME","optionFlags":1},{"name":"LAST_NAME","optionFlags":1},{"name":"SECOND_NAME"},{"name":"BIRTHDATE"},{"name":"PHONE","optionFlags":1,"options":{"defaultCountry":"GB"}},{"name":"ADDRESS","optionFlags":1,"options":{"defaultAddressType":4}}]},{"name":"section_2","title":"Basic Information","type":"section","elements":[{"name":"TYPE_ID"},{"name":"SOURCE_ID"},{"name":"POST"}]},{"name":"section_3","title":"Additional Information","type":"section","elements":[{"name":"PHOTO"},{"name":"COMMENTS"},{"name":"UF_CRM_1720697698689"}]}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.details.configuration.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":3,"userId":1,"data":[{"name":"section_1","title":"Personal Data","type":"section","elements":[{"name":"NAME","optionFlags":1},{"name":"LAST_NAME","optionFlags":1},{"name":"SECOND_NAME"},{"name":"BIRTHDATE"},{"name":"PHONE","optionFlags":1,"options":{"defaultCountry":"GB"}},{"name":"ADDRESS","optionFlags":1,"options":{"defaultAddressType":4}}]},{"name":"section_2","title":"Basic Information","type":"section","elements":[{"name":"TYPE_ID"},{"name":"SOURCE_ID"},{"name":"POST"}]},{"name":"section_3","title":"Additional Information","type":"section","elements":[{"name":"PHOTO"},{"name":"COMMENTS"},{"name":"UF_CRM_1720697698689"}]}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.item.details.configuration.set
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
        method: 'crm.item.details.configuration.set',
        params: {
          entityTypeId: 3,
          userId: 1,
          data: [
            {
              name: 'section_1',
              title: 'Personal data',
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
              title: 'Main information',
              type: 'section',
              elements: [
                { name: 'TYPE_ID' },
                { name: 'SOURCE_ID' },
                { name: 'POST' },
              ],
            },
            {
              name: 'section_3',
              title: 'Additional information',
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
        console.info('Configuration saved successfully:', result)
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
      async function setDetailsConfiguration() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.item.details.configuration.set',
            params: {
              entityTypeId: 3,
              userId: 1,
              data: [
                {
                  name: 'section_1',
                  title: 'Personal data',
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
                  title: 'Main information',
                  type: 'section',
                  elements: [
                    { name: 'TYPE_ID' },
                    { name: 'SOURCE_ID' },
                    { name: 'POST' },
                  ],
                },
                {
                  name: 'section_3',
                  title: 'Additional information',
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
          console.info('Configuration saved successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setDetailsConfiguration)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.details.configuration.set(
            entity_type_id=3,
            user_id=1,
            data=[
                {
                    "name": "section_1",
                    "title": "Personal Data",
                    "type": "section",
                    "elements": [
                        {
                            "name": "NAME",
                            "optionFlags": 1,
                        },
                        {
                            "name": "LAST_NAME",
                            "optionFlags": 1,
                        },
                        {
                            "name": "SECOND_NAME",
                        },
                        {
                            "name": "BIRTHDATE",
                        },
                        {
                            "name": "PHONE",
                            "optionFlags": 1,
                            "options": {
                                "defaultCountry": "GB",
                            },
                        },
                        {
                            "name": "ADDRESS",
                            "optionFlags": 1,
                            "options": {
                                "defaultAddressType": 4,
                            },
                        },
                    ],
                },
                {
                    "name": "section_2",
                    "title": "Basic Information",
                    "type": "section",
                    "elements": [
                        {
                            "name": "TYPE_ID",
                        },
                        {
                            "name": "SOURCE_ID",
                        },
                        {
                            "name": "POST",
                        },
                    ],
                },
                {
                    "name": "section_3",
                    "title": "Additional Information",
                    "type": "section",
                    "elements": [
                        {
                            "name": "PHOTO",
                        },
                        {
                            "name": "COMMENTS",
                        },
                        {
                            "name": "UF_CRM_1720697698689",
                        },
                    ],
                },
            ],
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API Error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK Error: {error.message}")
    except Exception as error:
        print(f"Unexpected Error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.item.details.configuration.set',
                [
                    'entityTypeId' => 3,
                    'userId'       => 1,
                    'data'         => [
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
                                    'name'     => "PHONE",
                                    'optionFlags' => 1,
                                    'options'  => [
                                        'defaultCountry' => "GB",
                                    ],
                                ],
                                [
                                    'name'     => "ADDRESS",
                                    'optionFlags' => 1,
                                    'options'  => [
                                        'defaultAddressType' => 4,
                                    ],
                                ],
                            ],
                        ],
                        [
                            'name'     => "section_2",
                            'title'    => "Basic Information",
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
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error setting details configuration: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```javascript
        BX24.callMethod(
            'crm.item.details.configuration.set',
            {
                entityTypeId: 3,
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
                        title: "Basic Information",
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
                if (result.error())
                {
                    console.error(result.error());

                    return;
                }

                console.info(result.data());
            },
        );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.item.details.configuration.set',
        [
            'entityTypeId' => 3,
            'userId' => 1,
            'data' => [
                [
                    'name' => "section_1",
                    'title' => "Personal Data",
                    'type' => "section",
                    'elements' => [
                        [
                            'name' => "NAME",
                            'optionFlags' => 1,
                        ],
                        [
                            'name' => "LAST_NAME",
                            'optionFlags' => 1,
                        ],
                        [
                            'name' => "SECOND_NAME",
                        ],
                        [
                            'name' => "BIRTHDATE",
                        ],
                        [
                            'name' => "PHONE",
                            'optionFlags' => 1,
                            'options' => [
                                'defaultCountry' => "GB",
                            ],
                        ],
                        [
                            'name' => "ADDRESS",
                            'optionFlags' => 1,
                            'options' => [
                                'defaultAddressType' => 4,
                            ],
                        ],
                    ],
                ],
                [
                    'name' => "section_2",
                    'title' => "Basic Information",
                    'type' => "section",
                    'elements' => [
                        ['name' => "TYPE_ID"],
                        ['name' => "SOURCE_ID"],
                        ['name' => "POST"],
                    ],
                ],
                [
                    'name' => "section_3",
                    'title' => "Additional Information",
                    'type' => "section",
                    'elements' => [
                        ['name' => "PHOTO"],
                        ['name' => "COMMENTS"],
                        ['name' => "UF_CRM_1720697698689"],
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
    res, err := client.Core().Call(ctx, "crm.item.details.configuration.set", b24.Params{
    	"entityTypeId": 3,
    	"userId":       1,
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
    			"title": "Basic Information",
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
    	return fmt.Errorf("crm.item.details.configuration.set: %w", err)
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
        "entityTypeId": 3,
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
                "title": "Basic Information",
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
    let result: Value = client.call_json("crm.item.details.configuration.set", &params).await?;
    ```

{% endlist %}

### Result

![Example of the resulting configuration](./_images/result-item-details-configuration-example.png)

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1720699969.76157,
        "finish": 1720699970.153406,
        "duration": 0.39183592796325684,
        "processing": 0.02178215980529785,
        "date_start": "2024-07-11T14:12:49+02:00",
        "date_finish": "2024-07-11T14:12:50+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | Root element of the response. Returns `true` on success ||
|| **time**
[`time`](../../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "Element at index 0 in section at index 1 does not have name."
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | Parameter 'entityTypeID' is not defined | The required parameter `entityTypeId` is not passed, or a non-existent CRM object type is passed ||
|| `400` | Empty value | The entity type '`entityTypeName`' is not supported in current context. | The CRM object type does not support detail form configuration, for example `ACTIVITY` ||
|| `400` | Empty value | Access denied. | Shared settings or another user's personal settings are being changed, and the user does not have administrator permissions ||
|| `400` | Empty value | Parameter 'data' must be array. | The `data` parameter is not an array ||
|| `400` | Empty value | The data must be indexed array. | A non-indexed array was passed in `data` ||
|| `400` | Empty value | There are no data to write. | An empty array was passed in `data` ||
|| `400` | Empty value | Section at index `i` have type `data[i].type`. The expected type is 'section'. | The value in `data[i].type` is different from `'section'` ||
|| `400` | Empty value | Section at index `i` does not have name. | An empty value was passed in `data[i].name` ||
|| `400` | Empty value | Section at index `i` does not have title. | An empty value was passed in `data[i].title` ||
|| `400` | Empty value | Element at index `j` in section at index `i` does not have name. | An empty value was passed in `data[i].elements[j].name` ||
|#

{% include [System errors](./../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-item-details-configuration-get.md)
- [{#T}](./crm-item-details-configuration-reset.md)
- [{#T}](./crm-item-details-configuration-forceCommonScopeForAll.md)
