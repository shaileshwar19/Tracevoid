export interface Breach {
  id: string;
  name: string;
  date: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  details: string;
  affectedData: string[];
  maskedLeak: string;
}

export interface TerminalLog {
  text: string;
  type: "info" | "warning" | "alert" | "success";
  delay: number;
}

export interface GeolocationLeak {
  id: string;
  city: string;
  country: string;
  lat: number; // For SVG mapping calculations
  lng: number; // For SVG mapping calculations
  ipAddress: string;
  breachName: string;
  date: string;
}

export interface RemediationTask {
  id: string;
  title: string;
  category: "credentials" | "network" | "accounts";
  points: number;
  completed: boolean;
  action: string;
}

export const MOCK_BREACHES: Breach[] = [
  {
    id: "breach-1",
    name: "RedLine Stealer Dataset #128",
    date: "May 2025",
    severity: "CRITICAL",
    details: "Automated info-stealer malware payload successfully exfiltrated active session tokens, local cookies, and local database structures from default browsers.",
    affectedData: ["Master passwords", "Active browser cookies", "Autofill profile details"],
    maskedLeak: "p******d@t*********d.com / SHA256: 8a93...fd71"
  },
  {
    id: "breach-2",
    name: "Canva Platform Intrusion",
    date: "May 2019",
    severity: "HIGH",
    details: "Unauthenticated vector bypassed API pagination boundaries, resulting in structural exfiltration of encrypted hashes and account emails.",
    affectedData: ["Hashed passwords", "Full names", "Account email structures"],
    maskedLeak: "c****h**k / bcrypt: $2b$12$R...oE"
  },
  {
    id: "breach-3",
    name: "Wattpad Database Exposure",
    date: "June 2020",
    severity: "HIGH",
    details: "Vulnerability in SQL backend structures exposed standard account indexes to recursive queries. Millions of records were scraped and traded.",
    affectedData: ["IP addresses", "Usernames", "Email configurations"],
    maskedLeak: "v*****m@e******.com / Salted SHA-1"
  },
  {
    id: "breach-4",
    name: "Darknet Paste Pastebin Collection",
    date: "February 2026",
    severity: "MEDIUM",
    details: "Aggregated plain-text paste lists scraped from encrypted Tor-hosted relays containing raw configurations, mail server routes, and system logs.",
    affectedData: ["Plaintext usernames", "Server hostnames", "Port configs"],
    maskedLeak: "+1 (555) ***-2941 / Local authentication key"
  }
];

export const SCANNER_LOGS: TerminalLog[] = [
  { text: "[INIT] Launching TRACEVOID Quantum Breach Diagnostics...", type: "info", delay: 100 },
  { text: "[CONN] Establishing handshake with Decentralized Threat Nodes...", type: "info", delay: 250 },
  { text: "[OK] Core connected to intelligence relays (8,491 sources active).", type: "success", delay: 400 },
  { text: "[SCAN] Hashing lookup key with client-side SHA-256...", type: "info", delay: 600 },
  { text: "[SCAN] Searching active credentials indexes (14.8B records)...", type: "info", delay: 850 },
  { text: "[WARN] Hit identified in Tor pastebin indices. Reviewing records...", type: "warning", delay: 1200 },
  { text: "[SCAN] Probing info-stealer exfiltration archives (RedLine/Raccoon)...", type: "info", delay: 1550 },
  { text: "[ALERT] Direct email index match located inside RedLine payload #128.", type: "alert", delay: 1900 },
  { text: "[SCAN] Correlating secondary username mappings...", type: "info", delay: 2150 },
  { text: "[WARN] Found structural matches in Canva & Wattpad platform datasets.", type: "warning", delay: 2400 },
  { text: "[SCAN] Parsing geographical threat vectors...", type: "info", delay: 2700 },
  { text: "[OK] Safe sanitation protocol completed. Masking direct credentials.", type: "success", delay: 3000 },
  { text: "[COMPLETED] Scan finalized. 4 critical exposures mapped in real-time.", type: "alert", delay: 3400 }
];

export const MOCK_GEOLOCATIONS: GeolocationLeak[] = [
  { id: "geo-1", city: "Frankfurt", country: "Germany", lat: 50.1109, lng: 8.6821, ipAddress: "193.109.82.14", breachName: "RedLine Stealer Payload", date: "May 2025" },
  { id: "geo-2", city: "San Francisco", country: "United States", lat: 37.7749, lng: -122.4194, ipAddress: "72.48.91.240", breachName: "Canva Platform Intrusion", date: "May 2019" },
  { id: "geo-3", city: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, ipAddress: "118.92.148.1", breachName: "Wattpad Database Exposure", date: "June 2020" },
  { id: "geo-4", city: "Reykjavik", country: "Iceland", lat: 64.1466, lng: -21.9426, ipAddress: "185.112.14.99", breachName: "Darknet Paste Collection", date: "February 2026" }
];

export const INITIAL_REMEDIATIONS: RemediationTask[] = [
  { id: "rem-1", title: "Revoke compromised browser cookies", category: "credentials", points: 25, completed: false, action: "Clear browser sessions and cookie caches." },
  { id: "rem-2", title: "Implement authenticator-based 2FA", category: "accounts", points: 30, completed: false, action: "Activate Google/Microsoft Authenticator app." },
  { id: "rem-3", title: "Rotate passwords matching 'SHA-1'", category: "credentials", points: 25, completed: false, action: "Create unique 16-character keys for high-risk accounts." },
  { id: "rem-4", title: "Verify network ports & block relays", category: "network", points: 20, completed: false, action: "Disable default UPnP configurations on router." }
];
