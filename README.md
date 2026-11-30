# Bookworm School Outreach Tracker

Phone-first outreach tracker for the 50 Austin-area private-school prospects.

## Open the tracker
Open [index.html](./index.html) in the repository. To use it as a hosted website, enable GitHub Pages in repository Settings and publish from the `main` branch and root folder.

## Features
- Search schools, areas, grades, phone numbers, and decision-maker prompts
- Filter by area and outreach status
- Click-to-call phone links
- Track status, next follow-up date, and call notes
- Export the working tracker to CSV
- Save edits in the current browser using local storage

## Important data behavior
This is a static browser-based tracker. Changes are stored in the browser and do not sync between devices or users. Export the tracker CSV regularly as a backup. Use Google Sheets if you need multi-device or team collaboration.

The source phone list is in `data/bookworm-austin-50-phone-outreach.csv`. Phone verification levels vary; confirm numbers when calling.

## Call scripts and Google Sheets
The interface includes separate copy buttons for the receptionist script and the decision-maker script.

### One-time Google Sheets setup
1. Create a blank Google Sheet.
2. In the sheet, select Extensions → Apps Script.
3. Replace the editor contents with the code in `google-apps-script/Code.gs` and save.
4. Select Deploy → New deployment → Web app. Set Execute as: Me. Set access to Anyone, then deploy and authorize.
5. Copy the Web App URL and paste it into the tracker under Google Sheets connection. Select Connect Google Sheets.

The connector writes the current 50-school outreach records to a tab named `Outreach`, including status, next follow-up and call notes. It creates the tab and headers automatically. The browser sends updates when you select Sync now; the status confirms that the request was sent, not that Google has acknowledged it.

## Hosting on Vercel
Import `Godz-iAgency/Bookworm-School-Outreach` from GitHub into Vercel. This is a static HTML project; no build command is required and the output directory is the repository root.