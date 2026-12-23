# Update Site landing.site.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "modify settings" access permission for the site

The method `landing.site.update` updates the parameters of the site.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../data-types.md) | Internal scope of the landing. It is not related to the REST scope `landing` in the method name.

Possible values: `KNOWLEDGE`, `GROUP`, `VIBE`, or the legacy value `MAINPAGE`. For sites of the `PAGE`, `STORE`, and `SMN` types, do not pass the parameter, for `VIBE`, either do not pass it or pass `VIBE` or `MAINPAGE`. For the `KNOWLEDGE` and `GROUP` knowledge bases, pass a `scope` that matches the site type [(detailed description)](../types.md).

The `scope` value must match the current site type, not the new `fields.TYPE` value. If the site does not belong to the passed `scope`, the method returns the `ACCESS_DENIED` error ||
|| **id*** 
[`integer`](../../data-types.md) | Identifier of the site.

The site identifier can be obtained using the [landing.site.getList](./landing-site-get-list.md) method or from the result of the [landing.site.add](./landing-site-add.md) method ||
|| **fields*** 
[`object`](../../data-types.md) | Set of fields to update the site [(detailed description)](#fields) ||
|#

### Fields Parameter {#fields}

#| 
|| **Name**
`type` | **Description** ||
|| **TITLE**
[`string`](../../data-types.md) | Title of the site, up to `255` characters ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the site. If an empty string is passed, the code is generated from `TITLE` or from the string `site`.

The code cannot contain `/`, and a code consisting solely of digits receives the prefix `site`, with a maximum length of `253` characters.

The code must be unique within the site domain. How the method handles a code that is already taken depends on whether the `DOMAIN_ID` parameter is passed together with `CODE`:

- `DOMAIN_ID` is not passed, or the identifier of the current site domain is passed — the method adds a numeric suffix to the code, for example `support-portal2`, and saves the site without an error
- `DOMAIN_ID` is passed as a domain name — the method does not add a suffix and returns the `CODE_IS_NOT_UNIQUE` error if the code is taken by another site in the current site domain ||
|| **TYPE**
[`string`](../../data-types.md) | New type of the site. Supported types are `PAGE`, `STORE`, `SMN`, `KNOWLEDGE`, `GROUP`, `VIBE`. The `MAINPAGE` value and other values outside the list lead to the `BX_INVALID_VALUE` error.

Unlike [landing.site.add](./landing-site-add.md), the method does not check the new type against the `scope` parameter: the type changes to any type from the list, for example `PAGE` to `STORE` or `KNOWLEDGE`. After the type change, the site moves to a different `scope`. For example, after changing `PAGE` to `KNOWLEDGE`, the site is not returned by [landing.site.getList](./landing-site-get-list.md) without the `scope` parameter, and subsequent method calls for it must be made with `scope` set to `KNOWLEDGE` [(detailed description)](../types.md) ||
|| **DOMAIN_ID**
[`integer`](../../data-types.md) \| [`string`](../../data-types.md) | Domain of the site. In Bitrix24, the domain name is passed. If the key is not passed or an empty string is passed, the site domain does not change. The `GROUP`, `KNOWLEDGE`, and `VIBE` types do not use a separate domain, so the parameter is not passed. If a value that is not a domain name is passed, for example a numeric domain identifier, the method returns the `DOMAIN_IS_INCORRECT` error.

In 1C-Bitrix: Site Management, provide the identifier of an existing domain. If a domain name or the identifier of a non-existent domain is passed, the method returns the `DOMAIN_NOT_FOUND` error ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the site, up to `255` characters ||
|| **XML_ID**
[`string`](../../data-types.md) | External identifier of the site ||
|| **LANG**
[`string`](../../data-types.md) | Two-letter code of the site's language zone, for example `en`, `de`, `fr`. The first two characters of the value are saved, and the language code is not validated ||
|| **TPL_ID**
[`integer`](../../data-types.md) | Identifier of the [view template](../template/index.md) of the site. The list of templates is returned by the [landing.template.getList](../template/landing-template-get-list.md) method. The template's existence is not checked ||
|| **LANDING_ID_INDEX**
[`integer`](../../data-types.md) | Identifier of the site page that will be the main one ||
|| **LANDING_ID_404**
[`integer`](../../data-types.md) | Identifier of the `404` error page ||
|| **LANDING_ID_503**
[`integer`](../../data-types.md) | Identifier of the `503` error page ||
|| **ADDITIONAL_FIELDS**
[`object`](../../data-types.md) | Additional fields of the site, for example `{"THEME_USE": "Y", "THEME_COLOR": "#ff6366"}`. The method changes only the passed codes, and the other additional fields are retained. Available codes and values are described in the article [Additional Website Fields](./additional-fields.md) ||
|#

Pass in `fields` only the fields that need to be changed. The method ignores the `ACTIVE`, `SPECIAL`, and `TPL_CODE` fields without an error: publication is managed by the [landing.site.publication](./landing-site-publication.md) and [landing.site.unpublic](./landing-site-unpublic.md) methods.

Identifiers for the pages `LANDING_ID_INDEX`, `LANDING_ID_404`, and `LANDING_ID_503` can be obtained using the [landing.landing.getList](../page/methods/landing-landing-get-list.md) method.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 206,
        "fields": {
          "TITLE": "Support portal",
          "CODE": "support-portal",
          "DESCRIPTION": "Updated site description",
          "LANDING_ID_INDEX": 987
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.update"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 206,
        "fields": {
          "TITLE": "Support portal",
          "CODE": "support-portal",
          "DESCRIPTION": "Updated site description",
          "LANDING_ID_INDEX": 987
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.update"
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
          id: 206,
          fields: {
            TITLE: 'Support portal',
            CODE: 'support-portal',
            DESCRIPTION: 'Updated site description',
            LANDING_ID_INDEX: 987,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Site updated:', result)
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
      async function updateSite() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.update',
            params: {
              id: 206,
              fields: {
                TITLE: 'Support portal',
                CODE: 'support-portal',
                DESCRIPTION: 'Updated site description',
                LANDING_ID_INDEX: 987,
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
          console.info('Site updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateSite)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.update(
            bitrix_id=206,
            fields={
                "TITLE": "Support portal",
                "CODE": "support-portal",
                "DESCRIPTION": "Updated site description",
                "LANDING_ID_INDEX": 987,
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
                'landing.site.update',
                [
                    'id' => 206,
                    'fields' => [
                        'TITLE' => 'Support portal',
                        'CODE' => 'support-portal',
                        'DESCRIPTION' => 'Updated site description',
                        'LANDING_ID_INDEX' => 987,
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

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.update',
        {
            id: 206,
            fields: {
                TITLE: 'Support portal',
                CODE: 'support-portal',
                DESCRIPTION: 'Updated site description',
                LANDING_ID_INDEX: 987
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
        'landing.site.update',
        [
            'id' => 206,
            'fields' => [
                'TITLE' => 'Support portal',
                'CODE' => 'support-portal',
                'DESCRIPTION' => 'Updated site description',
                'LANDING_ID_INDEX' => 987,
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
    res, err := client.Core().Call(ctx, "landing.site.update", b24.Params{
    	"id": 206,
    	"fields": b24.Params{
    		"TITLE":            "Support portal",
    		"CODE":             "support-portal",
    		"DESCRIPTION":      "Updated site description",
    		"LANDING_ID_INDEX": 987,
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.site.update: %w", err)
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
        "id": 206,
        "fields": {
            "TITLE": "Support portal",
            "CODE": "support-portal",
            "DESCRIPTION": "Updated site description",
            "LANDING_ID_INDEX": 987
        }
    });
    let result: Value = client.call_json("landing.site.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773288229,
        "finish": 1773288229.999823,
        "duration": 0.9998230934143066,
        "processing": 0,
        "date_start": "2026-03-12T07:03:49+01:00",
        "date_finish": "2026-03-12T07:03:49+01:00",
        "operating_reset_at": 1773288829,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | `true` if the site was successfully updated ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "MISSING_PARAMS",
    "error_description": "Not enough parameters provided, missing: id"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: id | The required parameter `id` is not passed ||
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: fields | The required parameter `fields` is not passed ||
|| `400` | `TYPE_ERROR` | Invalid type of the call argument: fields | A non-object value is passed in `fields` ||
|| `400` | `BX_EMPTY_REQUIRED` | The field Site name is required. | An empty string is passed in `fields.TITLE` ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The user does not have access to the Sites and Stores section ||
|| `400` | `ACCESS_DENIED` | Site edit access was denied. | A site with this `id` is not found, the user does not have the "edit settings" access permission for the site, or the site does not belong to the passed `scope` ||
|| `400` | `BX_INVALID_VALUE` | The value of "Type" is invalid. | A value outside the list is passed in `fields.TYPE`, for example `MAINPAGE` ||
|| `400` | `SLASH_IS_NOT_ALLOWED` | The site URL must not include a slash character. | The character `/` is passed in the middle of `fields.CODE` ||
|| `400` | `WRONG_CODE_CHARS` | Site address contains forbidden characters. | `fields.CODE` contains forbidden characters: single, double, or back quotes, `$`, `\`, `<`, `>`, parentheses or curly braces, control characters ||
|| `400` | `CODE_IS_NOT_UNIQUE` | The site symbolic code is not unique on this domain. | A domain name is passed in `fields.DOMAIN_ID` together with `fields.CODE`, and the code is already taken by another site in the current site domain. Without `DOMAIN_ID`, the method does not return this error but adds a numeric suffix to the code ||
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

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-get-list.md)
- [{#T}](./landing-site-delete.md)
- [{#T}](./landing-site-publication.md)
- [{#T}](../types.md)
- [{#T}](./base-fields.md)
- [{#T}](./additional-fields.md)