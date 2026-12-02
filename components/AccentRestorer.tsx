"use client";

import { useEffect } from "react";
import { restoreAccent } from "@/lib/accent";

// Re-applies the last chosen accent colour after a page reload.
export default function AccentRestorer() {
  useEffect(restoreAccent, []);
  return null;
}
