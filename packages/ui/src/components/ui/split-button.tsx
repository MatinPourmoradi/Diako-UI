import type { ReactNode } from "react";
import { Button, type ButtonProps } from "./button.tsx";
import { ButtonGroup } from "./button-group.tsx";
import { DropdownMenu, type DropdownMenuProps } from "./dropdown-menu.tsx";

export interface SplitButtonProps {
  label: ReactNode;
  leadingIcon?: ReactNode;
  /** The main action. */
  onClick: () => void;
  variant?: "primary" | "secondary";
  size?: ButtonProps["size"];
  /** Items of the attached menu (DropdownMenu items). */
  menu: DropdownMenuProps["items"];
  /** Names the chevron, e.g. "More export options". */
  menuLabel: string;
  disabled?: boolean;
}

function Chevron() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-(--icon-sm) transition-[rotate] duration-(--duration-base) ease-standard group-data-popup-open/split:rotate-180"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** An action and its related alternatives: the main button, a 1px gap, and a chevron that opens a menu. */
export function SplitButton({
  label,
  leadingIcon,
  onClick,
  variant = "primary",
  size = "md",
  menu,
  menuLabel,
  disabled,
}: SplitButtonProps) {
  return (
    <ButtonGroup variant="split" aria-label={typeof label === "string" ? label : menuLabel}>
      <Button variant={variant} size={size} leadingIcon={leadingIcon} onClick={onClick} disabled={disabled}>
        {label}
      </Button>
      <DropdownMenu
        align="end"
        items={menu}
        trigger={
          <Button
            variant={variant}
            size={size}
            aria-label={menuLabel}
            disabled={disabled}
            className="group/split"
          >
            <Chevron />
          </Button>
        }
      />
    </ButtonGroup>
  );
}
