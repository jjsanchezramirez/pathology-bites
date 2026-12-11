# Review versions: database steps (run on the Mac)

`review-versions.sql` adds dated, signed versions to the written diagnosis reviews and a
"data updated since review" check. The site half (byline, notice, live-data caption,
`/admin/kb-reviews`) is already in the app and does nothing until these steps reach the
production knowledge base.

Defaults (owner, 2026-12-11): a review is flagged when a table row it shows is added or removed,
its result changes, or its percentage moves by 5 points or more; approval happens only from the
Mac; unapproved drafts are never served; DLBCL is approved now as version 1.

## Steps

1. **Check `kb2/load/l11_reviews.py`.** Reloading a review must add a new `source_copies` row
   (left unapproved) rather than replace the old one, or earlier versions are lost. If it deletes
   and recreates the copy today, change that first.
2. **Add the SQL to kb_next** (and to `kb2/schema.sql` so a rebuild keeps it):

       psql -p 54329 kb_next -f docs/kb/review-versions.sql

3. **Approve DLBCL** before shipping. The new `kb_pages_review` serves approved versions only, so
   an unapproved DLBCL would drop back to the automatic layout:

       psql -p 54329 kb_next -c "select * from kb_admin.approve_review('diffuse-large-b-cell-lymphoma-nos', array['Sanchez Ramirez, Juan Jose'])"

4. **Ship as usual** (`kb2/ship/build_ship.sh` + `delta_upload.py`). If the ship moves data but
   not schema, run the same SQL file against production first so the new columns, view and
   functions exist there, then ship.

## Day to day

- Edit a review, load it with l11 (it arrives as an unapproved draft), then approve it:

      psql -p 54329 kb_next -c "select * from kb_admin.approve_review('<slug>', array['<Last, First>'])"

- Re-approving after a data change records the current table rows, which clears the flag.
- `/admin/kb-reviews` lists every review with its approver, date, versions, drafts waiting and
  the rows that changed.
- `kb_admin.approve_review` is revoked from the API roles and lives in a schema the API does not
  expose, so it cannot be called from the website.
