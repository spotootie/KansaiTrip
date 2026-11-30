export const tripMeta = {
  schemaVersion: "1.0",
  appDataVersion: "r4-p1",
  tripId: "kansai-adventure-2026",
  lastUpdated: "2026-11-30",
  lastUpdateLabel: "Wanderlog update: Dec 5–19",
  timezone: "Asia/Tokyo",
  sources: [
    {
      id: "wanderlog-supplied-itinerary",
      type: "wanderlog-or-user-supplied-itinerary",
      label: "Supplied Wanderlog / itinerary details",
      role: "primary itinerary source"
    }
  ],
  updatePolicy: {
    preserveUnchangedData: true,
    preserveExplicitOpenDays: true,
    neverInventMissingPlans: true,
    requireChangeLogEntry: true
  }
};
