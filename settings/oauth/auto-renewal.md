# OAuth 2.0 token automatic renewal

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

`access_token` lives for one hour. To avoid asking the user to authorize again, the application retains the `refresh_token` on its side and exchanges it for a new pair of tokens without the user. The lifetime of `refresh_token` is 180 days.

The application obtains the first pair of tokens through the [Complete OAuth 2.0 Authorization Protocol](index.md) or the [simplified method](simple-way.md). Renewal works the same way in both cases.

At any time before the expiration of `refresh_token`, the application can make a GET request to the authorization server `https://oauth.bitrix.info/oauth/token/`. Make the request on the application server:

{% list tabs %}

- cURL

    ```bash
    curl -G "https://oauth.bitrix.info/oauth/token/" \
      --data-urlencode "grant_type=refresh_token" \
      --data-urlencode "client_id=app.573ad8a0346747.09223434" \
      --data-urlencode "client_secret=LJSl0lNB76B5YY6u0YVQ3AW0DrVADcRTwVr4y99PXU1BWQybWK" \
      --data-urlencode "refresh_token=4f9k4jpmg13usmybzuqknt2v9fh0q6rl"
    ```

- PHP

    ```php
    <?php
    function refreshTokens(string $clientId, string $clientSecret, string $refreshToken): array
    {
        $url = 'https://oauth.bitrix.info/oauth/token/?' . http_build_query([
            'grant_type' => 'refresh_token',
            'client_id' => $clientId,
            'client_secret' => $clientSecret,
            'refresh_token' => $refreshToken,
        ]);

        $curl = curl_init($url);
        curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
        $body = curl_exec($curl);
        curl_close($curl);

        $result = json_decode((string)$body, true);
        if (!is_array($result))
        {
            throw new RuntimeException('Authorization server is unavailable');
        }

        if (isset($result['error']))
        {
            // invalid_grant: refresh_token has expired, the user must authorize again
            // PAYMENT_REQUIRED: the trial or paid period of the application has expired
            throw new RuntimeException($result['error'] . ': ' . ($result['error_description'] ?? ''));
        }

        // Retain the new pair of tokens instead of the previous one
        return [
            'access_token' => $result['access_token'],
            'refresh_token' => $result['refresh_token'],
            'expires' => $result['expires'],
            'client_endpoint' => $result['client_endpoint'],
        ];
    }
    ```

- JS

    ```js
    // Run on the server (Node.js 18+): never pass client_secret to the browser
    async function refreshTokens(clientId, clientSecret, refreshToken) {
      const url = new URL('https://oauth.bitrix.info/oauth/token/');
      url.search = new URLSearchParams({
        grant_type: 'refresh_token',
        client_id: clientId,
        client_secret: clientSecret,
        refresh_token: refreshToken,
      }).toString();

      const response = await fetch(url);
      const result = await response.json();

      if (result.error) {
        // invalid_grant: refresh_token has expired, the user must authorize again
        // PAYMENT_REQUIRED: the trial or paid period of the application has expired
        throw new Error(`${result.error}: ${result.error_description ?? ''}`);
      }

      // Retain the new pair of tokens instead of the previous one
      return {
        accessToken: result.access_token,
        refreshToken: result.refresh_token,
        expires: result.expires,
        clientEndpoint: result.client_endpoint,
      };
    }
    ```

- Python

    ```python
    import json
    import urllib.error
    import urllib.parse
    import urllib.request


    def refresh_tokens(client_id: str, client_secret: str, refresh_token: str) -> dict:
        query = urllib.parse.urlencode({
            "grant_type": "refresh_token",
            "client_id": client_id,
            "client_secret": client_secret,
            "refresh_token": refresh_token,
        })
        url = "https://oauth.bitrix.info/oauth/token/?" + query

        try:
            with urllib.request.urlopen(url) as response:
                body = response.read()
        except urllib.error.HTTPError as error:
            body = error.read()

        result = json.loads(body)

        if "error" in result:
            # invalid_grant: refresh_token has expired, the user must authorize again
            # PAYMENT_REQUIRED: the trial or paid period of the application has expired
            raise RuntimeError(f"{result['error']}: {result.get('error_description', '')}")

        # Retain the new pair of tokens instead of the previous one
        return {
            "access_token": result["access_token"],
            "refresh_token": result["refresh_token"],
            "expires": result["expires"],
            "client_endpoint": result["client_endpoint"],
        }
    ```

{% endlist %}

Parameters:

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Parameter** | **Description** ||
|| **grant_type***
[`string`](../../api-reference/data-types.md) | The type of authorization data. To renew the tokens, pass the value `refresh_token` ||
|| **client_id***
[`string`](../../api-reference/data-types.md) | The application code from the partner area or from the local application form ||
|| **client_secret***
[`string`](../../api-reference/data-types.md) | The secret key of the application from the partner area or from the local application form ||
|| **refresh_token***
[`string`](../../api-reference/data-types.md) | The retained authorization renewal token ||
|#

