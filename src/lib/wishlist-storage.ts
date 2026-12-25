export interface WishlistRoomItem {
  sku: string;
  name: string;
  summary: string;
  subtotalUsd: number;
  notes?: string;
}

export interface WishlistRoom {
  id: string;
  name: string;
  items: WishlistRoomItem[];
}

export interface WishlistProject {
  id: string;
  name: string;
  clientEmail?: string;
  rooms: WishlistRoom[];
  updatedAt: string;
}

export const INITIAL_WISHLIST_PROJECTS: WishlistProject[] = [
  {
    id: "proj-hillside",
    name: "Hillside Residence",
    rooms: [
      {
        id: "room-kitchen",
        name: "Kitchen",
        items: [
          {
            sku: "ZIA-PALE-CALCITE-HEX",
            name: "Pale Calcite Zellige Hex · 4x4",
            summary: "12 boxes · 27.6 sq ft (120 tiles)",
            subtotalUsd: 1152,
          },
        ],
      },
      {
        id: "room-bath",
        name: "Primary Bath",
        items: [],
      },
    ],
    updatedAt: "2026-12-23",
  },
];

export const WISHLIST_STORAGE_KEY = "conspire_wishlist_projects_v1";

export function calculateProjectTotal(project: WishlistProject): number {
  return project.rooms.reduce(
    (sum, room) =>
      sum + room.items.reduce((roomSum, item) => roomSum + item.subtotalUsd, 0),
    0
  );
}
