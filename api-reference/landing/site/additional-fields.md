# Additional Website Fields

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Additional website fields are passed in the `ADDITIONAL_FIELDS` object when calling the methods [landing.site.add](./landing-site-add.md) and [landing.site.update](./landing-site-update.md).

Filled values can be retrieved using the method [landing.site.getadditionalfields](./landing-site-get-additional-fields.md).

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can retrieve the fields: a user with the "view" access permission for sites. Changing the fields requires the "edit settings" access permission for the site

{% note info "" %}

For recording, use the field codes in the `ADDITIONAL_FIELDS` object, for example:

```json
{
    "ADDITIONAL_FIELDS": {
        "THEME_CODE": "1construction",
        "BACKGROUND_USE": "Y",
        "BACKGROUND_COLOR": "#f4f7fb"
    }
}
```

{% endnote %}

## What You Need to Know

- A field code consists of the settings group code and the parameter code joined by `_`, for example `THEME_CODE`, `BACKGROUND_COLOR`.
- All values are passed as strings, except for fields of the `integer` type and arrays indicated in the tables.
- For flag fields, the values `Y` and `N` are used.
- By default, fields outside the [store settings](#settings) are not set and are not saved until they are passed, and the `landing.site.getadditionalfields` method does not return them. "Default" in the description of such a field is the value the website uses while the field is not set.
- The `*_USE` and `UP_SHOW` flags without a value work as `N`. Exceptions:
  - `SPEED_USE_LAZY`, `SPEED_USE_WEBPACK`, and `COPYRIGHT_SHOW` without a value work as `Y`, and you can disable them only with the `N` value
  - `B24BUTTON_USE` without a value: the widget is connected if the `B24BUTTON_CODE` field is filled
- The set of fields depends on the website type, plan, and installed modules. In special [scopes](../types.md), some groups are unavailable, and the methods silently skip the fields of these groups:
  - `KNOWLEDGE` and `GROUP` — `B24BUTTON_*`, `COOKIES_*`, `COPYRIGHT_*`, `CSSBLOCK_*`, `FAVICON_*`, `GACOUNTER_*`, `GTM_*`, `HEADBLOCK_*`, `METAGOOGLEVERIFICATION_*`, `METAMAIN_*`, `METAROBOTS_*`, `METAYANDEXVERIFICATION_*`, `PIXELFB_*`, `PIXELVK_*`, `ROBOTS_*`, `SETTINGS_*`, `SPEED_*`, `YACOUNTER_*`
  - `VIBE` — the same groups, as well as `THEMEFONTS_*`, `TRANSITION_*`, and `UP_*`
- The `landing.site.update` method changes only the codes passed in `ADDITIONAL_FIELDS`, and the other additional fields are retained.
- Field values are not validated. The `landing.site.add` and `landing.site.update` methods silently skip an unknown field code and save an invalid value of an enumerated field as is without returning an error. A website with such a value may not work as expected, so after recording, check the fields with the `landing.site.getadditionalfields` method.
- The SEO and meta tag fields `METAMAIN_*`, `METAOG_*`, `METAROBOTS_INDEX` are described in the article [Additional Page Fields](../page/additional-fields.md).
- The file fields `BACKGROUND_PICTURE` and `FAVICON_PICTURE` accept a file identifier when recorded. When read with the `landing.site.getadditionalfields` method from an application, the file URL is returned, and when called via a webhook, the file identifier is returned.
- In fields with HTML code, for example `HEADBLOCK_CODE` and `METAGOOGLEVERIFICATION_META`, when called via a webhook, the account security filter may modify tags: `<script>` is saved as `<sc ript>`, `<meta` as `<met a`. Such code does not work on the website, so after recording, check the value with the `landing.site.getadditionalfields` method.

## Example of Writing and Reading Fields

The request changes the body text font and enables the back-to-top button for the website with the identifier `333` using the [landing.site.update](./landing-site-update.md) method. The other additional fields of the website do not change.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "id": 333,
        "fields": {
          "ADDITIONAL_FIELDS": {
            "THEMEFONTS_CODE": "Roboto",
            "UP_SHOW": "Y"
          }
        }
      }' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "id": 333,
        "fields": {
          "ADDITIONAL_FIELDS": {
            "THEMEFONTS_CODE": "Roboto",
            "UP_SHOW": "Y"
          }
        },
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/landing.site.update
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
        method: 'landing.site.update',
        params: {
          id: 333,
          fields: {
            ADDITIONAL_FIELDS: {
              THEMEFONTS_CODE: 'Roboto',
              UP_SHOW: 'Y',
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        // Values are not validated: read the fields back with landing.site.getadditionalfields
        console.info('Site updated:', response.getData()!.result)
      }
    } catch (error) {
      console.error(error)
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.update(
            bitrix_id=333,
            fields={
                "ADDITIONAL_FIELDS": {
                    "THEMEFONTS_CODE": "Roboto",
                    "UP_SHOW": "Y",
                },
            },
        ).response
        print(bitrix_response.result)
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'landing.site.update',
                [
                    'id' => 333,
                    'fields' => [
                        'ADDITIONAL_FIELDS' => [
                            'THEMEFONTS_CODE' => 'Roboto',
                            'UP_SHOW' => 'Y',
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating site: ' . $e->getMessage();
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 333,
        "fields": {
            "ADDITIONAL_FIELDS": {"THEMEFONTS_CODE": "Roboto", "UP_SHOW": "Y"}
        }
    });
    let result: Value = client.call_json("landing.site.update", &params).await?;
    ```

{% endlist %}

The method returns `"result": true`. The response of the [landing.site.getadditionalfields](./landing-site-get-additional-fields.md) method for this website after recording contains the filled website fields and the `SETTINGS_*` fields with default values:

```json
{
    "result": {
        "BACKGROUND_USE": "Y",
        "BACKGROUND_COLOR": "#f4f7fb",
        "SETTINGS_HIDE_NOT_AVAILABLE": "L",
        "SETTINGS_HIDE_NOT_AVAILABLE_OFFERS": "N",
        "SETTINGS_PRODUCT_SUBSCRIPTION": "Y",
        "SETTINGS_USE_PRODUCT_QUANTITY": "Y",
        "SETTINGS_DISPLAY_COMPARE": "Y",
        "SETTINGS_PRICE_CODE": ["BASE"],
        "SETTINGS_USE_PRICE_COUNT": "N",
        "SETTINGS_SHOW_PRICE_COUNT": 1,
        "SETTINGS_CURRENCY_ID": "EUR",
        "SETTINGS_PRICE_VAT_INCLUDE": "Y",
        "SETTINGS_SHOW_OLD_PRICE": "Y",
        "SETTINGS_SHOW_DISCOUNT_PERCENT": "Y",
        "SETTINGS_USE_ENHANCED_ECOMMERCE": "Y",
        "SETTINGS_DATA_LAYER_NAME": "dataLayer",
        "SETTINGS_BRAND_PROPERTY": "BRAND_REF",
        "SETTINGS_CART_POSITION": "BL",
        "THEME_CODE": "1construction",
        "THEMEFONTS_CODE": "Roboto",
        "UP_SHOW": "Y"
    },
    "time": {
        "start": 1796928471,
        "finish": 1796928471.119262,
        "duration": 0.1192619800567627,
        "processing": 0,
        "date_start": "2026-12-10T19:47:51+01:00",
        "date_finish": "2026-12-10T19:47:51+01:00",
        "operating_reset_at": 1796929020,
        "operating": 0
    }
}
```

If there is no website with this `id`, the user does not have the "edit settings" access permission for the website, or the website does not belong to the passed `scope`, the `landing.site.update` method does not save the fields and returns HTTP status 400:

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Site edit access was denied."
}
```

Other recording errors are listed on the [landing.site.update](./landing-site-update.md) method page.

## Theme and Fonts

#|
|| **Field**
`type` | **Description** ||
|| **THEME_CODE**
[`string`](../../data-types.md) | The color theme code of the website, for example `1construction`. Available values are listed in the article [Page Color Themes](../page/color-themes.md) ||
|| **THEME_USE**
[`string`](../../data-types.md) | Custom color palette flag: `Y` or `N`. At the website level, the theme is applied regardless of the flag: if `THEME_COLOR` is filled, this color is used, otherwise the color of the `THEME_CODE` theme. The flag is taken into account only in the [additional page fields](../page/additional-fields.md) ||
|| **THEME_COLOR**
[`string`](../../data-types.md) | Custom theme color in HEX format, for example `#34bcf2` ||
|| **THEMEFONTS_USE**
[`string`](../../data-types.md) | Custom font settings flag: `Y` or `N`. At the website level, the `THEMEFONTS_*` fields are applied regardless of the flag, at the page level — only with `Y` ||
|| **THEMEFONTS_CODE**
[`string`](../../data-types.md) | Name of the main text font, for example `Open Sans`, `Roboto`, `Roboto Slab`, `Montserrat`, `PT Sans`. Default is `Open Sans` ||
|| **THEMEFONTS_CODE_H**
[`string`](../../data-types.md) | Name of the heading font in the same format as `THEMEFONTS_CODE`. Default is `Open Sans` ||
|| **THEMEFONTS_SIZE**
[`string`](../../data-types.md) | Base text size: `0.92857` — small, `1` — medium, `1.14286` — large. Default is `1` ||
|| **THEMEFONTS_COLOR**
[`string`](../../data-types.md) | Color of the main text in HEX format, for example `#000000` ||
|| **THEMEFONTS_COLOR_H**
[`string`](../../data-types.md) | Color of headings in HEX format, for example `#000000` ||
|| **THEMEFONTS_LINE_HEIGHT**
[`string`](../../data-types.md) | Line height: `0.7`, `0.8`, `0.9`, `1`, `1.1`, `1.2`, `1.3`, `1.4`, `1.5`, `1.6`, `1.7`, `1.8`, `2`. Default is `1.6` ||
|| **THEMEFONTS_FONT_WEIGHT**
[`string`](../../data-types.md) | Font weight of the main text: from `100` to `900` in increments of `100`. Default is `400` ||
|| **THEMEFONTS_FONT_WEIGHT_H**
[`string`](../../data-types.md) | Font weight of headings: from `100` to `900` in increments of `100`. Default is `400` ||
|#

## Bitrix24 Widget

#|
|| **Field**
`type` | **Description** ||
|| **B24BUTTON_USE**
[`string`](../../data-types.md) | Enable the Bitrix24 widget: `Y` or `N` ||
|| **B24BUTTON_CODE**
[`string`](../../data-types.md) | URL of the Bitrix24 widget script, for example `https://cdn-com.bitrix24.com/b123456/crm/site_button/loader_3_abcdef.js`. It can be obtained in the widget settings in CRM. The `N` value means no widget is selected ||
|| **B24BUTTON_COLOR**
[`string`](../../data-types.md) | Source of the widget color: `site` — website theme color, `button` — color from the widget settings, `custom` — color from `B24BUTTON_COLOR_VALUE`. Without a value, works as `site` ||
|| **B24BUTTON_COLOR_VALUE**
[`string`](../../data-types.md) | Custom widget color in HEX format. Used if `B24BUTTON_COLOR = custom`. Default is `#03c1fe` ||
|#

## Back to Top Button

#|
|| **Field**
`type` | **Description** ||
|| **UP_SHOW**
[`string`](../../data-types.md) | Show the back to top button: `Y` or `N` ||
|#

## Website Background

#|
|| **Field**
`type` | **Description** ||
|| **BACKGROUND_USE**
[`string`](../../data-types.md) | Enable website background settings: `Y` or `N` ||
|| **BACKGROUND_PICTURE**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) | Background image of the website. When recorded, the file identifier is passed. When read from an application, the file URL is returned, and when called via a webhook, the file identifier is returned, for example `"27849"` ||
|| **BACKGROUND_POSITION**
[`string`](../../data-types.md) | Background image display mode: `center` — full screen, `repeat` — tiled, `center_repeat_y` — fit to width, `no_repeat` — no repeat. Without a value, works as `center_repeat_y` ||
|| **BACKGROUND_COLOR**
[`string`](../../data-types.md) | Background color of the website in HEX format, for example `#ffffff` ||
|#

## Analytics

Analytics fields are not available on all plans. If analytics integrations are not available on your plan, enabling these fields will not activate counters.

#|
|| **Field**
`type` | **Description** ||
|| **GACOUNTER_USE**
[`string`](../../data-types.md) | Enable Google Analytics: `Y` or `N` ||
|| **GACOUNTER_COUNTER**
[`string`](../../data-types.md) | Identifier of the old format counter `UA-...`. For the current GA4 counter, use the field `GACOUNTER_COUNTER_GA4` ||
|| **GACOUNTER_COUNTER_GA4**
[`string`](../../data-types.md) | Identifier of the Google Analytics 4 counter in the format `G-...` ||
|| **GACOUNTER_SEND_CLICK**
[`string`](../../data-types.md) | Send click events: `Y` or `N` ||
|| **GACOUNTER_CLICK_TYPE**
[`string`](../../data-types.md) | What data to send in the click event: `href` — link address, `text` — link text. Without a value, works as `text` ||
|| **GACOUNTER_SEND_SHOW**
[`string`](../../data-types.md) | Send block show events: `Y` or `N` ||
|| **GTM_USE**
[`string`](../../data-types.md) | Enable Google Tag Manager: `Y` or `N` ||
|| **GTM_COUNTER**
[`string`](../../data-types.md) | Identifier of the Google Tag Manager container ||
|| **PIXELFB_USE**
[`string`](../../data-types.md) | Enable Facebook pixel: `Y` or `N` ||
|| **PIXELFB_COUNTER**
[`string`](../../data-types.md) | Identifier of the Facebook pixel ||
|| **PIXELVK_USE**
[`string`](../../data-types.md) | Enable the regional social network pixel: `Y` or `N` ||
|| **PIXELVK_COUNTER**
[`string`](../../data-types.md) | Identifier of the regional social network pixel, for example `VK-AAAA-123456-BBBBB` ||
|#

## Maps

#|
|| **Field**
`type` | **Description** ||
|| **GMAP_USE**
[`string`](../../data-types.md) | Enable Google Maps API: `Y` or `N` ||
|| **GMAP_CODE**
[`string`](../../data-types.md) | Google Maps API key. Maps are connected only if `GMAP_USE = Y` and this field is filled ||
|| **YMAP_USE**
[`string`](../../data-types.md) | Enable the regional maps provider API: `Y` or `N` ||
|| **YMAP_CODE**
[`string`](../../data-types.md) | API key of the regional maps provider. Maps are connected only if `YMAP_USE = Y` and this field is filled ||
|#

## Website View

#|
|| **Field**
`type` | **Description** ||
|| **VIEW_USE**
[`string`](../../data-types.md) | Enable a custom view for the website pages: `Y` or `N` ||
|| **VIEW_TYPE**
[`string`](../../data-types.md) | Type of view: `no` — no margins, `ltr` — top and side margins, `all` — margins on all sides, `mobile` — for mobile devices, `adaptive` — adaptive container. Applied if `VIEW_USE = Y`. Without a value, works as `no` ||
|#

## Site Ownership Verification

These fields set the meta tag that webmaster services use to verify site ownership. The meta tag is output on the website only if the value matches the format from the field description.

#|
|| **Field**
`type` | **Description** ||
|| **METAGOOGLEVERIFICATION_USE**
[`string`](../../data-types.md) | Enable the Google Search Console meta tag: `Y` or `N` ||
|| **METAGOOGLEVERIFICATION_META**
[`string`](../../data-types.md) | Google Search Console meta tag in the `<meta name="google-site-verification" content="code" />` format. The code can contain Latin letters, digits, `_`, and `-` ||
|| **METAYANDEXVERIFICATION_USE**
[`string`](../../data-types.md) | Enable the meta tag of the regional webmaster service: `Y` or `N` ||
|| **METAYANDEXVERIFICATION_META**
[`string`](../../data-types.md) | Meta tag of the regional webmaster service in the `<meta name="yandex-verification" content="code" />` format. The code can contain Latin letters, digits, `_`, and `-` ||
|#

## Robots.txt

#|
|| **Field**
`type` | **Description** ||
|| **ROBOTS_USE**
[`string`](../../data-types.md) | Enable custom `robots.txt`: `Y` or `N` ||
|| **ROBOTS_CONTENT**
[`string`](../../data-types.md) | Content of the custom `robots.txt` ||
|#

## Custom Code

The fields `HEADBLOCK_*` are not available on all plans.

#|
|| **Field**
`type` | **Description** ||
|| **HEADBLOCK_USE**
[`string`](../../data-types.md) | Enable custom HTML or JavaScript in `head`: `Y` or `N` ||
|| **HEADBLOCK_CODE**
[`string`](../../data-types.md) | Arbitrary HTML or JavaScript added to the website's `head` ||
|| **CSSBLOCK_USE**
[`string`](../../data-types.md) | Enable custom CSS: `Y` or `N` ||
|| **CSSBLOCK_CODE**
[`string`](../../data-types.md) | Arbitrary CSS code for the website ||
|| **CSSBLOCK_FILE**
[`string`](../../data-types.md) | URL of an external CSS file, for example `https://example.com/styles.css`. The file is included on the website pages with the `<link rel="stylesheet">` tag ||
|#

## Icon and Page Transition

#|
|| **Field**
`type` | **Description** ||
|| **FAVICON_PICTURE**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) | Website icon in the browser tab. When recording, pass the file identifier. When read from an application, the file URL is returned, and when called via a webhook, the file identifier is returned ||
|| **TRANSITION_COLOR**
[`string`](../../data-types.md) | Background color for the page transition animation of the website in HEX format, for example `#ffffff` ||
|#

## Cookies and Bitrix24 Copyright

#|
|| **Field**
`type` | **Description** ||
|| **COOKIES_USE**
[`string`](../../data-types.md) | Show the cookies banner: `Y` or `N` ||
|| **COOKIES_AGREEMENT_ID**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) | Identifier of the agreement whose text the cookies banner shows. The list of agreements is returned by the [userconsent.agreement.list](../../user-consent/user-consent-agreement-list.md) method ||
|| **COOKIES_COLOR_BG**
[`string`](../../data-types.md) | Background color of the cookies banner in HEX format. Default is `#03c1fe` ||
|| **COOKIES_COLOR_TEXT**
[`string`](../../data-types.md) | Text color of the cookies banner in HEX format. Default is `#fff` ||
|| **COOKIES_POSITION**
[`string`](../../data-types.md) | Position of the cookies banner: `bottom_left` — bottom left, `bottom_right` — bottom right. Default is `bottom_left` ||
|| **COOKIES_MODE**
[`string`](../../data-types.md) | Cookies banner mode: `A` — visitor consent is required, `I` — only a notice about cookie collection. Default is `A` ||
|| **COPYRIGHT_SHOW**
[`string`](../../data-types.md) | Show the "Powered by Bitrix24" text: `Y` or `N`. Not all plans allow disabling the text ||
|| **COPYRIGHT_CODE**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) | Service number of the text variant from `1` to `32`. Bitrix24 selects it randomly and saves it itself, you do not need to pass this field ||
|#

