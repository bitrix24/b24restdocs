# Mark the site as deleted landing.site.markDelete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "delete" access permission for sites

The method `landing.site.markDelete` marks the site as deleted, moves it to the trash, and unpublishes it.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../data-types.md) | Internal scope of landings. It is not related to the REST scope `landing` in the method name.

Possible values: `KNOWLEDGE`, `GROUP`, `VIBE`, or the legacy value `MAINPAGE`. For sites of the `PAGE`, `STORE`, and `SMN` types, do not pass the parameter, for `VIBE`, either do not pass it or pass `VIBE` or `MAINPAGE`. For the `KNOWLEDGE` and `GROUP` knowledge bases, pass a `scope` that matches the site type [(detailed description)](../types.md) ||
|| **id*** 
[`integer`](../../data-types.md) | Identifier of the site.

The site identifier can be obtained using the method [landing.site.getList](./landing-site-get-list.md) or from the result of the method [landing.site.add](./landing-site-add.md) ||
|| **mark**
[`boolean`](../../data-types.md) | Indicator for marking the site as deleted. Default is `true`.

If `false` is passed, the method restores the site from the trash. This scenario typically uses [landing.site.markUnDelete](./landing-site-mark-undelete.md) ||
|#

After the call, the site gets `DELETED = "Y"` and `ACTIVE = "N"`. By default, the [landing.site.getList](./landing-site-get-list.md) method does not return such a site: to find it, pass `DELETED` in the filter.

The site and its pages remain in the database. To restore the site, use the [landing.site.markUnDelete](./landing-site-mark-undelete.md) method. By default, sites are kept in the trash for 30 days, unless a different period is set in the settings, and are then deleted automatically. To delete a site immediately and irreversibly, use the [landing.site.delete](./landing-site-delete.md) method.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 143
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.markDelete"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 143,
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.markDelete"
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
        method: 'landing.site.markDelete',
        params: {
          id: 143,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Marked as deleted, site id:', result)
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
      async function markSiteDeleted() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.markDelete',
            params: {
              id: 143,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Marked as deleted, site id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', markSiteDeleted)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.mark_delete(
            bitrix_id=143,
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
                'landing.site.markDelete',
                [
                    'id' => 143,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error marking site as deleted: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.markDelete',
        {
            id: 143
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
        'landing.site.markDelete',
        [
            'id' => 143,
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
    res, err := client.Core().Call(ctx, "landing.site.markDelete", b24.Params{
    	"id": 143,
    })
    if err != nil {
    	return fmt.Errorf("landing.site.markDelete: %w", err)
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
    let params = json!({"id": 143});
    let result: Value = client.call_json("landing.site.markDelete", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 143,
    "time": {
        "start": 1773282028,
        "finish": 1773282028.948274,
        "duration": 0.9482738971710205,
        "processing": 0,
        "date_start": "2026-03-12T05:20:28+02:00",
        "date_finish": "2026-03-12T05:20:28+02:00",
        "operating_reset_at": 1773282628,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Identifier of the site marked as deleted ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Access to delete the site is denied."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: id | The required parameter `id` is not passed ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The user does not have access to the Sites and Stores section ||
|| `400` | `ACCESS_DENIED` | Site delete access was denied. | A site with this `id` is not found, or the user does not have the "delete" access permission for sites ||
|| `400` | `ACCESS_DENIED_DELETED` | Site delete access was denied. | A domain provider is connected to the site domain ||
|| `400` | `TOTAL_SITE_REACHED` | You can create or publish up to two sites on your current plan. Please upgrade to one of the major plans to manage more sites. | `mark: false` is passed, and the plan does not allow restoring another site ||
|| `400` | `SYSTEM_ERROR` | Internal error. See the event log for details. | Internal error while executing the method ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-get-list.md)
- [{#T}](./landing-site-delete.md)
- [{#T}](./landing-site-mark-undelete.md)