# Add site landing.site.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "create" access permission for sites

The method `landing.site.add` creates a new unpublished site and returns its identifier. To publish the site, call the [landing.site.publication](./landing-site-publication.md) method.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../data-types.md) | Internal scope of landings. It is not related to the REST scope `landing` in the method name.

For `GROUP` and `KNOWLEDGE`, the value of `scope` must match the value of `fields.TYPE`. For the main page, pass `VIBE` or the legacy value `MAINPAGE` in `scope` [(detailed description)](#type-scope) ||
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
[`string`](../../data-types.md) | Symbolic code of the site. If an empty string is passed, the code will be generated from the `TITLE` field. For codes that consist only of digits, a prefix `site` will be automatically added.

If such a value already exists in the domain, a numeric suffix will be added, for example, `code2` or `code3` ||
|| **TYPE**
[`string`](../../data-types.md) | Type of the site. Default is `PAGE`. Supported types are `PAGE`, `STORE`, `SMN`, `KNOWLEDGE`, `GROUP`, `VIBE`.

The value must correspond to the `scope` parameter [(detailed description)](#type-scope). If you pass `MAINPAGE` in `TYPE`, the method returns the `ACCESS_DENIED` error ||
|| **DOMAIN_ID**
[`integer`](../../data-types.md) \| [`string`](../../data-types.md) | Domain of the site. The value depends on the platform.

For Bitrix24, specify the domain name of the site. If the parameter is not filled or an empty string is passed, Bitrix24 generates a domain for a site or store based on the system template. Knowledge bases, group sites, and the main page do not get a separate domain: the `DOMAIN_ID` field is `0`.

For 1C-Bitrix: Site Management, you need to pass the identifier of an already existing domain. Domain name as a string is not supported, the method will return an error ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the site, up to `255` characters ||
|| **XML_ID**
[`string`](../../data-types.md) | External identifier, up to `255` characters ||
|| **ADDITIONAL_FIELDS**
[`object`](../../data-types.md) | Additional fields of the site, for example, `{"THEME_USE": "Y", "THEME_COLOR": "#ff6366"}`. Available codes and values are described in the article [Additional Website Fields](./additional-fields.md) ||
|#

### Correspondence between TYPE and scope {#type-scope}

Site types and rules for selecting the `scope` parameter are described in the article [Working with site types and scopes](../types.md).

#|
|| **fields.TYPE** | **scope in request** | **When to use** ||
|| `PAGE`, `STORE`, `SMN` | do not pass | Site or store when the `scope` parameter is not passed ||
|| `GROUP` | `GROUP` | Group site ||
|| `KNOWLEDGE` | `KNOWLEDGE` | Knowledge base ||
|| `VIBE` | `VIBE` or `MAINPAGE` | Main page or vibe ||
|#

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
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.site.add.json"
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
      "https://**put.your-domain-here**/rest/landing.site.add.json"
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
            TITLE: 'Company knowledge base',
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
                TITLE: 'Company knowledge base',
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
                "TITLE": "Company knowledge base",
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
|| **Code** | **Description** ||
|| `MISSING_PARAMS` | The required parameter `fields` is not passed ||
|| `ACCESS_DENIED` | Access to create a site is denied: insufficient rights to create a site or an unavailable `TYPE` for the current scope is passed ||
|| `SITE_LIMIT_REACHED` | Site limit reached: the tariff or license does not allow creating another site ||
|| `DOMAIN_NOT_FOUND` | Domain does not exist ||
|| `DOMAIN_IS_INCORRECT` | The site address is entered incorrectly: an incorrect format of the domain name is passed ||
|| `DOMAIN_EXIST_TRASH` | The domain is already linked to a site in the trash: first unlink the domain from the site in the trash ||
|| `DOMAIN_DISABLE` | The word bitrix cannot be used in the domain: restriction for domains in Bitrix24 ||
|| `DOMAIN_EXIST` | Such a domain already exists: the domain is already taken ||
|| `SLASH_IS_NOT_ALLOWED` | Slash is not allowed in the site address: the character `/` is passed in the middle of `fields.CODE`. The method removes slashes at the beginning and end of the code itself ||
|| `WRONG_CODE_CHARS` | `fields.CODE` contains forbidden characters: single, double, or back quotes, `$`, `\`, `<`, `>`, parentheses or curly braces, control characters ||
|| `CONTROLLER_ERROR_BADRESPONSE` | Unrecognized response from the registration service: error from the external domain registration service ||
|| `CONTROLLER_ERROR_BADLICENSE` | License expired or key is incorrect ||
|| `CONTROLLER_ERROR_<ERROR_CODE>` | Error from the external domain registration service: the error code depends on the response from the domain registration controller ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-get-list.md)
- [{#T}](./landing-site-delete.md)