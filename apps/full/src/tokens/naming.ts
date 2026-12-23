import { createContext } from "react";

export type Naming = "class" | "variable";
/** Which of a colour's two names the page shows; the same one is copied. */
export const NamingContext = createContext<Naming>("class");
