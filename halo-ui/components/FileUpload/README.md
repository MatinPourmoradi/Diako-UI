# FileUpload

A dashed dropzone plus a list of files with progress, success and error rows.

**When to use.** Attachments, imports (CSV), avatars and documents.

**Anatomy.** `.hl-dropzone` (`data-drag`) > icon, text, `<small>` limits; `.hl-file` (`data-status="error"`) > `.hl-file__icon`, `.hl-file__body` (`__name`, `__meta` or Progress), action IconButton

**Variants and sizes.** Dropzone · compact Button-only · file rows: uploading, done, error.

**States.** Dropzone: rest, hover, drag-over (solid `brand` border on `brand-subtle`), disabled. File: uploading (Progress), done, error (`danger-text` border + reason + retry).

**Tokens.** `border-dashed`, `field-border`, `field-bg`, `brand`, `brand-subtle`, `radius-field-area`, `card-bg`, `card-border`, `radius-popover` (file row), `progress-fill`

**Direction (LTR / RTL).** Rows mirror; file names keep their own direction (`dir="auto"`).

**Accessibility.** The dropzone is a `<label>` for a real file input, reachable by keyboard; progress has `role="progressbar"`; errors are text, not colour.

**Don't.** Always state accepted types and size limit in the dropzone.

**React API.** `FileUpload`, `FileItem`, `FilePreview`, `FileThumb` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
