# Bookworm School Outreach CRM

A lightweight, Salesforce-inspired CRM for managing Bookworm's private-school outreach.

## Product scope

- Dashboard: total schools, new leads, contacted, interested, follow-ups due, and demos scheduled.
- School pipeline: New → Contacted → Interested → Demo Scheduled → Closed.
- School records: school name, city/area, grades served, decision-maker, role, phone, email, website, source, and outreach status.
- Activity tracking: up to four touchpoints per school, with date, channel, outcome, next follow-up date, and notes.
- Search and filters: school, contact, status, and follow-up due.
- Responsive layout with a restrained blue-and-white visual system.

## Data integrity

The CRM must distinguish verified contact details from missing details. Do not invent names, phone numbers, emails, websites, or school grade ranges. Each school record should have a source URL and a verification date. Incomplete prospects should remain out of the active outreach list until verified.

## Initial implementation

This repository is being initialized as a self-contained front-end prototype. The first version will use local browser storage so the workflow can be tested without credentials. A later integration can connect to a Google Sheet or a database through a secure backend. Never place Google credentials, API keys, or service-account secrets in client-side code.

## Outreach stages

1. New
2. Contacted
3. Interested
4. Demo Scheduled
5. Closed - Won
6. Closed - Not Interested

## Four-touchpoint cadence

Each school record can store four outreach attempts. Each attempt should capture:
- Date
- Channel (Phone, Email, LinkedIn, In Person)
- Result (No Answer, Left Message, Connected, Interested, Not Interested)
- Follow-up date
- Short note

## Running locally

Open `index.html` in a browser, or serve this directory with any static web server.

## Google Sheets import

Export the verified school tracker as CSV, then use the Import function in the CRM or add a secure server-side Sheets integration in a later iteration.
