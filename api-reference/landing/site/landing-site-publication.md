# Publish the site landing.site.publication

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "publish" access permission for the site

The method `landing.site.publication` publishes the site, its pages, and folders and returns the site identifier.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../data-types.md) | Internal scope of the landing pages. It is not related to the REST scope `landing` in the method name.

Possible values: `KNOWLEDGE`, `GROUP`, `VIBE`, or the legacy value `MAINPAGE`. For sites of the `PAGE`, `STORE`, and `SMN` types, do not pass the parameter, for `VIBE`, either do not pass it or pass `VIBE` or `MAINPAGE`. For the `KNOWLEDGE` and `GROUP` knowledge bases, pass a `scope` that matches the site type [(detailed description)](../types.md) ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the site.

The site identifier can be obtained using the [landing.site.getList](./landing-site-get-list.md) method or from the result of the [landing.site.add](./landing-site-add.md) method ||
|| **mark**
[`boolean`](../../data-types.md) | Direction of the action. Default is `true` — publish the site.

If `false` is passed, the method unpublishes the site, like [landing.site.unpublic](./landing-site-unpublic.md) ||
|#

After the call, the site gets `ACTIVE = "Y"`. The method publishes all pages of the site, including pages with `ACTIVE = "N"`, except for pages in the trash and pages in folders moved to the trash. Site folders that are not in the trash become active.

For a knowledge base, publication opens the site and its pages to Bitrix24 users. The [landing.site.getPublicUrl](./landing-site-get-public-url.md) method returns the public address of the published site.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 1688
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.publication"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 1688,
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.publication"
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
        method: 'landing.site.publication',
        params: {
          id: 1688,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Published site ID:', result)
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
      async function publishSite() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.publication',
            params: {
              id: 1688,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Published site ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', publishSite)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.publication(
            bitrix_id=1688,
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
                'landing.site.publication',
                [
                    'id' => 1688,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error publishing site: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.publication',
        {
            id: 1688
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
        'landing.site.publication',
        [
            'id' => 1688,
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
    res, err := client.Core().Call(ctx, "landing.site.publication", b24.Params{
    	"id": 1688,
    })
    if err != nil {
    	return fmt.Errorf("landing.site.publication: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("result:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 1688});
    let result: Value = client.call_json("landing.site.publication", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 1688,
    "time": {
        "start": 1773285117,
        "finish": 1773285117.990578,
        "duration": 0.9905779361724854,
        "processing": 0,
        "date_start": "2026-03-12T04:11:57+01:00",
        "date_finish": "2026-03-12T04:11:57+01:00",
        "operating_reset_at": 1773285717,
        "operating": 0.13959693908691406
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Identifier of the published site ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Publishing the site is not allowed."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: id | The required parameter `id` is not passed ||
|| `400` | `TYPE_ERROR` | Invalid type of a call argument. | A non-numeric value is passed in `id` ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The user does not have access to the Sites and Stores section ||
|| `400` | `ACCESS_DENIED` | Site publishing access was denied. | A site with this `id` is not found, or the user does not have the "publish" access permission for the site ||
|| `400` | `PHONE_NOT_CONFIRMED` | Phone number needs to be confirmed to publish the content. | To publish in Bitrix24, you need to confirm your phone number ||
|| `400` | `EMAIL_NOT_CONFIRMED` | Email needs to be confirmed to publish the content | To publish in Bitrix24, you need to confirm your email ||
|| `400` | `URLCHECKER_FAIL` | Malicious content detected on the page | The link check found malicious content on the page ||
|| `400` | `PUBLIC_SITE_REACHED` | You can create or publish up to two sites on your current plan. Please upgrade to one of the major plans to manage more sites. | The plan does not allow publishing another site. The error is not returned for knowledge bases and group knowledge bases ||
|| `400` | `PUBLIC_SITE_REACHED_FREE` | Website publishing is temporarily restricted to paid plans only. | Site publishing is unavailable on the free plan. The error is not returned for knowledge bases and group knowledge bases ||
|| `400` | `PUBLIC_PAGE_REACHED` | You cannot publish any more pages on your current plan. Please upgrade to one of the major plans to publish new pages. | The plan does not allow publishing another page ||
|| `400` | `PUBLIC_HTML_DISALLOWED[<type><ID>]` | You cannot use custom HTML on your current plan. Please upgrade to one of the major plans to add your own HTML code on your site. | Custom HTML code `HEADBLOCK_USE` is enabled on the site or page, but the plan does not support it. The error code includes the object type and identifier, for example `PUBLIC_HTML_DISALLOWED[L25]` ||
|| `400` | `LANDING_PAYMENT_FAILED` | This page was created by an app installed on your Bitrix24. You have to renew your Market subscription to publish this page. | The page was created by an application, and the Market subscription is not active ||
|| `400` | `LANDING_PAYMENT_FAILED_BLOCK` | This block was created by an app installed on your Bitrix24. You have to renew your Market subscription to publish this page. | The page contains a block from an application, and the Market subscription is not active ||
|| `400` | `SYSTEM_ERROR` | Internal error. See the event log for details. | Internal error while executing the method ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-get-list.md)
- [{#T}](./landing-site-unpublic.md)
- [{#T}](./landing-site-get-public-url.md)
- [{#T}](./landing-site-publication-folder.md)
- [{#T}](./landing-site-unpublic-folder.md)