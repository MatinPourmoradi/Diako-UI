import type { ComponentType } from "react";
import { OrdersPage } from "../guide/orders-page.tsx";
import ordersCode from "../guide/orders-page.tsx?raw";
import { SalesPage } from "./sales-page.tsx";
import salesCode from "./sales-page.tsx?raw";
import { SignInPage } from "./sign-in-page.tsx";
import signInCode from "./sign-in-page.tsx?raw";

interface Call {
  tool: string;
  /** What the assistant asks, in short. */
  asks: string;
  /** The start of what packages/mcp really answers. */
  gets: string;
}

export interface Run {
  value: string;
  label: string;
  request: string;
  calls: Call[];
  Page: ComponentType;
  file: string;
  code: string;
  path: string;
  nav?: string[];
}

/** Requests to an assistant, what it looks up on the way, and the page that comes out. */
export const RUNS: [Run, ...Run[]] = [
  {
    value: "orders",
    label: "Orders",
    request: "Build an orders page: two figures on top, then the list. One press marks an order as paid.",
    calls: [
      {
        tool: "list_components",
        asks: "page title, key figures, list",
        gets: "List, PageHeader, StatTile, RankList…",
      },
      {
        tool: "get_components",
        asks: "PageHeader, StatCard, List, Badge",
        gets: "Imports, props and an example of each",
      },
      {
        tool: "get_design_rules",
        asks: "Spacing and layout",
        gets: "Every other page reads PageHeader, then content",
      },
    ],
    Page: OrdersPage,
    file: "orders-page.tsx",
    code: ordersCode,
    path: "/orders",
    nav: ["Orders", "Dashboard"],
  },
  {
    value: "sign-in",
    label: "Sign-in",
    request: "I need a sign-in page with email, password and remember me.",
    calls: [
      { tool: "list_components", asks: "sign in", gets: "AuthCard, WaveBars, PasswordInput…" },
      {
        tool: "get_components",
        asks: "AuthCard, PasswordInput, FormField",
        gets: "One primary action per card",
      },
      { tool: "get_examples", asks: "AuthCard: Sign in", gets: "A working form to start from" },
    ],
    Page: SignInPage,
    file: "sign-in-page.tsx",
    code: signInCode,
    path: "/sign-in",
  },
  {
    value: "sales",
    label: "Sales",
    request: "Show this month's sales: revenue, orders today and a chart of the last six months.",
    calls: [
      {
        tool: "list_components",
        asks: "figures and bar chart",
        gets: "BarChart, ChartCard, WaveBars, StatTile…",
      },
      {
        tool: "get_components",
        asks: "StatTile, BarChart, Tile",
        gets: "One figure per tile. Bars start at zero",
      },
      { tool: "get_design_rules", asks: "Signature", gets: "One ink tile per view" },
    ],
    Page: SalesPage,
    file: "sales-page.tsx",
    code: salesCode,
    path: "/",
    nav: ["Sales", "Orders"],
  },
];