## Loading Speed

#|
|| **Field**
`type` | **Description** ||
|| **SPEED_USE_LAZY**
[`string`](../../data-types.md) | Defer image loading: `Y` or `N` ||
|| **SPEED_USE_WEBPACK**
[`string`](../../data-types.md) | Optimize page loading time by bundling resources: `Y` or `N` ||
|| **SPEED_ASSETS**
[`string`](../../data-types.md) | Service field with the list of resources for optimization. You do not need to pass it ||
|#

## Store Settings {#settings}

The `SETTINGS_*` fields set the parameters of the store showcase and cart. The `landing.site.getadditionalfields` method returns most of them with default values for a website of any type, even if the fields were not filled. Fields with an empty default value, for example `SETTINGS_SECTION_ID`, are not included in the response.

#|
|| **Field**
`type` | **Description** ||
|| **SETTINGS_SECTION_ID**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) | Identifier of the catalog section whose products are displayed in the showcase. Default is an empty string ||
|| **SETTINGS_HIDE_NOT_AVAILABLE**
[`string`](../../data-types.md) | How to display out-of-stock products: `Y` — do not display, `L` — display at the end of the list, `N` — display together with the others. Default is `L` ||
|| **SETTINGS_HIDE_NOT_AVAILABLE_OFFERS**
[`string`](../../data-types.md) | Hide out-of-stock product variants: `Y` or `N`. Default is `N` ||
|| **SETTINGS_PRODUCT_SUBSCRIPTION**
[`string`](../../data-types.md) | Allow subscription to product arrival notifications: `Y` or `N`. Default is `Y` ||
|| **SETTINGS_USE_PRODUCT_QUANTITY**
[`string`](../../data-types.md) | Show product quantity selection: `Y` or `N`. Default is `Y` ||
|| **SETTINGS_ADD_TO_BASKET_ACTION**
[`string`](../../data-types.md) | Action of the add-to-cart button. Only one value is supported, `AUTO` — the default action ||
|| **SETTINGS_DISPLAY_COMPARE**
[`string`](../../data-types.md) | Show product comparison: `Y` or `N`. Default is `Y` ||
|| **SETTINGS_PRICE_CODE**
[`string[]`](../../data-types.md) | Codes of price types displayed in the showcase. Default is `["BASE"]` ||
|| **SETTINGS_CURRENCY_ID**
[`string`](../../data-types.md) | Showcase currency code, for example `EUR`. Default is the Bitrix24 base currency ||
|| **SETTINGS_PRICE_VAT_INCLUDE**
[`string`](../../data-types.md) | Include VAT in the price: `Y` or `N`. Default is `Y` ||
|| **SETTINGS_SHOW_OLD_PRICE**
[`string`](../../data-types.md) | Show the old price: `Y` or `N`. Default is `Y` ||
|| **SETTINGS_SHOW_DISCOUNT_PERCENT**
[`string`](../../data-types.md) | Show the discount percentage: `Y` or `N`. Default is `Y` ||
|| **SETTINGS_USE_PRICE_COUNT**
[`string`](../../data-types.md) | Use prices with quantity ranges: `Y` or `N`. Default is `N` ||
|| **SETTINGS_SHOW_PRICE_COUNT**
[`integer`](../../data-types.md) | Product quantity for which the price is displayed. Default is `1` ||
|| **SETTINGS_USE_ENHANCED_ECOMMERCE**
[`string`](../../data-types.md) | Send e-commerce data to `dataLayer`: `Y` or `N`. Default is `Y` ||
|| **SETTINGS_DATA_LAYER_NAME**
[`string`](../../data-types.md) | Name of the e-commerce data container. Default is `dataLayer` ||
|| **SETTINGS_BRAND_PROPERTY**
[`string`](../../data-types.md) | Code of the product property with the brand. Default is `BRAND_REF` ||
|| **SETTINGS_CART_POSITION**
[`string`](../../data-types.md) | Position of the cart button on the page: `TL` — top left, `TC` — top center, `TR` — top right, `CL` — center left, `CR` — center right, `BL` — bottom left, `BC` — bottom center, `BR` — bottom right. Default is `BL` ||
|| **SETTINGS_AGREEMENT_USE**
[`string`](../../data-types.md) | Request buyer consent at checkout: `Y` or `N`. Without a value, works as `Y` if an agreement is set in `SETTINGS_AGREEMENT_ID` or `SETTINGS_AGREEMENTS`, otherwise as `N`. With `N`, the agreements are reset ||
|| **SETTINGS_AGREEMENTS**
[`object[]`](../../data-types.md) | List of agreements shown at checkout, for example `[{"ID": 30, "CHECKED": "Y", "REQUIRED": "N"}]`. Elements with an empty or duplicate `ID` are not saved [(detailed description)](#agreements) ||
|| **SETTINGS_AGREEMENT_ID**
[`integer`](../../data-types.md) | Identifier of the agreement for checkout. Default is `0`. To set several agreements, use `SETTINGS_AGREEMENTS` ||
|#

### Agreement Object {#agreements}

#|
|| **Field**
`type` | **Description** ||
|| **ID**
[`integer`](../../data-types.md) | Agreement identifier. The list of agreements is returned by the [userconsent.agreement.list](../../user-consent/user-consent-agreement-list.md) method ||
|| **CHECKED**
[`string`](../../data-types.md) | Whether the consent checkbox is checked by default: `Y` or `N`. Any value other than `Y` is saved as `N` ||
|| **REQUIRED**
[`string`](../../data-types.md) | Whether consent is required to place an order: `Y` or `N`. Any value other than `Y` is saved as `N` ||
|#

## Continue Learning

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-get-additional-fields.md)
- [{#T}](./base-fields.md)
- [{#T}](../page/additional-fields.md)
- [{#T}](../page/color-themes.md)