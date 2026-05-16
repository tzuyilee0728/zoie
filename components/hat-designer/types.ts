import * as THREE from "three";

export interface BadgeDefinition {
  id: string;
  label: string;
  primaryColor: string;
  accentColor: string;
  bgColor: string;
}

export interface PlacedBadge {
  id: string;
  badgeId: string;
  position: THREE.Vector3;
  normal: THREE.Vector3;
  rotation: number;
  confirmed: boolean;
}

export interface DragState {
  active: boolean;
  badgeId: string | null;
  clientX: number;
  clientY: number;
}

export interface DragContextValue {
  dragState: DragState;
  startDrag: (badgeId: string, clientX: number, clientY: number) => void;
  updateDrag: (clientX: number, clientY: number) => void;
  endDrag: () => void;
}
