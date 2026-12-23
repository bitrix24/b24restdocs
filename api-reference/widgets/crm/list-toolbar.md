# Dropdown Menu Item Above the CRM_XXX_LIST_TOOLBAR Elements List

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement, crm`](../../scopes/permissions.md)

The widget adds its own item to the menu above the list of CRM objects: [leads](../../crm/leads/index.md), [contacts](../../crm/contacts/index.md), [companies](../../crm/companies/index.md), [deals](../../crm/deals/index.md), [estimates](../../crm/quote/index.md), [new invoices](../../crm/universal/invoice.md), [orders](../../sale/order/index.md), and [custom object types](../../crm/universal/index.md).

The placement code is specified in the `PLACEMENT` parameter of the [placement.bind](../placement-bind.md) method.

{% note info "" %}

The widget is not displayed in the interface until the application installation is complete. [Check the application installation](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## How the Placement Works

1. The application registers a handler with the [placement.bind](../placement-bind.md) method using a code from the [table](#codes). The method works only on behalf of an application: you cannot register the placement via a webhook. A widget can be registered by an administrator or by an employee with permission to create applications
2. A menu item appears above the list with the name from the `TITLE` parameter. If no name is passed, the application name is shown. Items with the same `GROUP_NAME` are combined into a submenu
3. When a user clicks the item, Bitrix24 opens the handler in a frame. The handler receives a POST request with the data described in the [What the Handler Receives](#handler-data) section
4. The handler calls REST on behalf of the current user with the token from `AUTH_ID`: for example, it retrieves items with the [crm.item.list](../../crm/universal/crm-item-list.md) method. The list filter and the selected rows are not passed to the handler

## When to Use

The placement suits actions on the list as a whole, when the application does not need a specific item. For example:

- export deals to an external system
- open an application report or settings right from the list
- run bulk processing of items that the application selects itself via REST

If the action applies to a single item, choose another placement:

- [CRM_XXX_LIST_MENU](./list-menu.md) — an item in the context menu of a list row; the handler receives the item ID
- [CRM_XXX_DETAIL_TOOLBAR](./detail-toolbar.md) — an item in the top button menu of the item card; the handler receives the item ID

## Where the Widget is Embedded {#codes}

#| 
|| **Placement Code** | **Location** ||
|| `CRM_LEAD_LIST_TOOLBAR` | Dropdown menu item above the list of [leads](../../crm/leads/index.md) ||
|| `CRM_CONTACT_LIST_TOOLBAR` | Dropdown menu item above the list of [contacts](../../crm/contacts/index.md) ||
|| `CRM_COMPANY_LIST_TOOLBAR` | Dropdown menu item above the list of [companies](../../crm/companies/index.md) ||
|| `CRM_DEAL_LIST_TOOLBAR` | Dropdown menu item above the list of [deals](../../crm/deals/index.md) ||
|| `CRM_SMART_INVOICE_LIST_TOOLBAR` | Dropdown menu item above the list of [new invoices](../../crm/universal/invoice.md) ||
|| `CRM_ORDER_LIST_TOOLBAR` | Dropdown menu item above the list of [online store orders](../../sale/order/index.md).

The `placement` and `crm` scopes are enough to register it, as with the other codes. The `sale` scope is needed only if the handler works with orders via the `sale.*` methods ||
|| `CRM_QUOTE_LIST_TOOLBAR` | Dropdown menu item above the list of [estimates](../../crm/quote/index.md) ||
|| `CRM_DYNAMIC_XXX_LIST_TOOLBAR` | Dropdown menu item above the list of custom CRM object type elements. Instead of XXX, specify the numeric identifier of the specific [custom object type](../../crm/universal/index.md). For example, `CRM_DYNAMIC_183_LIST_TOOLBAR` ||
|#

### Where to Find It in the Interface

Open a CRM list and click the arrow next to the button on the right side of the panel above the list. The application item appears in this menu, next to the knowledge base and Bitrix24 Market items.

![Menu item above the deal list](./_images/CRM_DEAL_LIST_TOOLBAR.png "Menu item above the deal list")

## What the Handler Receives {#handler-data}

Data is sent in a POST request: some parameters come in the handler URL query string, the rest in the request body {.b24-info}

The example is shown for the `CRM_DEAL_LIST_TOOLBAR` placement. Other codes send the same set of data: only the `PLACEMENT` value changes.

```php

Array
(
    [DOMAIN] => xxx.bitrix24.com
    [PROTOCOL] => 1
    [LANG] => en
    [APP_SID] => c75986789a2a58e22f445686334804e6
    [AUTH_ID] => 4b2e7166007e9c94001e30ba00000001f0f107c93a5f28e7b04d61ca8f3e52d7
    [AUTH_EXPIRES] => 3600
    [REFRESH_ID] => 3a1d9966007e9c94001e30ba00000001f0f107d81b3e07f6a95c40db7e2f41c6
    [SERVER_ENDPOINT] => https://oauth.bitrix.info/rest/
    [APPLICATION_TOKEN] => ec1b2074a9d3f5c81b6e40d27a95cf38
    [APPLICATION_SCOPE] => crm,placement
    [member_id] => d897063e1ce7c5eb9f04b9751eef5915
    [status] => L
    [PLACEMENT] => CRM_DEAL_LIST_TOOLBAR
    [PLACEMENT_OPTIONS] => {"URI":"\/crm\/deal\/list\/"}
)

