# Get a list of digital workspaces crm.automatedsolution.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: a Bitrix24 administrator or a user with the "Edit automation solutions" or "Edit settings" permission for "Automated solutions" in CRM access permissions

The method `crm.automatedsolution.list` returns a list of digital workspaces.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **order**
[`object`](../../data-types.md) | Object for sorting in the format `{"field_1": "value_1", ... "field_N": "value_N"}`, where the key is the field and the value is `ASC` or `DESC`. Defaults to `{"id": "ASC"}`. The `ASC` and `DESC` values are written in uppercase, field names in lowercase. Available fields for sorting:
- `id`
- `title` 
||
|| **filter**
[`object`](../../data-types.md) | Object for filtering selected digital workspaces in the format `{"field_1": "value_1", ... "field_N": "value_N"}`. Available fields for filtering:
- `id`
- `title`
 
The filter can have unlimited nesting and number of conditions. By default, all conditions are combined using `AND`. To combine conditions with `OR`, pass the special key `logic` with the value `OR`.

Field names in the filter are written in lowercase: `ID` instead of `id` returns the `INVALID_ARG_VALUE` error.

An additional prefix can be assigned to the key to specify the filter's behavior. Possible prefix values:

- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `%` — LIKE, substring search. The `%` symbol in the filter value does not need to be passed. The substring is searched for in any position of the string.
- `=%` — LIKE, substring search. The `%` symbol needs to be passed in the value. Examples:
    - `"mol%"` — searching for values starting with "mol"
    - `"%mol"` — searching for values ending with "mol"
    - `"%mol%"` — searching for values where "mol" can be in any position.

- `%=` — LIKE (description above)

- `!%` — NOT LIKE, substring search. The `%` symbol in the filter value does not need to be passed. The substring is searched for in any position of the string.

- `!=%` — NOT LIKE, substring search. The `%` symbol needs to be passed in the value. Examples:
    - `"mol%"` — searching for values not starting with "mol"
    - `"%mol"` — searching for values not ending with "mol"
    - `"%mol%"` — searching for values where the substring "mol" is not present in any position.

- `!%=` — NOT LIKE (description above)

- `=` — equals, exact match (used by default)
- `!=` — not equal
||
|| **start**
[`integer`](../../data-types.md) | This parameter is used for pagination control.
 
The page size of results is always static: 50 records.
 
Defaults to `0`. To select the second page of results, pass the value `50`, the third one — `100`, and so on.
 
The formula for calculating the `start` parameter value:
 
`start = (N-1) * 50`, where `N` is the desired page number
 ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

