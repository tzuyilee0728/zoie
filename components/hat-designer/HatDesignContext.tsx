"use client";

import { createContext, useContext } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { PlacedBadge } from "./types";

export interface HatDesignCtx {
  placedBadges: PlacedBadge[];
  setPlacedBadges: Dispatch<SetStateAction<PlacedBadge[]>>;
  selectedId: string | null;
  setSelectedId: Dispatch<SetStateAction<string | null>>;
}

export const HatDesignContext = createContext<HatDesignCtx>({
  placedBadges: [],
  setPlacedBadges: () => {},
  selectedId: null,
  setSelectedId: () => {},
});

export function useHatDesign(): HatDesignCtx {
  return useContext(HatDesignContext);
}
