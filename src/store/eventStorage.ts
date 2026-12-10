
import AsyncStorage from "@react-native-async-storage/async-storage";

export type SavedEvent = {
  id: string;
  title: string;
  type: string;
  guestCount: string;
  guestRange: string;
  dates: string[];
  locationName: string;
  address: string;
  locationDetails: string;
  selectedServices: string[];
  customNeed: string;
  status: "planning" | "confirmed" | "completed" | "cancelled";
  updatedAt: string;
};

const EVENTS_STORAGE_KEY = "@flamingo/saved-events";

export async function getSavedEvents(): Promise<SavedEvent[]> {
  try {
    const stored = await AsyncStorage.getItem(EVENTS_STORAGE_KEY);

    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);

    return Array.isArray(parsed) ? (parsed as SavedEvent[]) : [];
  } catch (error) {
    console.error("Failed to load saved events:", error);
    throw error;
  }
}

export async function saveEvent(event: SavedEvent): Promise<void> {
  const events = await getSavedEvents();

  const updatedEvents = [
    ...events.filter((existing) => existing.id !== event.id),
    event,
  ];

  await AsyncStorage.setItem(
    EVENTS_STORAGE_KEY,
    JSON.stringify(updatedEvents),
  );
}

export async function getSavedEvent(
  eventId: string,
): Promise<SavedEvent | undefined> {
  const events = await getSavedEvents();
  return events.find((event) => event.id === eventId);
}

export async function deleteSavedEvent(eventId: string): Promise<void> {
  const events = await getSavedEvents();

  await AsyncStorage.setItem(
    EVENTS_STORAGE_KEY,
    JSON.stringify(events.filter((event) => event.id !== eventId)),
  );
}