1. Get all digital workspaces sorted by descending `id`

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"order":{"id":"DESC"}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.list
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"order":{"id":"DESC"},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.automatedsolution.list
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        type AutomatedSolutionItem = {
          id: number
          title: string
          typeIds: number[]
          additionalTypeIds: number[]
        }

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type AutomatedSolutionListResult = {
          automatedSolutions: AutomatedSolutionItem[]
        }

        // crm.automatedsolution.list returns a single page (max 50 records). For the whole result set
        // use a list helper: $b24.actions.v2.callList.make() returns every record as one
        // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
        // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
        // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
        try {
          const response = await $b24.actions.v2.call.make<AutomatedSolutionListResult>({
            method: 'crm.automatedsolution.list',
            params: {
              order: { id: 'DESC' },
              start: 0,
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info(result.automatedSolutions.length, result.automatedSolutions)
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
          async function listAutomatedSolutions() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              // crm.automatedsolution.list returns a single page (max 50 records). For the whole result set
              // use a list helper: $b24.actions.v2.callList.make() returns every record as one
              // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
              // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
              // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
              const response = await $b24.actions.v2.call.make({
                method: 'crm.automatedsolution.list',
                params: {
                  order: { id: 'DESC' },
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
              console.info(result.automatedSolutions.length, result.automatedSolutions)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', listAutomatedSolutions)
        </script>
        ```

    - Python

        Example

        ```python

        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.list(
                order={"id": "DESC"},
                start=0,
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

        Example `as_list`

        ```python

        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.list(
                order={"id": "ASC"},
            ).as_list().response
            result = bitrix_response.result
            for item in result:
                print(item)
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

        Example `as_list_fast`

        ```python

        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.list().as_list_fast(descending=True).response
            result = bitrix_response.result
            for item in result:
                print(item)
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
        require_once('crest.php');

        $result = CRest::call(
            'crm.automatedsolution.list',
            [
                'order' => [
                    'id' => 'DESC'
                ]
            ]
        );

        echo '<PRE>';
        print_r($result);
        echo '</PRE>';
        ```


    - Go

        ```go
        // client and ctx are already created — see the Go SDK section
        res, err := client.Core().Call(ctx, "crm.automatedsolution.list", b24.Params{
        	"order": b24.Params{
        		"id": "DESC",
        	},
        }, b24.WithIdempotent())
        if err != nil {
        	return fmt.Errorf("crm.automatedsolution.list: %w", err)
        }

        // The method wraps the response in an object with the "automatedSolutions" key.
        raw, ok := b24.Unwrap(res.Result, "automatedSolutions")
        if !ok {
        	return fmt.Errorf("no automatedSolutions key in the response")
        }

        var items []struct {
        	ID    b24.ID `json:"id"`
        	Title string `json:"title"`
        }
        if err := json.Unmarshal(raw, &items); err != nil {
        	return fmt.Errorf("parse response: %w", err)
        }
        for _, it := range items {
        	fmt.Println(it.ID)
        }
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({"order": {"id": "DESC"}});
        let page = client.call("crm.automatedsolution.list", &params).await?;
        let result: Value = page.decode()?;
        let next = page.next;
        ```

    {% endlist %}

2. Get all digital workspaces whose titles start with "HR"

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"filter":{"%=title":"HR%"}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.list
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"filter":{"%=title":"HR%"},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.automatedsolution.list
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        type AutomatedSolutionItem = {
          id: number
          title: string
          typeIds: number[]
          additionalTypeIds: number[]
        }

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type AutomatedSolutionListResult = {
          automatedSolutions: AutomatedSolutionItem[]
        }

        // crm.automatedsolution.list returns a single page (max 50 records). For the whole result set
        // use a list helper: $b24.actions.v2.callList.make() returns every record as one
        // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
        // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
        // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
        try {
          const response = await $b24.actions.v2.call.make<AutomatedSolutionListResult>({
            method: 'crm.automatedsolution.list',
            params: {
              filter: { '%=title': 'HR%' },
              start: 0,
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info(result.automatedSolutions.length, result.automatedSolutions)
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
          async function listAutomatedSolutionsByTitle() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              // crm.automatedsolution.list returns a single page (max 50 records). For the whole result set
              // use a list helper: $b24.actions.v2.callList.make() returns every record as one
              // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
              // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
              // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
              const response = await $b24.actions.v2.call.make({
                method: 'crm.automatedsolution.list',
                params: {
                  filter: { '%=title': 'HR%' },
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
              console.info(result.automatedSolutions.length, result.automatedSolutions)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', listAutomatedSolutionsByTitle)
        </script>
        ```

    - Python

        Example

        ```python

        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.list(
                filter={
                    "%=title": "HR%",
                },
                order={
                    "title": "ASC",
                },
                start=0,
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

        Example `as_list`

        ```python

        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.list(
                filter={
                    "%=title": "HR%",
                },
                order={
                    "title": "ASC",
                },
            ).as_list().response
            result = bitrix_response.result
            for item in result:
                print(item)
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

        Example `as_list_fast`

        ```python

        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.list(
                filter={
                    "%=title": "HR%",
                },
            ).as_list_fast(descending=True).response
            result = bitrix_response.result
            for item in result:
                print(item)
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
        require_once('crest.php');

        $result = CRest::call(
            'crm.automatedsolution.list',
            [
                'filter' => [
                    '%=title' => 'HR%'
                ]
            ]
        );

        echo '<PRE>';
        print_r($result);
        echo '</PRE>';
        ```

    - Go

        ```go
        // client and ctx are already created — see the Go SDK section
        res, err := client.Core().Call(ctx, "crm.automatedsolution.list", b24.Params{
        	"filter": b24.Params{
        		"%=title": "HR%",
        	},
        }, b24.WithIdempotent())
        if err != nil {
        	return fmt.Errorf("crm.automatedsolution.list: %w", err)
        }

        // The method wraps the response in an object with the "automatedSolutions" key.
        raw, ok := b24.Unwrap(res.Result, "automatedSolutions")
        if !ok {
        	return fmt.Errorf("no automatedSolutions key in the response")
        }

        var items []struct {
        	ID    b24.ID `json:"id"`
        	Title string `json:"title"`
        }
        if err := json.Unmarshal(raw, &items); err != nil {
        	return fmt.Errorf("parse response: %w", err)
        }
        for _, it := range items {
        	fmt.Println(it.ID)
        }
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({"filter": {"%=title": "HR%"}});
        let page = client.call("crm.automatedsolution.list", &params).await?;
        let result: Value = page.decode()?;
        let next = page.next;
        ```

    {% endlist %}

3. Get all digital workspaces whose titles start with "HR" or "Customer" and `id` greater than `100`, sorted by title

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"order":{"title":"ASC"},"filter":{">id":100,"0":{"logic":"OR","0":{"%=title":"HR%"},"1":{"%=title":"Customer%"}}}}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.list
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"order":{"title":"ASC"},"filter":{">id":100,"0":{"logic":"OR","0":{"%=title":"HR%"},"1":{"%=title":"Customer%"}}},"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/crm.automatedsolution.list
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        type AutomatedSolutionItem = {
          id: number
          title: string
          typeIds: number[]
          additionalTypeIds: number[]
        }

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type AutomatedSolutionListResult = {
          automatedSolutions: AutomatedSolutionItem[]
        }

        // crm.automatedsolution.list returns a single page (max 50 records). For the whole result set
        // use a list helper: $b24.actions.v2.callList.make() returns every record as one
        // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
        // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
        // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
        try {
          const response = await $b24.actions.v2.call.make<AutomatedSolutionListResult>({
            method: 'crm.automatedsolution.list',
            params: {
              order: { title: 'ASC' },
              filter: {
                '>id': 100,
                '0': {
                  logic: 'OR',
                  '0': { '%=title': 'HR%' },
                  '1': { '%=title': 'Customer%' },
                },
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
            console.info(result.automatedSolutions.length, result.automatedSolutions)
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
          async function listFilteredAutomatedSolutions() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              // crm.automatedsolution.list returns a single page (max 50 records). For the whole result set
              // use a list helper: $b24.actions.v2.callList.make() returns every record as one
              // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
              // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
              // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
              const response = await $b24.actions.v2.call.make({
                method: 'crm.automatedsolution.list',
                params: {
                  order: { title: 'ASC' },
                  filter: {
                    '>id': 100,
                    '0': {
                      logic: 'OR',
                      '0': { '%=title': 'HR%' },
                      '1': { '%=title': 'Customer%' },
                    },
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
              console.info(result.automatedSolutions.length, result.automatedSolutions)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', listFilteredAutomatedSolutions)
        </script>
        ```

    - Python

        Example

        ```python

        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.list(
                order={
                    "title": "ASC",
                },
                filter={
                    ">id": 100,
                    "0": {
                        "logic": "OR",
                        "0": {
                            "%=title": "HR%",
                        },
                        "1": {
                            "%=title": "Customer%",
                        },
                    },
                },
                start=0,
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

        Example `as_list`

        ```python

        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.list(
                order={
                    "title": "ASC",
                },
                filter={
                    ">id": 100,
                    "0": {
                        "logic": "OR",
                        "0": {
                            "%=title": "HR%",
                        },
                        "1": {
                            "%=title": "Customer%",
                        },
                    },
                },
            ).as_list().response
            result = bitrix_response.result
            for item in result:
                print(item)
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

        Example `as_list_fast`

        ```python

        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.crm.automatedsolution.list(
                filter={
                    ">id": 100,
                    "0": {
                        "logic": "OR",
                        "0": {
                            "%=title": "HR%",
                        },
                        "1": {
                            "%=title": "Customer%",
                        },
                    },
                },
            ).as_list_fast(descending=True).response
            result = bitrix_response.result
            for item in result:
                print(item)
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
        require_once('crest.php');

        $result = CRest::call(
            'crm.automatedsolution.list',
            [
                'order' => [
                    'title' => 'ASC'
                ],
                'filter' => [
                    '>id' => 100,
                    '0' => [
                        'logic' => 'OR',
                        '0' => [
                            '%=title' => 'HR%'
                        ],
                        '1' => [
                            '%=title' => 'Customer%'
                        ]
                    ]
                ]
            ]
        );

        echo '<PRE>';
        print_r($result);
        echo '</PRE>';
        ```

    - Go

        ```go
        // client and ctx are already created — see the Go SDK section
        res, err := client.Core().Call(ctx, "crm.automatedsolution.list", b24.Params{
        	"order": b24.Params{
        		"title": "ASC",
        	},
        	"filter": b24.Params{
        		">id": 100,
        		"0": b24.Params{
        			"logic": "OR",
        			"0": b24.Params{
        				"%=title": "HR%",
        			},
        			"1": b24.Params{
        				"%=title": "Customer%",
        			},
        		},
        	},
        }, b24.WithIdempotent())
        if err != nil {
        	return fmt.Errorf("crm.automatedsolution.list: %w", err)
        }

        // The method wraps the response in an object with the "automatedSolutions" key.
        raw, ok := b24.Unwrap(res.Result, "automatedSolutions")
        if !ok {
        	return fmt.Errorf("no automatedSolutions key in the response")
        }

        var items []struct {
        	ID    b24.ID `json:"id"`
        	Title string `json:"title"`
        }
        if err := json.Unmarshal(raw, &items); err != nil {
        	return fmt.Errorf("parse response: %w", err)
        }
        for _, it := range items {
        	fmt.Println(it.ID)
        }
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({
            "order": {"title": "ASC"},
            "filter": {
                ">id": 100,
                "0": {
                    "logic": "OR",
                    "0": {"%=title": "HR%"},
                    "1": {"%=title": "Customer%"}
                }
            }
        });
        let page = client.call("crm.automatedsolution.list", &params).await?;
        let result: Value = page.decode()?;
        let next = page.next;
        ```

    {% endlist %}

## Response Handling

HTTP status: **200**

```json
{
	"result": {
		"automatedSolutions": [
			{
				"id": 238,
				"title": "HR",
				"typeIds": [
					129
				],
				"additionalTypeIds": []
			},
			{
				"id": 240,
				"title": "Customer Success",
				"typeIds": [],
				"additionalTypeIds": []
			},
			{
				"id": 267,
				"title": "R&D",
				"typeIds": [
					14,
					158
				],
				"additionalTypeIds": []
			}
		]
	},
	"total": 3,
	"time": {
		"start": 1715849396.642359,
		"finish": 1715849396.954623,
		"duration": 0.31226396560668945,
		"processing": 0.0068209171295166016,
		"date_start": "2024-05-16T11:49:56+03:00",
		"date_finish": "2024-05-16T11:49:56+03:00",
		"operating_reset_at": 1715849996,
		"operating": 0
	}
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **automatedSolutions**
[`object[]`](../../data-types.md) | Array of digital workspaces that match the filter. The array is nested in `result`. If there are no such workspaces, an empty array is returned [(detailed description)](#automatedSolutions) ||
|| **total**
[`integer`](../../data-types.md) | Total number of records found ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next page. Returned only if there is a next page ||
|| **time**
[`time`](../../data-types.md) | Information about the execution time of the request ||
|#

#### Array Element automatedSolutions {#automatedSolutions}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the digital workspace ||
|| **title**
[`string`](../../data-types.md) | Name of the digital workspace ||
|| **typeIds**
[`crm_dynamic_type.id[]`](../data-types.md) | Identifiers of the SPAs linked to the workspace. If no SPAs are linked, an empty array is returned ||
|| **additionalTypeIds**
[`crm_dynamic_type.id[]`](../data-types.md) | Identifiers of the SPAs additionally placed in the workspace. Their primary workspace is a different one. If there are no additional SPAs, an empty array is returned ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error":"ACCESS_DENIED",
    "error_description":"Access denied"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `ACCESS_DENIED` | Insufficient permissions ||
|| `INVALID_ARG_VALUE` | An unsupported field or value was passed in `filter` or `order`. Filtering and sorting are available only by `id` and `title`. Details are in the error message ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-list-rest-v3.md)
- [{#T}](./crm-automated-solution-add.md)
- [{#T}](./crm-automated-solution-update.md)
- [{#T}](./crm-automated-solution-get.md)
- [{#T}](./crm-automated-solution-delete.md)
- [{#T}](./crm-automated-solution-fields.md)