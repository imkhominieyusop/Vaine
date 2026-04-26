# GoHighLevel Integration Notes

## What is implemented

The integration-ready backend lives in [lib/integrations/gohighlevel.ts](/Users/khominie/Documents/New project/lib/integrations/gohighlevel.ts:1).

Available functions:

- `createOrUpdateContact(client)`
- `createAppointment(appointment)`
- `createOpportunity(lead)`
- `addTagToContact(contactId, tags)`
- `triggerWorkflow(contactId, workflowId)`

## Environment variables

- `GHL_API_KEY`
- `GHL_LOCATION_ID`
- `GHL_CALENDAR_ID`
- `GHL_PIPELINE_ID`

## Current behavior

- Local Supabase save happens first.
- GoHighLevel sync is attempted afterward in a `try/catch`.
- If GHL fails, the booking or lead still stays saved locally.

## Important note

This module is integration-ready, not claimed as fully verified against a live Vaine GoHighLevel account.
The HTTP routes are based on the official HighLevel docs for contacts, calendar events, opportunities, tags, and workflows.
Final field-level validation should still be performed once real calendar, pipeline, and workflow configuration details are available.

## Suggested verification checklist

1. Confirm the private integration token has scopes for contacts, calendars/events, opportunities, and workflows.
2. Confirm the target calendar accepts programmatic appointment creation.
3. Confirm the pipeline has the intended stage mapping for web bookings and leads.
4. Add any clinic-specific workflow IDs only after the workflows exist in GHL.
