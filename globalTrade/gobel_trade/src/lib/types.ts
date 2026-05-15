export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  category: string;
  venue: string;
  city: string;
  status: string;
  visitorsRegistered: number;
  exhibitorsConfirmed: number;
  bookedStalls: number;
  totalStalls: number;
  imageUrl?: string;
  organizer?: string;
}
