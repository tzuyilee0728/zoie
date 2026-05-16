"use client";

import { createContext, useContext } from "react";
import type { DragContextValue } from "./types";

export const DragContext = createContext<DragContextValue>({
  dragState: { active: false, badgeId: null, clientX: 0, clientY: 0 },
  startDrag: () => {},
  updateDrag: () => {},
  endDrag: () => {},
});

export function useBadgeDrag(): DragContextValue {
  return useContext(DragContext);
}
