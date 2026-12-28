# Installation and Usage of B24RustSDK

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

[B24RustSDK](https://github.com/bitrix24/b24rustsdk) is the official Rust SDK for the Bitrix24 REST API. It handles authorization, retries when a rate limit is exceeded, list traversal, and response parsing. You can call any method by its name, and 203 methods also have typed functions.

Use B24RustSDK if you:

- develop an integration, an application, or a background service in Rust
- connect to Bitrix24 through an [inbound webhook](../../local-integrations/local-webhooks.md) or [OAuth 2.0](../../settings/oauth/index.md)
- send [batch requests](../../settings/how-to-call-rest-api/batch.md) and export large lists
- call [REST 3.0](../../api-reference/rest-v3.md) methods

The SDK is asynchronous and runs on [Tokio](https://tokio.rs). For programs without `async`, use the [synchronous client](#blocking).

## Install the SDK

Install Rust 1.88 or later with Cargo. Create an application and go to the project directory:

```bash
cargo new b24-demo
cd b24-demo
```

Add these lines to the `[dependencies]` section of `Cargo.toml`:

```toml
bitrix24 = { version = "0.2.0", features = ["typed"] }
serde = { version = "1", features = ["derive"] }
serde_json = "1"
tokio = { version = "1", features = ["macros", "rt-multi-thread"] }
```

The SDK is published on [crates.io](https://crates.io/crates/bitrix24). If your project already uses version 0.1, read the [list of breaking changes](https://github.com/bitrix24/b24rustsdk/blob/main/CHANGELOG.md#migration-from-01) before upgrading.

Calling methods by name, list traversal, and batch requests are always available. Enable the rest in `features`:

#|
|| **Value** | **What It Adds** ||
|| `typed` | Typed functions for users, departments, CRM, and tasks ||
|| `oauth` | OAuth 2.0 authorization with token renewal ||
|| `app` | Verification of the data that Bitrix24 passes to an application. Includes `oauth` ||
|| `multipart` | File uploads in the `multipart/form-data` format ||
|| `blocking` | The synchronous client ||
|| `test-support` | A local server for tests ||
|#

## Make the First Request {#first-call}

Create an [inbound webhook](../../local-integrations/local-webhooks.md) with the `user_brief` permission. Copy the webhook URL without the method name and save it in an environment variable:

```bash
export B24_WEBHOOK_URL='https://example.bitrix24.com/rest/1/xxxxxxxx/'
```

{% note warning "" %}

The webhook URL contains a secret code. Anyone who knows the URL can call methods with the permissions of the employee who created the webhook. Do not add the URL to source code or write it to logs.

{% endnote %}

Replace the contents of `src/main.rs`:

```rust
use bitrix24::Client;
use serde_json::{json, Value};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let url = std::env::var("B24_WEBHOOK_URL")?;
    let client = Client::new(&url)?;
    run(&client).await
}

async fn run(client: &Client) -> Result<(), Box<dyn std::error::Error>> {
    let result: Value = client.call_json("user.current", &json!({})).await?;
    println!("{result:#}");
    Ok(())
}
```

Run `cargo run`. The program calls the [user.current](../../api-reference/user/user-current.md) method and prints the data of the employee who created the webhook.

Create one `Client` object per webhook or OAuth 2.0 session and use it for all calls. Clones of the client share the same connections.

## Run an Example From the Documentation

Open the `Rust` tab on a method page. The code there uses an existing `client` variable, so you can paste it into the `run` function from the [first request](#first-call).

1. Check the required permissions on the method page and the REST version in the first line of the example. For REST 3.0, save a webhook URL with `/rest/api/` in `B24_WEBHOOK_URL`
2. Replace the `let result` line with the code from the `Rust` tab. Keep the `println!` line to see the response
3. Substitute your own IDs, dates, and other values
4. Run `cargo run`

**Environment variables.** If the code reads a value through `std::env::var`, set the variable before running. For example, `B24_FILE_BASE64` holds the file contents in Base64.

**Typed functions.** If an example calls a function such as `client.user().fields()`, print the response with `println!("{result:#?}");`.

**Application methods.** Some methods are not available through a webhook. The first line of such examples contains `OAuth`. For these, [connect an application through OAuth 2.0](#oauth).

Run examples that create, update, or delete data in a test Bitrix24 account. Replace URLs on the `example.com` and `.example` domains with your own handlers, and send messages only to your own numbers and addresses.

In a production application, do not print the entire response: it may contain personal data and links with tokens.

## Call a Method

Paste the examples from this section and the following ones into the `run` function one at a time, replacing the `let result` and `println!` lines. Add the `crm`, `task`, and `disk` permissions to the webhook for them.

The `call_json` function returns the `result` field, while `call` returns the entire response with the `next` and `total` fields:

```rust
let deal: Value = client.call_json("crm.deal.get", &json!({"id": 1})).await?;
println!("{}", deal["TITLE"]);

let page = client.call("crm.deal.list", &json!({"select": ["ID", "TITLE"]})).await?;
println!("total: {:?}, next page: {:?}", page.total, page.next);
```

The SDK does not check whether a method exists or whether parameter names are correct. Take them from the [REST API reference](../../api-reference/index.md).

A typed function accepts and returns Rust structs, so the code editor suggests field names:

```rust
let user = client.user().current().await?;
println!("{:?} {:?}", user.id, user.name);
```

The [SDK description on GitHub](https://github.com/bitrix24/b24rustsdk#choose-features) lists the method groups that have typed functions.

The webhook URL determines the REST version. For REST 3.0 methods, create a second client with a URL such as `https://example.bitrix24.com/rest/api/1/xxxxxxxx/`:

```rust
let url_v3 = std::env::var("B24_WEBHOOK_URL_V3")?;
let client_v3 = Client::new(&url_v3)?;
```

The `client.crm()` and `client.tasks()` typed functions call REST 3.0 methods. If the client URL belongs to a different version, the SDK returns an error and does not send the request.

## Parse the Response

Define a struct with the fields you need and specify it as the result type. The SDK skips the other fields of the response:

```rust
use bitrix24::Id;

#[derive(serde::Deserialize)]
struct Deal {
    #[serde(rename = "ID")]
    id: Id,
    #[serde(rename = "TITLE")]
    title: String,
}

let deal: Deal = client.call_json("crm.deal.get", &json!({"id": 1})).await?;
println!("{}: {}", deal.id, deal.title);
```

Use the `Id` type for identifiers. Some methods return an ID as a number and others as a string, and `Id` accepts both.

To read a single nested field without a struct, pass its path to `path`. If the field is missing, the function returns `None`:

```rust
use bitrix24::lookup::Segment::Key;

let reply = client.call("tasks.task.get", &json!({"taskId": 1})).await?;
if let Some(title) = reply.path(&[Key("task"), Key("title")])? {
    println!("{title}");
}
```

## Export a List

The `scan` function sorts records by ID and requests the next page with the `>ID` filter. Bitrix24 does not count the total number of records in this case, which [reduces the load on large lists](../../settings/performance/huge-data.md):

```rust
use bitrix24::ScanOptions;

let params = json!({"select": ["ID", "TITLE"], "filter": {">OPPORTUNITY": 10000}});
let mut deals = client.scan("crm.deal.list", &params, ScanOptions::asc())?;
while let Some(rows) = deals.next_page().await? {
    for row in rows {
        let deal: Value = serde_json::from_str(row.get())?;
        println!("{} {}", deal["ID"], deal["TITLE"]);
    }
}
```

If you pass `select`, include the ID in it. To start with the latest records, use `ScanOptions::desc()`.

Some methods return the list inside `result` under a separate key and name the ID differently. Specify these names in the options:

```rust
use bitrix24::ScanOptions;

let options = ScanOptions::asc().row_path(&["tasks"]).id_field("id").id_key("ID");
let mut tasks = client.scan("tasks.task.list", &json!({"select": ["ID", "TITLE"]}), options)?;
let first = tasks.take(100).await?;
println!("tasks received: {}", first.len());
```

If you need your own sort order, use `client.pages`. This function moves through pages using the `next` field.

Both functions work with the first version of REST. In REST 3.0, pass the page number in the `pagination` parameter.

## Send a Batch Request

A batch runs up to 50 commands in one request. You can pass the result of one command to the next through `result_ref`:

```rust
use bitrix24::{result_ref, Batch, Id};

let mut batch = Batch::new();
batch.halt = true;

let contact = batch.add("crm.contact.add", &json!({"fields": {"NAME": "Anna"}}))?;
batch.add("crm.timeline.comment.add", &json!({
    "fields": {
        "ENTITY_ID": result_ref(&contact, &[])?,
        "ENTITY_TYPE": "contact",
        "COMMENT": "Contact created by the application"
    }
}))?;

let result = client.call_batch(&batch).await?;
for (command, error) in result.errors() {
    println!("{command}: {}", error.code);
}
let contact_id: Id = result.decode(&contact)?;
println!("contact {contact_id} created");
```

With the `halt` setting enabled, Bitrix24 does not run commands after the first error. The SDK requires this setting when commands are linked through `result_ref`.

Even if a command fails, `call_batch` returns `Ok`. Check `errors()` after each batch. `result.state(&contact)` returns the state of a command:

#|
|| **State** | **What It Means** ||
|| `Success` | The command was executed and its result is available ||
|| `Failed` | Bitrix24 returned an error for the command ||
|| `Skipped` | The command was skipped because of an earlier error and `halt` ||
|| `Unknown` | The request was sent, but the result is unknown ||
|| `NotSent` | The request with the command was not sent ||
|#

For more than 50 commands, call `call_batch_chunked`. The SDK splits them into parts and sends the parts one by one. Linked commands must be in the same part.

If the request itself fails, `call_batch` and `call_batch_chunked` return `Error::Chunked`. Its `partial` field contains the results and states of all commands. Before retrying commands in the `Unknown` state, check whether the data has appeared in Bitrix24.

For REST 3.0, use `BatchV3` and `call_batch_v3`. The article [How to Execute Batch Requests in REST 3.0](../../settings/how-to-call-rest-api/batch-v3.md) describes how such a batch works.

## Change Phone Numbers and Emails

CRM stores phone numbers and emails as a list of records, and each record has its own ID. Pass only the records you need to change:

```rust
use bitrix24::{Id, Multifield};

let params = json!({
    "id": 1,
    "fields": {
        "PHONE": [
            Multifield::add("+1 555 010-0000", "MOBILE"),
            {"ID": 7, "VALUE": "+1 555 010-0001", "VALUE_TYPE": "MOBILE"},
            Multifield::delete(Id(8))
        ]
    }
});
let updated: bool = client.call_json("crm.contact.update", &params).await?;
println!("{updated}");
```

The `add` function always adds a new record. To change a number, pass the record ID, the new value, and the type. The [crm.contact.get](../../api-reference/crm/contacts/crm-contact-get.md) method returns the IDs in the `PHONE` field.

## Upload a File

Pass the file contents in the request parameters in Base64. The parameter format depends on the method: for example, [disk.folder.uploadfile](../../api-reference/disk/folder/disk-folder-upload-file.md) accepts an array of the file name and contents. Add the `base64 = "0.22"` dependency to the project:

```rust
use base64::{engine::general_purpose::STANDARD, Engine};

let content = std::fs::read("report.pdf")?;
let params = json!({
    "id": 1,
    "data": {"NAME": "report.pdf"},
    "fileContent": ["report.pdf", STANDARD.encode(content)]
});
let file: Value = client.call_json("disk.folder.uploadfile", &params).await?;
println!("{}", file["ID"]);
```

The article [How to Upload Files](../../api-reference/files/how-to-upload-files.md) describes the formats for different methods.

## Handle Errors

If a call fails, the SDK returns a `bitrix24::Error`. Check the Bitrix24 error code with `is_code`:

```rust
use bitrix24::{codes, Error};

match client.call("crm.deal.get", &json!({"id": 1})).await {
    Ok(reply) => println!("{}", reply.result),
    Err(error) if error.is_code(codes::INSUFFICIENT_SCOPE) => {
        println!("add the crm permission to the webhook");
    }
    Err(Error::Api(error)) => println!("{} {}", error.http_status, error.code),
    Err(error) => return Err(error.into()),
}
```

#|
|| **Error** | **When It Occurs** ||
|| `Error::Api` | Bitrix24 returned an error. The `code` and `description` fields contain its code and description ||
|| `Error::Transport` | The request could not be sent or the response could not be received ||
|| `Error::CallTimeout` | The time set in `with_call_timeout` has expired ||
|| `Error::Decode` | The response does not match the specified type. The method may still have been executed ||
|| `Error::Params` | The parameters failed validation and the request was not sent ||
|#

The SDK does not include the webhook URL or tokens in the error text. The `description` and `raw_body` fields contain data from the Bitrix24 response, so do not write them to logs without checking.

### Configure Retries

The SDK retries a call on its own if Bitrix24 rejected it with the `QUERY_LIMIT_EXCEEDED` code. The method was not executed in this case. By default, the SDK makes up to four attempts with pauses of 1, 2, and 4 seconds.

After a dropped connection or a server error without a code, it is unknown whether the method was executed. The SDK does not retry such a call, so that it does not create a second record. If a retry is safe, allow it:

```rust
use bitrix24::CallOptions;

let params = json!({"id": 1});
let reply = client.call_opts("crm.deal.get", &params, CallOptions::idempotent()).await?;
println!("{}", reply.result);
```

The SDK retries page requests in `scan` and `pages` and typed read functions without this setting.

The SDK does not retry the `OPERATION_TIME_LIMIT` error, because the method is blocked for five minutes. The article [REST API Limits](../../limits.md) describes the causes and what to do.

### Limit the Call Time

By default, each attempt lasts no longer than 90 seconds. Set the total call time, including retries and pauses, through `with_call_timeout`:

```rust
use std::time::Duration;

let limited = client.with_call_timeout(Duration::from_secs(20));
let user: Value = limited.call_json("user.current", &json!({})).await?;
println!("{}", user["ID"]);
```

### Check BI Connector Errors

[BI Connector](../../api-reference/biconnector/index.md#errors) methods can return HTTP 200 with an error inside `result`. Starting with version 0.2.0, the SDK returns it as `Error::Api`, so you do not need to check the `error` field separately. Version 0.1.0 treats such a response as successful.

In a batch, `BatchResult::get` returns the error of the command. Bitrix24 treats that command as successful and may run the next ones even with `halt = true`. Before sending the batch again, check which changes have already been applied.

## Connect an Application Through OAuth 2.0 {#oauth}

Register a [local](../../local-integrations/local-apps.md) or [mass-market](../../market/index.md) application. Save its `client_id` and `client_secret` in the `B24_CLIENT_ID` and `B24_CLIENT_SECRET` environment variables. The article [Complete OAuth 2.0 Authorization Protocol](../../settings/oauth/index.md) describes the authorization steps.

Add `oauth` to `features` and create the `src/auth.rs` file. In it, define the token store, a struct that implements the `TokenStore` trait. The example keeps tokens in memory. In a production application, replace it with a secure database:

```rust
use bitrix24::oauth::{StoreError, StoreFuture, TokenSet, TokenStore};
use std::sync::Mutex;

#[derive(Default)]
pub struct MemoryStore(Mutex<(u64, TokenSet)>);

impl TokenStore for MemoryStore {
    fn load(&self) -> StoreFuture<'_, (u64, TokenSet)> {
        Box::pin(async move {
            let saved = self.0.lock().map_err(|_| StoreError::Unavailable)?;
            Ok(saved.clone())
        })
    }

    fn save<'a>(&'a self, expected: u64, pair: &'a TokenSet) -> StoreFuture<'a, ()> {
        Box::pin(async move {
            let mut saved = self.0.lock().map_err(|_| StoreError::Unavailable)?;
            if saved.0 != expected {
                return Err(StoreError::Conflict);
            }
            *saved = (expected + 1, pair.clone());
            Ok(())
        })
    }
}
```

The `save` function replaces both tokens together and increases the version number by one. If the version in the store differs from `expected`, return `StoreError::Conflict`.

Create a separate store for each authorization. One authorization means one application, one Bitrix24 account, and one user. If the user authorizes again, start with a new store.

Add functions to the same file that build the authorization page URL and exchange the received code for tokens:

```rust
use bitrix24::oauth::{self, OAuthError, Region, Session};
use bitrix24::Client;
use std::sync::Arc;

pub fn oauth_client() -> Result<oauth::Client, Box<dyn std::error::Error>> {
    let id = std::env::var("B24_CLIENT_ID")?;
    let secret = std::env::var("B24_CLIENT_SECRET")?;
    Ok(oauth::Client::new(Region::Global, id, secret)?)
}

pub fn login_url(
    oauth: &oauth::Client,
    address: &str,
    state: &str,
) -> Result<String, OAuthError> {
    let url = oauth.authorize_url(address, state, None)?;
    Ok(url.into())
}

pub async fn connect(
    oauth: oauth::Client,
    store: Arc<dyn TokenStore>,
    code: &str,
) -> bitrix24::Result<Client> {
    let pair = oauth.exchange_code(code).await?;
    store.save(0, &pair).await.map_err(|_| OAuthError::Storage)?;
    let session = Session::load(oauth, store).await?;
    Client::from_session(session)
}
```

The region determines the authorization server: `Region::Ru` is `oauth.bitrix24.tech`, and `Region::Global` is `oauth.bitrix.info`. Bitrix24 passes the server domain together with the code in the `server_domain` parameter.

The `login_url` function accepts the URL of the user's Bitrix24, for example `https://example.bitrix24.com`, and a random `state` string. Save the string in the user session and redirect the user to the resulting URL.

Bitrix24 returns the user to the application with the `code` and `state` parameters. Compare `state` with the saved string and exchange the code for tokens right away: the code is valid for 30 seconds. Add the `mod auth;` line to `src/main.rs` and create a client:

```rust
let oauth = auth::oauth_client()?;
let store = std::sync::Arc::new(auth::MemoryStore::default());
let client = auth::connect(oauth, store, code).await?;
```

After that, call methods in the same way as with a webhook. The SDK adds the token to the request, renews it after it expires, and saves the new pair in `TokenStore`. If the tokens are stored in a database, load the session through `Session::load` after the application restarts. This does not require a new code.

For REST 3.0 methods, create a client from the same session through `Client::from_session_v3`.

### Verify an Application Event

Add `app` to `features` to verify [installation](../../settings/app-installation/index.md), update, and uninstallation events of the application, as well as [other Bitrix24 events](../../api-reference/events/index.md):

```rust
use bitrix24::app::{AppError, AppEvent, EventKind, Installation, Verified, Verifier};

async fn check_event(
    verifier: &Verifier,
    content_type: &str,
    body: &[u8],
    find: impl Fn(&str) -> Option<Installation>,
) -> Result<Verified<AppEvent>, AppError> {
    let event = AppEvent::parse(content_type, body)?;
    let saved = match event.kind() {
        EventKind::Install => None,
        _ => find(&event.auth.member_id),
    };
    verifier.verify_event(event, saved.as_ref()).await
}
```

Create the verifier with `Verifier::new(client_id)`. Take `content_type` and `body` from the request that Bitrix24 sent to your handler.

The `find` function looks up the application record in your database by `member_id`, the unique identifier of a Bitrix24 account. There is no record yet for an installation event. After an installation or update, save the record that `replacement()` returns.

## Connect the Synchronous Client {#blocking}

Add `blocking` to `features` if the program does not use `async`:

```rust
use bitrix24::blocking::Client;
use serde_json::{json, Value};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::new(&std::env::var("B24_WEBHOOK_URL")?)?;
    let result: Value = client.call_json("user.current", &json!({}))?;
    println!("{result:#}");

    let user = client.run(async |c| c.user().current().await)?;
    println!("{:?}", user.id);
    Ok(())
}
```

Call typed functions inside `run`. In a program with Tokio, use the asynchronous client: the synchronous one returns `Error::Blocking` and does not send the request.

## Test Code Without Bitrix24

Add the local server to the test dependencies:

```toml
[dev-dependencies]
bitrix24 = { version = "0.2.0", features = ["test-support"] }
```

Create the `tests/deal.rs` file. In it, set the response of the method, run your code, and check the parameters it sent:

```rust
use bitrix24::testing::{Portal, Reply, Version::V1};
use serde_json::{json, Value};

#[tokio::test]
async fn reads_deal() -> Result<(), Box<dyn std::error::Error>> {
    let portal = Portal::start().await;
    portal.enqueue(V1, "crm.deal.get", Reply::ok(json!({"ID": "1", "TITLE": "Deal"})))?;

    let client = portal.client(V1)?;
    let deal: Value = client.call_json("crm.deal.get", &json!({"id": 1})).await?;

    assert_eq!(deal["TITLE"], "Deal");
    assert_eq!(portal.calls_to(V1, "crm.deal.get")[0].params["id"], 1);
    portal.verify()?;
    Ok(())
}
```

Run the test with `cargo test`. The `verify` function returns an error if the code called a method without a prepared response or did not use all the responses.

## Give the SDK Description to an AI Agent

If an AI agent writes the code, give it a link to the [llms.txt](https://github.com/bitrix24/b24rustsdk/blob/main/llms.txt) file from the SDK repository. The file contains links to descriptions of functions, types, and limitations. The agent can find method names and parameters through the [documentation MCP server](../../ai-tools/mcp.md).

## What to Do Next

After the first request and the authorization setup, move on to your task:

- choose a method in the [REST API reference](../../api-reference/index.md) and run the example from the `Rust` tab
- find a ready-made scenario in the [Tutorials](../../tutorials/index.md) section
- read the [performance recommendations](../../settings/performance/index.md) if the application calls methods often or exports large lists
