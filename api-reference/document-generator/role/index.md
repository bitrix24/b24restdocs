# Roles in the Document Generator: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Roles define access permissions to settings, templates, and documents in the Document Generator.

> Quick Navigation: [all methods](#all-methods)

## Getting Started

1. Retrieve the list of roles using the [documentgenerator.role.list](./document-generator-role-list.md) method.
2. If the required role is not available, create it using the [documentgenerator.role.add](./document-generator-role-add.md) method.
3. Obtain the role's permissions composition using the [documentgenerator.role.get](./document-generator-role-get.md) method.
4. Assign the role to users, departments, or working groups using the [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md) method — the procedure is described in the [How to Assign Roles to Users and Groups](#assign-role) section.
5. If necessary, modify the role's permissions using the [documentgenerator.role.update](./document-generator-role-update.md) method.
6. If the role is no longer needed, delete it using the [documentgenerator.role.delete](./document-generator-role-delete.md) method.

{% note info "" %}

The [documentgenerator.role.list](./document-generator-role-list.md) method returns roles without their permissions — the `permissions` object is returned by the [documentgenerator.role.get](./document-generator-role-get.md) method.

{% endnote %}

## What Permissions Does a Role Define

In the `permissions` parameter, the role's permissions are grouped into three blocks:

- `SETTINGS` — for modifying the document generator settings
- `TEMPLATES` — for working with templates
- `DOCUMENTS` — for modifying and viewing documents

Within these blocks, the action keys `MODIFY` and `VIEW` are used.

In the [documentgenerator.role.add](./document-generator-role-add.md) and [documentgenerator.role.update](./document-generator-role-update.md) methods, use the permission keys in uppercase, for example, `SETTINGS.MODIFY`.

```js
permissions: {
    SETTINGS: {
        MODIFY: ''
    },
    TEMPLATES: {
        MODIFY: 'D'
    },
    DOCUMENTS: {
        MODIFY: 'X',
        VIEW: 'X'
    }
}
```

In the response from the [documentgenerator.role.get](./document-generator-role-get.md) method, these same permissions are returned in lowercase, for example, `settings.modify`.

```json
"permissions": {
    "settings": {
        "modify": ""
    },
    "templates": {
        "modify": "D"
    },
    "documents": {
        "modify": "X",
        "view": "X"
    }
}
```

The following access levels are used for permissions:

- `""` — no access
- `A` — only own entities
- `D` — own and department colleagues' entities
- `X` — full access

Levels `A` and `D` apply only to `templates.modify`. For other actions, use `""` or `X`.

## Relationship with Other Objects

**Document Templates.** Role permissions affect the work with templates. If the application needs to create, modify, or view templates, configure the appropriate role. Then use the [documentgenerator.template.*](../templates/index.md) methods.

**Documents.** Role permissions define access to documents and methods for working with documents [documentgenerator.document.*](../index.md#documents). Document permissions are necessary for the application if it creates or reads documents. The permission that each group of Document Generator methods checks is described in the [Access Permissions](../index.md#access) section.

**Document Generator Settings.** The `SETTINGS.MODIFY` permission relates to the administrative settings of the Document Generator module. If a user does not need to change module settings, this permission can be omitted even with access to templates and documents.

## How to Assign Roles to Users and Groups {#assign-role}

Role binding is performed using the [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md) method. In the `accesses` array, the following are passed for each binding:

- `roleId` — role identifier
- `accessCode` — code for the user, department, group, or other access group

Examples of access codes:

- `U1` — user with identifier `1`
- `D1` — department with identifier `1`
- `AU` — all authorized users

For a complete list of access codes, refer to the description of the [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md#accesses) method.

The [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md) method overwrites the bindings of all roles, not only the roles in `accesses`: before writing, it deletes all existing bindings. If you call the method without `accesses` or with an empty array, the bindings of all roles are deleted. Role methods do not return the current bindings, so pass in `accesses` the complete list of bindings for all roles that must remain assigned:

1. Retrieve the identifiers of all roles using the [documentgenerator.role.list](./document-generator-role-list.md) method.
2. For each role that must remain assigned, compile a list of access codes.
3. Send all bindings in a single call to [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md).

## What to Consider When Changing Permissions

Changing the role itself is done using the [documentgenerator.role.update](./document-generator-role-update.md) method. It updates the name, code, and permissions of the role. The `permissions` parameter replaces the entire set of permissions: an action that is not passed gets the `""` access level. Assigning the role to users and groups is modified using the [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md) method.

The [documentgenerator.role.delete](./document-generator-role-delete.md) method deletes a role together with its permissions and access code bindings.

The [documentgenerator.role.add](./document-generator-role-add.md) and [documentgenerator.role.update](./document-generator-role-update.md) methods do not validate access level values in `permissions`: a value outside the list is saved as is.

The [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md) method does not check whether `roleId` and `accessCode` exist and returns `null` for invalid values, just like in a successful execution.

On failure, all role methods return the `error` and `error_description` fields. Common reasons:

- the user does not have permission to modify the Document Generator settings — code `0`, text `You do not have permissions to modify settings`
- access permission management is not available on the plan — HTTP status `403`, code `DOCGEN_ACCESS_ERROR`, text `Your plan does not support this operation`
- the role with the passed `id` is not found — code `100`, text `Could not construct parameter {role}`
- a required parameter is not passed — code `100`, text `Could not find value for parameter {id}` or `Could not find value for parameter {fields}`
- the role name is not passed or is empty — code `BX_EMPTY_REQUIRED`, text `The field NAME is required`

The full list of a method's errors is in the "Error Handling" section on its page. The general REST API error format is described in the [Error Codes](../../../error-codes.md) article.

## Overview of Methods {#all-methods}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Who can execute the methods: a Bitrix24 administrator or a user with the "Edit" permission for the Document Generator settings

#|
|| **Method** | **Description** ||
|| [documentgenerator.role.add](./document-generator-role-add.md) | Adds a role and returns its data with permissions ||
|| [documentgenerator.role.update](./document-generator-role-update.md) | Updates a role and returns the current role data ||
|| [documentgenerator.role.get](./document-generator-role-get.md) | Returns a role by identifier along with permissions ||
|| [documentgenerator.role.list](./document-generator-role-list.md) | Returns a list of roles without detailed permissions ||
|| [documentgenerator.role.delete](./document-generator-role-delete.md) | Deletes a role by identifier ||
|| [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md) | Completely overwrites role bindings to access codes ||
|#