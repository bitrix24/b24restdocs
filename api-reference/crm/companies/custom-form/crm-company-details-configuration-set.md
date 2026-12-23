# Set Parameters for crm.company.details.configuration.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method:
>  - any user can set their own settings,
>  - a user with the "Allow changing settings" access permission in CRM can set others' and common settings.

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.company.detailpagelayout.update](../../rest-v3/detail-page-layout/crm-entity-detail-page-layout-update-rest-v3.md).

{% endnote %}

The method `crm.company.details.configuration.set` sets the settings for company cards: it records the personal settings of the specified user or the common settings for all users.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../../data-types.md) | The scope of the settings.

Possible values:
- `P` — personal settings
- `C` — common settings

Default — `P`
||
|| **userId**
[`user`](../../../data-types.md) | The user identifier, which can be obtained using the [user.get](../../../user/user-get.md) method. Required only when setting personal settings.

If not specified, the `id` of the current user is used.
||
|| **data***
[`section[]`](#section) | The list of `section` describes the configuration of field sections in the company card.

The structure is described [below](#section) ||
|#

### section

Describes a specific section with fields within the company card.

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../data-types.md) | Unique name of the section ||
|| **title***
[`string`](../../../data-types.md) | Title of the section.

Displayed in the item card ||
|| **type***
[`string`](../../../data-types.md) | Type of the section.

Currently, only the value `'section'` is available ||
|| **elements**
[`section_element[]`](#section_element) | The array `section_element` describes the configuration of fields in the section.

The structure is described [below](#section_element) ||
|#

#### section_element

Configuration of a specific field within the section.

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../data-types.md) | Field identifier.

The list of available fields can be found using [`crm.company.fields`](../crm-company-fields.md) ||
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
[`integer`](../../../data-types.md) | `ADDRESS` | Identifier for the default address type. To find out possible address types, use [`crm.enum.addresstype`](../../auxiliary/enum/crm-enum-address-type.md) ||
|| **defaultCountry**
[`string`](../../../data-types.md) | 
`PHONE`
`CLIENT`
`COMPANY`
`CONTACT`
`MYCOMPANY_ID` | Country code for the default phone number format — a string of two Latin letters.

For example, `"DE"` ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

To set the card configuration for a user with `id = 1` in companies:

- Section 1 — **About the Company**
    - Name
    - Logo
    - Company Type
    - Position
    - Phone
        - Default Country: **Germany(+1)**
    - E-mail
    - Contact
- Section 2 — **Additional**
    - Industry
    - Is the company available to everyone
    - Responsible**
    - Comment


{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"userId":1,"data":[{"name":"main","title":"About the Company","type":"section","elements":[{"name":"TITLE"},{"name":"LOGO"},{"name":"COMPANY_TYPE"},{"name":"POST"},{"name":"PHONE","options":{"defaultCountry":"DE"}},{"name":"EMAIL"},{"name":"CONTACT"}]},{"name":"additional","title":"Additional","type":"section","elements":[{"name":"INDUSTRY"},{"name":"OPENED"},{"name":"ASSIGNED_BY_ID"},{"name":"COMMENTS"}]}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.company.details.configuration.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"userId":1,"data":[{"name":"main","title":"About the Company","type":"section","elements":[{"name":"TITLE"},{"name":"LOGO"},{"name":"COMPANY_TYPE"},{"name":"POST"},{"name":"PHONE","options":{"defaultCountry":"DE"}},{"name":"EMAIL"},{"name":"CONTACT"}]},{"name":"additional","title":"Additional","type":"section","elements":[{"name":"INDUSTRY"},{"name":"OPENED"},{"name":"ASSIGNED_BY_ID"},{"name":"COMMENTS"}]}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.company.details.configuration.set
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
        method: 'crm.company.details.configuration.set',
        params: {
          userId: 1,
          data: [
            {
              name: 'main',
              title: 'About company',
              type: 'section',
              elements: [
                { name: 'TITLE' },
                { name: 'LOGO' },
                { name: 'COMPANY_TYPE' },
                { name: 'POST' },
                {
                  name: 'PHONE',
                  options: {
                    defaultCountry: 'RU',
                  },
                },
                { name: 'EMAIL' },
                { name: 'CONTACT' },
              ],
            },
            {
              name: 'additional',
              title: 'Additional',
              type: 'section',
              elements: [
                { name: 'INDUSTRY' },
                { name: 'OPENED' },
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
      async function setCompanyDetailsConfiguration() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.company.details.configuration.set',
            params: {
              userId: 1,
              data: [
                {
                  name: 'main',
                  title: 'About company',
                  type: 'section',
                  elements: [
                    { name: 'TITLE' },
                    { name: 'LOGO' },
                    { name: 'COMPANY_TYPE' },
                    { name: 'POST' },
                    {
                      name: 'PHONE',
                      options: {
                        defaultCountry: 'RU',
                      },
                    },
                    { name: 'EMAIL' },
                    { name: 'CONTACT' },
                  ],
                },
                {
                  name: 'additional',
                  title: 'Additional',
                  type: 'section',
                  elements: [
                    { name: 'INDUSTRY' },
                    { name: 'OPENED' },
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

      document.addEventListener('DOMContentLoaded', setCompanyDetailsConfiguration)
    </script>
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.company.details.configuration.set',
                [
                    'userId' => 1,
                    'data' => [
                        [
                            'name' => 'main',
                            'title' => 'About the Company',
                            'type' => 'section',
                            'elements' => [
                                ['name' => 'TITLE'],
                                ['name' => 'LOGO'],
                                ['name' => 'COMPANY_TYPE'],
                                ['name' => 'POST'],
                                [
                                    'name' => 'PHONE',
                                    'options' => [
                                        'defaultCountry' => 'DE',
                                    ],
                                ],
                                ['name' => 'EMAIL'],
                                ['name' => 'CONTACT']
                            ]
                        ],
                        [
                            'name' => 'additional',
                            'title' => 'Additional',
                            'type' => 'section',
                            'elements' => [
                                ['name' => 'INDUSTRY'],
                                ['name' => 'OPENED'],
                                ['name' => 'ASSIGNED_BY_ID'],
                                ['name' => 'COMMENTS']
                            ]
                        ]
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error setting company details configuration: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.company.details.configuration.set",
        {
            userId: 1,
            data:
            [
                {
                    name: "main",
                    title: "About the Company",
                    type: "section",
                    elements:
                    [
                        { name: "TITLE" },
                        { name: "LOGO" },
                        { name: "COMPANY_TYPE" },
                        { name: "POST" },
                        {
                            name: "PHONE",
                            options: {
                                defaultCountry: "DE",
                            },
                        },
                        { name: "EMAIL" },
                        { name: "CONTACT" }
                    ]
                },
                {
                    name: "additional",
                    title: "Additional",
                    type: "section",
                    elements:
                    [
                        { name: "INDUSTRY" },
                        { name: "OPENED" },
                        { name: "ASSIGNED_BY_ID" },
                        { name: "COMMENTS" }
                    ]
                }
            ]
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
        'crm.company.details.configuration.set',
        [
            'userId' => 1,
            'data' => [
                [
                    'name' => 'main',
                    'title' => 'About the Company',
                    'type' => 'section',
                    'elements' => [
                        ['name' => 'TITLE'],
                        ['name' => 'LOGO'],
                        ['name' => 'COMPANY_TYPE'],
                        ['name' => 'POST'],
                        [
                            'name' => 'PHONE',
                            'options' => [
                                'defaultCountry' => 'DE',
                            },
                        ],
                        ['name' => 'EMAIL'],
                        ['name' => 'CONTACT'],
                    ]
                ],
                [
                    'name' => 'additional',
                    'title' => 'Additional',
                    'type' => 'section',
                    'elements' => [
                        ['name' => 'INDUSTRY'],
                        ['name' => 'OPENED'],
                        ['name' => 'ASSIGNED_BY_ID'],
                        ['name' => 'COMMENTS'],
                    ]
                ],
            ]
        }
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.company.details.configuration.set", b24.Params{
    	"userId": 1,
    	"data": []b24.Params{
    		{
    			"name":  "main",
    			"title": "About the Company",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name": "TITLE",
    				},
    				{
    					"name": "LOGO",
    				},
    				{
    					"name": "COMPANY_TYPE",
    				},
    				{
    					"name": "POST",
    				},
    				{
    					"name": "PHONE",
    					"options": b24.Params{
    						"defaultCountry": "RU",
    					},
    				},
    				{
    					"name": "EMAIL",
    				},
    				{
    					"name": "CONTACT",
    				},
    			},
    		},
    		{
    			"name":  "additional",
    			"title": "Additional",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name": "INDUSTRY",
    				},
    				{
    					"name": "OPENED",
    				},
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
    	return fmt.Errorf("crm.company.details.configuration.set: %w", err)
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
                "name": "main",
                "title": "About the Company",
                "type": "section",
                "elements": [
                    {"name": "TITLE"},
                    {"name": "LOGO"},
                    {"name": "COMPANY_TYPE"},
                    {"name": "POST"},
                    {
                        "name": "PHONE",
                        "options": {"defaultCountry": "DE"}
                    },
                    {"name": "EMAIL"},
                    {"name": "CONTACT"}
                ]
            },
            {
                "name": "additional",
                "title": "Additional",
                "type": "section",
                "elements": [
                    {"name": "INDUSTRY"},
                    {"name": "OPENED"},
                    {"name": "ASSIGNED_BY_ID"},
                    {"name": "COMMENTS"}
                ]
            }
        ]
    });
    let result: Value = client.call_json("crm.company.details.configuration.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1769419970,
        "finish": 1769419970.57774,
        "duration": 0.577739953994751,
        "processing": 0,
        "date_start": "2026-01-26T12:32:50+01:00",
        "date_finish": "2026-01-26T12:32:50+01:00",
        "operating_reset_at": 1769420570,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | The root element of the response, contains `true` in case of success ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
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
|| **Code** | **Description** | **Value** ||
|| Empty value | Access denied | The user does not have permission to change CRM settings ||
|| Empty value | Parameter 'data' must be array | A non-array value was passed in `data` ||
|| Empty value | The data must be indexed array | A non-indexed array was passed in `data` ||
|| Empty value | There are no data to write | An empty array was passed in `data` ||
|| Empty value | Section at index `#` has type `data[i].type`. The expected type is 'section' | The value in `data[i].type` is different from `'section'` ||
|| Empty value | Section at index `#` does not have name | An empty value was passed in `data[i].name` ||
|| Empty value | Section at index `#` does not have title | An empty value was passed in `data[i].title` ||
|| Empty value | Element at index `#` in section at index `#` does not have name | An empty value was passed in `data[i].elements[j].name` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./index.md)
- [{#T}](./crm-company-details-configuration-get.md)
- [{#T}](./crm-company-details-configuration-force-common-scope-for-all.md)
- [{#T}](./crm-company-details-configuration-reset.md)