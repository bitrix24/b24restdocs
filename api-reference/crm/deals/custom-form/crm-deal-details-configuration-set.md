# Set Parameters for the Deal Card crm.deal.details.configuration.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method:
> - a user — their own personal settings
> - a CRM administrator — personal settings of another user
> - a user with permission to edit the common view of the deal card — general settings

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.deal.detailpagelayout.update](../../rest-v3/detail-page-layout/crm-entity-detail-page-layout-update-rest-v3.md).

{% endnote %}

The method `crm.deal.details.configuration.set` records the personal deal card settings for the specified user or the general settings for all users.

{% note info %}

The settings for deal cards in different Sales Funnels may vary. To select a Sales Funnel, use the `extras.dealCategoryId` parameter.

{% endnote %}

{% note warning "" %}

The method does not add to the current settings but replaces them. To change a single section or field, first retrieve the current structure using [crm.deal.details.configuration.get](./crm-deal-details-configuration-get.md), modify it, and pass it in full.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../../data-types.md) | The scope of the settings.

Possible values:
- `P` — personal settings
- `C` — general settings

Default is `P`
||
|| **userId**
[`user`](../../../data-types.md) | User identifier. Required only when setting personal settings for another user.

If not specified, the current user is used
||
|| **data*** 
[`section[]`](#section) | A list of deal card sections [(detailed description)](#section). Sections and fields not included in `data` are removed from the card ||
|| **extras**
[`object`](../../../data-types.md) | Additional parameters [(detailed description)](#parameter-extras) ||
|#

### Parameter extras Parameter {#parameter-extras}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **dealCategoryId**
[`integer`](../../../data-types.md) | Identifier of the deal funnel. Can be retrieved using [crm.category.list](../../universal/category/crm-category-list.md) with `entityTypeId = 2` or [crm.deal.category.list](../../rest-v3/categories/crm-entity-category-list-rest-v3.md) in REST 3.0 — the identifiers are the same

If not specified, the default funnel for deals is used
||
|#

### Section Parameter {#section}

Describes an individual section with fields within the deal card

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../data-types.md) | Unique name of the section ||
|| **title***
[`string`](../../../data-types.md) | Title of the section ||
|| **type***
[`string`](../../../data-types.md) | Type of the section

Always `section`
||
|| **elements**
[`section_element[]`](#section_element) | List of fields displayed in the card with additional settings ||
|#

### Section Element Parameter {#section_element}

Configuration of an individual field within the section

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../../data-types.md) | Field identifier. A list of available fields can be found using [`crm.deal.fields`](../crm-deal-fields.md) ||
|| **optionFlags**
[```integer|string```](../../../data-types.md) | Whether to always show the field:
- `1` — yes
- `0` — no

You can also pass it as a string `"1"` or `"0"`. The method does not save a non-numeric value and does not return an error.

If it is not passed, the flag is not saved, and the field behaves as with `0`. In the [crm.deal.details.configuration.get](./crm-deal-details-configuration-get.md) response, such a field has no `optionFlags`
||
|| **options**
[`object`](../../../data-types.md) | Additional options for the field. The composition depends on the field, for example, `defaultCountry` for `CLIENT`, `isPayButtonVisible` and `isPaymentDocumentsVisible` for `OPPORTUNITY_WITH_CURRENCY`. If you pass a value that is not an object, the options are not saved, and no error is returned ||
|#

## Code Examples

{% include [Examples Note](../../../../_includes/examples.md) %}

Set personal configuration for the deal card for the user with `id = 1` in the funnel with `id = 32`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"scope":"P","userId":1,"extras":{"dealCategoryId":32},"data":[{"name":"main","title":"About the Deal","type":"section","elements":[{"name":"TITLE"},{"name":"OPPORTUNITY_WITH_CURRENCY"},{"name":"STAGE_ID"},{"name":"CLOSEDATE"},{"name":"CLIENT"}]},{"name":"additional","title":"Additional Information","type":"section","elements":[{"name":"TYPE_ID"},{"name":"SOURCE_ID"},{"name":"SOURCE_DESCRIPTION"},{"name":"OPENED"},{"name":"ASSIGNED_BY_ID"},{"name":"COMMENTS"}]},{"name":"products","title":"Products","type":"section","elements":[{"name":"PRODUCT_ROW_SUMMARY"}]}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.details.configuration.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"scope":"P","userId":1,"extras":{"dealCategoryId":32},"data":[{"name":"main","title":"About the Deal","type":"section","elements":[{"name":"TITLE"},{"name":"OPPORTUNITY_WITH_CURRENCY"},{"name":"STAGE_ID"},{"name":"CLOSEDATE"},{"name":"CLIENT"}]},{"name":"additional","title":"Additional Information","type":"section","elements":[{"name":"TYPE_ID"},{"name":"SOURCE_ID"},{"name":"SOURCE_DESCRIPTION"},{"name":"OPENED"},{"name":"ASSIGNED_BY_ID"},{"name":"COMMENTS"}]},{"name":"products","title":"Products","type":"section","elements":[{"name":"PRODUCT_ROW_SUMMARY"}]}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.details.configuration.set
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
        method: 'crm.deal.details.configuration.set',
        params: {
          scope: 'P',
          userId: 1,
          extras: {
            dealCategoryId: 32,
          },
          data: [
            {
              name: 'main',
              title: 'About the deal',
              type: 'section',
              elements: [
                { name: 'TITLE' },
                { name: 'OPPORTUNITY_WITH_CURRENCY' },
                { name: 'STAGE_ID' },
                { name: 'CLOSEDATE' },
                { name: 'CLIENT' },
              ],
            },
            {
              name: 'additional',
              title: 'Additional',
              type: 'section',
              elements: [
                { name: 'TYPE_ID' },
                { name: 'SOURCE_ID' },
                { name: 'SOURCE_DESCRIPTION' },
                { name: 'OPENED' },
                { name: 'ASSIGNED_BY_ID' },
                { name: 'COMMENTS' },
              ],
            },
            {
              name: 'products',
              title: 'Products',
              type: 'section',
              elements: [
                { name: 'PRODUCT_ROW_SUMMARY' },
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
      async function setDealCardConfiguration() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.details.configuration.set',
            params: {
              scope: 'P',
              userId: 1,
              extras: {
                dealCategoryId: 32,
              },
              data: [
                {
                  name: 'main',
                  title: 'About the deal',
                  type: 'section',
                  elements: [
                    { name: 'TITLE' },
                    { name: 'OPPORTUNITY_WITH_CURRENCY' },
                    { name: 'STAGE_ID' },
                    { name: 'CLOSEDATE' },
                    { name: 'CLIENT' },
                  ],
                },
                {
                  name: 'additional',
                  title: 'Additional',
                  type: 'section',
                  elements: [
                    { name: 'TYPE_ID' },
                    { name: 'SOURCE_ID' },
                    { name: 'SOURCE_DESCRIPTION' },
                    { name: 'OPENED' },
                    { name: 'ASSIGNED_BY_ID' },
                    { name: 'COMMENTS' },
                  ],
                },
                {
                  name: 'products',
                  title: 'Products',
                  type: 'section',
                  elements: [
                    { name: 'PRODUCT_ROW_SUMMARY' },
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

      document.addEventListener('DOMContentLoaded', setDealCardConfiguration)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.details.configuration.set(
            scope="P",
            user_id=1,
            extras={"dealCategoryId": 32},
            data=[
                {
                    "name": "main",
                    "title": "About the Deal",
                    "type": "section",
                    "elements": [
                        {"name": "TITLE"},
                        {"name": "OPPORTUNITY_WITH_CURRENCY"},
                        {"name": "STAGE_ID"},
                        {"name": "CLOSEDATE"},
                        {"name": "CLIENT"},
                    ],
                },
                {
                    "name": "additional",
                    "title": "Additional Information",
                    "type": "section",
                    "elements": [
                        {"name": "TYPE_ID"},
                        {"name": "SOURCE_ID"},
                        {"name": "SOURCE_DESCRIPTION"},
                        {"name": "OPENED"},
                        {"name": "ASSIGNED_BY_ID"},
                        {"name": "COMMENTS"},
                    ],
                },
                {
                    "name": "products",
                    "title": "Products",
                    "type": "section",
                    "elements": [
                        {"name": "PRODUCT_ROW_SUMMARY"},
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
                'crm.deal.details.configuration.set',
                [
                    'scope'  => 'P',
                    'userId' => 1,
                    'extras' => [
                        'dealCategoryId' => 32,
                    ],
                    'data' => [
                        [
                            'name'     => 'main',
                            'title'    => 'About the Deal',
                            'type'     => 'section',
                            'elements' => [
                                ['name' => 'TITLE'],
                                ['name' => 'OPPORTUNITY_WITH_CURRENCY'],
                                ['name' => 'STAGE_ID'],
                                ['name' => 'CLOSEDATE'],
                                ['name' => 'CLIENT'],
                            ],
                        ],
                        [
                            'name'     => 'additional',
                            'title'    => 'Additional Information',
                            'type'     => 'section',
                            'elements' => [
                                ['name' => 'TYPE_ID'],
                                ['name' => 'SOURCE_ID'],
                                ['name' => 'SOURCE_DESCRIPTION'],
                                ['name' => 'OPENED'],
                                ['name' => 'ASSIGNED_BY_ID'],
                                ['name' => 'COMMENTS'],
                            ],
                        ],
                        [
                            'name'     => 'products',
                            'title'    => 'Products',
                            'type'     => 'section',
                            'elements' => [
                                ['name' => 'PRODUCT_ROW_SUMMARY'],
                            ],
                        ],
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        if ($result->error()) {
            echo 'Error: ' . $result->error();
        } else {
            echo 'Data: ' . print_r($result->data(), true);
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error setting deal details configuration: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.deal.details.configuration.set',
        {
            scope: "P",
            userId: 1,
            extras: {
                dealCategoryId: 32,
            },
            data: [
                {
                    name: "main",
                    title: "About the Deal",
                    type: "section",
                    elements: [
                        { name: "TITLE" },
                        { name: "OPPORTUNITY_WITH_CURRENCY" },
                        { name: "STAGE_ID" },
                        { name: "CLOSEDATE" },
                        { name: "CLIENT" },
                    ],
                },
                {
                    name: "additional",
                    title: "Additional Information",
                    type: "section",
                    elements: [
                        { name: "TYPE_ID" },
                        { name: "SOURCE_ID" },
                        { name: "SOURCE_DESCRIPTION" },
                        { name: "OPENED" },
                        { name: "ASSIGNED_BY_ID" },
                        { name: "COMMENTS" },
                    ],
                },
                {
                    name: "products",
                    title: "Products",
                    type: "section",
                    elements: [
                        { name: "PRODUCT_ROW_SUMMARY" },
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
        'crm.deal.details.configuration.set',
        [
            'scope' => 'P',
            'userId' => 1,
            'extras' => [
                'dealCategoryId' => 32,
            ],
            'data' => [
                [
                    'name' => 'main',
                    'title' => 'About the Deal',
                    'type' => 'section',
                    'elements' => [
                        ['name' => 'TITLE'],
                        ['name' => 'OPPORTUNITY_WITH_CURRENCY'],
                        ['name' => 'STAGE_ID'],
                        ['name' => 'CLOSEDATE'],
                        ['name' => 'CLIENT'],
                    ],
                ],
                [
                    'name' => 'additional',
                    'title' => 'Additional Information',
                    'type' => 'section',
                    'elements' => [
                        ['name' => 'TYPE_ID'],
                        ['name' => 'SOURCE_ID'],
                        ['name' => 'SOURCE_DESCRIPTION'],
                        ['name' => 'OPENED'],
                        ['name' => 'ASSIGNED_BY_ID'],
                        ['name' => 'COMMENTS'],
                    ],
                ],
                [
                    'name' => 'products',
                    'title' => 'Products',
                    'type' => 'section',
                    'elements' => [
                        ['name' => 'PRODUCT_ROW_SUMMARY'],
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
    res, err := client.Core().Call(ctx, "crm.deal.details.configuration.set", b24.Params{
    	"scope":  "P",
    	"userId": 1,
    	"extras": b24.Params{
    		"dealCategoryId": 32,
    	},
    	"data": []b24.Params{
    		{
    			"name":  "main",
    			"title": "About the Deal",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name": "TITLE",
    				},
    				{
    					"name": "OPPORTUNITY_WITH_CURRENCY",
    				},
    				{
    					"name": "STAGE_ID",
    				},
    				{
    					"name": "CLOSEDATE",
    				},
    				{
    					"name": "CLIENT",
    				},
    			},
    		},
    		{
    			"name":  "additional",
    			"title": "Additional Information",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name": "TYPE_ID",
    				},
    				{
    					"name": "SOURCE_ID",
    				},
    				{
    					"name": "SOURCE_DESCRIPTION",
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
    		{
    			"name":  "products",
    			"title": "Products",
    			"type":  "section",
    			"elements": []b24.Params{
    				{
    					"name": "PRODUCT_ROW_SUMMARY",
    				},
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.details.configuration.set: %w", err)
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
        "extras": {"dealCategoryId": 32},
        "data": [
            {
                "name": "main",
                "title": "About the Deal",
                "type": "section",
                "elements": [
                    {"name": "TITLE"},
                    {"name": "OPPORTUNITY_WITH_CURRENCY"},
                    {"name": "STAGE_ID"},
                    {"name": "CLOSEDATE"},
                    {"name": "CLIENT"}
                ]
            },
            {
                "name": "additional",
                "title": "Additional Information",
                "type": "section",
                "elements": [
                    {"name": "TYPE_ID"},
                    {"name": "SOURCE_ID"},
                    {"name": "SOURCE_DESCRIPTION"},
                    {"name": "OPENED"},
                    {"name": "ASSIGNED_BY_ID"},
                    {"name": "COMMENTS"}
                ]
            },
            {
                "name": "products",
                "title": "Products",
                "type": "section",
                "elements": [{"name": "PRODUCT_ROW_SUMMARY"}]
            }
        ]
    });
    let result: Value = client.call_json("crm.deal.details.configuration.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773311825,
        "finish": 1773311825.969825,
        "duration": 0.969825029373169,
        "processing": 0,
        "date_start": "2026-03-12T13:37:05+01:00",
        "date_finish": "2026-03-12T13:37:05+01:00",
        "operating_reset_at": 1773312425,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | Root element of the response. Returns `true` if the settings were successfully recorded ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "Access denied."
}
```

{% include notitle [Error Handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty Value | Access denied. | `scope = P` and the `userId` of another user were passed, and the current user is not a CRM administrator ||
|| `400` | Empty Value | Access denied. | `scope = C` was passed, and the user does not have permission to edit the common view of the deal card in the `extras.dealCategoryId` funnel ||
|| `400` | Empty Value | Parameter 'data' must be array | A non-array was passed in `data` ||
|| `400` | Empty Value | There are no data to write | An empty array was passed in `data` ||
|| `400` | Empty Value | The data must be indexed array | A non-indexed array was passed in `data` ||
|| `400` | Empty Value | Section at index `i` has type `data[i].type`. The expected type is 'section' | The value in `data[i].type` is different from `section` ||
|| `400` | Empty Value | Section at index `i` does not have a name | An empty value was passed in `data[i].name` ||
|| `400` | Empty Value | Section at index `i` does not have a title | An empty value was passed in `data[i].title` ||
|| `400` | Empty Value | Element at index `j` in section at index `i` does not have a name | An empty value was passed in `data[i].elements[j].name` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-deal-details-configuration-get.md)
- [{#T}](./crm-deal-details-configuration-reset.md)
- [{#T}](./crm-deal-details-configuration-force-common-scope-for-all.md)