```

{% include [Note on required parameters](../../../_includes/required.md) %}

{% include notitle [Description of Standard Data](../_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

The `PLACEMENT_OPTIONS` value is passed as a JSON string with the call context.

The placement has no keys of its own — the context carries only the universal `URI` key. The object identifier does not arrive as a separate parameter: the widget opens above the list, not above a specific element.

## OPTIONS When Registering via placement.bind

This placement does not support the `OPTIONS` parameters. The values passed are not retained: the [placement.get](../placement-get.md) method returns an empty array for such a registration.

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PLACEMENT": "CRM_DEAL_LIST_TOOLBAR",
        "HANDLER": "https://your-domain.com/widgets/crm-list-toolbar-handler.php",
        "TITLE": "My deal list item",
        "LANG_ALL": {
          "en": {
            "TITLE": "My deal list item"
          },
          "de": {
            "TITLE": "Mein Deal-Listenelement"
          }
        },
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/placement.bind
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
        method: 'placement.bind',
        params: {
          PLACEMENT: 'CRM_DEAL_LIST_TOOLBAR',
          HANDLER: 'https://your-domain.com/widgets/crm-list-toolbar-handler.php',
          TITLE: 'My deal list item',
          LANG_ALL: {
            en: {
              TITLE: 'My deal list item',
            },
            de: {
              TITLE: 'Mein Deal-Listenelement',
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
        console.info('Placement bound successfully:', result)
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
      async function bindCrmDealListToolbar() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'CRM_DEAL_LIST_TOOLBAR',
              HANDLER: 'https://your-domain.com/widgets/crm-list-toolbar-handler.php',
              TITLE: 'My deal list item',
              LANG_ALL: {
                en: {
                  TITLE: 'My deal list item',
                },
                de: {
                  TITLE: 'Mein Deal-Listenelement',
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
          console.info('Placement bound successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', bindCrmDealListToolbar)
    </script>
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'placement.bind',
                [
                    'PLACEMENT' => 'CRM_DEAL_LIST_TOOLBAR',
                    'HANDLER' => 'https://your-domain.com/widgets/crm-list-toolbar-handler.php',
                    'TITLE' => 'My deal list item',
                    'LANG_ALL' => [
                        'en' => [
                            'TITLE' => 'My deal list item',
                        ],
                        'de' => [
                            'TITLE' => 'Mein Deal-Listenelement',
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
        'placement.bind',
        {
            PLACEMENT: 'CRM_DEAL_LIST_TOOLBAR',
            HANDLER: 'https://your-domain.com/widgets/crm-list-toolbar-handler.php',
            TITLE: 'My deal list item',
            LANG_ALL: {
                en: { TITLE: 'My deal list item' },
                de: { TITLE: 'Mein Deal-Listenelement' }
            }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'placement.bind',
        [
            'PLACEMENT' => 'CRM_DEAL_LIST_TOOLBAR',
            'HANDLER' => 'https://your-domain.com/widgets/crm-list-toolbar-handler.php',
            'TITLE' => 'My deal list item',
            'LANG_ALL' => [
                'en' => [
                    'TITLE' => 'My deal list item',
                ],
                'de' => [
                    'TITLE' => 'Mein Deal-Listenelement',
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
    res, err := client.Core().Call(ctx, "placement.bind", b24.Params{
    	"PLACEMENT": "CRM_DEAL_LIST_TOOLBAR",
    	"HANDLER":   "https://your-domain.com/widgets/crm-list-toolbar-handler.php",
    	"TITLE":     "My deal list item",
    	"LANG_ALL": b24.Params{
    		"ru": b24.Params{
    			"TITLE": "My deal list item",
    		},
    		"en": b24.Params{
    			"TITLE": "My deal list item",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("placement.bind: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it into the response
    // shape of the placement.bind method, see "Response Handling" on its page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "PLACEMENT": "CRM_DEAL_LIST_TOOLBAR",
        "HANDLER": "https://app.example/widgets/crm-list-toolbar-handler.php",
        "TITLE": "My deal list item",
        "LANG_ALL": {
            "en": {"TITLE": "My deal list item"},
            "de": {"TITLE": "Mein Deal-Listenelement"}
        }
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

## Common Mistakes

#|
|| **Mistake** | **Solution** ||
|| `placement.bind` returns `WRONG_AUTH_TYPE` with the description `Application context required` | Register the placement on behalf of an application. A placement cannot be bound with a webhook ||
|| `placement.bind` returns `ERROR_PLACEMENT_NOT_FOUND` | The code is assembled for an object type that this placement does not support, or the application has not been granted the `crm` scope. Check the code against the table at the beginning of the page ||
|| The widget is registered but does not appear in the interface | Complete the [application installation](../../../settings/app-installation/installation-finish.md) and reload the page ||
|| The item is not visible above the list of elements | Click the arrow next to the button on the right side of the panel above the list: the item is displayed in this menu, next to the knowledge base and Bitrix24 Market items ||
|#

Other registration error codes are listed in the "Possible Error Codes" section of the [placement.bind](../placement-bind.md) page.

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./list-menu.md)
- [{#T}](./detail-toolbar.md)
- [{#T}](../placement-bind.md)
- [{#T}](../ui-interaction/index.md)
- [{#T}](../../../settings/interactivity/index.md)
- [{#T}](../bx24-widget-methods.md)