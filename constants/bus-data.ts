export interface BusStop {
  id: string;
  name: string;
  displayName: string;
}

export interface DepartureTime {
  hour: number;
  minute: number;
  // Date conditions for special/seasonal buses
  validFrom?: string; // 'MM-DD' format, e.g., '09-15'
  validUntil?: string; // 'MM-DD' format, e.g., '12-15'
  operatingDays?: string[]; // Specific days, defaults to all days
}

export interface BusRoute {
  from: string;
  to: string;
  departures: DepartureTime[];
}

export interface NextDeparture {
  from: BusStop;
  to: BusStop;
  nextDepartureTime: Date;
  minutesUntilDeparture: number;
  isOperating: boolean;
}

// ========================================
// SEASONAL BUS DATE CONFIGURATION
// ========================================
// Update these dates when ETH publishes exact "Vollsemester" dates
export const SEASONAL_DATE_RANGES = {
  // Full semester period (e.g., "Vollsemester")
  FULL_SEMESTER_START: '09-15',  // September 15
  FULL_SEMESTER_END: '12-15',    // December 15
  
  // Spring semester period
  SPRING_SEMESTER_START: '02-15', // February 15
  SPRING_SEMESTER_END: '06-30',   // June 30
  
  // Peak academic period (shorter range within full semester)
  PEAK_ACADEMIC_START: '09-15',   // September 15
  PEAK_ACADEMIC_END: '10-31',     // October 31
} as const;

// ETH Link Bus Stops
export const BUS_STOPS: BusStop[] = [
  {
    id: 'eth_spital',
    name: 'ETH Universitätspital',
    displayName: 'ETH Zentrum'
  },
  {
    id: 'eth_honggerberg',
    name: 'ETH Hönggerberg',
    displayName: 'ETH Hönggerberg'
  },
  {
    id: 'haldenegg',
    name: 'Haldenegg',
    displayName: 'Haldenegg'
  },
  {
    id: 'bahnhof_hb',
    name: 'Bahnhof HB',
    displayName: 'HB Bahnhofplatz'
  }
];

