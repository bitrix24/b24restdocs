# Dropdown Menu Item for the Top Button of the CRM_XXX_DETAIL_TOOLBAR, CRM_DYNAMIC_XXX_DETAIL_TOOLBAR

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement, crm`](../../scopes/permissions.md)

The widget adds its own item to the top button menu of a CRM object card: a [lead](../../crm/leads/index.md), [contact](../../crm/contacts/index.md), [company](../../crm/companies/index.md), [deal](../../crm/deals/index.md), [estimate](../../crm/quote/index.md), [new invoice](../../crm/universal/invoice.md), or [custom object type](../../crm/universal/index.md).

The placement code is specified in the `PLACEMENT` parameter of the [placement.bind](../placement-bind.md) method.

{% note info "" %}

The widget is not displayed in the interface until the application installation is complete. [Check the application installation](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## How the Placement Works

1. The application registers a handler with the [placement.bind](../placement-bind.md) method, passing a code from the [table](#codes) in `PLACEMENT`. The method works only on behalf of an application; the placement cannot be registered with a webhook. A widget can be registered by an administrator or by an employee with the permission to create applications
2. An application item appears in the top button menu of the card
3. The user clicks the item, and Bitrix24 opens the handler in a frame. The call context is described in the [What the Handler Receives](#handler-data) section
4. The handler uses the object identifier from `PLACEMENT_OPTIONS` to retrieve data via REST with the `AUTH_ID` token of the current user

## When to Use

The placement suits a one-off action on the open item. For example:

- send deal data to an external system
- open an approval form for an estimate

For ongoing viewing of related data, use a [card tab](./detail-tab.md); for an action next to activities, use the [button above the timeline](./detail-activity.md). For actions on the list as a whole, use the [menu item above the list](./list-toolbar.md).

## Where the Widget Is Embedded {#codes}

#| 
|| **Placement Code** | **Location** ||
|| `CRM_LEAD_DETAIL_TOOLBAR` | Dropdown menu item for the top button of the [lead](../../crm/leads/index.md) card ||
|| `CRM_DEAL_DETAIL_TOOLBAR` | Dropdown menu item for the top button of the [deal](../../crm/deals/index.md) card ||
|| `CRM_CONTACT_DETAIL_TOOLBAR` | Dropdown menu item for the top button of the [contact](../../crm/contacts/index.md) card ||
|| `CRM_COMPANY_DETAIL_TOOLBAR` | Dropdown menu item for the top button of the [company](../../crm/companies/index.md) card ||
|| `CRM_QUOTE_DETAIL_TOOLBAR` | Dropdown menu item for the top button of the [estimate](../../crm/quote/index.md) card ||
|| `CRM_SMART_INVOICE_DETAIL_TOOLBAR` | Dropdown menu item for the top button of the [invoices](../../crm/universal/invoice.md) card ||
|| `CRM_DYNAMIC_XXX_DETAIL_TOOLBAR` | Dropdown menu item for the top button of the custom CRM object type card. Replace XXX with the numeric identifier of the specific [custom object type](../../crm/universal/index.md). For example, `CRM_DYNAMIC_183_DETAIL_TOOLBAR` ||
|#

### Where to Find It in the Interface

Open a CRM object card and expand the menu of the button in the top right corner of the card — the one to the left of the *Document* button. The application item appears in this menu, next to the knowledge base and Bitrix24 Market items.

For a new invoice and a custom object type item, save the item first: the widget menu is not displayed in the creation card.

![Top button menu item in the deal card](./_images/CRM_DEAL_DETAIL_TOOLBAR.png "Top button menu item in the deal card")

## What the Handler Receives {#handler-data}

Data is sent in a POST request: some parameters come in the handler URL query string, the rest in the request body {.b24-info}

The example is shown for the `CRM_DEAL_DETAIL_TOOLBAR` placement. For other placements, the `PLACEMENT` value changes; the name of the key with the identifier depends on the object type, as described below.

```php

Array
(
    [DOMAIN] => xxx.bitrix24.com
    [PROTOCOL] => 1
    [LANG] => en
    [APP_SID] => cf9799131da897ead1b2579024a13be2
    [AUTH_ID] => 7c3a7166007e9c94001e30ba00000001f0f10716b4e9d02c8f735ae61d09b4f2
    [AUTH_EXPIRES] => 3600
    [REFRESH_ID] => 6b299966007e9c94001e30ba00000001f0f107a5c81f6b3d290e74fca83b5e10
    [SERVER_ENDPOINT] => https://oauth.bitrix.info/rest/
    [APPLICATION_TOKEN] => ec1b2074a9d3f5c81b6e40d27a95cf38
    [APPLICATION_SCOPE] => crm,placement
    [member_id] => d897063e1ce7c5eb9f04b9751eef5915
    [status] => L
    [PLACEMENT] => CRM_DEAL_DETAIL_TOOLBAR
    [PLACEMENT_OPTIONS] => {"ID":"8061","URI":"\/crm\/deal\/details\/8061\/?any=details%2F8061%2F"}
)

