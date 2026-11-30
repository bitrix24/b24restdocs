# Attached File: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The attached file links a document from Drive to other Bitrix24 objects. This connection allows access to the file from various modules within the system.

> Quick Navigation: [All Methods](#all-methods)

## Features of Working with Attached Files

The method `disk.attachedObject.get` operates on the record of attaching a file to a specific object, rather than the file itself. Imagine you have a file `report.docx` in Drive. When you attach it to a task and a comment in the feed, two different attachment records are created with different identifiers, but both reference the same file.

The attachment identifier is passed in the `id` parameter of the `disk.attachedObject.get` method. It is returned by methods for objects to which the file is attached. For example, [tasks.task.get](../../tasks/tasks-task-get.md) returns these identifiers in the `result.task.ufTaskWebdavFiles` array if `UF_TASK_WEBDAV_FILES` is passed in the `select` parameter.

## How to Start

1. Retrieve the attachment identifier from the attached-files field of the owning object
2. Pass the identifier in the `id` parameter of [disk.attachedObject.get](./disk-attached-object-get.md)
3. Use `OBJECT_ID` from the response if you need to retrieve the file itself using [disk.file.*](../file/index.md)

## Relationship with Other Objects

**CRM.** Files can be attached to deals and estimates. The group of methods [crm.activity.*](../../crm/timeline/activities/index.md) is responsible for working with deals, while [crm.quote.*](../../crm/quote/index.md) handles estimates.

**Workflows.** You can initiate workflows for documents in the shared drive. Workflow management is performed using the methods [bizproc.workflow.*](../../bizproc/index.md).

**Tasks.** Files are attached to the task description. All Participants in the task can view, edit, and download the attached files. You should work with tasks through the methods in the group [tasks.task.*](../../tasks/index.md).

**Calendar.** Files are added to events and become accessible to all participants. You can retrieve information about an event using the methods [calendar.event.*](../../calendar/index.md).

**News Feed.** Files are attached to messages and comments. The method [log.blogpost.get](../../log/log-blogpost-get.md) returns a list of messages, while the method [log.blogcomment.user.get](../../log/blogcomment/log-blogcomment-user-get.md) returns a list of comments.

**E-mail.** Attachments from e-mails are saved to Drive. You can only work with e-mails through the Bitrix24 interface. If an e-mail is saved in CRM, you can interact with the attachments using the methods [crm.activity.*](../../crm/timeline/activities/index.md) through the `FILES` field.

**Universal Lists.** List items are linked to Drive through the [field](../../lists/fields/index.md) of type File (Drive). You can retrieve the parameters of an item using the method [lists.element.get](../../lists/elements/lists-element-get.md).

**Chats.** Users can exchange documents, photos, videos, and audio files. Files can be viewed and downloaded, while documents can be edited without downloading. Attached files are accessible to all chat participants. The method [im.dialog.messages.get](../../chats/messages/im-dialog-messages-get.md) returns a list of the latest messages.

## Overview of Methods {#all-methods}

> Scope: [`disk`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Read" access permission for the required file

#|
|| **Method** | **Description** ||
|| [disk.attachedObject.get](./disk-attached-object-get.md) | Returns information about the attached file ||
|#
