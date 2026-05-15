import { useState } from "react";
import type { Event } from "../lib/types";

const MOCK_DATA = {
  results: [
    {
      id: "1",
      name: "Global Tech Expo 2026",
      description: "A premier showcase of the latest in enterprise technology, AI, and cloud infrastructure. Join industry leaders for three days of innovation.",
      date: "Aug 15 - 18, 2026",
      category: "Technology",
      venue: "Pragati Maidan Convention Center",
      city: "New Delhi",
      status: "upcoming",
      visitorsRegistered: 12500,
      exhibitorsConfirmed: 450,
      bookedStalls: 450,
      totalStalls: 500,
      imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000",
      organizer: "TechWorld Events"
    },
    {
      id: "2",
      name: "International Auto Show",
      description: "Experience the future of mobility. Featuring electric vehicles, autonomous driving tech, and next-gen automotive engineering.",
      date: "Sep 05 - 10, 2026",
      category: "Automotive",
      venue: "Bandra Kurla Complex",
      city: "Mumbai",
      status: "upcoming",
      visitorsRegistered: 8400,
      exhibitorsConfirmed: 120,
      bookedStalls: 100,
      totalStalls: 150,
      imageUrl: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=1000",
      organizer: "AutoMotive India"
    },
    {
      id: "3",
      name: "FinTech Summit Asia",
      description: "Connecting startups, investors, and financial institutions to redefine banking, crypto, and digital payments.",
      date: "Oct 12 - 14, 2026",
      category: "Finance",
      venue: "Marina Bay Sands",
      city: "Singapore",
      status: "upcoming",
      visitorsRegistered: 5200,
      exhibitorsConfirmed: 85,
      bookedStalls: 80,
      totalStalls: 100,
      imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=1000",
      organizer: "Finance Asia"
    }
  ]
};

export const useEvents = () => {
  const [data] = useState<{ results: Event[] } | null>(MOCK_DATA);
  const [loading] = useState(false);

  return { data, loading };
};

export const useEventAnnouncements = (_params?: any, _options?: any) => {
  return { data: { results: [] } };
};
