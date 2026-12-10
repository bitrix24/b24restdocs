# Update Timeline Entry rpa.comment.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`rpa`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use [Smart scripts](../../../crm/universal/user-defined-object-types/index.md) as an alternative to this functionality.

{% endnote %}

This method updates the comment with the identifier `id`: the `description` text and the set of `files`.

The method allows changes only to comments that were added by the same user. A Bitrix24 administrator can edit any comment. For another user's comment, the method returns the error "You do not have permission to edit this comment". Permission to edit the element is not required to work with files.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **id** 
[`integer`](../../../data-types.md) | Identifier of the comment ||
|| **fields** 
[`object`](../../../data-types.md) | An object describing the [fields](#fields) of the comment ||
|#

## Fields Parameter {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **description** 
[`string`](../../../data-types.md) | Description of the entry. HTML and BB-code formatting can be used ||
|| **files** 
[`array`](../../../data-types.md) | The complete set of comment files. Each element is one of the following:

- a number: the identifier of a file already attached to this comment, for example, `671`. The identifiers are returned in `comment.data.files` in the response
- an array with the file name and content encoded in base64, for example, `["document.pdf", "...base64..."]`. The file is uploaded to the user's Drive
- an object `{"id": 12107}`, where `id` is the identifier of a Drive file the user can read

Files missing from the array are detached from the comment. If `files` is omitted or empty, the comment is left without files ||
|#

{% note warning "" %}

To keep a file that is already attached, pass its identifier as a number. The method treats the object `{"id": 671}` as a Drive file identifier: it attaches a different file if the user can read it, and detaches the original file.

{% endnote %}

## Code Examples

{% include [Examples Note](../../../../_includes/examples.md) %}

{% list tabs %}

- JS


    ```js
    try
    {
    	const response = await $b24.callMethod(
    		'rpa.comment.update',
    		{
    			"id": 25,
    			"fields": {
    				"description": "Mention of user with id 1",
    				"files": [
    					15, // identifier of an already attached file
    					[
    						"another_document.pdf", "...base64_decoded_content..."
    					]
    				]
    			}
    		}
    	);
    	
    	const result = response.getData().result;
    	console.log('response', result.answer);
    	if(result.error())
    		alert("Error: " + result.error());
    	else
    		console.log(result);
    }
    catch( error )
    {
    	console.error('Error:', error);
    }
    ```

- PHP


    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'rpa.comment.update',
                [
                    'id' => 25,
                    'fields' => [
                        'description' => 'Mention of user with id 1',
                        'files'      => [
                            15, // identifier of an already attached file
                            [
                                'another_document.pdf', '...base64_decoded_content...'
                            ]
                        ]
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        echo 'response: ' . $result['answer'];
        if ($result['error']) {
            echo 'Error: ' . $result['error'];
        } else {
            echo 'Data: ' . print_r($result['data'], true);
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating comment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'rpa.comment.update',
        {
            "id": 25,
            "fields": {
                "description": "Mention of user with id 1",
                "files": [
                    15, // identifier of an already attached file
                    [
                        "another_document.pdf", "...base64_decoded_content..."
                    ]
                ]
            }
        },
        function(result) {
            console.log('response', result.answer);
            if(result.error())
                alert("Error: " + result.error());
            else
            console.log(result.data());
        }
    )
    ```

{% endlist %}

## Continue Learning 

- [{#T}](./index.md)
- [{#T}](./rpa-comment-add.md)
- [{#T}](./rpa-comment-delete.md)