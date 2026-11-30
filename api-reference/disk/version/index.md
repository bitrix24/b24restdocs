# File Version: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A file version is a saved snapshot of a file at a specific point in time. When a file is modified, the system creates a new version. This allows tracking the history of changes and restoring files to the desired state.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [File version storage](https://helpdesk.bitrix24.com/open/18874394/)

## How to Start

To retrieve version data:

1. Request a list of file versions using the method [disk.file.getVersions](../file/disk-file-get-versions.md). In the response, you will receive an array with the `ID` of all available versions
2. Use the required `ID` as a parameter in the method [disk.version.get](./disk-version-get.md)

## What the Method Returns

The `disk.version.get` method returns the version identifier and name, size, creation time, author, and a temporary `DOWNLOAD_URL` for downloading it. The full response structure and possible errors are provided in the description of the [disk.version.get](./disk-version-get.md) method.

## Overview of Methods {#all-methods}

> Scope: [`disk`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Read" access permission for the required file

#|
|| **Method** | **Description** ||
|| [disk.version.get](./disk-version-get.md) | Returns the file version ||
|#