```

{% include [Note on required parameters](../../../_includes/required.md) %}

{% include notitle [Description of Standard Data](../_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

The `PLACEMENT_OPTIONS` value is passed as a JSON string with the object identifier.

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Parameter** | **Description** ||
|| **ID*** or **ENTITY_ID*** 
[`string`](../../data-types.md) | Identifier of the CRM object for which the widget was opened.

For a lead, deal, contact, company, estimate, new invoice, or custom object type item, use [crm.item.get](../../crm/universal/crm-item-get.md), specifying `entityTypeId` and `id`.

The key name depends on the object type: for a lead, deal, contact, and company the identifier arrives in the `ID` key, and for an estimate, new invoice, and custom object type in the `ENTITY_ID` key.

The object type identifier does not arrive as a separate key. For a custom object type, take it from the `PLACEMENT` parameter value: for the `CRM_DYNAMIC_183_DETAIL_TOOLBAR` code, the type identifier is `183`

||
|#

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
        "PLACEMENT": "CRM_DEAL_DETAIL_TOOLBAR",
        "HANDLER": "https://your-domain.com/widgets/crm-detail-toolbar-handler.php",
        "TITLE": "My deal card item",
        "LANG_ALL": {
          "en": {
            "TITLE": "My deal card item"
          },
          "de": {
            "TITLE": "Mein Deal-Kartenelement"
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
          PLACEMENT: 'CRM_DEAL_DETAIL_TOOLBAR',
          HANDLER: 'https://your-domain.com/widgets/crm-detail-toolbar-handler.php',
          TITLE: 'My deal card item',
          LANG_ALL: {
            en: {
              TITLE: 'My deal card item',
            },
            de: {
              TITLE: 'Mein Deal-Kartenelement',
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
      async function bindCrmDealDetailToolbar() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'CRM_DEAL_DETAIL_TOOLBAR',
              HANDLER: 'https://your-domain.com/widgets/crm-detail-toolbar-handler.php',
              TITLE: 'My deal card item',
              LANG_ALL: {
                en: {
                  TITLE: 'My deal card item',
                },
                de: {
                  TITLE: 'Mein Deal-Kartenelement',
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

      document.addEventListener('DOMContentLoaded', bindCrmDealDetailToolbar)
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
                    'PLACEMENT' => 'CRM_DEAL_DETAIL_TOOLBAR',
                    'HANDLER' => 'https://your-domain.com/widgets/crm-detail-toolbar-handler.php',
                    'TITLE' => 'My deal card item',
                    'LANG_ALL' => [
                        'en' => [
                            'TITLE' => 'My deal card item',
                        ],
                        'de' => [
                            'TITLE' => 'Mein Deal-Kartenelement',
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
            PLACEMENT: 'CRM_DEAL_DETAIL_TOOLBAR',
            HANDLER: 'https://your-domain.com/widgets/crm-detail-toolbar-handler.php',
            TITLE: 'My deal card item',
            LANG_ALL: {
                en: { TITLE: 'My deal card item' },
                de: { TITLE: 'Mein Deal-Kartenelement' }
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
            'PLACEMENT' => 'CRM_DEAL_DETAIL_TOOLBAR',
            'HANDLER' => 'https://your-domain.com/widgets/crm-detail-toolbar-handler.php',
            'TITLE' => 'My deal card item',
            'LANG_ALL' => [
                'en' => [
                    'TITLE' => 'My deal card item',
                ],
                'de' => [
                    'TITLE' => 'Mein Deal-Kartenelement',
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
    	"PLACEMENT": "CRM_DEAL_DETAIL_TOOLBAR",
    	"HANDLER":   "https://your-domain.com/widgets/crm-detail-toolbar-handler.php",
    	"TITLE":     "My deal card item",
    	"LANG_ALL": b24.Params{
    		"en": b24.Params{
    			"TITLE": "My deal card item",
    		},
    		"de": b24.Params{
    			"TITLE": "Mein Deal-Kartenelement",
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
        "PLACEMENT": "CRM_DEAL_DETAIL_TOOLBAR",
        "HANDLER": "https://app.example/widgets/crm-detail-toolbar-handler.php",
        "TITLE": "My deal card item",
        "LANG_ALL": {
            "en": {"TITLE": "My deal card item"},
            "de": {"TITLE": "Mein Deal-Kartenelement"}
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
|#

Other registration error codes are listed in the "Possible Error Codes" section of the [placement.bind](../placement-bind.md) page.

## Continue Your Learning

- [{#T}](./index.md)
- [{#T}](./detail-tab.md)
- [{#T}](./list-toolbar.md)
- [{#T}](../placement-bind.md)
- [{#T}](../ui-interaction/index.md)
- [{#T}](../../../settings/interactivity/index.md)
- [{#T}](../bx24-widget-methods.md)