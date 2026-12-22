# Download the voting report vote.AttachedVote.download

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Who can execute the method: a user who has access to the chat or post with the poll. With the `signedAttachId` parameter, access is not required

The method `vote.AttachedVote.download` returns a poll report as an `.xls` file.

{% note warning "" %}

On success, the method returns the file content, not JSON. The [BX24.callMethod](../../sdk/bx24-js-sdk/how-to-call-rest-methods/bx24-call-method.md) function cannot process such a response. Send a direct HTTP request, as in the examples below.

{% endnote %}

## Method Parameters

There are three options for calling the method.

### 1. By the ID of the attached vote

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **attachId***  
[`integer`](../data-types.md) | The ID of the attached poll: `attach.ID` in the response of the [vote.AttachedVote.get](./vote.attachedvote.get.md) method or the `ID` of an `items` element in the response of the [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) method ||
|#

### 2. By the entity with the vote

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **moduleId***  
[`string`](../data-types.md) | The module ID, possible values:
- `Im` for a poll in a chat
- `blog` for a poll in the feed ||
|| **entityType***  
[`string`](../data-types.md) | The object type, possible values as written in JSON:
- `Bitrix\\Vote\\Attachment\\ImMessageConnector` for a poll in a chat
- `Bitrix\\Vote\\Attachment\\BlogPostConnector` for a poll in the feed ||
|| **entityId***  
[`integer`](../data-types.md) | The ID of the entity, possible values:
- the ID of the chat message with the poll. For a new poll, this is `messageId` from the response of the [vote.Integration.Im.send](./vote.integration.im.send.md) method. If the poll is already in the chat, find the message using the [im.dialog.messages.get](../chats/messages/im-dialog-messages-get.md) method: a message with a poll has `COMPONENT_ID` in `params` equal to `VoteMessage`
- the ID of the feed post with the poll: `ID` from the response of the [log.blogpost.get](../log/log-blogpost-get.md) method ||
|#

### 3. By the signed ID

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **signedAttachId***  
[`string`](../data-types.md) | The signed ID of the attachment: `attach.signedAttachId` in the response of the [vote.AttachedVote.get](./vote.attachedvote.get.md) method.

