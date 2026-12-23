# Get a list of groups and projects sonet_group.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sonet_group`](../scopes/permissions.md)
>
> Who can execute the method: any user

The method `sonet_group.get` returns a list of workgroups and projects considering the permissions of the current user.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ORDER**
[`object`](../data-types.md) | Sorting direction.

Possible values:
- `ASC` — ascending order
- `DESC` — descending order

Default — `ID:'DESC'` ||
|| **FILTER**
[`object`](../data-types.md) | Object for filtering in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

See below [list of available fields for filtering](#filterable).

Supported operators in the filter key:
- `!` — not equal
- `>=` — greater than or equal
- `>` — greater than
- `<=` — less than or equal
- `<` — less than
- `><` — between (inclusive range)
- `!><` — not between (outside the range)
- `?` — string search
- `=` — equal, exact match (used by default)
- `!=` — not equal
- `%` — LIKE, substring search
- `!%` — NOT LIKE, substring search

Default — no filtering ||
|| **GROUP_ID**
[`integer`](../data-types.md) | Return group or project by identifier.

If the parameter is provided, the method adds the filter condition `ID = GROUP_ID` ||
|| **IS_ADMIN**
[`string`](../data-types.md) | Disable permission check.

Possible values:
- `Y` — disable permission check if the current user is an administrator

If `Y` is provided by a non-administrator, the value is ignored.

Default — permission check is enabled ||
|| **start**
[`integer`](../data-types.md) | Pagination parameter.

The page size of results is 50 records.

To get the second page, pass `50`; the third — `100`, and so on.

Formula:

`start = (N - 1) * 50`, where `N` — page number ||
|#

### Available fields for filtering {#filterable}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | Identifier of the group or project ||
|| **NAME**
[`string`](../data-types.md) | Name of the group or project ||
|| **OWNER_ID**
[`integer`](../data-types.md) | Identifier of the owner ||
|| **ACTIVE**
[`string`](../data-types.md) | Activity status of the group.

Possible values:
- `Y` — group is active
- `N` — group is deactivated ||
|| **VISIBLE**
[`string`](../data-types.md) | Visibility of the group in the list.

Possible values:
- `Y` — group is visible in the general list
- `N` — group is hidden from the general list ||
|| **OPENED**
[`string`](../data-types.md) | Is the group open for free membership.

Possible values:
- `Y` — user can join the group without confirmation
- `N` — membership by invitation or request ||
|| **CLOSED**
[`string`](../data-types.md) | Is the group archived.

Possible values:
- `Y` — group is archived
- `N` — active group ||
|| **DATE_CREATE**
[`datetime`](../data-types.md) | Creation date of the group in ISO-8601 format ||
|| **DATE_UPDATE**
[`datetime`](../data-types.md) | Modification date of the group in ISO-8601 format ||
|| **DATE_ACTIVITY**
[`datetime`](../data-types.md) | Date of last activity in the group in ISO-8601 format ||
|| **IS_EXTRANET**
[`string`](../data-types.md) | Filter by the type of the group's site.

Possible values:
- `Y` — extranet groups
- `N` — non-extranet groups ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ORDER":{"NAME":"ASC"},"FILTER":{"%NAME":"Pro"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sonet_group.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ORDER":{"NAME":"ASC"},"FILTER":{"%NAME":"Pro"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sonet_group.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each SonetGroup returned in result[]
    type SonetGroup = {
      ID: string
      SITE_ID: string
      NAME: string
      DESCRIPTION: string | null
      DATE_CREATE: ISODate
      DATE_UPDATE: ISODate
      DATE_ACTIVITY: ISODate
      ACTIVE: string
      VISIBLE: string
      OPENED: string
      CLOSED: string
      SUBJECT_ID: string
      OWNER_ID: string
      KEYWORDS: string | null
      NUMBER_OF_MEMBERS: string
      SUBJECT_NAME: string
      PROJECT: string
      IS_EXTRANET: string
    }

    try {
      // sonet_group.get returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<SonetGroup[]>({
        method: 'sonet_group.get',
        params: {
          ORDER: { NAME: 'ASC' },
          FILTER: { '%NAME': 'Pro' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Retrieved groups:', result.length, result[0]?.NAME)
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
      async function getGroups() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sonet_group.get returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sonet_group.get',
            params: {
              ORDER: { NAME: 'ASC' },
              FILTER: { '%NAME': 'Pro' },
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
          console.info('Retrieved groups:', result.length, result[0]?.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getGroups)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sonet_group.get(
            order={
                "NAME": "ASC",
            },
            filter={
                "%NAME": "Pro",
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
                'sonet_group.get',
                [
                    'ORDER' => ['NAME' => 'ASC'],
                    'FILTER' => ['%NAME' => 'Pro']
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error retrieving groups: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sonet_group.get', {
        ORDER: { NAME: 'ASC' },
        FILTER: { '%NAME': 'Pro' }
    }, function(result) {
        if (result.error())
        {
            console.error(result.error(), result.error_description());
        }
        else
        {
            console.log(result.data());
        }
    });
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sonet_group.get',
        [
            'ORDER' => ['NAME' => 'ASC'],
            'FILTER' => ['%NAME' => 'Pro']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sonet_group.get", b24.Params{
    	"ORDER": b24.Params{
    		"NAME": "ASC",
    	},
    	"FILTER": b24.Params{
    		"%NAME": "Pro",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sonet_group.get: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	SiteID     string `json:"SITE_ID"`
    	Name       string `json:"NAME"`
    	DateCreate string `json:"DATE_CREATE"`
    	DateUpdate string `json:"DATE_UPDATE"`
    	Active     string `json:"ACTIVE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.SiteID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ORDER": {"NAME": "ASC"}, "FILTER": {"%NAME": "Pro"}});
    let result: Value = client.call_json("sonet_group.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [
        {
        "ID": "77",
        "SITE_ID": "s1",
        "NAME": "New Project Title",
        "DESCRIPTION": null,
        "DATE_CREATE": "2026-03-19T15:01:27+02:00",
        "DATE_UPDATE": "2026-03-19T15:01:27+02:00",
        "ACTIVE": "Y",
        "VISIBLE": "Y",
        "OPENED": "N",
        "CLOSED": "N",
        "SUBJECT_ID": "1",
        "OWNER_ID": "1271",
        "KEYWORDS": null,
        "NUMBER_OF_MEMBERS": "12",
        "DATE_ACTIVITY": "2026-03-19T15:01:27+02:00",
        "SUBJECT_NAME": "Workgroups",
        "PROJECT": "Y",
        "IS_EXTRANET": "N"
        },
        {
        "ID": "79",
        "SITE_ID": "s1",
        "NAME": "Scrum Project",
        "DESCRIPTION": null,
        "DATE_CREATE": "2026-03-19T15:15:06+02:00",
        "DATE_UPDATE": "2026-03-19T15:15:06+02:00",
        "ACTIVE": "Y",
        "VISIBLE": "Y",
        "OPENED": "N",
        "CLOSED": "N",
        "SUBJECT_ID": "1",
        "OWNER_ID": "1269",
        "KEYWORDS": null,
        "NUMBER_OF_MEMBERS": "8",
        "DATE_ACTIVITY": "2026-03-19T15:15:06+02:00",
        "SUBJECT_NAME": "Workgroups",
        "PROJECT": "Y",
        "IS_EXTRANET": "N"
        }
    ],
    "total": 2,
    "time": {
        "start": 1773925430,
        "finish": 1773925430.419962,
        "duration": 0.41996192932128906,
        "processing": 0,
        "date_start": "2026-03-19T16:03:50+02:00",
        "date_finish": "2026-03-19T16:03:50+02:00",
        "operating_reset_at": 1773926030,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object[]`](../data-types.md) | Array of groups and projects that match the `FILTER` conditions [(detailed description)](#result).

An empty array means that there are no suitable records considering the access permissions of the current user ||
|| **total**
[`integer`](../data-types.md) | Total number of items in the selection ||
|| **next**
[`integer`](../data-types.md) | Offset for the next page. The field is omitted on the last page ||
|| **time**
[`time`](../data-types.md#time) | Information about the execution time of the request ||
|#

#### The result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | Identifier of the group ||
|| **SITE_ID**
[`string`](../data-types.md) | Identifier of the group's site ||
|| **NAME**
[`string`](../data-types.md) | Name of the group ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Description of the group ||
|| **DATE_CREATE**
[`datetime`](../data-types.md) | Creation date of the group in ISO-8601 format ||
|| **DATE_UPDATE**
[`datetime`](../data-types.md) | Modification date of the group in ISO-8601 format ||
|| **DATE_ACTIVITY**
[`datetime`](../data-types.md) | Date of last activity in ISO-8601 format ||
|| **ACTIVE**
[`string`](../data-types.md) | Activity status ||
|| **VISIBLE**
[`string`](../data-types.md) | Visibility of the group ||
|| **OPENED**
[`string`](../data-types.md) | Is the group open ||
|| **CLOSED**
[`string`](../data-types.md) | Is the group archived ||
|| **SUBJECT_ID**
[`integer`](../data-types.md) | Identifier of the group's subject ||
|| **OWNER_ID**
[`integer`](../data-types.md) | Identifier of the owner ||
|| **KEYWORDS**
[`string`](../data-types.md) | Keywords of the group ||
|| **NUMBER_OF_MEMBERS**
[`integer`](../data-types.md) | Number of members ||
|| **SUBJECT_NAME**
[`string`](../data-types.md) | Name of the group's subject ||
|| **PROJECT**
[`string`](../data-types.md) | Project indicator. Possible values:

- `Y` — project
- `N` — group ||
|| **IMAGE**
[`string`](../data-types.md) | URL of the group's avatar. The field is present if the group has an avatar ||
|| **IS_EXTRANET**
[`string`](../data-types.md) | Extranet group indicator. Possible values:

- `Y` — extranet group
- `N` — the group is not an extranet group ||
|#

## Error Handling

The method does not return specific errors.

{% include notitle [error handling](../../_includes/error-info.md) %}

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./socialnetwork-api-workgroup-get.md)
- [{#T}](./socialnetwork-api-workgroup-list.md)
- [{#T}](./sonet-group-user-groups.md)
- [{#T}](./sonet-group-feature-access.md)
- [{#T}](./sonet-group-delete.md)
