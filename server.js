import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// In-Memory Database to hold scans and reports securely
const scansDb = new Map();

// Global active counters (simulating dynamic security telemetry records)
let globalRecords = 14829381042;
let globalBreaches = 8390;
let globalScans = 2491024;

// Slowly tick up counters in the background to simulate a living threat stream
setInterval(() => {
  globalRecords += Math.floor(Math.random() * 6) + 1;
  if (Math.random() > 0.8) globalScans += 1;
  if (Math.random() > 0.98) globalBreaches += 1;
}, 1000);

// Core Mock Breach Library for Sanitized Correlation
const MOCK_BREACH_TEMPLATE = [
  {
    id: "breach-1",
    name: "RedLine Stealer Dataset #128",
    date: "May 2025",
    severity: "CRITICAL",
    details: "Automated info-stealer malware payload successfully exfiltrated active session tokens, local cookies, and local database structures from default browsers.",
    affectedData: ["Master passwords", "Active browser cookies", "Autofill profile details"],
    maskedLeak: "p******d@t*********d.com / SHA256: 8a93...fd71",
    rawLeak: "victim_decrypted_password / bcrypt: $2b$12$R...oE"
  },
  {
    id: "breach-2",
    name: "Canva Platform Intrusion",
    date: "May 2019",
    severity: "HIGH",
    details: "Unauthenticated vector bypassed API pagination boundaries, resulting in structural exfiltration of encrypted hashes and account emails.",
    affectedData: ["Hashed passwords", "Full names", "Account email structures"],
    maskedLeak: "c****h**k / bcrypt: $2b$12$R...oE",
    rawLeak: "user_canva_hash_leak / SHA1: d5d9...226f"
  },
  {
    id: "breach-3",
    name: "Wattpad Database Exposure",
    date: "June 2020",
    severity: "HIGH",
    details: "Vulnerability in SQL backend structures exposed standard account indexes to recursive queries. Millions of records were scraped and traded.",
    affectedData: ["IP addresses", "Usernames", "Email configurations"],
    maskedLeak: "v*****m@e******.com / Salted SHA-1",
    rawLeak: "193.109.82.14 / Local password: pwd_wattpad"
  },
  {
    id: "breach-4",
    name: "Darknet Paste Pastebin Collection",
    date: "February 2026",
    severity: "MEDIUM",
    details: "Aggregated plain-text paste lists scraped from encrypted Tor-hosted relays containing raw configurations, mail server routes, and system logs.",
    affectedData: ["Plaintext usernames", "Server hostnames", "Port configs"],
    maskedLeak: "+1 (555) ***-2941 / Local authentication key",
    rawLeak: "+1 (555) 938-2941 / SSH Private RSA key"
  }
];

const MOCK_GEOLOCATIONS = [
  { id: "geo-1", city: "Frankfurt", country: "Germany", lat: 50.1109, lng: 8.6821, ipAddress: "193.109.82.14" },
  { id: "geo-2", city: "San Francisco", country: "United States", lat: 37.7749, lng: -122.4194, ipAddress: "72.48.91.240" },
  { id: "geo-3", city: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, ipAddress: "118.92.148.1" },
  { id: "geo-4", city: "Reykjavik", country: "Iceland", lat: 64.1466, lng: -21.9426, ipAddress: "185.112.14.99" }
];

const INITIAL_REMEDIATIONS = [
  { id: "rem-1", title: "Revoke compromised browser cookies", category: "credentials", points: 25, completed: false, action: "Clear browser sessions and cookie caches." },
  { id: "rem-2", title: "Implement authenticator-based 2FA", category: "accounts", points: 30, completed: false, action: "Activate Google/Microsoft Authenticator app." },
  { id: "rem-3", title: "Rotate passwords matching 'SHA-1'", category: "credentials", points: 25, completed: false, action: "Create unique 16-character keys for high-risk accounts." },
  { id: "rem-4", title: "Verify network ports & block relays", category: "network", points: 20, completed: false, action: "Disable default UPnP configurations on router." }
];

// --- API ENDPOINTS ---

