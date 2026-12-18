# Stickers: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Stickers are images and short animations that employees send in chats instead of words. The methods of this group create custom sticker packs from files, add stickers to them, and return and delete packs. For example, an application can build a sticker pack with company characters from ready-made images. The methods belong to the [im.v2](../index.md) group and are called on behalf of the current user. A short overview with a choice of method is also available in the "Chats in Bitrix24" section — [Stickers in Chats](../../../../chats/stickers/index.md).

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Stickers in the Bitrix24 Messenger](https://helpdesk.bitrix24.com/open/25867391/)

## How a Sticker Pack Is Structured

Stickers are stored in packs. Each pack is an object with the following fields:

- `id` — the pack ID. Pass it to the methods that retrieve a pack, add stickers, and delete a pack
- `type` — the pack type: `custom` — a custom pack, `vendor` — a built-in Bitrix24 pack. Only custom packs can be created and modified via REST, while packs of both types can be retrieved
- `name` — the pack name
- `authorId` — the author ID. Only the author can modify and delete the pack

The [im.v2.Sticker.Pack.add](./sticker-pack-add.md), [im.v2.Sticker.add](./sticker-add.md), and [im.v2.Sticker.Pack.get](./sticker-pack-get.md) methods return the pack together with all its stickers. Each sticker has a file link `uri`, a type `image` or `webm`, and a width and height in pixels.

## How to Work with Stickers {#how-to-start}

1. Upload each sticker file with the [im.v2.Sticker.upload](./sticker-upload.md) method. Store `token` from the response — the file token
2. Create a pack with the [im.v2.Sticker.Pack.add](./sticker-pack-add.md) method: pass `type` = `custom`, the name `name`, and the file tokens in `uuids`. Store `pack.id` from the response — the pack ID
3. To add stickers later, upload new files and pass their tokens to the [im.v2.Sticker.add](./sticker-add.md) method together with `packId`
4. Check the result with the [im.v2.Sticker.Pack.get](./sticker-pack-get.md) method: it returns the pack and all its stickers

The upload does not fully check the file: some format errors are returned only by the [im.v2.Sticker.Pack.add](./sticker-pack-add.md) and [im.v2.Sticker.add](./sticker-add.md) methods. If some files do not meet the requirements, these methods add the rest and do not report the rejected ones — compare `uuids` in the response with the uploaded files. Therefore, check the files against the requirements below before uploading.

## Sticker File Requirements {#file-requirements}

#|
|| **Sticker Type** | **Format** | **Limits** ||
|| Image | PNG, JPEG, or WebP without animation | File size — up to 512,000 bytes, width and height — from 1 to 512 pixels ||
|| Animation | WebM, VP9 codec with an alpha channel | File size — up to 262,144 bytes, width and height — up to 512 pixels, duration — up to 3000 ms, frame rate — up to 30 frames per second ||
|#

An animated sticker needs a preview frame — a PNG, JPEG, or WebP image. Upload it with the [im.v2.Sticker.upload](./sticker-upload.md) method in the same way as the animation file, and pass both tokens in the `items` parameter: the animation token in `uuid` and the preview token in `previewUuid`. Without a preview, the method returns the `PREVIEW_REQUIRED` error.

Animated stickers may be unavailable in a particular Bitrix24 account. In that case, the add method returns the `WRONG_FILE_FORMAT` error for a WebM file.

## Permissions {#permissions}

Bitrix24 settings have no separate permission for stickers: access depends on who calls the method.

- Only a company employee can upload a file, create a pack, and add stickers to it. For an extranet user, a collab guest, and a guest, these methods return the `ACCESS_DENIED` error
- Any user except a guest can retrieve a pack
- Only the pack author can add stickers to a pack and delete it. If the pack belongs to someone else, the methods return the `ACCESS_DENIED` error. A built-in pack cannot be deleted: for `type` = `vendor`, the [im.v2.Sticker.Pack.delete](./sticker-pack-delete.md) method also returns `ACCESS_DENIED`

## Relationship with Other Objects {#relations}

**Chat files.** The [im.v2.Sticker.upload](./sticker-upload.md) method uploads a file only for a sticker: its token is accepted by the methods that add stickers to a pack. To send a file to a chat, use the [im.v2.File.upload](../files/file-upload.md) method from the [im.v2 Files](../files/index.md) group.

## Limitations {#limits}

#|
|| **Limitation** | **Value** ||
|| Stickers in a pack | Up to 50 ||
|| Packs per user | Up to 50 ||
|| Call method of [im.v2.Sticker.upload](./sticker-upload.md) | POST only. The method does not work in [batch](../../../../../settings/how-to-call-rest-api/batch.md) ||
|| File token | Works only in the webhook or application that uploaded the file ||
|#

If another operation is being performed on the user's packs at the same time, the methods return the `PACK_IS_BUSY` error. Repeat the request.

Sticker methods return error codes without descriptive messages: `error_description` repeats the code. The `100` error and some file upload errors have their own text.

## Overview of Methods {#all-methods}

> Scope: [`im`](../../../../scopes/permissions.md)
>
> Who can execute the methods: upload a file and create a pack — a company employee, modify and delete a pack — its author, retrieve a pack — any user except a guest

#|
|| **Method** | **Description** ||
|| [im.v2.Sticker.upload](./sticker-upload.md) | Uploads a sticker file and returns its token ||
|| [im.v2.Sticker.Pack.add](./sticker-pack-add.md) | Creates a custom sticker pack from uploaded files ||
|| [im.v2.Sticker.add](./sticker-add.md) | Adds stickers to a custom pack ||
|| [im.v2.Sticker.Pack.get](./sticker-pack-get.md) | Returns a sticker pack with all its stickers ||
|| [im.v2.Sticker.Pack.delete](./sticker-pack-delete.md) | Deletes a custom sticker pack ||
|#

## Continue Learning

- [API imbot.v2 Change Log](../../change-log.md)
- [im.v2: Overview of Methods](../index.md)
- [im.v2 Files](../files/index.md)
- [Stickers in Chats: Overview of Methods](../../../../chats/stickers/index.md)
