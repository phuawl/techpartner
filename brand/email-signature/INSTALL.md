# Installing the signature in Google Workspace Gmail

Files in this folder:

| File | Use |
| --- | --- |
| `crestrelay-signature.html` | Branded signature (tables and inline styles, Arial) |
| `crestrelay-signature.txt` | Plain-text alternative |

Both signature files are listed in `.gitignore`: they carry a personal name and
a mailbox that is not yet active, and the code repository is public. Keep a copy
somewhere safe, such as Google Drive.

## Before you start

1. **Create the mailbox** in Google Workspace and confirm it sends and receives.
   Do not use the signature before then.
2. **Deploy the website** with the rebrand. The logo loads from
   `https://crestrelay.asia/brand/crestrelay-email-logo.png`; open that address in
   a browser and check that the logo appears.

## Branded signature

1. Open `crestrelay-signature.html` in Chrome (double-click the file). The logo
   should be visible.
2. Select the whole signature: click just before "Best regards", then
   Shift-click just after the last line. Copy (⌘C on Mac, Ctrl+C on Windows).
3. In Gmail, open **Settings (gear) → See all settings → General → Signature**.
4. Choose **Create new**, name it "CrestRelay", click into the editor and paste.
5. Check the logo. If it did not paste, delete the empty space, use **Insert
   image → Web address (URL)**, enter the logo address above, then click the
   image and choose **Small**.
6. Under **Signature defaults**, select it for new emails and for replies.
7. Optionally tick "Insert signature before quoted text in replies".
8. Scroll to the bottom and **Save changes**.

Gmail keeps the formatting of pasted content; it does not accept raw HTML source,
so do not paste the file's code into the editor.

## Plain-text signature

Use `crestrelay-signature.txt` where formatting is unavailable: plain-text mode,
some mobile mail apps, ticketing systems and calendar notes. In the Gmail mobile
app, **Settings → your account → Mobile signature** is plain text and overrides
the web signature, so either leave it off (the web signature is then used) or
paste the plain-text version.

## Outlook

In Outlook, open the signature editor (new Outlook and web: **Settings → Accounts
→ Signatures**; classic Windows: **File → Options → Mail → Signatures**), then
paste the copied signature in the same way.

## Test before relying on it

Send a message to a Gmail address, an Outlook address and your phone. Check:

- the logo loads, and "CrestRelay" shows in its place when images are blocked;
- the email and website links open correctly;
- dark mode. Some apps darken the background without changing images, which
  lowers the contrast of the navy parts of the logo. The name and details remain
  live text.

## Do not add

Telephone numbers, office addresses, social profiles, legal suffixes such as
"Pte. Ltd." or banners, unless they are real, current and verified.