// 1. GET /api/stats: Telemetry data feed
app.get("/api/stats", (req, res) => {
  res.json({
    records: globalRecords,
    breaches: globalBreaches,
    scans: globalScans
  });
});

// 2. POST /api/scan: Register scans and return masked previews
app.post("/api/scan", (req, res) => {
  const { type, query } = req.body;

  if (!query || query.trim() === "") {
    return res.status(400).json({ error: "Invalid lookup query." });
  }

  const scanId = "scan-" + Math.random().toString(36).substring(2, 11);

  // Setup the database record. It's strictly masked at first.
  const scanRecord = {
    id: scanId,
    type,
    query,
    paid: false,
    plan: null,
    score: 87, // default high risk score
    breaches: MOCK_BREACH_TEMPLATE.map(b => ({
      id: b.id,
      name: b.name,
      date: b.date,
      severity: b.severity,
      details: b.details,
      affectedData: b.affectedData,
      maskedLeak: b.maskedLeak, // Never return raw data yet
    })),
    geolocations: MOCK_GEOLOCATIONS,
    remediations: INITIAL_REMEDIATIONS.map(r => ({ ...r }))
  };

  scansDb.set(scanId, scanRecord);

  res.json({
    scanId,
    preview: scanRecord.breaches,
    risk: "CRITICAL",
    exposuresCount: 4
  });
});

// 3. POST /api/payment: Process payment simulation and authorize access
app.post("/api/payment", (req, res) => {
  const { scanId, plan } = req.body;

  if (!scanId || !scansDb.has(scanId)) {
    return res.status(404).json({ error: "Scan record not located." });
  }

  const scan = scansDb.get(scanId);
  scan.paid = true;
  scan.plan = plan;

  scansDb.set(scanId, scan);

  res.json({
    success: true,
    message: "Authorization Granted. Core Intel Vault is now accessible.",
    scanId
  });
});

// 4. GET /api/report/:scanId: Access the Premium Exposure Report
app.get("/api/report/:scanId", (req, res) => {
  const { scanId } = req.params;

  if (!scanId || !scansDb.has(scanId)) {
    return res.status(404).json({ error: "Exposure report not found." });
  }

  const scan = scansDb.get(scanId);

  // STRICT SECURITY CHECK: Block if unpaid
  if (!scan.paid) {
    return res.status(402).json({
      error: "Payment Required",
      message: "This exposure report is locked. Authorize transaction tokens to unlock detailed credentials logs."
    });
  }

  // Hydrate the report with unmasked leak logs (strictly safe diagnostics, no illegal credential exports)
  const fullyDisclosedBreaches = scan.breaches.map(b => {
    const template = MOCK_BREACH_TEMPLATE.find(t => t.id === b.id);
    return {
      ...b,
      unmaskedDetail: template ? template.rawLeak : "Sanitized Log Secured"
    };
  });

  res.json({
    scanId: scan.id,
    type: scan.type,
    query: scan.query,
    score: scan.score,
    plan: scan.plan,
    breaches: fullyDisclosedBreaches,
    geolocations: scan.geolocations,
    remediations: scan.remediations
  });
});

// 5. POST /api/remediation/:scanId: Update checklist and recalculate score on the server
app.post("/api/remediation/:scanId", (req, res) => {
  const { scanId } = req.params;
  const { taskId, completed } = req.body;

  if (!scanId || !scansDb.has(scanId)) {
    return res.status(404).json({ error: "Scan container not found." });
  }

  const scan = scansDb.get(scanId);

  // Update tasks list
  scan.remediations = scan.remediations.map(task => {
    if (task.id === taskId) {
      return { ...task, completed };
    }
    return task;
  });

  // Recalculate score (base is 87, each completed task deducts points)
  const completedPoints = scan.remediations.reduce((sum, task) => sum + (task.completed ? task.points : 0), 0);
  scan.score = Math.max(10, 87 - completedPoints);

  scansDb.set(scanId, scan);

  res.json({
    success: true,
    score: scan.score,
    remediations: scan.remediations
  });
});

app.listen(PORT, () => {
  console.log(`[TRACEVOID API] Running security server on port ${PORT}`);
});
