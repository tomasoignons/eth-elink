import { BusRoute, DepartureTime, NextDeparture, getBusStopById } from '@/constants/bus-data';

/**
 * Calculate the next departure time for a given route
 */
export const calculateNextDeparture = (route: BusRoute, currentTime?: Date): NextDeparture => {
  const now = currentTime || new Date();
  
  const fromStop = getBusStopById(route.from);
  const toStop = getBusStopById(route.to);
  
  if (!fromStop || !toStop) {
    throw new Error(`Invalid route: ${route.from} -> ${route.to}`);
  }

  // Get valid departures for today
  const todayDepartures = getValidDeparturesToday(route.departures, now);
  
  if (todayDepartures.length === 0) {
    // No service today, get next service day
    const nextServiceDate = getNextServiceDay(route.departures, now);
    return {
      from: fromStop,
      to: toStop,
      nextDepartureTime: nextServiceDate,
      minutesUntilDeparture: -1,
      isOperating: false
    };
  }

  // Find next departure time today
  const nextDeparture = getNextDepartureToday(todayDepartures, now);
  
  if (nextDeparture) {
    const minutesUntil = Math.ceil((nextDeparture.getTime() - now.getTime()) / (1000 * 60));
    return {
      from: fromStop,
      to: toStop,
      nextDepartureTime: nextDeparture,
      minutesUntilDeparture: minutesUntil,
      isOperating: true
    };
  }

  // No more buses today, get first bus tomorrow
  const tomorrowDeparture = getFirstDepartureTomorrow(route.departures, now);
  const minutesUntil = Math.ceil((tomorrowDeparture.getTime() - now.getTime()) / (1000 * 60));
  
  return {
    from: fromStop,
    to: toStop,
    nextDepartureTime: tomorrowDeparture,
    minutesUntilDeparture: minutesUntil,
    isOperating: true
  };
};

/**
 * Get valid departures for today based on date conditions
 */
const getValidDeparturesToday = (departures: DepartureTime[], date: Date): Date[] => {
  const today = new Date(date);
  const todayStr = formatDateForValidation(today);
  
  return departures
    .filter(departure => isDepartureValidForDate(departure, todayStr))
    .map(departure => {
      const departureDate = new Date(today);
      departureDate.setHours(departure.hour, departure.minute, 0, 0);
      return departureDate;
    })
    .sort((a, b) => a.getTime() - b.getTime());
};

/**
 * Check if a departure is valid for a specific date
 */
const isDepartureValidForDate = (departure: DepartureTime, dateStr: string): boolean => {
  // If no date conditions, it's always valid
  if (!departure.validFrom && !departure.validUntil) {
    return true;
  }
  
  // Check if current date is within the valid range
  if (departure.validFrom && dateStr < departure.validFrom) {
    return false;
  }
  
  if (departure.validUntil && dateStr > departure.validUntil) {
    return false;
  }
  
  return true;
};

/**
 * Format date as MM-DD for validation purposes
 */
const formatDateForValidation = (date: Date): string => {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}-${day}`;
};

/**
 * Get the next departure time within today's valid departures
 */
const getNextDepartureToday = (todayDepartures: Date[], currentTime: Date): Date | null => {
  const now = currentTime.getTime();
  
  for (const departure of todayDepartures) {
    if (departure.getTime() > now) {
      return departure;
    }
  }
  
  return null; // No more departures today
};

/**
 * Get the first departure tomorrow (or next valid day)
 */
const getFirstDepartureTomorrow = (departures: DepartureTime[], currentTime: Date): Date => {
  const tomorrow = new Date(currentTime);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const tomorrowDepartures = getValidDeparturesToday(departures, tomorrow);
  
  if (tomorrowDepartures.length > 0) {
    return tomorrowDepartures[0];
  }
  
  // If no service tomorrow, find next service day
  return getNextServiceDay(departures, tomorrow);
};

/**
 * Get the next day with service
 */
const getNextServiceDay = (departures: DepartureTime[], fromDate: Date): Date => {
  let checkDate = new Date(fromDate);
  
  // Look for the next service day (within a week)
  for (let i = 0; i < 7; i++) {
    checkDate.setDate(checkDate.getDate() + 1);
    const validDepartures = getValidDeparturesToday(departures, checkDate);
    
    if (validDepartures.length > 0) {
      return validDepartures[0];
    }
  }
  
  // Fallback to tomorrow with first available departure time
  const fallback = new Date(fromDate);
  fallback.setDate(fallback.getDate() + 1);
  fallback.setHours(7, 0, 0, 0); // Default to 7:00 AM
  return fallback;
};

/**
 * Get current day of week as lowercase string
 */
const getCurrentDayOfWeek = (date: Date): string => {
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  return days[date.getDay()];
};

/**
 * Format time for display (HH:MM)
 */
export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('en-GB', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  });
};

/**
 * Format minutes until departure
 */
export const formatMinutesUntil = (minutes: number): string => {
  if (minutes < 0) return 'Service not operating';
  if (minutes === 0) return 'Departing now';
  if (minutes === 1) return '1 minute';
  if (minutes < 60) return `${minutes} minutes`;
  
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (remainingMinutes === 0) {
    return hours === 1 ? '1 hour' : `${hours} hours`;
  }
  
  return `${hours}h ${remainingMinutes}m`;
};

/**
 * Get all departure times for a route for the current day
 */
export const getAllDeparturesToday = (route: BusRoute, date?: Date): Date[] => {
  const checkDate = date || new Date();
  return getValidDeparturesToday(route.departures, checkDate);
};