// ETH Link Routes with detailed schedules
export const BUS_ROUTES: BusRoute[] = [
  // From Hönggerberg to Universitätsspital (the detailed schedule you provided)
  {
    from: 'eth_honggerberg',
    to: 'eth_spital',
    departures: [
      // First bus
      { hour: 7, minute: 6 },
      
      // Early morning buses
      { hour: 7, minute: 34 },
      { hour: 7, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END }, // Only Vollsemester
      { hour: 7, minute: 54 },
      
      // Regular pattern XX:14, XX:34, XX:54 from 8h to 17h
      { hour: 8, minute: 14 }, { hour: 8, minute: 34 }, { hour: 8, minute: 54 },
      { hour: 9, minute: 14 }, { hour: 9, minute: 34 }, { hour: 9, minute: 54 },
      { hour: 10, minute: 14 }, { hour: 10, minute: 34 }, { hour: 10, minute: 54 },
      { hour: 11, minute: 14 }, { hour: 11, minute: 34 }, { hour: 11, minute: 54 },
      
      // Special buses at big hours (Peak academic period)
      { hour: 12, minute: 4, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 12, minute: 14 }, { hour: 12, minute: 24, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 12, minute: 34 }, { hour: 12, minute: 54 },
      
      { hour: 13, minute: 4, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 13, minute: 14 }, { hour: 13, minute: 24, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 13, minute: 34 }, { hour: 13, minute: 54 },
      
      { hour: 14, minute: 14 }, { hour: 14, minute: 34 }, { hour: 14, minute: 54 },
      { hour: 15, minute: 14 }, { hour: 15, minute: 34 }, { hour: 15, minute: 54 },
      
      // XX:44 pattern (Full semester and Spring semester)
      { hour: 8, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 8, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 9, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 9, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 10, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 10, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 11, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 11, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 12, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 12, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 13, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 13, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 14, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 14, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 15, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 15, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 16, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 16, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 17, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 17, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      
      // More special buses
      { hour: 16, minute: 4, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 16, minute: 14 }, { hour: 16, minute: 34 }, { hour: 16, minute: 54 },
      
      { hour: 17, minute: 4, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 17, minute: 14 }, { hour: 17, minute: 24, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 17, minute: 34 },
      
      // Last bus
      { hour: 17, minute: 54 }
    ]
  },
  
  // From Universitätsspital to Hönggerberg (detailed schedule)
  { 
    from: 'eth_spital', 
    to: 'eth_honggerberg', 
    departures: [
      // First bus
      { hour: 7, minute: 50 },
      
      // Regular pattern XX:10, XX:30, XX:50 from 8h to 17h
      { hour: 8, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END }, // XX:00 only Vollsemester
      { hour: 8, minute: 10 }, { hour: 8, minute: 30 }, { hour: 8, minute: 50 },
      
      { hour: 9, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 9, minute: 10 }, { hour: 9, minute: 30 }, { hour: 9, minute: 50 },
      
      { hour: 10, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 10, minute: 10 }, { hour: 10, minute: 30 }, { hour: 10, minute: 50 },
      
      { hour: 11, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 11, minute: 10 }, { hour: 11, minute: 30 },
      { hour: 11, minute: 40, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 11, minute: 50 },
      
      { hour: 12, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 12, minute: 10 },
      { hour: 12, minute: 20, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 12, minute: 30 },
      { hour: 12, minute: 40, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 12, minute: 50 },
      
      { hour: 13, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 13, minute: 10 },
      { hour: 13, minute: 20, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 13, minute: 30 }, { hour: 13, minute: 50 },
      
      { hour: 14, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 14, minute: 10 }, { hour: 14, minute: 30 }, { hour: 14, minute: 50 },
      
      { hour: 15, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 15, minute: 10 }, { hour: 15, minute: 30 }, { hour: 15, minute: 50 },
      
      { hour: 16, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 16, minute: 10 }, { hour: 16, minute: 30 }, { hour: 16, minute: 50 },
      
      { hour: 17, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 17, minute: 10 },
      { hour: 17, minute: 20, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 17, minute: 30 },
      { hour: 17, minute: 40, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 17, minute: 50 },
      
      // Evening buses
      { hour: 18, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END }, // Only Vollsemester
      { hour: 18, minute: 10 },
      
      // Last bus
      { hour: 18, minute: 32 }
    ]
  },
  
  // From Haldenegg to ETH Hönggerberg (detailed schedule)
  { 
    from: 'haldenegg', 
    to: 'eth_honggerberg', 
    departures: [
      // Early morning buses
      { hour: 7, minute: 9 },
      { hour: 7, minute: 24, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END }, // Only Vollsemester
      { hour: 7, minute: 39 },
      { hour: 7, minute: 53 },
      
      // Regular pattern XX:13, XX:33, XX:53 from 8h to 17h
      { hour: 8, minute: 3, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END }, // XX:03 only Vollsemester
      { hour: 8, minute: 13 }, { hour: 8, minute: 33 }, { hour: 8, minute: 53 },
      
      { hour: 9, minute: 3, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 9, minute: 13 }, { hour: 9, minute: 33 }, { hour: 9, minute: 53 },
      
      { hour: 10, minute: 3, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 10, minute: 13 }, { hour: 10, minute: 33 }, { hour: 10, minute: 53 },
      
      { hour: 11, minute: 3, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 11, minute: 13 }, { hour: 11, minute: 33 },
      { hour: 11, minute: 43, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 11, minute: 53 },
      
      { hour: 12, minute: 3, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 12, minute: 13 },
      { hour: 12, minute: 23, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 12, minute: 33 },
      { hour: 12, minute: 43, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 12, minute: 53 },
      
      { hour: 13, minute: 3, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 13, minute: 13 },
      { hour: 13, minute: 23, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 13, minute: 33 }, { hour: 13, minute: 53 },
      
      { hour: 14, minute: 3, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 14, minute: 13 }, { hour: 14, minute: 33 }, { hour: 14, minute: 53 },
      
      { hour: 15, minute: 3, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 15, minute: 13 }, { hour: 15, minute: 33 }, { hour: 15, minute: 53 },
      
      { hour: 16, minute: 3, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 16, minute: 13 }, { hour: 16, minute: 33 },
      { hour: 16, minute: 43, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 16, minute: 53 },
      
      { hour: 17, minute: 3, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 17, minute: 13 },
      { hour: 17, minute: 23, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 17, minute: 33 },
      { hour: 17, minute: 43, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 17, minute: 53 },
      
      // Evening buses
      { hour: 18, minute: 3, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END }, // Only Vollsemester
      { hour: 18, minute: 13 },
      { hour: 18, minute: 35 }
    ]
  },
  { from: 'haldenegg', to: 'bahnhof_hb', departures: [
    // Evening departures only
    { hour: 18, minute: 27 },
    { hour: 18, minute: 47 },
    { hour: 18, minute: 57, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END }, // Only Vollsemester
    { hour: 19, minute: 7 }
  ]},
  // From Haldenegg to ETH Universitätsspital (detailed schedule)
  { 
    from: 'haldenegg', 
    to: 'eth_spital', 
    departures: [
      // First bus
      { hour: 7, minute: 19 },
      
      // Regular pattern XX:07, XX:27, XX:47 from 8h to 17h
      { hour: 8, minute: 7 }, { hour: 8, minute: 27 }, { hour: 8, minute: 47 },
      { hour: 8, minute: 57, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END }, // XX:57 only Vollsemester
      
      { hour: 9, minute: 7 }, { hour: 9, minute: 27 }, { hour: 9, minute: 47 },
      { hour: 9, minute: 57, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      
      { hour: 10, minute: 7 }, { hour: 10, minute: 27 }, { hour: 10, minute: 47 },
      { hour: 10, minute: 57, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      
      { hour: 11, minute: 7 }, { hour: 11, minute: 27 }, { hour: 11, minute: 47 },
      { hour: 11, minute: 57, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      
      { hour: 12, minute: 7 },
      { hour: 12, minute: 17, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 12, minute: 27 },
      { hour: 12, minute: 37, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 12, minute: 47 },
      { hour: 12, minute: 57, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      
      { hour: 13, minute: 7 },
      { hour: 13, minute: 17, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 13, minute: 27 },
      { hour: 13, minute: 37, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 13, minute: 47 },
      { hour: 13, minute: 57, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      
      { hour: 14, minute: 7 }, { hour: 14, minute: 27 }, { hour: 14, minute: 47 },
      { hour: 14, minute: 57, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      
      { hour: 15, minute: 7 }, { hour: 15, minute: 27 }, { hour: 15, minute: 47 },
      { hour: 15, minute: 57, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      
      { hour: 16, minute: 7 },
      { hour: 16, minute: 17, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 16, minute: 27 }, { hour: 16, minute: 47 },
      { hour: 16, minute: 57, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      
      { hour: 17, minute: 7 },
      { hour: 17, minute: 17, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 17, minute: 27 },
      { hour: 17, minute: 37, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END }, // Special bus Peak academic
      { hour: 17, minute: 47 },
      { hour: 17, minute: 57, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      
      // Last bus
      { hour: 18, minute: 7 }
    ]
  },
  // From ETH Hönggerberg to Haldenegg (combines all buses going to Spital + HB)
  { 
    from: 'eth_honggerberg', 
    to: 'haldenegg', 
    departures: [
      // All buses from Hönggerberg→Spital route
      { hour: 7, minute: 6 },
      { hour: 7, minute: 34 },
      { hour: 7, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 7, minute: 54 },
      
      // Regular pattern XX:14, XX:34, XX:54
      { hour: 8, minute: 14 }, { hour: 8, minute: 34 }, { hour: 8, minute: 54 },
      { hour: 9, minute: 14 }, { hour: 9, minute: 34 }, { hour: 9, minute: 54 },
      { hour: 10, minute: 14 }, { hour: 10, minute: 34 }, { hour: 10, minute: 54 },
      { hour: 11, minute: 14 }, { hour: 11, minute: 34 }, { hour: 11, minute: 54 },
      
      // Peak academic period buses
      { hour: 12, minute: 4, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 12, minute: 14 }, { hour: 12, minute: 24, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 12, minute: 34 }, { hour: 12, minute: 54 },
      
      { hour: 13, minute: 4, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 13, minute: 14 }, { hour: 13, minute: 24, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 13, minute: 34 }, { hour: 13, minute: 54 },
      
      { hour: 14, minute: 14 }, { hour: 14, minute: 34 }, { hour: 14, minute: 54 },
      { hour: 15, minute: 14 }, { hour: 15, minute: 34 }, { hour: 15, minute: 54 },
      
      // XX:44 pattern (Full semester and Spring semester)
      { hour: 8, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 8, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 9, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 9, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 10, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 10, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 11, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 11, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 12, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 12, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 13, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 13, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 14, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 14, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 15, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 15, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 16, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 16, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      { hour: 17, minute: 44, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 17, minute: 44, validFrom: SEASONAL_DATE_RANGES.SPRING_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.SPRING_SEMESTER_END },
      
      // More peak academic buses
      { hour: 16, minute: 4, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 16, minute: 14 }, { hour: 16, minute: 34 }, { hour: 16, minute: 54 },
      
      { hour: 17, minute: 4, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 17, minute: 14 }, { hour: 17, minute: 24, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 17, minute: 34 }, { hour: 17, minute: 54 },
      
      // Plus buses from Hönggerberg→HB route
      { hour: 18, minute: 14 },
      { hour: 18, minute: 34 },
      { hour: 18, minute: 54 }
    ]
  },
  // From ETH Hönggerberg to Bahnhof HB (limited service - only evening buses)
  { 
    from: 'eth_honggerberg', 
    to: 'bahnhof_hb', 
    departures: [
      { hour: 18, minute: 14 },
      { hour: 18, minute: 34 },
      { hour: 18, minute: 34, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END }, // Additional 18:34 bus (Vollsemester)
      { hour: 18, minute: 54 }
    ]
  },
  // From Bahnhof HB to Haldenegg (same buses as HB→Hönggerberg)
  { 
    from: 'bahnhof_hb', 
    to: 'haldenegg', 
    departures: [
      // Same schedule as bahnhof_hb → eth_honggerberg since they're the same buses
      { hour: 7, minute: 6 },
      { hour: 7, minute: 21, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END }, // Only Vollsemester
      { hour: 7, minute: 36 }
    ]
  },
  // From Bahnhof HB to ETH Hönggerberg (limited service - only 3 morning buses)
  { 
    from: 'bahnhof_hb', 
    to: 'eth_honggerberg', 
    departures: [
      { hour: 7, minute: 6 },
      { hour: 7, minute: 21, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END }, // Only Vollsemester
      { hour: 7, minute: 36 }
    ]
  },

  // From ETH Zentrum to Haldenegg (same buses as Zentrum→Hönggerberg)
  { 
    from: 'eth_spital', 
    to: 'haldenegg', 
    departures: [
      // Same schedule as eth_spital → eth_honggerberg since they're the same buses
      { hour: 7, minute: 50 },
      
      // Regular pattern XX:10, XX:30, XX:50
      { hour: 8, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 8, minute: 10 }, { hour: 8, minute: 30 }, { hour: 8, minute: 50 },
      
      { hour: 9, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 9, minute: 10 }, { hour: 9, minute: 30 }, { hour: 9, minute: 50 },
      
      { hour: 10, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 10, minute: 10 }, { hour: 10, minute: 30 }, { hour: 10, minute: 50 },
      
      { hour: 11, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 11, minute: 10 }, { hour: 11, minute: 30 },
      { hour: 11, minute: 40, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 11, minute: 50 },
      
      { hour: 12, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 12, minute: 10 },
      { hour: 12, minute: 20, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 12, minute: 30 },
      { hour: 12, minute: 40, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 12, minute: 50 },
      
      { hour: 13, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 13, minute: 10 },
      { hour: 13, minute: 20, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 13, minute: 30 }, { hour: 13, minute: 50 },
      
      { hour: 14, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 14, minute: 10 }, { hour: 14, minute: 30 }, { hour: 14, minute: 50 },
      
      { hour: 15, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 15, minute: 10 }, { hour: 15, minute: 30 }, { hour: 15, minute: 50 },
      
      { hour: 16, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 16, minute: 10 }, { hour: 16, minute: 30 }, { hour: 16, minute: 50 },
      
      { hour: 17, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 17, minute: 10 },
      { hour: 17, minute: 20, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 17, minute: 30 },
      { hour: 17, minute: 40, validFrom: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_START, validUntil: SEASONAL_DATE_RANGES.PEAK_ACADEMIC_END },
      { hour: 17, minute: 50 },
      
      // Evening buses
      { hour: 18, minute: 0, validFrom: SEASONAL_DATE_RANGES.FULL_SEMESTER_START, validUntil: SEASONAL_DATE_RANGES.FULL_SEMESTER_END },
      { hour: 18, minute: 10 },
      { hour: 18, minute: 32 }
    ]
  },

];

// Helper function to get a bus stop by ID
export const getBusStopById = (id: string): BusStop | undefined => {
  return BUS_STOPS.find(stop => stop.id === id);
};

// Helper function to get a route between two stops
export const getRoute = (fromId: string, toId: string): BusRoute | undefined => {
  return BUS_ROUTES.find(route => route.from === fromId && route.to === toId);
};