With this ID, even a user without access to the chat or post can download the report. Share it only with those who are allowed to see the poll ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -L \
    --fail \
    -o vote_report.xls \
    -H "Content-Type: application/json" \
    -d '{"attachId":1}' \
    "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.download"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -L \
    --fail \
    -o vote_report.xls \
    -H "Content-Type: application/json" \
    -d '{"attachId":1,"auth":"**put_access_token_here**"}' \
    "https://**put_your_bitrix24_address**/rest/vote.AttachedVote.download"
    ```

- BX24.js

    ```js
    function downloadVoteReportById(attachId)
    {
        // 1. Get authorization data from the BX24 library
        const auth = BX24.getAuth();
        if (!auth)
        {
            return;
        }

        // 2. Form the URL for the direct request to the REST API
        const restUrl = new URL(`https://${auth.domain}/rest/vote.AttachedVote.download`);
        restUrl.searchParams.append('auth', auth.access_token);
        restUrl.searchParams.append('attachId', attachId);

        // 3. Execute the request and process the response as a binary file (blob)
        fetch(restUrl)
            .then(response => {
                if (!response.ok)
                {
                    // If the request failed, try to process the standard JSON error from Bitrix24
                    return response.json().catch(() => {
                        // If the response body is not JSON, throw a general network error
                        throw new Error(`Network error: ${response.status} ${response.statusText}`);
                    }).then(errorData => {
                        // If able to parse the JSON error
                        throw new Error(`API error: ${errorData.error_description || 'Unknown error'}`);
                    });
                }
                // On success, get the data as a binary object
                return response.blob();
            })
            .then(blob => {
                // 4. Create an "invisible" link and initiate the download in the browser
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;

                // Set the file name that the user will see
                a.download = `vote_report_${attachId}.xls`;

                document.body.appendChild(a);
                a.click();

                // Clean up temporary data
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
            })
            .catch(error => {
                console.error('Error downloading the report:', error);
                alert(`Failed to download the report: ${error.message}`);
            });
    }

    downloadVoteReportById(1);
    ```

- PHP CRest

    ```php
    <?php
    require_once('crest.php');

    /**
    * Downloads the report with a direct HTTP request: the method returns the file content, not JSON.
    *
    * @param array $params - REST method parameters, for example ['attachId' => 1]
    * @param string $saveToFile - path where the report must be saved
    */
    function downloadVoteReport(array $params, string $saveToFile): bool
    {
        // 1. Get authorization settings.
        // CRest::getAppSettings() will return either data for OAuth or for webhook.
        // To call this method, make it public in crest.php: replace private with public
        $authData = CRest::getAppSettings();

        if (empty($authData)) {
            echo "Error: failed to get authorization settings. Check crest.php/settings.php.\n";
            return false;
        }

        // 2. Define the URL for the request
        if (!empty($authData['is_web_hook']) && $authData['is_web_hook'] === 'Y') {
            // Case with webhook
            $url = $authData['client_endpoint'] . 'vote.AttachedVote.download';
            $queryParams = $params;
        } else {
            // Case with OAuth application
            $url = $authData['client_endpoint'] . 'vote.AttachedVote.download';
            $params['auth'] = $authData['access_token'];
            $queryParams = $params;
        }

        $url .= '?' . http_build_query($queryParams);

        // 3. Execute the request using cURL
        $curl = curl_init();
        curl_setopt_array($curl, [
            CURLOPT_URL => $url,
            CURLOPT_HEADER => false,        // Do not include headers in the response
            CURLOPT_RETURNTRANSFER => true, // Return the response as a string, not output to the browser
            CURLOPT_USERAGENT => 'CRest based downloader',
            CURLOPT_FOLLOWLOCATION => true, // Follow redirects
        ]);

        $response = curl_exec($curl);
        $httpCode = curl_getinfo($curl, CURLINFO_HTTP_CODE);
        $error = curl_error($curl);
        curl_close($curl);

        // 4. Check the result and save the file
        if ($error) {
            echo "cURL error: " . $error . "\n";
            return false;
        }

        if ($httpCode >= 400) {
            echo "Server returned HTTP error " . $httpCode . ".\n";
            // Attempt to decode the error if it's in JSON format
            $errorData = json_decode($response, true);
            if ($errorData && isset($errorData['error_description'])) {
                echo "Error description: " . $errorData['error_description'] . "\n";
            } else {
                echo "Response body: " . $response . "\n";
            }
            return false;
        }

        // If all is well, save the response to a file
        if (file_put_contents($saveToFile, $response)) {
            echo "File successfully saved to: " . $saveToFile . "\n";
            return true;
        } else {
            echo "Failed to save file to: " . $saveToFile . "\n";
            return false;
        }
    }


    // --- Example usage ---

    $attachId = 1;
    $fileName = "vote_report_{$attachId}.xls";

    $result = downloadVoteReport(
        [
            'attachId' => $attachId,
        ],
        $fileName
    );

    if ($result) {
        echo "Task completed.\n";
    } else {
        echo "Errors occurred during execution.\n";
    }
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

The file name comes in the `Content-Disposition` header. The number in the name is the poll ID, `VOTE_ID`.

```http
Content-Type: application/vnd.ms-excel
Content-Disposition: attachment;filename=vote1.xls
```

The file contains HTML, not an Excel workbook. If you process the report programmatically, parse it as HTML. The file has two tables:

- the first one lists the questions, the answer options, the number of votes, and the names of the voters
- the second one has a row for each voter: the date, the name, and the selected options. Each question has its own column, and multiple options are listed in one cell, separated by commas

In the report on an anonymous poll, "Anonymous" is shown instead of the names.

## Error Handling

HTTP status: **400**

The method returns errors in JSON format. Check the response status before saving the file. Otherwise, the file will contain the error text instead of the report. In the cURL examples, the `--fail` option checks the status: if an error occurs, the file is not created.

```json
{
    "error": "ATTACH_NOT_FOUND",
    "error_description": "Attach not found"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Attach read access denied | The user does not have access to the chat or post with the poll ||
|| `400` | `ATTACH_NOT_FOUND` | Attach not found | The poll was not found ||
|| `400` | `100` | Could not find value for parameter {moduleId} | The poll is not specified. Pass `attachId`, `signedAttachId`, or the `moduleId` + `entityType` + `entityId` combination ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./vote.attachedvote.get.md)
- [{#T}](./vote.attachedvote.getAnswerVoted.md)
- [{#T}](./vote.attachedvote.getMany.md)
- [{#T}](./vote.attachedvote.getWithVoted.md)
- [{#T}](./vote.attachedvote.recall.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.stop.md)
- [{#T}](./vote.attachedvote.vote.md)
- [{#T}](./vote.integration.im.send.md)
