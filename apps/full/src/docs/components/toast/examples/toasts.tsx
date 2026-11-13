import { Button, useToast } from "@halo/ui";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function Toasts() {
  // ToastRegion wraps the app once (see app.tsx); useToast works anywhere inside it.
  const toast = useToast();
  return (
    <>
      <Button variant="secondary" onClick={() => toast.show({ title: "Saved" })}>
        Plain
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast.show({
            title: "Request deleted",
            status: "success",
            action: { label: "Undo", onClick: () => toast.show({ title: "Request restored" }) },
          })
        }
      >
        With undo
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast.show({ title: "Export failed", description: "The file is over 50 MB.", status: "danger" })
        }
      >
        Error
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          void toast.promise(wait(1800), {
            loading: "Exporting…",
            success: "Export ready",
            error: "Export failed",
          })
        }
      >
        Promise
      </Button>
    </>
  );
}
