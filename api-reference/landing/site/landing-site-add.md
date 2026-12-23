# Add site landing.site.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "create" access permission for sites

The method `landing.site.add` creates an unpublished site and returns its identifier.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../data-types.md) | Internal scope of landings. It is not related to the REST scope `landing` in the method name.

Possible values: `KNOWLEDGE`, `GROUP`, `VIBE`, or the legacy value `MAINPAGE`. For sites of the `PAGE`, `STORE`, and `SMN` types, do not pass the parameter, for `VIBE`, either do not pass it or pass `VIBE` or `MAINPAGE`. For the `KNOWLEDGE` and `GROUP` knowledge bases, pass a `scope` that matches `fields.TYPE` [(detailed description)](../types.md) ||
|| **fields***
[`object`](../../data-types.md) | Set of fields for the new site [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **TITLE***
[`string`](../../data-types.md) | Title of the site, up to `255` characters ||
|| **CODE***
[`string`](../../data-types.md) | Symbolic code of the site. The key is required: without it, the method returns the `BX_EMPTY_REQUIRED` error. If an empty string is passed, the code will be generated from the `TITLE` field by transliteration, for example `my_shop` for the title `My shop`. For codes that consist only of digits, a prefix `site` will be automatically added. A code longer than `253` characters is truncated to `253` characters.

If such a value already exists in the domain, a numeric suffix will be added, for example, `code2` or `code3` ||
|| **TYPE**
[`string`](../../data-types.md) | Type of the site. Default is `PAGE`. Supported types are `PAGE`, `STORE`, `SMN`, `KNOWLEDGE`, `GROUP`, `VIBE`.

The value must be available in the passed `scope`: without `scope` — `PAGE`, `STORE`, `SMN`, or `VIBE`, with `scope` — only the type equal to `scope`. Otherwise, the method returns the `ACCESS_DENIED` error. The `MAINPAGE` value in `TYPE` also leads to the `ACCESS_DENIED` error [(detailed description)](../types.md) ||
|| **DOMAIN_ID**
[`integer`](../../data-types.md) \| [`string`](../../data-types.md) | Domain of the site. The value depends on the platform.

For Bitrix24, specify the domain name of the site. If the parameter is not filled or an empty string is passed, Bitrix24 generates a domain for a site or store based on the system template. Knowledge bases, group knowledge bases, and the main page do not get a separate domain: the `DOMAIN_ID` field is `0`. If a value that is not a domain name is passed, for example a numeric domain identifier, the method returns the `DOMAIN_IS_INCORRECT` error.

For 1C-Bitrix: Site Management, you need to pass the identifier of an already existing domain. If a domain name or the identifier of a non-existent domain is passed, the method returns the `DOMAIN_NOT_FOUND` error ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the site, up to `255` characters ||
|| **XML_ID**
[`string`](../../data-types.md) | External identifier, up to `255` characters ||
|| **ADDITIONAL_FIELDS**
[`object`](../../data-types.md) | Additional fields of the site, for example, `{"THEME_USE": "Y", "THEME_COLOR": "#ff6366"}`. Available codes and values are described in the article [Additional Website Fields](./additional-fields.md) ||
|| **LANG**
[`string`](../../data-types.md) | Two-letter code of the site's language zone, for example `en`, `de`, `fr`. The first two characters of the value are saved, and the language code is not validated ||
|| **TPL_ID**
[`integer`](../../data-types.md) | Identifier of the [view template](../template/index.md) of the site. The list of templates is returned by the [landing.template.getList](../template/landing-template-get-list.md) method. The template's existence is not checked ||
|| **LANDING_ID_INDEX**
[`integer`](../../data-types.md) | Identifier of the site page that will be the home page ||
|| **LANDING_ID_404**
[`integer`](../../data-types.md) | Identifier of the `404` error page ||
|| **LANDING_ID_503**
[`integer`](../../data-types.md) | Identifier of the `503` error page ||
|#

A new site has no pages yet, and the method does not check whether the pages in `LANDING_ID_INDEX`, `LANDING_ID_404`, and `LANDING_ID_503` exist. Therefore, these fields are usually set after creating the pages with the [landing.site.update](./landing-site-update.md) method. The method ignores the `ACTIVE`, `SPECIAL`, and `TPL_CODE` fields without an error: the site is created unpublished, and you can publish it with the [landing.site.publication](./landing-site-publication.md) method.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "scope": "KNOWLEDGE",
        "fields": {
          "TITLE": "Company Knowledge Base",
          "CODE": "",
          "TYPE": "KNOWLEDGE",
          "DESCRIPTION": "Knowledge base site"
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.add"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "scope": "KNOWLEDGE",
        "fields": {
          "TITLE": "Company Knowledge Base",
          "CODE": "",
          "TYPE": "KNOWLEDGE",
          "DESCRIPTION": "Knowledge base site"
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.add"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'landing.site.add',
        params: {
          scope: 'KNOWLEDGE',
          fields: {
            TITLE: 'Company Knowledge Base',
            CODE: '',
            TYPE: 'KNOWLEDGE',
            DESCRIPTION: 'Knowledge base site',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created site ID:', result)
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
      async function addSite() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.add',
            params: {
              scope: 'KNOWLEDGE',
              fields: {
                TITLE: 'Company Knowledge Base',
                CODE: '',
                TYPE: 'KNOWLEDGE',
                DESCRIPTION: 'Knowledge base site',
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
          console.info('Created site ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addSite)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.add(
            scope="KNOWLEDGE",
            fields={
                "TITLE": "Company Knowledge Base",
                "CODE": "",
                "TYPE": "KNOWLEDGE",
                "DESCRIPTION": "Knowledge base site",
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
        $response = $b24Service
            ->core
            ->call(
                'landing.site.add',
                [
                    'scope' => 'KNOWLEDGE',
                    'fields' => [
                        'TITLE' => 'Company Knowledge Base',
                        'CODE' => '',
                        'TYPE' => 'KNOWLEDGE',
                        'DESCRIPTION' => 'Knowledge base site',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding site: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.add',
        {
            scope: 'KNOWLEDGE',
            fields: {
                TITLE: 'Company Knowledge Base',
                CODE: '',
                TYPE: 'KNOWLEDGE',
                DESCRIPTION: 'Knowledge base site'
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
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'landing.site.add',
        [
            'scope' => 'KNOWLEDGE',
            'fields' => [
                'TITLE' => 'Company Knowledge Base',
                'CODE' => '',
                'TYPE' => 'KNOWLEDGE',
                'DESCRIPTION' => 'Knowledge base site',
            ],
        ]
    );

    if (isset($result['error']))
    {
        echo 'Error: ' . $result['error_description'];
    }
    else
    {
        echo '<pre>';
        print_r($result['result']);
        echo '</pre>';
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "landing.site.add", b24.Params{
    	"scope": "KNOWLEDGE",
    	"fields": b24.Params{
    		"TITLE":       "Company Knowledge Base",
    		"CODE":        "",
    		"TYPE":        "KNOWLEDGE",
    		"DESCRIPTION": "Knowledge base site",
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.site.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "scope": "KNOWLEDGE",
        "fields": {
            "TITLE": "Company Knowledge Base",
            "CODE": "",
            "TYPE": "KNOWLEDGE",
            "DESCRIPTION": "Knowledge base site"
        }
    });
    let result: Value = client.call_json("landing.site.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 159,
    "time": {
        "start": 1773161828,
        "finish": 1773161828.444154,
        "duration": 0.4441540241241455,
        "processing": 0,
        "date_start": "2026-03-10T19:57:08+01:00",
        "date_finish": "2026-03-10T19:57:08+01:00",
        "operating_reset_at": 1773162428,
        "operating": 0.14034819602966309
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Identifier of the created site ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "DOMAIN_IS_INCORRECT",
    "error_description": "The site address is entered incorrectly. You can only use the following characters: \"a-z\", \"0-9\", \"-\", \".\"."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: fields | The required parameter `fields` is not passed ||
|| `400` | `BX_EMPTY_REQUIRED` | The field Site name is required. | The `fields.TITLE` field is not passed or an empty string is passed ||
|| `400` | `BX_EMPTY_REQUIRED` | The field Site address is required. | The `fields.CODE` field is not passed ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The user does not have access to the Sites and Stores section ||
|| `400` | `ACCESS_DENIED` | Site create access was denied. | The user does not have the "create" access permission for sites, or a type unavailable in the current `scope` is passed in `fields.TYPE`, for example `MAINPAGE` ||
|| `400` | `SITE_LIMIT_REACHED` | You can create or publish up to two sites on your current plan. Please upgrade to one of the major plans to manage more sites. | The plan does not allow creating another site of this type ||
|| `400` | `SLASH_IS_NOT_ALLOWED` | The site URL must not include a slash character. | The character `/` is passed in the middle of `fields.CODE`. The method removes slashes at the beginning and end of the code itself ||
|| `400` | `WRONG_CODE_CHARS` | Site address contains forbidden characters. | `fields.CODE` contains forbidden characters: single, double, or back quotes, `$`, `\`, `<`, `>`, parentheses or curly braces, control characters ||
|| `400` | `DOMAIN_IS_INCORRECT` | The site address is incorrect. Only the following characters are possible: "a-z", "0-9", "-", ".". | In Bitrix24, a value that is not a domain name is passed in `fields.DOMAIN_ID`: invalid characters, no domain zone, or a numeric domain identifier ||
|| `400` | `DOMAIN_DISABLE` | You cannot use the word "bitrix" in your domain name. | A domain with the word `bitrix` is passed in `fields.DOMAIN_ID` ||
|| `400` | `DOMAIN_EXIST` | This domain already exists. | The domain from `fields.DOMAIN_ID` is already linked to another site ||
|| `400` | `DOMAIN_EXIST_TRASH` | This domain already exists but assigned to a site currently in the Recycle Bin. Please unassign the site first, then try again. | The domain from `fields.DOMAIN_ID` is linked to a site in the trash ||
|| `400` | `DOMAIN_NOT_FOUND` | Domain does not exist. | In 1C-Bitrix: Site Management, the identifier of a non-existent domain is passed in `fields.DOMAIN_ID` ||
|| `400` | `CONTROLLER_ERROR_BADRESPONSE` | Unknown license server response. | Error from the external domain registration service ||
|| `400` | `CONTROLLER_ERROR_BADLICENSE` | Your license might have expired, or the license key is invalid. | The domain registration service did not accept the license ||
|| `400` | `CONTROLLER_ERROR_<ERROR_CODE>` | Registration service error text | Error from the external domain registration service, the code depends on the service response ||
|| `400` | `SYSTEM_ERROR` | Internal error. See the event log for details. | Internal error while executing the method ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-get-list.md)
- [{#T}](./landing-site-delete.md)
- [{#T}](./landing-site-publication.md)
- [{#T}](../types.md)
- [{#T}](./base-fields.md)
- [{#T}](./additional-fields.md)