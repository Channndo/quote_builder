# Quote Options Builder

Turns downloaded Allstate quote proposals (ePDFs) into one clean, customer-ready comparison PDF with Gold / Silver / Bronze options. Diamond, Platinum, Basic, and Barebones are optional columns. Add an option opens on Platinum, so Add puts that column on the sheet without an extra choice. They are not on the sheet until you add them, and they always land in that order around Gold, Silver, and Bronze.

Everything runs in the browser. Quote PDFs are never uploaded anywhere.

## Use it

1. Open the site, or open `index.html` in Chrome, Edge or Safari. The PDF libraries are included, so the page works offline.
2. Drop the quote PDFs on the drop zone, or copy the quote on the quoting screen and paste it into **Use this paste**. Pick Gold, Silver, or Bronze first. A work computer does not need an install.
   - A file whose name contains an option name (for example "gold") lands on that option. The rest fill open options in filename order. Drop a file on a card to place it yourself.
3. Check the fields with a green edge. They were filled in from the quote text.
4. Rename, add, remove or reorder options and coverage rows as needed. Silver starts as the Recommended option; pick a different one, or click Silver again to clear it.
5. Click **Download PDF**. That file on your computer is the saved quote.
6. Click **Refresh** to clear the quote and start the next one. The sheet goes back to Gold, Silver, and Bronze. If you have not downloaded it yet, Refresh asks before it erases anything.

## On a work computer

Use the website. Copy the quote from the quoting screen, paste it, and choose the column. Or drop the downloaded proposal PDF. A managed browser will not allow Developer mode, so the extension cannot be installed there.

## Chrome extension

On a computer where Chrome lets you install an unpacked extension, the same form can sit in a side panel and read the open tab. Load this folder from `chrome://extensions` with Developer mode on. That is not available on a managed Allstate device.

## What it reads from Allstate proposals

- Customer name, mailing address, insured property (or vehicles), proposal date
- Total premium, pay in full, escrow, monthly payment, down payment
- Every coverage limit and deductible, wind/hail and all-perils deductibles (with % of dwelling), and discounts
- Whether the file is auto only, home only, or a bundle. A heading is used when the page has one. Otherwise the amounts decide: split limits are auto, and a dwelling-sized limit with the usual companion amounts (or a deductible that is a percent of it) is home. A bundle stays one option. Auto and home each keep their full coverage list, and that breakdown stays on the one comparison page. Roadside is left off until it has its own page.

## The PDF it makes

- Agency letterhead (logo, name, address, office phone) on the left, producer name and phone on the right
- Prepared-for box with customer, insured property, policy type and date
- One column per option. A coverage that matches on every option is still printed in each column. Rows that differ are bold with an orange marker.
- The download is the one-page comparison. Original quote pages are attached only if you choose that.

## Settings

The Producer menu sets the name, direct phone, office address, and office phone on the letterhead. Chandler Hill and Alonso Contreras are listed. Under **Your agency details** each producer can also set an email, logo, and disclaimer. These are saved in that browser only (localStorage).

## Host on GitHub Pages

Push this folder to a repo, then go to Settings → Pages → Deploy from branch → `main` / root. The tool will be at `https://<user>.github.io/<repo>/`.

## Files

- `index.html`: the page
- `app.js`: the builder
- `vendor/`: pdf.js and pdf-lib
- `manifest.json`, `extension/`: the Chrome side panel
- `favicon.svg`, `icons/`: the gold, silver, and bronze columns
- `logo.png`: the default agency logo as a separate file