{% note warning %}

The secret key `client_secret` is used only in requests to the authorization server **oauth.bitrix.info**. Do not place it in code that runs in the browser.

{% endnote %}

The authorization server responds with the status `200 OK` and a body in the `application/json` format:

```json
{
    "access_token": "ydtj8pho532wydb5ixk78ol7uqlb7sch",
    "client_endpoint": "https://portal.bitrix24.com/rest/",
    "domain": "oauth.bitrix.info",
    "expires": 1780319382,
    "expires_in": 3600,
    "member_id": "a223c6b3710f85df22e9377d6c4f7553",
    "refresh_token": "3s6lr4kr3cv2od4v853gvrchb875bwxb",
    "scope": "crm,entity,im,task",
    "server_endpoint": "https://oauth.bitrix.info/rest/",
    "status": "F",
    "user_id": 67
}
```

Response data:

#|
|| **Parameter** | **Description** ||
|| **access_token**
[`string`](../../api-reference/data-types.md) | The new main authorization token for accessing the REST API. Lifetime — one hour ||
|| **refresh_token**
[`string`](../../api-reference/data-types.md) | The new value of the renewal token. Retain it instead of the previous one ||
|| **expires**
[`integer`](../../api-reference/data-types.md) | The expiration moment of `access_token` in Unix time format ||
|| **expires_in**
[`integer`](../../api-reference/data-types.md) | The lifetime of `access_token` in seconds ||
|| **client_endpoint**
[`string`](../../api-reference/data-types.md) | The address of the Bitrix24 REST interface. All method calls start with it ||
|| **server_endpoint**
[`string`](../../api-reference/data-types.md) | The address of the REST interface of the authorization server ||
|| **domain**
[`string`](../../api-reference/data-types.md) | The domain of the authorization server ||
|| **member_id**
[`string`](../../api-reference/data-types.md) | The unique identifier of Bitrix24 ||
|| **scope**
[`string`](../../api-reference/data-types.md) | A comma-separated list of access permissions granted to the application ||
|| **status**
[`string`](../../api-reference/data-types.md) | The status of the application in Bitrix24. The values match the `STATUS` field of the [app.info](../../api-reference/common/system/app-info.md) method ||
|| **user_id**
[`integer`](../../api-reference/data-types.md) | The identifier of the user for whom the token was issued ||
|#

If the tokens cannot be renewed, the authorization server returns an error code in the `error` field and an explanation in the `error_description` field instead of a pair of tokens:

```json
{
    "error": "PAYMENT_REQUIRED",
    "error_description": "Payment required"
}
```

Renewal errors:

#|
|| **Code** | **Description** | **What to do** ||
|| `invalid_request` | The request is malformed, for example, one of the required parameters is missing | Check the composition and spelling of the request parameters ||
|| `invalid_client` | Invalid `client_id` or `client_secret` was provided. The application may not be installed in Bitrix24 | Check `client_id` and `client_secret`, and make sure that the application is installed in this Bitrix24 ||
|| `invalid_grant` | An invalid or expired `refresh_token` was provided | If `refresh_token` has expired, go through the authorization again using the [complete protocol](index.md) ||
|| `PAYMENT_REQUIRED` | The trial or paid period of the application has expired | Renew the application payment. Until then, the authorization server will not issue tokens ||
|#

The full list of authorization server errors is in the article [Authorization Server Error Codes](error-codes.md).

## When to Renew Retained Tokens

If the application constantly exchanges data with Bitrix24 without user involvement, plan the storage of the renewal tokens and a mechanism for their use.

`refresh_token` remains valid for 180 days. If the application does not contact Bitrix24 on its own more frequently, it is enough to request a new pair of tokens once every 180 days so that the retained authorization does not expire.

{% note alert "" %}

Do not renew the token before every REST API request, and do not schedule the renewal for once an hour or once a day. Such scenarios create unnecessary load on the authorization server, and the application may be blocked by automation.

{% endnote %}

## Recommended token handling logic

1. Retain the received pair of `access_token` and `refresh_token` on your side. Keep them in storage that is not accessible from the browser.
2. Call REST API methods with the retained `access_token`.
3. Wait for the `expired_token` error with the status `401` — it means that the token has expired.
4. Request a new pair of tokens from the authorization server using the retained `refresh_token`.
5. Retain the new pair instead of the previous one.
6. Repeat the method call with the same parameters and the new `access_token`.

## What to Do Next

- obtain the first pair of tokens — [Complete OAuth 2.0 Authorization Protocol](index.md)
- handle an authorization server error — [Authorization Server Error Codes](error-codes.md)
- call a method with the new token — [How to Call REST API Methods](../how-to-call-rest-api/index.md)