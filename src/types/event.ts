export type EventType =
  | "wedding"
  | "birthday"
  | "corporate"
  | "graduation"
  | "naming"
  | "funeral"
  | "religious"
  | "party"
  | "other";

export interface Event {
  id: string;
  title: string;
  type: EventType;

  location?: string;

  startDate?: string;
  endDate?: string;

  startTime?: string;
  endTime?: string;

  guestCount?: number;

  description?: string;

  status: "draft" | "planning" | "confirmed" | "completed" | "cancelled";
}
