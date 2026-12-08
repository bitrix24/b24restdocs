# Get Site Folders landing.site.getFolders

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "view" access permission for the site

The method `landing.site.getFolders` returns a list of site folders.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../data-types.md) | Internal scope of the landing pages. It is not related to the REST scope `landing` in the method name.

Possible values: `KNOWLEDGE`, `GROUP`, `VIBE`, or the legacy value `MAINPAGE`. For sites of the `PAGE`, `STORE`, and `SMN` types, do not pass the parameter, for `VIBE`, either do not pass it or pass `VIBE` or `MAINPAGE`. For the `KNOWLEDGE` and `GROUP` knowledge bases, pass a `scope` that matches the site type [(detailed description)](../types.md) ||
|| **siteId***
[`integer`](../../data-types.md) | Identifier of the site for which folders are requested.

The site identifier can be obtained using the method [landing.site.getList](./landing-site-get-list.md) or from the result of the method [landing.site.add](./landing-site-add.md) ||
|| **filter**
[`object`](../../data-types.md) | Filter by folder fields in the `{"field": "value"}` format [(detailed description)](#filter).

You can specify an operator before the field code: `=` — equals, `!` or `!=` — not equal, `>`, `>=`, `<`, `<=` — greater or less than, `%` — contains a substring, `@` — one of the array values, `!@` — none of the array values. An array without an operator also selects several values: `{"ID": [3, 33]}`.

The filter is always limited to the `siteId` site: a condition with `LOGIC: "OR"` does not extend the selection beyond the site.

If the parameter is not passed, the method returns all folders of the site except deleted ones ||
|#

### Filter Parameter {#filter}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../data-types.md) | Identifier of the folder ||
|| **PARENT_ID**
[`integer`](../../data-types.md) \| `null` | Identifier of the parent folder. If `0`, `null`, `false`, or an empty string is passed, the method returns top-level folders ||
|| **INDEX_ID**
[`integer`](../../data-types.md) | Identifier of the folder's home page ||
|| **ACTIVE**
[`string`](../../data-types.md) | Folder publication flag:
- `Y` — published
- `N` — not published ||
|| **DELETED**
[`string`](../../data-types.md) | Folder deletion flag:
- `Y` — in the trash
- `N` — not deleted

You can pass the field with the exact match operator: `"=DELETED": "Y"`.

If the filter contains neither `DELETED` nor `=DELETED`, the method returns only folders with `DELETED: "N"`. To get all folders, pass `"DELETED": ["Y", "N"]` ||
|| **TITLE**
[`string`](../../data-types.md) | Title of the folder ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the folder ||
|| **CREATED_BY_ID**
[`integer`](../../data-types.md) | Identifier of the user who created the folder ||
|| **MODIFIED_BY_ID**
[`integer`](../../data-types.md) | Identifier of the user who modified the folder ||
|| **DATE_CREATE**
[`datetime`](../../data-types.md) | Date and time of folder creation in the format of the `DATE_CREATE` field from the response, for example `12/28/2021 03:04:04 pm` ||
|| **DATE_MODIFY**
[`datetime`](../../data-types.md) | Date and time of folder modification in the format of the `DATE_MODIFY` field from the response ||
|#

{% note warning "" %}

The method does not accept dates in ISO 8601 format and field names that are not in the table, and returns the `SYSTEM_ERROR` error.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "siteId": 1817,
        "filter": {
          "PARENT_ID": 0,
          "=DELETED": "N",
          "ACTIVE": "Y"
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.getFolders"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "siteId": 1817,
        "filter": {
          "PARENT_ID": 0,
          "=DELETED": "N",
          "ACTIVE": "Y"
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.getFolders"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each Folder returned in result[]
    type Folder = {
      ID: string
      PARENT_ID: string | null
      SITE_ID: string
      INDEX_ID: string | null
      ACTIVE: string
      DELETED: string
      TITLE: string
      CODE: string
      CREATED_BY_ID: string
      MODIFIED_BY_ID: string
      DATE_CREATE: string
      DATE_MODIFY: string
      DATE_CREATE_ISO: string
      DATE_MODIFY_ISO: string
    }

    try {
      // landing.site.getFolders returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<Folder[]>({
        method: 'landing.site.getFolders',
        params: {
          siteId: 1817,
          filter: {
            PARENT_ID: 0,
            '=DELETED': 'N',
            ACTIVE: 'Y',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Folders count:', result.length, 'First folder:', result[0])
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
      async function getSiteFolders() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // landing.site.getFolders returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.getFolders',
            params: {
              siteId: 1817,
              filter: {
                PARENT_ID: 0,
                '=DELETED': 'N',
                ACTIVE: 'Y',
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Folders count:', result.length, 'First folder:', result[0])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getSiteFolders)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.get_folders(
            site_id=1817,
            filter={
                "PARENT_ID": 0,
                "=DELETED": "N",
                "ACTIVE": "Y",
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
                'landing.site.getFolders',
                [
                    'siteId' => 1817,
                    'filter' => [
                        'PARENT_ID' => 0,
                        '=DELETED' => 'N',
                        'ACTIVE' => 'Y',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting folders: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.getFolders',
        {
            siteId: 1817,
            filter: {
                PARENT_ID: 0,
                '=DELETED': 'N',
                ACTIVE: 'Y'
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
        'landing.site.getFolders',
        [
            'siteId' => 1817,
            'filter' => [
                'PARENT_ID' => 0,
                '=DELETED' => 'N',
                'ACTIVE' => 'Y',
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
    res, err := client.Core().Call(ctx, "landing.site.getFolders", b24.Params{
    	"siteId": 1817,
    	"filter": b24.Params{
    		"PARENT_ID": 0,
    		"=DELETED":  "N",
    		"ACTIVE":    "Y",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("landing.site.getFolders: %w", err)
    }

    var items []struct {
    	ID      b24.ID  `json:"ID"`
    	SiteID  b24.ID  `json:"SITE_ID"`
    	IndexID *b24.ID `json:"INDEX_ID"` // nil if the folder home page is not set
    	Active  string  `json:"ACTIVE"`
    	Deleted string  `json:"DELETED"`
    	Title   string  `json:"TITLE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.SiteID)
    }
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ID": "1",
            "PARENT_ID": null,
            "SITE_ID": "1817",
            "INDEX_ID": "9",
            "ACTIVE": "Y",
            "DELETED": "N",
            "TITLE": "Services",
            "CODE": "services",
            "CREATED_BY_ID": "1",
            "MODIFIED_BY_ID": "29",
            "DATE_CREATE": "11/12/2021 08:39:53 pm",
            "DATE_MODIFY": "12/28/2021 03:04:04 pm",
            "DATE_CREATE_ISO": "2021-11-12T20:39:53+01:00",
            "DATE_MODIFY_ISO": "2021-12-28T15:04:04+01:00"
        },
        {
            "ID": "33",
            "PARENT_ID": null,
            "SITE_ID": "1817",
            "INDEX_ID": null,
            "ACTIVE": "Y",
            "DELETED": "N",
            "TITLE": "Promotions",
            "CODE": "promo",
            "CREATED_BY_ID": "29",
            "MODIFIED_BY_ID": "29",
            "DATE_CREATE": "12/08/2021 10:23:37 am",
            "DATE_MODIFY": "12/08/2021 10:24:48 am",
            "DATE_CREATE_ISO": "2021-12-08T10:23:37+01:00",
            "DATE_MODIFY_ISO": "2021-12-08T10:24:48+01:00"
        },
        {
            "ID": "3",
            "PARENT_ID": null,
            "SITE_ID": "1817",
            "INDEX_ID": "45",
            "ACTIVE": "Y",
            "DELETED": "N",
            "TITLE": "About Us",
            "CODE": "aboutus",
            "CREATED_BY_ID": "1",
            "MODIFIED_BY_ID": "29",
            "DATE_CREATE": "11/12/2021 08:39:53 pm",
            "DATE_MODIFY": "12/03/2021 08:10:21 am",
            "DATE_CREATE_ISO": "2021-11-12T20:39:53+01:00",
            "DATE_MODIFY_ISO": "2021-12-03T08:10:21+01:00"
        }
    ],
    "time": {
        "start": 1773257990,
        "finish": 1773257990.091689,
        "duration": 0.0916891098022461,
        "processing": 0,
        "date_start": "2026-03-11T20:39:50+01:00",
        "date_finish": "2026-03-11T20:39:50+01:00",
        "operating_reset_at": 1773258590,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object[]`](../../data-types.md) | List of site folders [(detailed description)](#folder). Folders are sorted by `DATE_MODIFY` from newest to oldest. There is no pagination: the method returns all matching folders.

The method returns `result: []` without an error if there are no matching folders, there is no site with `siteId`, or the user does not have "view" access permission for this site ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### Folder Object {#folder}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Identifier of the folder ||
|| **PARENT_ID**
[`string`](../../data-types.md) \| `null` | Identifier of the parent folder ||
|| **SITE_ID**
[`string`](../../data-types.md) | Identifier of the site ||
|| **INDEX_ID**
[`string`](../../data-types.md) \| `null` | Identifier of the folder's home page. `null` if the home page is not set ||
|| **ACTIVE**
[`string`](../../data-types.md) | Folder publication flag: `Y` — published, `N` — not published ||
|| **DELETED**
[`string`](../../data-types.md) | Folder deletion flag: `Y` — in the trash, `N` — not deleted ||
|| **TITLE**
[`string`](../../data-types.md) | Title of the folder ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the folder ||
|| **CREATED_BY_ID**
[`string`](../../data-types.md) | Identifier of the user who created the folder ||
|| **MODIFIED_BY_ID**
[`string`](../../data-types.md) | Identifier of the user who modified the folder ||
|| **DATE_CREATE**
[`string`](../../data-types.md) | Date and time of creation in string format ||
|| **DATE_MODIFY**
[`string`](../../data-types.md) | Date and time of modification in string format ||
|| **DATE_CREATE_ISO**
[`string`](../../data-types.md) | Date and time of creation in ISO 8601 format with the time zone, for example `2021-11-12T20:39:53+01:00` ||
|| **DATE_MODIFY_ISO**
[`string`](../../data-types.md) | Date and time of modification in ISO 8601 format with the time zone, for example `2021-12-28T15:04:04+01:00` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "MISSING_PARAMS",
    "error_description": "Not enough parameters for the call, missing: siteId"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: siteId | The `siteId` parameter is not passed ||
|| `400` | `TYPE_ERROR` | Invalid type of a call argument. | A non-numeric value is passed in `siteId` ||
|| `400` | `TYPE_ERROR` | Invalid type of the call argument: filter | A non-object value is passed in `filter` ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The user does not have access to the Sites and Stores section ||
|| `400` | `SYSTEM_ERROR` | Internal error. See the event log for details. | A field that is not in the table or a date in an unsupported format is passed in `filter` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-add-folder.md)
- [{#T}](./landing-site-update-folder.md)
- [{#T}](./landing-site-mark-folder-delete.md)
- [{#T}](./landing-site-mark-folder-undelete.md)
- [{#T}](./landing-site-publication-folder.md)
- [{#T}](./landing-site-unpublic-folder.md)