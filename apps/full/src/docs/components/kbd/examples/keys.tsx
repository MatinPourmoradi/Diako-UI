import { Kbd } from "@halo/ui";

export default function Keys() {
  return (
    <>
      <Kbd keys="Esc" />
      <Kbd keys="↵" />
      {/* "Mod" renders ⌘ on Apple devices and Ctrl elsewhere. */}
      <Kbd keys={["Mod", "K"]} />
      <Kbd keys={["⇧", "Mod", "P"]} />
    </>
  );
}
