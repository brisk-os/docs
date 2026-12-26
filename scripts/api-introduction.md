Every address starts with `/api/v1`. Requests and answers are JSON.

> **The API is not open yet.** It can still change without notice.

## Access

Send a token with every request: `Authorization: Bearer <token>`. A token is made in Brisk, belongs to one organization, and reaches only the books and actions chosen for it. It can never do more than its owner can. Each operation names the scope it needs.

A record your token cannot see is `404`. One it can see but may not use this way is `403`.

## Ids, amounts and dates

- **Ids** start with what they name, such as `book_` or `acct_`. Treat the rest as opaque.
- **Amounts** are text, such as `"1500.00"`, never JSON numbers.
- **Accounting dates** are `YYYY-MM-DD`. Times are RFC 3339 in UTC.

## Lists

A list answers one page at a time. While `meta.has_more` is `true`, send `meta.next_cursor` back as `cursor` and change nothing but `limit`. All pages of a report count the same journals, even if more are posted while you read.

## Safe retries

Posting a journal needs an `Idempotency-Key`. Send the same key and body again and you get the first result back. The same key with a different body is `409`.

The key protects one request. To make sure an event is never recorded twice, also send `external_id`, your own id for it.

## Changing a record

Records that can change come with an `ETag`. Send it back as `If-Match` when you change one. If someone else changed the record first, you get `412`: read it again, then retry.

## Limits

120 requests a minute. After that you get `429`, and `Retry-After` says how many seconds to wait.
