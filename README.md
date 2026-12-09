# Quote Options Builder

Turns downloaded Allstate quote proposals (ePDFs) into one clean, customer-ready comparison PDF with Gold / Silver / Bronze options (Platinum is added automatically when you load 4 quotes).

Everything runs in the browser. Quote PDFs are never uploaded anywhere.

## Use it

1. Open the site, or open `index.html` in Chrome, Edge or Safari. The PDF libraries are included, so the page works offline.
2. Drop the quote PDFs on the drop zone, or drop a single file on a specific option card.
   - A file whose name contains an option name (for example "gold") lands on that option. The rest fill open options in filename order. Drop a file on a card to place it yourself.
3. Check the fields with a green edge. They were filled in from the quote text.
4. Rename, add, remove or reorder options and coverage rows as needed. Pick a "Recommended" option if you want one.
5. Click **Download PDF**. That file on your computer is the saved quote.
6. Click **Refresh** to clear the quote and start the next one. If you have not downloaded it yet, Refresh asks before it erases anything.

## Chrome extension

The website stays as it is. The extension is the same form in a side panel, with a **Capture this tab** button for a quote that is already open in the browser.

1. Open `chrome://extensions`, turn on Developer mode, and choose **Load unpacked**. Select this folder.
2. Click the extension icon. The side panel opens beside the quoting page.
3. Finish one option on that page. In the panel, pick Gold, Silver, or Bronze and click **Capture this tab**.
4. Change the quote, pick the next column, and capture again.
5. Dropping a proposal PDF still works, and that path reads the Allstate proposal the same way the website does.

Capture reads the tab you are looking at and keeps the result in the extension on that computer. Nothing is uploaded. On the website, Refresh still clears a quote that has not been downloaded. In the extension, the quote you captured stays until you Refresh it.

## What it reads from Allstate proposals

- Customer name, mailing address, insured property (or vehicles), proposal date
- Total premium, pay in full, escrow, monthly payment, down payment
- Every coverage limit and deductible, wind/hail and all-perils deductibles (with % of dwelling), and discounts
- Whether the file is auto only, home only, or a bundle. A heading is used when the page has one. Otherwise the amounts decide: split limits are auto, and a dwelling-sized limit with the usual companion amounts (or a deductible that is a percent of it) is home. A bundle stays one option, with both premiums on the same one-page comparison. Roadside is left off until it has its own page.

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
