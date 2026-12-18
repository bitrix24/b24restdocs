# Stickers in Chats: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Stickers are images and short animations that employees send in chats instead of words. For working with stickers, use the [im.v2.Sticker.*](../../chat-bots/chat-bots-v2/im.v2/stickers/index.md) methods: they upload sticker files, create custom packs, add stickers to them, and return and delete packs. This subsection is part of the [Chats in Bitrix24](../index.md) section.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Stickers in the Bitrix24 Messenger](https://helpdesk.bitrix24.com/open/25867391/)

## Which Methods to Choose

#|
|| **If You Need To** | **Use** ||
|| Upload a sticker file | [im.v2.Sticker.upload](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-upload.md) ||
|| Create a custom pack | [im.v2.Sticker.Pack.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-add.md) ||
|| Add stickers to a pack | [im.v2.Sticker.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-add.md) ||
|| Retrieve a pack and all its stickers | [im.v2.Sticker.Pack.get](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-get.md) ||
|| Delete a custom pack | [im.v2.Sticker.Pack.delete](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-delete.md) ||
|#

## How to Work with Stickers

1. Upload each sticker file with the [im.v2.Sticker.upload](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-upload.md) method and store `token` from the response — the file token
2. Create a pack with the [im.v2.Sticker.Pack.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-add.md) method: pass the file tokens in `uuids` and store `pack.id` from the response — the pack ID
3. To add stickers later, upload new files and pass their tokens to [im.v2.Sticker.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-add.md) together with `packId`
4. Check the result with the [im.v2.Sticker.Pack.get](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-get.md) method: it returns the pack and all its stickers

## Identifiers and Limitations

- the pack `type` accepts the values `custom` — a custom pack and `vendor` — a built-in Bitrix24 pack. Only custom packs can be created and modified via REST, while packs of both types can be retrieved
- only a company employee can upload a file, create a pack, and add stickers to it. Only the pack author can modify and delete the pack, and any user except a guest can retrieve a pack
- a pack can contain up to 50 stickers, and a user can have up to 50 packs
- [im.v2.Sticker.Pack.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-add.md) and [im.v2.Sticker.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-add.md) accept file tokens, not their `uuid`. A token works only in the webhook or application that uploaded the file
- [im.v2.Sticker.upload](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-upload.md) accepts only POST requests and does not work in [batch](../../../settings/how-to-call-rest-api/batch.md)
- the file format and size depend on the sticker type — an image or an animation. The requirements are described in the [Sticker File Requirements](../../chat-bots/chat-bots-v2/im.v2/stickers/index.md#file-requirements) section

## Relationship with Other Objects

**Chat files.** The [im.v2.Sticker.upload](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-upload.md) method uploads a file only for a sticker: its token is accepted by the methods that add stickers to a pack. To send a file to a chat, use the [im.v2.File.upload](../../chat-bots/chat-bots-v2/im.v2/files/file-upload.md) method from the [Files](../files/index.md) subsection.

## Overview of Methods {#all-methods}

> Scope: [`im`](../../scopes/permissions.md)
>
> Who can execute the methods: upload a file and create a pack — a company employee, modify and delete a pack — its author, retrieve a pack — any user except a guest

#|
|| **Method** | **Description** ||
|| [im.v2.Sticker.upload](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-upload.md) | Uploads a sticker file and returns its token ||
|| [im.v2.Sticker.Pack.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-add.md) | Creates a custom sticker pack from uploaded files ||
|| [im.v2.Sticker.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-add.md) | Adds stickers to a custom pack ||
|| [im.v2.Sticker.Pack.get](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-get.md) | Returns a sticker pack with all its stickers ||
|| [im.v2.Sticker.Pack.delete](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-delete.md) | Deletes a custom sticker pack ||
|#

## Continue Learning

- [{#T}](../../chat-bots/chat-bots-v2/im.v2/index.md)
- [{#T}](../../chat-bots/chat-bots-v2/im.v2/stickers/index.md)
- [{#T}](../files/index.md)
- [{#T}](../index.md)
