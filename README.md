# Quote Options Builder

Turns downloaded Allstate quote proposals (ePDFs) into one clean, customer-ready comparison PDF with Gold / Silver / Bronze options (Platinum is added automatically when you load 4 quotes).

Everything runs in the browser. Quote PDFs are never uploaded anywhere.

## Use it

1. Open `index.html` in Chrome, Edge or Safari. An internet connection is needed the first time because the PDF libraries load from cdnjs.
2. Drop the quote PDFs on the drop zone, or drop a single file on a specific option card.
   - A file whose name contains an option name (for example "gold") lands on that option. The rest fill open options in filename order. Drop a file on a card to place it yourself.
3. Check the fields with a green edge. They were filled in from the quote text.
4. Rename, add, remove or reorder options and coverage rows as needed. Pick a "Recommended" option if you want one.
5. Click **Download PDF**.

## What it reads from Allstate proposals

- Customer name, mailing address, insured property (or vehicles), proposal date
- Total premium, pay in full, escrow, monthly payment, down payment
- Every coverage limit and deductible, wind/hail and all-perils deductibles (with % of dwelling), discounts, roadside pricing
- Auto, homeowners, and bundled auto + home proposals, including roadside. A bundle stays one option: auto and home premiums on the same comparison, still one page.

## The PDF it makes

- Agency letterhead (logo, name, address, office phone) on the left, producer name and phone on the right
- Prepared-for box with customer, insured property, policy type and date
- One column per option. Rows that are the same across all options are printed once, and rows that differ are bold with an orange marker.
- Optionally attaches the original Allstate coverage pages behind the summary

## Settings

Under **Your agency details** each producer sets their own name, phone, email, logo and disclaimer. These are saved in that browser only (localStorage).

## Host on GitHub Pages

Push this folder to a repo, then go to Settings → Pages → Deploy from branch → `main` / root. The tool will be at `https://<user>.github.io/<repo>/`.

## Files

- `index.html`: the whole app (HTML, CSS and JS in one file; the default logo is embedded)
- `logo.png`: the default agency logo as a separate file
