export const content={
  "items": [
    {
      "id": "case-1",
      "name": "Home SOC & SIEM Lab",
      "image": "/assets/9a1b6198d1.webp",
      "alt": "Security operations screens with network graphs and threat charts",
      "category": "Security operations",
      "goal": "Bring scattered event records into one investigation workflow.",
      "status": "In Development",
      "about": "A personal security operations centre: log ingestion from virtual machines, custom detection rules, alert triage dashboards and incident write-ups — practising the daily rhythm of a Tier 1 analyst.",
      "tags": [
        "Wazuh / Splunk",
        "VirtualBox",
        "Linux",
        "Windows Event Logs",
        "MITRE ATT&CK"
      ],
      "steps": [
        "Attacker + victim VMs on an isolated host-only network.",
        "Agents forward logs to the SIEM; parsers normalise events.",
        "Detection rules mapped to MITRE ATT&CK techniques.",
        "Dashboards for triage; every alert documented as a mini incident report."
      ]
    },
    {
      "id": "case-2",
      "name": "Vulnerability Scanner & Reporting",
      "image": "/assets/fa5e4b01b2.webp",
      "alt": "Global threat map with glowing attack arcs between continents",
      "category": "Assessment",
      "goal": "Turn technical findings into a prioritised remediation report.",
      "status": "In Development",
      "about": "Scanning lab systems for known vulnerabilities, prioritising findings by risk, and producing remediation reports a manager could actually act on.",
      "tags": [
        "Nmap",
        "OpenVAS / Nessus",
        "CVSS",
        "Python",
        "Reporting"
      ],
      "steps": [
        "Asset discovery and service enumeration with Nmap.",
        "Authenticated vulnerability scans against lab hosts.",
        "Findings scored with CVSS and grouped by business impact.",
        "Remediation plan, re-scan verification, before/after report."
      ]
    },
    {
      "id": "case-3",
      "name": "Python Security Toolkit",
      "image": "/assets/22764baae2.webp",
      "alt": "Metallic cybersecurity core with orbiting encrypted data rings",
      "category": "Automation",
      "goal": "Reduce repetitive log handling and integrity checks.",
      "status": "In Development",
      "about": "Small, sharp automation: log parsers, port scanners, file-integrity monitors and password-strength auditors — each tool documented and tested.",
      "tags": [
        "Python",
        "Automation",
        "Regex",
        "APIs",
        "Git"
      ],
      "steps": [
        "Modular CLI tools with a shared logging and config layer.",
        "Unit tests for parsers and scanners.",
        "Output in JSON/CSV for SIEM ingestion.",
        "README-driven documentation with example runs."
      ]
    },
    {
      "id": "case-4",
      "name": "Network Defence Lab",
      "image": "/assets/9b0d091959.webp",
      "alt": "Futuristic city protected by a glowing hexagonal security dome",
      "category": "Networking",
      "goal": "Keep devices in separate trust zones while preserving visibility.",
      "status": "Planned",
      "about": "A segmented home network with firewall rules, IDS sensors and traffic analysis — learning defence-in-depth by building every layer.",
      "tags": [
        "pfSense",
        "Suricata / Snort",
        "Wireshark",
        "VLANs",
        "DNS Security"
      ],
      "steps": [
        "pfSense edge firewall with segmented VLANs (trusted / lab / IoT).",
        "Suricata IDS on mirrored traffic; alerts into the SIEM.",
        "Wireshark captures to validate rules and hunt anomalies.",
        "Hardening checklist and network diagram documentation."
      ]
    },
    {
      "id": "case-5",
      "name": "Phishing Detection & Awareness",
      "image": "/assets/4e795b27dd.webp",
      "alt": "Futuristic security command centre with a holographic globe",
      "category": "Email security",
      "goal": "Explain suspicious message signals to everyday users.",
      "status": "Planned",
      "about": "Analysing suspicious emails — headers, URLs, attachments — and building a detector that flags the signals humans miss, plus awareness material that teaches them.",
      "tags": [
        "Email Headers",
        "SPF / DKIM / DMARC",
        "Python",
        "URL Analysis"
      ],
      "steps": [
        "Sample corpus of phishing and legitimate mail (lab only).",
        "Header authentication checks: SPF, DKIM, DMARC alignment.",
        "URL and domain-age heuristics with a risk score.",
        "Plain-English verdict report for non-technical users."
      ]
    },
    {
      "id": "case-6",
      "name": "Digital Forensics & Cloud Lab",
      "image": "/assets/b1ee467493.webp",
      "alt": "Dark digital forensics laboratory with a curved ultrawide monitor showing abstract data timelines",
      "category": "Cloud & forensics",
      "goal": "Build a reliable sequence of events from disk, memory and cloud records.",
      "status": "Planned",
      "about": "Disk and memory forensics on lab images, paired with cloud security fundamentals — identity, logging and misconfiguration hunting in a free-tier tenant.",
      "tags": [
        "Autopsy",
        "Volatility",
        "AWS / Azure",
        "IAM",
        "Cloud Logging"
      ],
      "steps": [
        "Forensic imaging with hash verification and chain-of-custody notes.",
        "Timeline analysis of file system and browser artefacts.",
        "Cloud tenant hardened: MFA, least-privilege IAM, audit logging.",
        "Findings written as a formal investigation report."
      ]
    }
  ],
  "profile": {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Ganesh Bahadur Khatri",
    "jobTitle": "Cybersecurity Graduate",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Auburn, Sydney",
      "addressRegion": "NSW",
      "addressCountry": "AU"
    },
    "email": "ganeshkhattri111111@gmail.com",
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "Gateway Business College"
    },
    "sameAs": [
      "https://www.linkedin.com/in/ganesh0007",
      "https://github.com/ganeshcom2022"
    ]
  },
  "certs": [
    "CompTIA Security+",
    "CompTIA Network+",
    "ISC2 Certified in Cybersecurity",
    "Microsoft SC-900",
    "AWS Certified Cloud Practitioner",
    "Google Cybersecurity Professional Certificate"
  ]
}