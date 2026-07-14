/* Stadium layout data: sections, gates, facilities, and graph edges */

export const stadiumMeta = {
  name: 'MetLife Stadium',
  city: 'East Rutherford, NJ',
  capacity: 82500,
  match: 'Group C — Argentina vs. Mexico',
  kickoff: '20:00 ET',
  date: 'June 15, 2026',
};

export const gates = [
  { id: 'gate-a', label: 'Gate A', x: 50, y: 5, status: 'open', queueMinutes: 12, trend: 'up', capacity: 'high' },
  { id: 'gate-b', label: 'Gate B', x: 90, y: 30, status: 'open', queueMinutes: 4, trend: 'down', capacity: 'low' },
  { id: 'gate-c', label: 'Gate C', x: 90, y: 70, status: 'open', queueMinutes: 8, trend: 'stable', capacity: 'medium' },
  { id: 'gate-d', label: 'Gate D', x: 50, y: 95, status: 'open', queueMinutes: 3, trend: 'down', capacity: 'low' },
  { id: 'gate-e', label: 'Gate E', x: 10, y: 70, status: 'closed', queueMinutes: 0, trend: 'stable', capacity: 'closed' },
  { id: 'gate-f', label: 'Gate F', x: 10, y: 30, status: 'open', queueMinutes: 6, trend: 'up', capacity: 'medium' },
];

export const sections = [
  { id: 'sec-100', label: '100', zone: 'lower-north', x: 35, y: 20, w: 30, h: 12, density: 0.85, color: '#ef4444' },
  { id: 'sec-101', label: '101', zone: 'lower-east', x: 68, y: 28, w: 14, h: 20, density: 0.62, color: '#f59e0b' },
  { id: 'sec-102', label: '102', zone: 'lower-south', x: 55, y: 68, w: 20, h: 12, density: 0.45, color: '#10b981' },
  { id: 'sec-103', label: '103', zone: 'lower-south', x: 30, y: 68, w: 20, h: 12, density: 0.38, color: '#10b981' },
  { id: 'sec-104', label: '104', zone: 'lower-west', x: 18, y: 28, w: 14, h: 20, density: 0.71, color: '#f59e0b' },
  { id: 'sec-200', label: '200', zone: 'upper-north', x: 38, y: 34, w: 24, h: 8, density: 0.55, color: '#10b981' },
  { id: 'sec-201', label: '201', zone: 'upper-east', x: 64, y: 38, w: 10, h: 14, density: 0.78, color: '#f59e0b' },
  { id: 'sec-202', label: '202', zone: 'upper-south', x: 42, y: 58, w: 16, h: 8, density: 0.32, color: '#10b981' },
  { id: 'sec-203', label: '203', zone: 'upper-west', x: 26, y: 38, w: 10, h: 14, density: 0.48, color: '#10b981' },
];

export const facilities = [
  { id: 'food-1', type: 'food', label: 'Food Court A', x: 30, y: 15, queueMinutes: 8, accessible: true },
  { id: 'food-2', type: 'food', label: 'Food Court B', x: 75, y: 50, queueMinutes: 3, accessible: true },
  { id: 'food-3', type: 'food', label: 'Food Court C', x: 40, y: 80, queueMinutes: 5, accessible: false },
  { id: 'restroom-1', type: 'restroom', label: 'Restroom North', x: 55, y: 18, queueMinutes: 4, accessible: true },
  { id: 'restroom-2', type: 'restroom', label: 'Restroom East', x: 82, y: 50, queueMinutes: 2, accessible: true },
  { id: 'restroom-3', type: 'restroom', label: 'Restroom South', x: 45, y: 82, queueMinutes: 6, accessible: false },
  { id: 'medical-1', type: 'medical', label: 'Medical Center', x: 15, y: 50, queueMinutes: 0, accessible: true },
  { id: 'merch-1', type: 'merchandise', label: 'Official Store', x: 65, y: 15, queueMinutes: 10, accessible: true },
  { id: 'info-1', type: 'info', label: 'Info Kiosk', x: 50, y: 12, queueMinutes: 0, accessible: true },
  { id: 'transport-1', type: 'transport', label: 'Rail Station', x: 50, y: 0, queueMinutes: 0, accessible: true },
  { id: 'transport-2', type: 'transport', label: 'Bus Terminal', x: 95, y: 50, queueMinutes: 0, accessible: true },
  { id: 'transport-3', type: 'transport', label: 'Parking Lot P4', x: 5, y: 90, queueMinutes: 0, accessible: true },
  { id: 'access-1', type: 'accessibility', label: 'Wheelchair Hub', x: 20, y: 22, queueMinutes: 0, accessible: true },
  { id: 'recycle-1', type: 'recycle', label: 'Recycling Station', x: 70, y: 85, queueMinutes: 0, accessible: true },
  { id: 'water-1', type: 'water', label: 'Water Refill', x: 58, y: 40, queueMinutes: 0, accessible: true },
];

export const volunteers = [
  { id: 'vol-1', name: 'Team Alpha', x: 42, y: 25, status: 'available', members: 4 },
  { id: 'vol-2', name: 'Team Bravo', x: 70, y: 45, status: 'on-task', members: 3 },
  { id: 'vol-3', name: 'Team Charlie', x: 35, y: 75, status: 'available', members: 5 },
  { id: 'vol-4', name: 'Team Delta', x: 80, y: 65, status: 'en-route', members: 3 },
  { id: 'vol-5', name: 'Team Echo', x: 20, y: 55, status: 'available', members: 4 },
  { id: 'vol-6', name: 'Team Foxtrot', x: 55, y: 35, status: 'on-task', members: 6 },
];

export function getDensityColor(density) {
  if (density >= 0.8) return '#ef4444';
  if (density >= 0.6) return '#f59e0b';
  if (density >= 0.4) return '#10b981';
  return '#06b6d4';
}

export function getDensityLabel(density) {
  if (density >= 0.8) return 'Critical';
  if (density >= 0.6) return 'Moderate';
  if (density >= 0.4) return 'Normal';
  return 'Low';
}
