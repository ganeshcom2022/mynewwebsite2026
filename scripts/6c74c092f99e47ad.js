
/* ===== GLOBAL CYBER INTELLIGENCE — LIVE =====
   Genuine client-side retrieval from keyless public endpoints.
   In-memory cache, de-duplication, throttling, timeout/abort,
   sanitised text-only rendering, https-only links, labelled fallback. */
(function(){
"use strict";
if(!Promise.allSettled){Promise.allSettled=function(ps){return Promise.all(ps.map(function(p){return Promise.resolve(p).then(function(v){return{status:"fulfilled",value:v};},function(e){return{status:"rejected",reason:e};});}));};}
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function $(id){return document.getElementById(id);}
if(!$("intelligence"))return;
var SNAPSHOT={"fetchedAt":"2026-12-22T18:46:10Z","kev":{"catalogVersion":"2026.12.22","dateReleased":"2026-12-22T14:43:26.7539Z","count":1861,"ransomware":366,"added30":71,"vendorsTop":[["Microsoft",396],["Cisco",106],["Apple",98],["Adobe",84],["Google",78],["Oracle",46],["Apache",45],["Ivanti",38]],"monthly":[["2026-01",17],["2026-02",28],["2026-03",26],["2026-04",31],["2026-05",21],["2026-06",23],["2026-07",26],["2026-08",31],["2026-09",43],["2026-10",36],["2026-11",44],["2026-12",51]],"recent":[{"cve":"CVE-2026-152070","vendor":"Acronis","product":"Acronis Backup","name":"Acronis Backup Improper Authorization Vulnerability","dateAdded":"2026-12-18","due":"2027-01-01","ransomware":"Unknown","desc":"Acronis Backup plugin for cPanel & WHM contains an improper authorization vulnerability in the system log collection that allows for local privilege escalation."},{"cve":"CVE-2026-152079","vendor":"Acronis","product":"Acronis Backup","name":"Acronis Backup OS Command Injection Vulnerability","dateAdded":"2026-12-18","due":"2027-01-01","ransomware":"Unknown","desc":"Acronis Backup plugin for cPanel & WHM contains an OS command injection vulnerability that allows for local privilege escalation."},{"cve":"CVE-2026-146888","vendor":"Mitel","product":"MiCollab","name":"Mitel MiCollab OS Command Injection Vulnerability","dateAdded":"2026-12-18","due":"2026-12-21","ransomware":"Unknown","desc":"Mitel MiCollab contains an OS command injection vulnerability that could allow an unauthenticated remote attacker to execute arbitrary commands on the affected system due to insufficient validation of attacker-controlled input."},{"cve":"CVE-2026-146879","vendor":"Mitel","product":"MiCollab","name":"Mitel MiCollab Use of Hard-coded Credentials Vulnerability","dateAdded":"2026-12-18","due":"2026-12-21","ransomware":"Unknown","desc":"Mitel MiCollab contains a use of hard-coded credentials vulnerability in the Audio, Web and Video Conferencing (AWV) component that could allow an unauthenticated remote attacker to gain unauthorized access to conferencing functionality due"},{"cve":"CVE-2026-146868","vendor":"Mitel","product":"MiCollab and MiVoice","name":"Mitel MiCollab and MiVoice Unrestricted Upload of File with Dangerous Type Vulnerability","dateAdded":"2026-12-18","due":"2026-12-21","ransomware":"Unknown","desc":"Mitel MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI) contain an unrestricted upload of file with dangerous type vulnerability in the MiCollab Client Service component that could allow an authenticated remote attacker to "},{"cve":"CVE-2026-146859","vendor":"Mitel","product":"MiCollab","name":"Mitel MiCollab OS Command Injection Vulnerability","dateAdded":"2026-12-18","due":"2026-12-21","ransomware":"Unknown","desc":"Mitel MiCollab contains an OS command injection vulnerability in the Audio, Web and Video Conferencing (AWV) component that could allow an authenticated remote attacker with administrative privileges to execute arbitrary commands within the"},{"cve":"CVE-2026-146857","vendor":"Mitel","product":"MiCollab","name":"Mitel MiCollab SQL Injection Vulnerability","dateAdded":"2026-12-18","due":"2026-12-21","ransomware":"Unknown","desc":"Mitel MiCollab contains a SQL injection vulnerability in the Audio, Web and Video Conferencing (AWV) component that could allow an authenticated remote attacker with administrative privileges to conduct a SQL injection attack due to insuffi"},{"cve":"CVE-2026-155117","vendor":"Mitel","product":"MiCollab","name":"Mitel MiCollab Untrusted Search Path Vulnerability","dateAdded":"2026-12-18","due":"2026-12-21","ransomware":"Unknown","desc":"Mitel MiCollab contains an untrusted search path vulnerability in the NuPoint Unified Messaging (NPM) component that could allow an authenticated local attacker to execute arbitrary commands with elevated privileges due to improper validati"},{"cve":"CVE-2026-155111","vendor":"Mitel","product":"MiCollab","name":"Mitel MiCollab Initialization of a Resource with an Insecure Default Vulnerability","dateAdded":"2026-12-18","due":"2026-12-21","ransomware":"Unknown","desc":"Mitel MiCollab contains an initialization of a resource with an insecure default vulnerability in the Audio, Web and Video Conferencing (AWV) component that could allow an unauthenticated attacker to execute pre-staged malicious content due"},{"cve":"CVE-2026-155112","vendor":"Mitel","product":"MiCollab","name":"Mitel MiCollab OS Command Injection Vulnerability","dateAdded":"2026-12-18","due":"2026-12-21","ransomware":"Unknown","desc":"Mitel MiCollab contains an OS command injection vulnerability in the Audio, Web and Video Conferencing (AWV) component that could allow an authenticated attacker to execute arbitrary commands within the context of the system due to insuffic"},{"cve":"CVE-2026-151754","vendor":"Barracuda Networks","product":"Email Security Gateway (ESG)","name":"Barracuda Email Security Gateway OS Command Injection Vulnerability","dateAdded":"2026-12-17","due":"2026-12-20","ransomware":"Unknown","desc":"Barracuda Email Security Gateway (ESG) contains an OS command injection vulnerability that allows an unauthenticated remote attacker with access to the web interface to execute arbitrary operating system commands. Successful exploitation ma"},{"cve":"CVE-2026-154269","vendor":"Drupal","product":"Core","name":"Drupal Core Missing Authorization Vulnerability","dateAdded":"2026-12-17","due":"2026-12-20","ransomware":"Unknown","desc":"Drupal Core contains a missing authorization vulnerability in the JSON:API component that does not sufficiently enforce access restrictions on certain data and values. An unauthenticated remote attacker could exploit this vulnerability to a"},{"cve":"CVE-2026-133146","vendor":"Ping Identity","product":"PingAM","name":"Ping Identity PingAM Incomplete List of Disallowed Inputs Vulnerability","dateAdded":"2026-12-17","due":"2026-12-20","ransomware":"Unknown","desc":"Ping Identity PingAM contains an incomplete list of disallowed inputs vulnerability that could allow an attacker to register a username matching a reserved identity and gain temporary, unintended elevated access. The issue affects default, "},{"cve":"CVE-2022-32793","vendor":"Apple","product":"Multiple Products","name":"Apple Multiple Products Out-of-Bounds Write Vulnerability","dateAdded":"2026-12-16","due":"2026-12-19","ransomware":"Unknown","desc":"Apple iOS, iPadOS, macOS, tvOS, and watchOS contain an out-of-bounds write vulnerability in the GPU Drivers component that may allow an application to disclose kernel memory."},{"cve":"CVE-2022-26771","vendor":"Apple","product":"Multiple Products","name":"Apple Multiple Products Out-of-Bounds Write Vulnerability","dateAdded":"2026-12-16","due":"2026-12-19","ransomware":"Unknown","desc":"Apple iOS, iPadOS, watchOS, and tvOS contain a memory corruption vulnerability that could allow a malicious application to execute arbitrary code with kernel privileges. Apple identifies the affected component as IOSurfaceAccelerator."},{"cve":"CVE-2024-3157","vendor":"Google","product":"Chromium","name":"Google Chromium Out-of-Bounds Write Vulnerability","dateAdded":"2026-12-16","due":"2026-12-30","ransomware":"Unknown","desc":"Google Chromium contains an out-of-bounds write vulnerability in the Compositing component that may allow a remote attacker who has compromised the GPU process to potentially perform a sandbox escape via specific UI gestures. This vulnerabi"},{"cve":"CVE-2026-120017","vendor":"SAP","product":"NetWeaver AS ABAP and ABAP Platform","name":"SAP NetWeaver AS ABAP and ABAP Platform Improper Verification of Cryptographic Signature Vulnerability","dateAdded":"2026-12-16","due":"2026-12-19","ransomware":"Unknown","desc":"SAP NetWeaver AS ABAP and ABAP Platform contain an improper verification of cryptographic signature vulnerability that, under certain configurations, could allow an unauthenticated attacker to bypass authentication and impersonate users, in"},{"cve":"CVE-2025-29927","vendor":"Vercel","product":"Next.js","name":"Vercel Next.js Improper Authorization Vulnerability","dateAdded":"2026-12-16","due":"2026-12-19","ransomware":"Unknown","desc":"\"Vercel Next.js contains an improper authorization vulnerability that could allow an attacker to bypass authorization checks when an application relies on Next.js middleware to enforce them. This could allow unauthorized access to protected"}]},"nvd":{"total7d":5408,"recent":[{"cve":"CVE-2026-81471","published":"2026-12-22T18:19:47.213","score":6.8,"severity":"MEDIUM","desc":"Dell iDRAC Service Module (iSM), versions prior to 6.2.0.0, contains an Off-by-one Error vulnerability in the iDRAC Service Module. An unauthenticated attacker with adjacent network access could potentially exploit this vulnerability, leadi","products":[],"status":"Awaiting Analysis"},{"cve":"CVE-2026-66240","published":"2026-12-22T18:19:46.913","score":null,"severity":null,"desc":"HCL Verse for Android is affected by an improper restriction of authentication attempts. Under certain conditions, a configured application security policy may not be enforced as intended.","products":[],"status":"Received"},{"cve":"CVE-2026-157858","published":"2026-12-22T18:19:44.307","score":5.9,"severity":"MEDIUM","desc":"A flaw was found in SSSD's LDAP provider. When StartTLS is used with a simple-bind service account and LDAP referral chasing is enabled, an active on-path attacker who can alter the StartTLS response can cause SSSD to follow a referral to a","products":[],"status":"Awaiting Analysis"},{"cve":"CVE-2026-157077","published":"2026-12-22T18:19:43.973","score":3.5,"severity":"LOW","desc":"A vulnerability was determined in frangoteam FUXA up to 1.3.6. Impacted is the function processValue of the file client/src/app/gauges/controls/html-iframe/html-iframe.component.ts. Executing a manipulation can lead to cross site scripting.","products":[],"status":"Deferred"},{"cve":"CVE-2026-157076","published":"2026-12-22T18:19:43.170","score":4.3,"severity":"MEDIUM","desc":"A vulnerability was found in WeblateOrg weblate 2026.11.2. This issue affects the function get_serializer_class of the file weblate/api/views.py of the component UserViewSet. Performing a manipulation results in incorrect authorization. Rem","products":[],"status":"Awaiting Analysis"},{"cve":"CVE-2026-157075","published":"2026-12-22T18:19:42.683","score":7.5,"severity":"HIGH","desc":"A vulnerability has been found in Mercury MAX1500G 1.0_1.0.3_Build_20240624_Rel.41062. This vulnerability affects unknown code of the component dms Service. Such manipulation of the argument Password as part of JSON leads to null pointer de","products":[],"status":"Deferred"},{"cve":"CVE-2026-157063","published":"2026-12-22T18:19:42.417","score":6.3,"severity":"MEDIUM","desc":"A security vulnerability has been detected in MingSoft MCMS 6.2.2/6.3.0/6.3.1. Affected by this vulnerability is an unknown functionality of the component ms-mdiy. The manipulation of the argument modelName leads to sql injection. The attac","products":[],"status":"Deferred"},{"cve":"CVE-2026-156451","published":"2026-12-22T18:19:42.227","score":6.8,"severity":"MEDIUM","desc":"Yealink CTP25 lacks access control for its WebSocket interface. An actor with local access may execute system commands within this privilege context, introducing risks of configuration tampering and sensitive information disclosure.","products":[],"status":"Received"},{"cve":"CVE-2026-156450","published":"2026-12-22T18:19:42.060","score":6.8,"severity":"MEDIUM","desc":"The AuthWIFI interface of Yealink CTP25 lacks sufficient input validation. An actor with valid administrator credentials and access to the web management interface may achieve command execution under the context of the system service accoun","products":[],"status":"Received"},{"cve":"CVE-2026-156449","published":"2026-12-22T18:19:41.900","score":7.6,"severity":"HIGH","desc":"The USB HID firmware update mechanism of Yealink VCM36-W lacks firmware digital signature verification. An actor with physical access to the device may write tampered firmware, causing the device to persistently run unintended code and comp","products":[],"status":"Received"},{"cve":"CVE-2026-156448","published":"2026-12-22T18:19:41.730","score":8.8,"severity":"HIGH","desc":"The devctlserver service of Yealink MeetingBar A40 performs insufficient validation and escaping on request content. If the built-in wireless access point is enabled and an actor has access to the wireless network and related services, unex","products":[],"status":"Received"},{"cve":"CVE-2026-156447","published":"2026-12-22T18:19:41.573","score":9.6,"severity":"CRITICAL","desc":"The file transfer service of Yealink Devices does not enforce path scope restrictions. An actor with valid credentials may read sensitive device information or overwrite files accessible within the privilege scope of the service process.","products":[],"status":"Received"},{"cve":"CVE-2026-156446","published":"2026-12-22T18:19:41.340","score":7.6,"severity":"HIGH","desc":"The USB HID interface of Yealink PA20 lacks complete input parameter validation. An actor with USB host-side access may trigger unexpected command execution, which may impair device functionality.","products":[],"status":"Received"},{"cve":"CVE-2026-156288","published":"2026-12-22T18:19:41.193","score":null,"severity":null,"desc":"When the sandbox is enabled, Twig checks that the security policy allows the __toString() method of an object before converting the object to a string. This check applies to the values passed to filters, functions, tests and assignments, bu","products":[],"status":"Awaiting Analysis"},{"cve":"CVE-2026-156287","published":"2026-12-22T18:19:41.023","score":null,"severity":null,"desc":"The deprecated sandbox tag and the deprecated sandboxed argument of the include() function enabled the sandbox with a single flag. Every render of the environment shared that flag, and leaving the tag or the function cleared it.\n\nTwo render","products":[],"status":"Awaiting Analysis"},{"cve":"CVE-2026-156286","published":"2026-12-22T18:19:40.810","score":null,"severity":null,"desc":"A macro defined inside an autoescape tag was escaped with the default strategy of the template, and ignored that tag:\n\n{% autoescape 'js' %}\n    {% macro greet(name) %}const name = {{ name }};{% endmacro %}\n{% endautoescape %}\n\nHere, name i","products":[],"status":"Awaiting Analysis"},{"cve":"CVE-2026-156285","published":"2026-12-22T18:19:40.413","score":null,"severity":null,"desc":"The blocks of an embed tag were escaped with the default strategy of the template, and ignored an enclosing autoescape tag:\n\n{% autoescape 'js' %}\n    {% embed 'layout.twig' %}\n        {% block content %}const name = {{ name }};{% endblock ","products":[],"status":"Awaiting Analysis"},{"cve":"CVE-2026-155942","published":"2026-12-22T18:19:40.183","score":8.1,"severity":"HIGH","desc":"A flaw was found in kuadrant-operator. Improper role aggregation rules within the Operator Lifecycle Manager (OLM) grant namespace-scoped users unintended Role-Based Access Control (RBAC) privileges through custom resources. An authenticate","products":[],"status":"Awaiting Analysis"}]},"epss":{"CVE-2026-66240":[0.0041,0.37086],"CVE-2026-156451":[0.00385,0.34364],"CVE-2026-156450":[0.00373,0.33013],"CVE-2026-156449":[0.00222,0.13173],"CVE-2026-156448":[0.00467,0.41987],"CVE-2026-156447":[0.00342,0.29332],"CVE-2026-155117":[0.0057,0.48649],"CVE-2026-155112":[0.03128,0.88573],"CVE-2026-155111":[0.01739,0.78998],"CVE-2026-154269":[0.01687,0.78331],"CVE-2026-152079":[0.03462,0.89681],"CVE-2026-152070":[0.01,0.64627],"CVE-2026-151754":[0.02784,0.87174],"CVE-2026-146888":[0.03843,0.90697],"CVE-2026-146879":[0.01376,0.7359],"CVE-2026-146868":[0.02451,0.85276],"CVE-2026-146859":[0.03163,0.88703],"CVE-2026-146857":[0.01488,0.75506]},"acsc":[{"title":"Multiple vulnerabilities in Cisco Secure Firewall ASA and FTD","date":"2026-12-17 02:21:32","link":"https://www.cyber.gov.au/alert/multiple-vulnerabilities-in-cisco-secure-firewall-asa-and-ftd","kind":"Alert"},{"title":"Further critical vulnerabilities in Microsoft web applications","date":"2026-12-11 05:26:22","link":"https://www.cyber.gov.au/alert/further-critical-vulnerabilities-in-microsoft-web-applications","kind":"Alert"},{"title":"Australian businesses targeted with fake IT support calls","date":"2026-12-10 04:23:32","link":"https://www.cyber.gov.au/alert/australian-businesses-targeted-with-fake-it-support-calls","kind":"Alert"},{"title":"Critical vulnerability in Microsoft .NET Framework","date":"2026-12-10 01:40:10","link":"https://www.cyber.gov.au/alert/critical-vulnerability-in-microsoft-net-framework","kind":"Alert"},{"title":"Recent experiences of AI-enabled offensive security tools","date":"2026-12-03 00:58:48","link":"https://www.cyber.gov.au/advisory/recent-experiences-of-ai-enabled-offensive-security-tools","kind":"Advisory"},{"title":"Vulnerabilities are moving quickly, so patch, protect, prevent","date":"2026-11-17 01:41:43","link":"https://www.cyber.gov.au/alert/vulnerabilities-are-moving-quickly-so-patch-protect-prevent","kind":"Alert"},{"title":"Critical vulnerabilities in Fortinet products","date":"2026-10-23 05:11:47","link":"https://www.cyber.gov.au/alert/critical-vulnerabilities-in-fortinet-products","kind":"Alert"},{"title":"Chinese government-linked cyber threat actors combine automated and hands-on hacking tools to steal sensitive data","date":"2026-10-08 22:10:58","link":"https://www.cyber.gov.au/advisory/chinese-government-linked-cyber-threat-actors-combine-automated-and-hands-on-hacking-tools-to-steal-sensitive-data","kind":"Advisory"}],"news":[{"title":"Hacker Breaches W3C via Critical HTML Validator Flaw, Steals Account Password Hashes","date":"2026-12-22 17:42:41","link":"https://thehackernews.com/2026/12/hacker-breaches-w3c-via-critical-html.html","source":"The Hacker News","cats":[]},{"title":"New Demon Cookies Phishing Kit Enables Microsoft 365 Account Takeover Despite MFA","date":"2026-12-22 17:31:20","link":"https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html","source":"The Hacker News","cats":[]},{"title":"Hackers Accessed Data of 26.5 Million Yazio Users","date":"2026-12-22 16:33:51","link":"https://www.securityweek.com/hackers-accessed-data-of-26-5-million-yazio-users/","source":"SecurityWeek","cats":["Data Breaches","data breach","Yazio"]},{"title":"Vercel removes 9,100 malicious AI skills stealing Windows credentials","date":"2026-12-22 16:32:08","link":"https://www.bleepingcomputer.com/news/security/vercel-removes-9-100-malicious-ai-skills-stealing-windows-credentials/","source":"BleepingComputer","cats":["Security","Artificial Intelligence"]},{"title":"USPS confirms cyberattack after 'The Cabal' claims data theft","date":"2026-12-22 15:36:47","link":"https://www.bleepingcomputer.com/news/security/usps-confirms-cyberattack-after-the-cabal-claims-data-theft/","source":"BleepingComputer","cats":["Security"]},{"title":"Hackers Abuse PyMilvus Release Pipeline to Target Cloud and AI Developer Credentials","date":"2026-12-22 14:53:38","link":"https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html","source":"The Hacker News","cats":[]},{"title":"Game Over: Continue?","date":"2026-12-22 14:30:00","link":"https://www.securityweek.com/game-over-continue/","source":"SecurityWeek","cats":["Incident Response","Vulnerabilities","Patch"]},{"title":"OpenAI\u2019s New GPT-6.2 Cyber Finds and Patches Flaws Without Source Code","date":"2026-12-22 13:47:29","link":"https://www.securityweek.com/openais-new-gpt-6-2-cyber-finds-and-patches-flaws-without-source-code/","source":"SecurityWeek","cats":["Artificial Intelligence","AI","GPT-6.2 Cyber"]},{"title":"Australia Says Criminal Groups, Not State Actors, Are Behind a Wave of Cyberattacks","date":"2026-12-22 13:33:46","link":"https://www.securityweek.com/australia-says-criminal-groups-not-state-actors-are-behind-a-wave-of-cyberattacks/","source":"SecurityWeek","cats":["Government","Australia","cyberattack"]},{"title":"1 Million Email Addresses Exposed in Nestle Data Breach","date":"2026-12-22 12:26:58","link":"https://www.securityweek.com/1-million-email-addresses-exposed-in-nestle-data-breach/","source":"SecurityWeek","cats":["Data Breaches","data breach","Nestle"]},{"title":"Cyberattack Disrupts Healthcare Platform Used by 65,000 US Practitioners","date":"2026-12-22 12:18:55","link":"https://www.securityweek.com/cyberattack-disrupts-healthcare-platform-used-by-65000-us-practitioners/","source":"SecurityWeek","cats":["Incident Response","AdvancedMD","cyberattack"]},{"title":"Archetyp dark web marketplace admin gets nine years in prison","date":"2026-12-22 12:17:34","link":"https://www.bleepingcomputer.com/news/security/archetyp-dark-web-marketplace-admin-gets-nine-years-in-prison/","source":"BleepingComputer","cats":["Security"]},{"title":"Anthropic and OpenAI Launch New AI Models With Stronger Offensive Cyber Capabilities","date":"2026-12-22 12:01:04","link":"https://thehackernews.com/2026/12/anthropic-and-openai-launch-new-ai.html","source":"The Hacker News","cats":[]},{"title":"Tophant's MopMonk Security LLM Lifts DeepSeek Score by 58% on ExploitGym","date":"2026-12-22 12:00:00","link":"https://thehackernews.com/2026/12/tophants-mopmonk-security-llm-lifts.html","source":"The Hacker News","cats":[]}],"gh":[{"id":"GHSA-vxwm-8m4v-3m2w","cve":"CVE-2026-150312","summary":" pypdf allows excessive memory use through crafted CMap entries","severity":"high","published":"2026-12-22T18:45:44Z","url":"https://github.com/advisories/GHSA-vxwm-8m4v-3m2w","type":"reviewed"},{"id":"GHSA-2g6w-c7gx-fxj8","cve":"CVE-2026-147643","summary":"Guzzle: Reparsed URI string can bypass host-based checks","severity":"medium","published":"2026-12-22T18:45:01Z","url":"https://github.com/advisories/GHSA-2g6w-c7gx-fxj8","type":"reviewed"},{"id":"GHSA-jg5c-8mvg-5wph","cve":"CVE-2026-145650","summary":"pnpm v12 global-virtual-store escape: dependency manifest version path traversal writes files outside the store","severity":"critical","published":"2026-12-22T18:44:10Z","url":"https://github.com/advisories/GHSA-jg5c-8mvg-5wph","type":"reviewed"},{"id":"GHSA-mc5p-3gj7-h877","cve":"CVE-2026-144776","summary":"es-toolkit `compat` `template` compiles attacker-controlled options into executable source (three injection sites)","severity":"high","published":"2026-12-22T18:43:31Z","url":"https://github.com/advisories/GHSA-mc5p-3gj7-h877","type":"reviewed"},{"id":"GHSA-67xj-gfww-g738","cve":"CVE-2026-144684","summary":"postcss-selector-parser: Quadratic complexity in selector parsing allows CPU exhaustion","severity":"medium","published":"2026-12-22T18:42:51Z","url":"https://github.com/advisories/GHSA-67xj-gfww-g738","type":"reviewed"},{"id":"GHSA-5fhc-4v76-7q52","cve":"CVE-2026-141598","summary":"Wildcard Match: Polynomial-time ReDoS when matching untrusted paths against patterns with several `**` (`GLOBSTAR`)","severity":"medium","published":"2026-12-22T18:42:19Z","url":"https://github.com/advisories/GHSA-5fhc-4v76-7q52","type":"reviewed"},{"id":"GHSA-q747-mqgr-4gh7","cve":"CVE-2026-141323","summary":"better-auth: Phone numbers can be claimed before they are verified","severity":"high","published":"2026-12-22T18:41:51Z","url":"https://github.com/advisories/GHSA-q747-mqgr-4gh7","type":"reviewed"},{"id":"GHSA-6746-99mh-37fc","cve":"CVE-2026-139876","summary":"axios: Prototype-polluted unsubscribe causes an uncaught exception in fetch signal cleanup","severity":"high","published":"2026-12-22T18:38:17Z","url":"https://github.com/advisories/GHSA-6746-99mh-37fc","type":"reviewed"},{"id":"GHSA-cmj4-5g24-pp37","cve":"CVE-2026-137952","summary":"svglib: Unbounded Recursive Fragment Expansion and Exponential DoS via Internal <image href=\"#...\"> Vector References in SvgRenderer.renderNode()","severity":"high","published":"2026-12-22T18:37:47Z","url":"https://github.com/advisories/GHSA-cmj4-5g24-pp37","type":"reviewed"},{"id":"GHSA-xmww-55xg-h3vc","cve":"CVE-2026-112307","summary":"sqlparse: Generated PHP snippets allow code injection through unescaped `$` interpolation","severity":"medium","published":"2026-12-22T18:37:19Z","url":"https://github.com/advisories/GHSA-xmww-55xg-h3vc","type":"reviewed"}]};
var state=JSON.parse(JSON.stringify(SNAPSHOT));
var liveOk={};           /* source -> true once a live fetch succeeds */
var lastUpdated={};      /* source -> Date */
var latency={};          /* source -> ms */
var refreshing=false,lastRefreshAt=0,autoTimer=null,nextAutoAt=null,started=false;
var SOURCES=[
 {id:"kev",name:"CISA Known Exploited Vulnerabilities",desc:"Official cisagov data mirror of the KEV catalogue",url:"https://www.cisa.gov/known-exploited-vulnerabilities-catalog"},
 {id:"nvd",name:"NIST National Vulnerability Database",desc:"CVE API 2.0 — latest published CVEs + CVSS",url:"https://nvd.nist.gov/"},
 {id:"epss",name:"FIRST EPSS",desc:"Exploitation probability scoring",url:"https://www.first.org/epss/"},
 {id:"acsc",name:"ASD ACSC Alerts & Advisories",desc:"cyber.gov.au official RSS (bridged)",url:"https://www.cyber.gov.au/"},
 {id:"news",name:"Security News Wire",desc:"THN · BleepingComputer · Krebs · SecurityWeek RSS (bridged)",url:"https://thehackernews.com/"},
 {id:"gh",name:"GitHub Advisory Database",desc:"Reviewed security advisories REST API",url:"https://github.com/advisories"},
 {id:"urlhaus",name:"URLhaus (abuse.ch)",desc:"Malicious URL feed — Auth-Key required, never embedded",url:"https://urlhaus.abuse.ch/",key:true},
 {id:"otx",name:"AlienVault OTX",desc:"Threat pulses — API key required, never embedded",url:"https://otx.alienvault.com/",key:true}
];
var status={};
SOURCES.forEach(function(s){status[s.id]=s.key?"key":"delayed";});

/* ---------- safe DOM helpers (sanitisation) ---------- */
function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=String(text);return n;}
function safeUrl(u){try{var x=new URL(String(u||""));return x.protocol==="https:"?x.href:null;}catch(e){return null;}}
function link(href,text,cls){var a=el("a",cls,text);var u=safeUrl(href);a.href=u||"#";a.target="_blank";a.rel="noopener noreferrer";return a;}
function clear(node){while(node.firstChild)node.removeChild(node.firstChild);}
function fmtNum(n){return (n==null||isNaN(n))?"—":Number(n).toLocaleString("en-AU");}
function parseDate(s){if(!s)return null;var d=new Date(String(s).replace(" ","T")+(String(s).indexOf("T")<0&&String(s).length<=19?"Z":""));return isNaN(d)?null:d;}
function fmtDate(s){var d=parseDate(s);if(!d)return String(s||"—");return d.toLocaleDateString("en-AU",{day:"numeric",month:"short",year:"numeric"});}
function fmtDateTime(d){return d?d.toLocaleString("en-AU",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"—";}
function ago(s){var d=parseDate(s);if(!d)return"";var m=Math.max(0,Math.round((Date.now()-d.getTime())/60000));if(m<60)return m+"m ago";var h=Math.round(m/60);if(h<48)return h+"h ago";return Math.round(h/24)+"d ago";}
function sevClass(s){s=String(s||"").toUpperCase();return s==="CRITICAL"?"critical":s==="HIGH"?"high":s==="MEDIUM"?"medium":s==="LOW"?"low":"unknown";}
function epssOf(cve){var e=state.epss&&state.epss[cve];return e?e[0]:null;}
function epssPct(cve){var e=epssOf(cve);return e==null?null:(e*100);}
function notify(msg){var t=$("toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(notify._t);notify._t=setTimeout(function(){t.classList.remove("show");},3400);}

/* ---------- fetch layer: cache + dedupe + timeout ---------- */
var cache={},inflight={};
function fetchJSON(url,ttlMs){
  var now=Date.now();
  if(cache[url]&&now-cache[url].t<ttlMs)return Promise.resolve(cache[url].data);
  if(inflight[url])return inflight[url];
  var ctrl=("AbortController" in window)?new AbortController():null;
  var timer=ctrl?setTimeout(function(){ctrl.abort();},16000):null;
  var p=fetch(url,{headers:{"Accept":"application/json"},signal:ctrl?ctrl.signal:undefined,referrerPolicy:"strict-origin-when-cross-origin"})
    .then(function(r){if(timer)clearTimeout(timer);if(!r.ok)throw new Error("HTTP "+r.status);return r.json();})
    .then(function(data){cache[url]={t:Date.now(),data:data};delete inflight[url];return data;})
    .catch(function(e){if(timer)clearTimeout(timer);delete inflight[url];throw e;});
  inflight[url]=p;return p;
}
function delay(ms){return new Promise(function(r){setTimeout(r,ms);});}
function markLive(id,t0){liveOk[id]=true;status[id]="live";lastUpdated[id]=new Date();latency[id]=Math.round(performance.now()-t0);}
function markFail(id){status[id]=liveOk[id]?"delayed":"error";}

/* ---------- source fetchers ---------- */
function fetchKEV(){
  var t0=performance.now();status.kev="loading";renderSources();
  return fetchJSON("https://raw.githubusercontent.com/cisagov/kev-data/develop/known_exploited_vulnerabilities.json",600000)
  .then(function(kev){
    var vulns=kev.vulnerabilities||[];
    var sorted=vulns.slice().sort(function(a,b){return String(b.dateAdded).localeCompare(String(a.dateAdded));});
    var cut=new Date(Date.now()-30*864e5).toISOString().slice(0,10);
    var vendors={},now=new Date(),monthly=[];
    vulns.forEach(function(v){vendors[v.vendorProject]=(vendors[v.vendorProject]||0)+1;});
    for(var i=11;i>=0;i--){var d=new Date(now.getFullYear(),now.getMonth()-i,1);var key=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
      monthly.push([key,vulns.filter(function(v){return String(v.dateAdded||"").indexOf(key)===0;}).length]);}
    state.kev={catalogVersion:kev.catalogVersion,dateReleased:kev.dateReleased,count:kev.count||vulns.length,
      ransomware:vulns.filter(function(v){return String(v.knownRansomwareCampaignUse||"").toLowerCase()==="known";}).length,
      added30:vulns.filter(function(v){return String(v.dateAdded||"")>=cut;}).length,
      vendorsTop:Object.keys(vendors).map(function(k){return[k,vendors[k]];}).sort(function(a,b){return b[1]-a[1];}).slice(0,8),
      monthly:monthly,
      recent:sorted.slice(0,60).map(function(v){return{cve:v.cveID,vendor:v.vendorProject,product:v.product,name:v.vulnerabilityName,dateAdded:v.dateAdded,due:v.dueDate,ransomware:v.knownRansomwareCampaignUse,desc:String(v.shortDescription||"").slice(0,240)};})};
    markLive("kev",t0);
  }).catch(function(){markFail("kev");});
}
function nvdUrl(extra){var now=new Date(),start=new Date(Date.now()-7*864e5);
  function f(d){return d.toISOString().slice(0,19)+".000";}
  return "https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate="+f(start)+"&pubEndDate="+f(now)+extra;}
function fetchNVD(){
  var t0=performance.now();status.nvd="loading";renderSources();
  return fetchJSON(nvdUrl("&resultsPerPage=1"),300000).then(function(first){
    var total=first.totalResults||0;
    return fetchJSON(nvdUrl("&resultsPerPage=60&startIndex="+Math.max(0,total-60)),300000).then(function(page){
      var items=(page.vulnerabilities||[]).map(function(entry){
        var c=entry.cve,desc="",score=null,sev=null,prods=[];
        (c.descriptions||[]).forEach(function(d){if(d.lang==="en")desc=d.value;});
        var m=c.metrics||{};
        ["cvssMetricV31","cvssMetricV30","cvssMetricV2"].forEach(function(k){
          if(score==null&&m[k]&&m[k][0]){var cd=m[k][0].cvssData||{};score=cd.baseScore;sev=cd.baseSeverity||m[k][0].baseSeverity;}});
        (c.configurations||[]).slice(0,2).forEach(function(cfg){(cfg.nodes||[]).forEach(function(node){
          (node.cpeMatch||[]).slice(0,6).forEach(function(match){var p=String(match.criteria||"").split(":");
            if(p.length>5){var name=(p[3]+" "+p[4]).replace(/_/g," ");if(prods.indexOf(name)<0)prods.push(name);}});});});
        return{cve:c.id,published:c.published,score:score,severity:sev?String(sev).toUpperCase():null,desc:String(desc).slice(0,240),products:prods.slice(0,3),status:c.vulnStatus};
      }).sort(function(a,b){return String(b.published).localeCompare(String(a.published));});
      state.nvd={total7d:total,recent:items};
      markLive("nvd",t0);
    });
  }).catch(function(){markFail("nvd");});
}
function fetchEPSS(){
  var t0=performance.now();status.epss="loading";renderSources();
  var cves=[];
  (state.kev.recent||[]).slice(0,14).concat((state.nvd.recent||[]).slice(0,14)).forEach(function(v){
    if(v.cve&&cves.indexOf(v.cve)<0)cves.push(v.cve);});
  if(!cves.length){markFail("epss");return Promise.resolve();}
  return fetchJSON("https://api.first.org/data/v1/epss?cve="+cves.join(","),600000).then(function(d){
    state.epss=state.epss||{};
    (d.data||[]).forEach(function(r){state.epss[r.cve]=[parseFloat(r.epss),parseFloat(r.percentile)];});
    markLive("epss",t0);
  }).catch(function(){markFail("epss");});
}
function rss(feed){return fetchJSON("https://api.rss2json.com/v1/api.json?rss_url="+encodeURIComponent(feed),600000)
  .then(function(d){if(d.status!=="ok")throw new Error("feed");return d.items||[];});}
function fetchACSC(){
  var t0=performance.now();status.acsc="loading";renderSources();
  return rss("https://www.cyber.gov.au/rss/alerts").then(function(alerts){
    return delay(350).then(function(){return rss("https://www.cyber.gov.au/rss/advisories");}).then(function(advs){
      var items=alerts.slice(0,6).map(function(i){return{title:i.title,date:i.pubDate,link:i.link,kind:"Alert"};})
        .concat(advs.slice(0,6).map(function(i){return{title:i.title,date:i.pubDate,link:i.link,kind:"Advisory"};}))
        .sort(function(a,b){return String(b.date).localeCompare(String(a.date));});
      if(!items.length)throw new Error("empty");
      state.acsc=items.slice(0,8);markLive("acsc",t0);
    });
  }).catch(function(){markFail("acsc");});
}
var NEWS_FEEDS=[["The Hacker News","https://feeds.feedburner.com/TheHackersNews"],
 ["BleepingComputer","https://www.bleepingcomputer.com/feed/"],
 ["Krebs on Security","https://krebsonsecurity.com/feed/"],
 ["SecurityWeek","https://www.securityweek.com/feed/"]];
function fetchNews(){
  var t0=performance.now();status.news="loading";renderSources();
  var items=[],chain=Promise.resolve(),ok=0;
  NEWS_FEEDS.forEach(function(pair){
    chain=chain.then(function(){return rss(pair[1]).then(function(list){
      ok++;list.slice(0,6).forEach(function(i){items.push({title:i.title,date:i.pubDate,link:i.link,source:pair[0],cats:(i.categories||[]).slice(0,3)});});
    }).catch(function(){}).then(function(){return delay(350);});});
  });
  return chain.then(function(){
    if(!ok||!items.length)throw new Error("empty");
    items.sort(function(a,b){return String(b.date).localeCompare(String(a.date));});
    state.news=items.slice(0,14);markLive("news",t0);
  }).catch(function(){markFail("news");});
}
function fetchGH(){
  var t0=performance.now();status.gh="loading";renderSources();
  return fetchJSON("https://api.github.com/advisories?per_page=10",600000).then(function(list){
    if(!Array.isArray(list)||!list.length)throw new Error("empty");
    state.gh=list.map(function(g){return{id:g.ghsa_id,cve:g.cve_id,summary:String(g.summary||"").trim().slice(0,200),severity:g.severity,published:g.published_at,url:g.html_url,type:g.type};});
    markLive("gh",t0);
  }).catch(function(){markFail("gh");});
}

/* ---------- categorisation (derived, labelled in UI copy) ---------- */
function categoryOf(item){
  if(item.cats&&item.cats.length)return String(item.cats[0]).slice(0,28);
  var t=String(item.title||"").toLowerCase();
  if(/ransomware|extortion/.test(t))return"Ransomware";
  if(/vulnerabilit|cve|zero-day|patch|exploit|flaw/.test(t))return"Vulnerabilities";
  if(/breach|leak|stolen|exposed/.test(t))return"Data Breach";
  if(/phishing|mfa|account takeover|credential theft|fake login/.test(t))return"Identity & Phishing";
  if(/malware|trojan|backdoor|stealer|botnet/.test(t))return"Malware";
  if(/ai |artificial intelligence|llm/.test(t))return"AI Security";
  if(/cloud|aws|azure|google cloud/.test(t))return"Cloud Security";
  if(/nation|state-sponsored|apt|espionage/.test(t))return"Threat Actors";
  return"Security News";
}

/* ---------- KPI + mode ---------- */
function kpiData(){
  var kev=state.kev||{},nvd=state.nvd||{};
  var batch=nvd.recent||[];
  var critHigh=batch.filter(function(v){return v.severity==="CRITICAL"||v.severity==="HIGH";}).length;
  return[
   {v:fmtNum(kev.count),l:"Known exploited CVEs",s:"CISA KEV catalogue"},
   {v:fmtNum(kev.added30),l:"KEV additions · 30 days",s:"Confirmed exploited",red:true},
   {v:fmtNum(kev.ransomware),l:"Ransomware-linked",s:"KEV campaign use",red:true},
   {v:fmtNum(nvd.total7d),l:"CVEs published · 7 days",s:"NIST NVD"},
   {v:fmtNum(critHigh)+" / "+fmtNum(batch.length),l:"Critical + High",s:"Latest NVD batch"},
   {v:fmtNum((state.acsc||[]).length),l:"ACSC alerts shown",s:"cyber.gov.au"}
  ];
}
function renderKpis(){
  [["kpiRow","kpi"],["socKpis","soc-kpi"]].forEach(function(pair){
    var host=$(pair[0]);if(!host)return;clear(host);
    kpiData().forEach(function(k){
      var d=el("div",pair[1]);
      var b=el("b",k.red?"red":"",k.v);d.appendChild(b);
      d.appendChild(el("span",null,k.l));
      if(pair[1]==="kpi")d.appendChild(el("small",null,k.s));
      host.appendChild(d);
    });
  });
}
function liveCount(){return SOURCES.filter(function(s){return status[s.id]==="live";}).length;}
function renderMode(){
  var n=liveCount(),total=SOURCES.filter(function(s){return!s.key;}).length;
  var anyLive=n>0;
  [["intelMode","intelModeText"],["socMode","socModeText"]].forEach(function(pair){
    var tag=$(pair[0]),txt=$(pair[1]);if(!tag||!txt)return;
    tag.classList.toggle("delayed",!anyLive);
    txt.textContent=anyLive?("Live feeds · "+n+"/"+total+" sources"):"Delayed snapshot";
  });
  var line=$("intelStatusLine");
  if(line){
    var latest=null;
    Object.keys(lastUpdated).forEach(function(k){if(!latest||lastUpdated[k]>latest)latest=lastUpdated[k];});
    line.textContent="";
    if(anyLive){
      line.appendChild(document.createTextNode("Live intelligence connected — "));
      var st=el("strong",null,n+" of "+total+" keyless sources online");
      line.appendChild(st);
      line.appendChild(document.createTextNode(latest?(" · last updated "+fmtDateTime(latest)):""));
    }else{
      line.appendChild(document.createTextNode("Showing verified snapshot from "));
      line.appendChild(el("strong",null,fmtDateTime(parseDate(state.fetchedAt))));
      line.appendChild(document.createTextNode(" — live feeds will replace it automatically when reachable."));
    }
  }
}

/* ---------- ticker ---------- */
function tickerItems(){
  var items=[];
  (state.news||[]).slice(0,8).forEach(function(n){items.push({src:n.source,text:n.title,href:n.link});});
  (state.kev.recent||[]).slice(0,4).forEach(function(v){items.push({src:"CISA KEV",text:"Actively exploited: "+v.cve+" — "+(v.vendor||"")+" "+(v.product||""),href:"https://nvd.nist.gov/vuln/detail/"+v.cve});});
  (state.acsc||[]).slice(0,3).forEach(function(a){items.push({src:"ASD ACSC",text:a.title,href:a.link});});
  return items;
}
function renderTicker(){
  ["tickerTrack","socTickerTrack"].forEach(function(id){
    var track=$(id);if(!track)return;clear(track);
    var items=tickerItems();
    if(!items.length){track.appendChild(el("span","ticker-item","Intelligence feeds connecting…"));return;}
    [0,1].forEach(function(copy){
      items.forEach(function(it){
        var a=link(it.href,null,"ticker-item");
        if(copy===1){a.setAttribute("aria-hidden","true");a.tabIndex=-1;}
        a.appendChild(el("span","src",it.src));
        a.appendChild(el("span",null,it.text));
        track.appendChild(a);
      });
    });
    var secs=Math.max(45,items.length*7);
    track.style.animationDuration=secs+"s";
  });
}
[["tickerPause","intelTicker"],["socTickerPause","socTicker"]].forEach(function(pair){
  var btn=$(pair[0]),box=$(pair[1]);if(!btn||!box)return;
  btn.addEventListener("click",function(){
    var paused=box.classList.toggle("paused");
    btn.textContent=paused?"Play":"Pause";
    btn.setAttribute("aria-pressed",String(paused));
  });
});

/* ---------- charts (genuine data, SVG) ---------- */
var SVGNS="http://www.w3.org/2000/svg";
function svgEl(tag,attrs){var n=document.createElementNS(SVGNS,tag);Object.keys(attrs||{}).forEach(function(k){n.setAttribute(k,attrs[k]);});return n;}
function renderKevChart(){
  var host=$("kevChart");if(!host)return;clear(host);
  var data=(state.kev&&state.kev.monthly)||[];if(!data.length)return;
  var W=560,H=230,padL=8,padB=30,padT=24,max=Math.max.apply(null,data.map(function(d){return d[1];}).concat([1]));
  var svg=svgEl("svg",{viewBox:"0 0 "+W+" "+H,role:"img","aria-label":"Bar chart of CISA KEV additions per month, last 12 months"});
  var defs=svgEl("defs",{});var grad=svgEl("linearGradient",{id:"intelBarGrad",x1:"0",y1:"0",x2:"0",y2:"1"});
  [["0","#7db1ff"],["1","#3b82f6"]].forEach(function(s){grad.appendChild(svgEl("stop",{offset:s[0],"stop-color":s[1]}));});
  defs.appendChild(grad);svg.appendChild(defs);
  var bw=(W-padL*2)/data.length;
  data.forEach(function(d,i){
    var h=Math.max(3,(H-padB-padT)*(d[1]/max));
    var x=padL+i*bw+4,y=H-padB-h;
    var rect=svgEl("rect",{x:x,y:y,width:bw-8,height:h,rx:5,"class":"chart-bar"+(i===data.length-1?" red":""),tabindex:"0"});
    var title=svgEl("title",{});title.textContent=d[0]+": "+d[1]+" KEV additions";rect.appendChild(title);
    svg.appendChild(rect);
    var val=svgEl("text",{x:x+(bw-8)/2,y:y-7,"text-anchor":"middle","class":"chart-val"});val.textContent=d[1];svg.appendChild(val);
    var lab=svgEl("text",{x:x+(bw-8)/2,y:H-10,"text-anchor":"middle","class":"chart-axis"});
    var parts=d[0].split("-");lab.textContent=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][Number(parts[1])-1];
    svg.appendChild(lab);
  });
  host.appendChild(svg);
}
var SEV_COLORS={CRITICAL:"#ff2d55",HIGH:"#ff7a45",MEDIUM:"#ffc24d",LOW:"#6fd3f2",UNKNOWN:"#7c8aa0"};
function severityMix(){
  var mix={CRITICAL:0,HIGH:0,MEDIUM:0,LOW:0,UNKNOWN:0};
  ((state.nvd&&state.nvd.recent)||[]).forEach(function(v){mix[SEV_COLORS[v.severity]?v.severity:"UNKNOWN"]++;});
  return mix;
}
function renderSeverity(){
  var host=$("sevChart"),legend=$("sevLegend");if(!host||!legend)return;
  clear(host);clear(legend);
  var mix=severityMix(),total=Object.keys(mix).reduce(function(a,k){return a+mix[k];},0)||1;
  var R=78,C=95,circ=2*Math.PI*R,offset=0;
  var svg=svgEl("svg",{viewBox:"0 0 190 190",role:"img","aria-label":"Donut chart of CVSS severity mix in the latest NVD batch"});
  svg.appendChild(svgEl("circle",{cx:C,cy:C,r:R,fill:"none",stroke:"rgba(255,255,255,.07)","stroke-width":24}));
  Object.keys(mix).forEach(function(k){
    if(!mix[k])return;
    var frac=mix[k]/total;
    var seg=svgEl("circle",{cx:C,cy:C,r:R,fill:"none",stroke:SEV_COLORS[k],"stroke-width":24,
      "stroke-dasharray":(frac*circ)+" "+circ,"stroke-dashoffset":-offset*circ,
      transform:"rotate(-90 "+C+" "+C+")"});
    var title=svgEl("title",{});title.textContent=k+": "+mix[k];seg.appendChild(title);
    svg.appendChild(seg);offset+=frac;
  });
  var centre=svgEl("text",{x:C,y:C-2,"text-anchor":"middle",fill:"#fff","font-family":"Sora,sans-serif","font-size":"30","font-weight":"800"});
  centre.textContent=total;svg.appendChild(centre);
  var sub=svgEl("text",{x:C,y:C+20,"text-anchor":"middle",fill:"#7c8aa0","font-family":"JetBrains Mono,monospace","font-size":"10"});
  sub.textContent="CVEs";svg.appendChild(sub);
  host.appendChild(svg);
  Object.keys(mix).forEach(function(k){
    var btn=el("button");btn.type="button";
    var dot=el("i");dot.style.background=SEV_COLORS[k];btn.appendChild(dot);
    btn.appendChild(el("span",null,k.charAt(0)+k.slice(1).toLowerCase()));
    btn.appendChild(el("b",null,mix[k]+" · "+Math.round(mix[k]/total*100)+"%"));
    btn.setAttribute("aria-label","Filter vulnerability database to "+k.toLowerCase()+" severity");
    btn.addEventListener("click",function(){
      var sel=$("dbSeverity");if(sel){sel.value=(k==="UNKNOWN"?"ALL":k);renderDb();
        $("dbSearch").scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});}
    });
    legend.appendChild(btn);
  });
}
function renderVendors(){
  var host=$("vendorChart");if(!host)return;clear(host);
  var data=(state.kev&&state.kev.vendorsTop)||[];
  var max=data.length?data[0][1]:1;
  data.forEach(function(d){
    var row=el("div","vendor-row");
    row.appendChild(el("span","vname",d[0]));
    var track=el("div","vendor-track");var fill=el("div","vendor-fill");
    fill.style.width=Math.max(3,d[1]/max*100)+"%";track.appendChild(fill);row.appendChild(track);
    row.appendChild(el("span","vcount",fmtNum(d[1])));
    host.appendChild(row);
  });
  if(!data.length)host.appendChild(el("p","empty-note","Vendor data connecting…"));
}
function epssTop(limit){
  var rows=[];
  var seen={};
  ((state.kev&&state.kev.recent)||[]).concat((state.nvd&&state.nvd.recent)||[]).forEach(function(v){
    if(seen[v.cve])return;seen[v.cve]=true;
    var e=epssOf(v.cve);if(e==null)return;
    rows.push({cve:v.cve,epss:e,label:v.vendor?(v.vendor+" "+(v.product||"")):((v.products||[])[0]||v.severity||"")});
  });
  return rows.sort(function(a,b){return b.epss-a.epss;}).slice(0,limit||8);
}
function renderEpssInto(host,limit){
  if(!host)return;clear(host);
  var rows=epssTop(limit);
  if(!rows.length){host.appendChild(el("p","empty-note","EPSS scores connecting…"));return;}
  rows.forEach(function(r){
    var row=el("div","epss-row");
    var c=el("span","cve",r.cve);if(r.label)c.appendChild(el("small",null,r.label));row.appendChild(c);
    var track=el("div","epss-track");var fill=el("div","epss-fill");
    fill.style.width=Math.max(1.5,Math.min(100,r.epss*100))+"%";track.appendChild(fill);row.appendChild(track);
    row.appendChild(el("span","epss-pct",(r.epss*100).toFixed(1)+"%"));
    host.appendChild(row);
  });
}

/* ---------- intel lists ---------- */
function metaLine(pairs){
  var m=el("div","meta");
  pairs.forEach(function(p){
    if(p==null)return;
    if(p.href)m.appendChild(link(p.href,p.text));
    else m.appendChild(el("span",null,p.text));
  });
  return m;
}
function renderNvdInto(host,limit){
  if(!host)return;clear(host);
  var items=((state.nvd&&state.nvd.recent)||[]).slice(0,limit||8);
  if(!items.length){host.appendChild(el("li","empty-note","NVD feed connecting…"));return;}
  items.forEach(function(v){
    var li=el("li","intel-item");
    var r1=el("div","row1");
    r1.appendChild(el("span","sev-chip "+sevClass(v.severity),(v.severity||"Unscored")+(v.score!=null?" · "+Number(v.score).toFixed(1):"")));
    r1.appendChild(el("span","cve-id",v.cve));
    r1.appendChild(el("span","when",ago(v.published)));
    li.appendChild(r1);
    if(v.desc)li.appendChild(el("p",null,v.desc));
    var pct=epssPct(v.cve);
    li.appendChild(metaLine([
      {text:"Published "+fmtDate(v.published)},
      (v.products&&v.products.length)?{text:"Affects: "+v.products.join(", ")}:null,
      pct!=null?{text:"EPSS "+pct.toFixed(1)+"%"}:null,
      {text:"NVD advisory ↗",href:"https://nvd.nist.gov/vuln/detail/"+v.cve}
    ]));
    host.appendChild(li);
  });
}
function renderKevInto(host,limit){
  if(!host)return;clear(host);
  var items=((state.kev&&state.kev.recent)||[]).slice(0,limit||8);
  if(!items.length){host.appendChild(el("li","empty-note","KEV feed connecting…"));return;}
  items.forEach(function(v){
    var li=el("li","intel-item");
    var r1=el("div","row1");
    r1.appendChild(el("span","sev-chip kev","Actively exploited"));
    if(String(v.ransomware||"").toLowerCase()==="known")r1.appendChild(el("span","sev-chip ransom","Ransomware"));
    r1.appendChild(el("span","cve-id",v.cve));
    r1.appendChild(el("span","when",ago(v.dateAdded)));
    li.appendChild(r1);
    var h=el("h4");h.appendChild(link("https://nvd.nist.gov/vuln/detail/"+v.cve,v.name||((v.vendor||"")+" "+(v.product||""))));li.appendChild(h);
    if(v.desc)li.appendChild(el("p",null,v.desc));
    var pct=epssPct(v.cve);
    li.appendChild(metaLine([
      {text:(v.vendor||"")+" · "+(v.product||"")},
      {text:"Added "+fmtDate(v.dateAdded)},
      v.due?{text:"Remediate by "+fmtDate(v.due)}:null,
      pct!=null?{text:"EPSS "+pct.toFixed(1)+"%"}:null,
      {text:"Official advisory ↗",href:"https://nvd.nist.gov/vuln/detail/"+v.cve}
    ]));
    host.appendChild(li);
  });
}
function renderAcscInto(host,limit){
  if(!host)return;clear(host);
  var items=(state.acsc||[]).slice(0,limit||7);
  if(!items.length){host.appendChild(el("li","empty-note","ACSC feed connecting…"));return;}
  items.forEach(function(a){
    var li=el("li","intel-item");
    var r1=el("div","row1");
    r1.appendChild(el("span","cat-chip","ACSC "+(a.kind||"Alert")));
    r1.appendChild(el("span","when",ago(a.date)));
    li.appendChild(r1);
    var h=el("h4");h.appendChild(link(a.link,a.title));li.appendChild(h);
    li.appendChild(metaLine([{text:fmtDate(a.date)},{text:"cyber.gov.au ↗",href:a.link}]));
    host.appendChild(li);
  });
}
function renderNewsInto(host,limit){
  if(!host)return;clear(host);
  var items=(state.news||[]).slice(0,limit||9);
  if(!items.length){host.appendChild(el("li","empty-note","News wire connecting…"));return;}
  items.forEach(function(n){
    var li=el("li","intel-item");
    var r1=el("div","row1");
    r1.appendChild(el("span","src-name",n.source));
    r1.appendChild(el("span","cat-chip",categoryOf(n)));
    r1.appendChild(el("span","when",ago(n.date)));
    li.appendChild(r1);
    var h=el("h4");h.appendChild(link(n.link,n.title));li.appendChild(h);
    li.appendChild(metaLine([{text:fmtDate(n.date)},{text:"Original source ↗",href:n.link}]));
    host.appendChild(li);
  });
}
function renderGh(){
  var host=$("ghList");if(!host)return;clear(host);
  var items=(state.gh||[]).slice(0,7);
  if(!items.length){host.appendChild(el("li","empty-note","Advisory feed connecting…"));return;}
  items.forEach(function(g){
    var li=el("li","intel-item");
    var r1=el("div","row1");
    r1.appendChild(el("span","sev-chip "+sevClass(g.severity),g.severity||"Advisory"));
    r1.appendChild(el("span","cve-id",g.cve||g.id||""));
    r1.appendChild(el("span","when",ago(g.published)));
    li.appendChild(r1);
    var h=el("h4");h.appendChild(link(g.url,g.summary));li.appendChild(h);
    li.appendChild(metaLine([{text:g.id||""},{text:fmtDate(g.published)},{text:"GitHub advisory ↗",href:g.url}]));
    host.appendChild(li);
  });
}

/* ---------- searchable database ---------- */
function dbRecords(){
  var map={};
  ((state.nvd&&state.nvd.recent)||[]).forEach(function(v){
    map[v.cve]={cve:v.cve,title:v.desc||"",date:v.published,severity:v.severity,score:v.score,
      vendor:(v.products||[]).join(", "),source:"NVD",kev:false};
  });
  ((state.kev&&state.kev.recent)||[]).forEach(function(v){
    var r=map[v.cve]||{cve:v.cve,severity:null,score:null,source:"KEV"};
    r.title=v.name||r.title;r.desc=v.desc;r.date=v.dateAdded;r.vendor=(v.vendor||"")+" "+(v.product||"");
    r.kev=true;r.ransomware=String(v.ransomware||"").toLowerCase()==="known";r.due=v.due;
    map[v.cve]=r;
  });
  return Object.keys(map).map(function(k){var r=map[k];r.epss=epssOf(r.cve);return r;});
}
function renderDb(){
  var host=$("dbList"),count=$("dbCount");if(!host)return;
  var q=($("dbSearch").value||"").trim().toLowerCase();
  var sev=$("dbSeverity").value,days=Number($("dbDate").value),sort=$("dbSort").value;
  var cutoff=days?Date.now()-days*864e5:0;
  var rows=dbRecords().filter(function(r){
    if(sev==="KEV"&&!r.kev)return false;
    if(sev!=="ALL"&&sev!=="KEV"&&r.severity!==sev)return false;
    var d=parseDate(r.date);if(cutoff&&(!d||d.getTime()<cutoff))return false;
    if(q){var hay=(r.cve+" "+r.title+" "+(r.desc||"")+" "+r.vendor).toLowerCase();if(hay.indexOf(q)<0)return false;}
    return true;
  });
  rows.sort(function(a,b){
    if(sort==="cvss")return (b.score||-1)-(a.score||-1);
    if(sort==="epss")return (b.epss||-1)-(a.epss||-1);
    return String(b.date).localeCompare(String(a.date));
  });
  clear(host);
  if(count){count.textContent="";count.appendChild(el("strong",null,rows.length));
    count.appendChild(document.createTextNode(" matching records from the latest retrieved KEV + NVD batch"+(rows.length>15?" — showing first 15":"")));}
  if(!rows.length){host.appendChild(el("li","empty-note","No retrieved records match those filters. Try widening the date range or clearing the search."));return;}
  rows.slice(0,15).forEach(function(r){
    var li=el("li","intel-item");
    var r1=el("div","row1");
    if(r.kev)r1.appendChild(el("span","sev-chip kev","In CISA KEV"));
    if(r.ransomware)r1.appendChild(el("span","sev-chip ransom","Ransomware"));
    r1.appendChild(el("span","sev-chip "+sevClass(r.severity),(r.severity||"Unscored")+(r.score!=null?" · CVSS "+Number(r.score).toFixed(1):"")));
    r1.appendChild(el("span","cve-id",r.cve));
    r1.appendChild(el("span","when",ago(r.date)));
    li.appendChild(r1);
    var h=el("h4");h.appendChild(link("https://nvd.nist.gov/vuln/detail/"+r.cve,r.title||r.cve));li.appendChild(h);
    if(r.desc&&r.desc!==r.title)li.appendChild(el("p",null,r.desc));
    li.appendChild(metaLine([
      r.vendor?{text:r.vendor}:null,
      {text:(r.kev?"KEV added ":"Published ")+fmtDate(r.date)},
      r.epss!=null?{text:"EPSS "+(r.epss*100).toFixed(1)+"%"}:null,
      {text:"NVD advisory ↗",href:"https://nvd.nist.gov/vuln/detail/"+r.cve}
    ]));
    host.appendChild(li);
  });
}
["dbSearch","dbSeverity","dbDate","dbSort"].forEach(function(id){
  var n=$(id);if(!n)return;
  n.addEventListener("input",renderDb);n.addEventListener("change",renderDb);
});
var dbForm=$("dbForm");if(dbForm)dbForm.addEventListener("submit",function(e){e.preventDefault();renderDb();});

/* ---------- source ledger ---------- */
function sourceMeta(id){
  if(status[id]==="key")return"Key required";
  if(status[id]==="loading")return"Connecting…";
  var when=lastUpdated[id]?("Updated "+fmtDateTime(lastUpdated[id])):("Snapshot "+fmtDateTime(parseDate(state.fetchedAt)));
  if(latency[id]!=null&&status[id]==="live")when+=" · "+latency[id]+"ms";
  return when;
}
function renderSourcesInto(host){
  if(!host)return;clear(host);
  SOURCES.forEach(function(s){
    var row=el("div","source-row");
    var name=el("div","sname",s.name);name.appendChild(el("small",null,s.desc));row.appendChild(name);
    var dot=el("span","status-dot "+status[s.id]);
    dot.appendChild(el("i"));dot.setAttribute("aria-hidden","false");
    dot.appendChild(document.createTextNode(status[s.id]==="live"?"Live":status[s.id]==="delayed"?"Delayed":status[s.id]==="error"?"Unavailable":status[s.id]==="key"?"Key required":"Loading"));
    row.appendChild(dot);
    row.appendChild(el("span","smeta",sourceMeta(s.id)));
    row.appendChild(link(s.url,"Source ↗"));
    host.appendChild(row);
  });
}
function renderBadges(){
  document.querySelectorAll("[data-badge]").forEach(function(b){
    var id=b.getAttribute("data-badge"),label=b.getAttribute("data-badge-label");
    b.textContent=label+(status[id]==="live"?" · Live":status[id]==="loading"?" · Connecting":" · Delayed");
  });
}
function renderSources(){renderSourcesInto($("sourceLedger"));renderSourcesInto($("socSources"));renderMode();renderBadges();}

/* ---------- countries + globe ---------- */
var COUNTRIES=[
 {code:"AU",name:"Australia",city:"Sydney",lat:-33.87,lon:151.21,home:true,authority:"ASD Australian Cyber Security Centre",authUrl:"https://www.cyber.gov.au/",role:"Home base. National alerts and advisories below come directly from the ACSC feed retrieved by this page.",keywords:["australia","australian","acsc","asd"]},
 {code:"US",name:"United States",city:"Washington, D.C.",lat:38.9,lon:-77.04,authority:"CISA",authUrl:"https://www.cisa.gov/",role:"Home of CISA's KEV catalogue and NIST's NVD — the backbone feeds of this command centre.",keywords:["cisa","fbi","nsa","united states","u.s."]},
 {code:"GB",name:"United Kingdom",city:"London",lat:51.51,lon:-0.13,authority:"National Cyber Security Centre",authUrl:"https://www.ncsc.gov.uk/",role:"NCSC guidance and UK threat reporting feature regularly in the retrieved news wire.",keywords:["uk ","united kingdom","britain","ncsc","london"]},
 {code:"DE",name:"Germany",city:"Berlin",lat:52.52,lon:13.4,authority:"BSI",authUrl:"https://www.bsi.bund.de/",role:"European industrial and cloud-security reporting, tracked through the news and advisory feeds.",keywords:["germany","german","bsi","berlin"]},
 {code:"JP",name:"Japan",city:"Tokyo",lat:35.68,lon:139.69,authority:"JPCERT/CC",authUrl:"https://www.jpcert.or.jp/english/",role:"Asia-Pacific technology hub; vendor advisories from Japanese manufacturers appear in KEV and NVD.",keywords:["japan","japanese","tokyo","jpcert"]},
 {code:"SG",name:"Singapore",city:"Singapore",lat:1.35,lon:103.82,authority:"Cyber Security Agency of Singapore",authUrl:"https://www.csa.gov.sg/",role:"Regional financial and cloud hub for APAC security operations.",keywords:["singapore","csa"]},
 {code:"IN",name:"India",city:"New Delhi",lat:28.61,lon:77.21,authority:"CERT-In",authUrl:"https://www.cert-in.org.in/",role:"Major technology and security-services hub across the APAC region.",keywords:["india","indian","cert-in"]},
 {code:"CA",name:"Canada",city:"Ottawa",lat:45.42,lon:-75.7,authority:"Canadian Centre for Cyber Security",authUrl:"https://www.cyber.gc.ca/",role:"Five Eyes partner whose advisories often align with CISA and ACSC guidance.",keywords:["canada","canadian"]},
 {code:"KR",name:"South Korea",city:"Seoul",lat:37.57,lon:126.98,authority:"KISA",authUrl:"https://www.kisa.or.kr/",role:"Advanced technology sector with frequent vendor and infrastructure advisories.",keywords:["korea","korean","seoul"]},
 {code:"AE",name:"United Arab Emirates",city:"Dubai",lat:25.2,lon:55.27,authority:"UAE Cyber Security Council",authUrl:"https://csc.gov.ae/",role:"Regional finance and cloud hub for the Middle East.",keywords:["dubai","uae","emirates"]},
 {code:"BR",name:"Brazil",city:"São Paulo",lat:-23.55,lon:-46.63,authority:"CERT.br",authUrl:"https://www.cert.br/",role:"Largest Latin American digital economy, tracked via global news and advisories.",keywords:["brazil","brazilian"]},
 {code:"ZA",name:"South Africa",city:"Johannesburg",lat:-26.2,lon:28.05,authority:"CSIRT South Africa",authUrl:"https://www.cybersecurityhub.gov.za/",role:"African financial and technology hub in the global feed picture.",keywords:["south africa","africa"]}
];
var selectedCountry=COUNTRIES[0];
function mentionsFor(c){
  return (state.news||[]).filter(function(n){
    var t=String(n.title||"").toLowerCase();
    return c.keywords.some(function(k){return t.indexOf(k)>=0;});
  }).length;
}
function renderCountry(){
  var host=$("countryPanel");if(!host)return;clear(host);
  var c=selectedCountry;
  var head=el("div","country-head");
  head.appendChild(el("h4",null,c.name));
  head.appendChild(el("span","mono",c.city+" · "+Math.abs(c.lat).toFixed(1)+"°"+(c.lat<0?"S":"N")+" "+Math.abs(c.lon).toFixed(1)+"°"+(c.lon<0?"W":"E")));
  host.appendChild(head);
  host.appendChild(el("p","country-role",c.role));
  var rows=[];
  if(c.code==="AU"){
    rows.push(["ACSC alerts & advisories shown",fmtNum((state.acsc||[]).length)]);
    rows.push(["Latest ACSC item",state.acsc&&state.acsc[0]?fmtDate(state.acsc[0].date):"—"]);
    rows.push(["KEV additions · 30 days (global)",fmtNum(state.kev&&state.kev.added30)]);
  }else if(c.code==="US"){
    rows.push(["KEV catalogue entries",fmtNum(state.kev&&state.kev.count)]);
    rows.push(["Ransomware-linked KEV",fmtNum(state.kev&&state.kev.ransomware)]);
    rows.push(["CVEs published · 7 days (NVD)",fmtNum(state.nvd&&state.nvd.total7d)]);
  }else{
    rows.push(["News-wire mentions in current batch",fmtNum(mentionsFor(c))]);
    rows.push(["Global KEV additions · 30 days",fmtNum(state.kev&&state.kev.added30)]);
    rows.push(["Global CVEs · 7 days (NVD)",fmtNum(state.nvd&&state.nvd.total7d)]);
  }
  rows.push(["National authority",c.authority]);
  var dl=el("dl","signal-rows");
  rows.forEach(function(r){var d=el("div");d.appendChild(el("dt",null,r[0]));d.appendChild(el("dd",null,r[1]));dl.appendChild(d);});
  host.appendChild(dl);
  var note=el("p","country-note","Signals are aggregated live from the feeds on this page. The globe arcs are a labelled simulation — no attack origin or destination is claimed for any country. ");
  note.appendChild(link(c.authUrl,"Visit "+c.authority+" ↗"));
  host.appendChild(note);
  document.querySelectorAll(".country-chip").forEach(function(ch){
    ch.classList.toggle("active",ch.dataset.code===c.code);
    ch.setAttribute("aria-pressed",String(ch.dataset.code===c.code));
  });
}
function buildCountryChips(){
  var host=$("countryChips");if(!host)return;clear(host);
  COUNTRIES.forEach(function(c){
    var b=el("button","country-chip"+(c.home?" home":""),c.name);b.type="button";b.dataset.code=c.code;
    b.setAttribute("aria-pressed",String(c===selectedCountry));
    b.addEventListener("click",function(){selectedCountry=c;targetRot=-c.lon*Math.PI/180;renderCountry();});
    host.appendChild(b);
  });
}
/* coarse continent outlines (lon/lat) for dotted landmass */
var LAND=[
[[-168,66],[-140,70],[-125,72],[-110,68],[-95,69],[-85,66],[-80,62],[-78,58],[-65,50],[-55,47],[-65,44],[-70,42],[-74,39],[-76,35],[-80,32],[-81,26],[-84,30],[-89,30],[-94,29],[-97,26],[-97,22],[-94,18],[-90,21],[-87,21],[-83,9],[-79,9],[-83,15],[-87,13],[-92,15],[-97,16],[-102,18],[-105,20],[-110,24],[-114,29],[-117,33],[-122,37],[-124,42],[-124,47],[-130,54],[-140,60],[-155,60],[-165,60]],
[[-79,9],[-72,12],[-64,10],[-52,5],[-44,-3],[-35,-8],[-39,-15],[-40,-22],[-48,-26],[-52,-33],[-58,-39],[-65,-41],[-65,-45],[-68,-50],[-69,-54],[-71,-54],[-74,-50],[-73,-44],[-73,-37],[-71,-30],[-70,-20],[-70,-15],[-75,-15],[-79,-8],[-81,-4],[-80,1],[-77,4]],
[[-6,35],[10,37],[20,32],[30,31],[35,28],[38,22],[40,15],[43,12],[48,11],[51,12],[48,5],[42,-2],[40,-10],[38,-20],[35,-26],[31,-29],[26,-34],[20,-35],[17,-32],[15,-27],[13,-18],[12,-10],[9,-2],[9,4],[4,6],[-3,5],[-8,5],[-13,8],[-17,15],[-16,21],[-15,27],[-10,31]],
[[-9,37],[-9,43],[-1,44],[-4,48],[1,51],[6,53],[8,57],[13,55],[19,55],[24,58],[28,62],[32,66],[40,67],[55,68],[70,72],[85,73],[100,77],[115,73],[130,72],[145,72],[160,70],[175,65],[178,64],[170,60],[162,58],[156,51],[145,50],[140,45],[132,43],[128,38],[122,37],[120,32],[121,27],[114,22],[108,16],[106,9],[103,7],[100,8],[97,14],[93,18],[89,22],[86,20],[81,14],[78,9],[75,13],[72,20],[67,24],[61,25],[57,26],[51,28],[48,30],[44,38],[36,36],[30,36],[27,37],[23,36],[19,40],[15,38],[16,40],[12,44],[8,44],[3,43],[0,39],[-2,37]],
[[42,15],[43,12],[48,14],[55,17],[59,22],[56,26],[51,28],[48,30],[44,29],[40,22],[38,20]],
[[-5,50],[-3,53],[-5,56],[-3,58],[0,54],[1,51]],
[[130,31],[133,34],[137,35],[140,36],[141,40],[142,44],[140,42],[139,38],[136,35],[132,33]],
[[95,5],[100,0],[104,-3],[106,-6],[102,-4],[97,2]],
[[109,1],[113,4],[117,6],[119,1],[116,-3],[111,-3]],
[[131,-1],[138,-2],[145,-5],[150,-9],[146,-8],[139,-7],[133,-4]],
[[113,-22],[114,-28],[115,-34],[118,-35],[124,-33],[129,-32],[132,-32],[135,-35],[138,-35],[140,-38],[145,-38],[147,-38],[150,-37],[153,-32],[153,-27],[151,-24],[149,-20],[146,-19],[143,-15],[142,-11],[141,-13],[141,-17],[139,-18],[136,-15],[135,-12],[132,-11],[130,-12],[126,-14],[122,-17],[118,-20],[114,-22]],
[[167,-46],[170,-44],[173,-42],[174,-41],[176,-38],[178,-37],[175,-37],[173,-39],[169,-43],[167,-45]],
[[-45,60],[-40,63],[-32,68],[-22,70],[-20,76],[-30,82],[-45,80],[-55,76],[-53,70],[-52,64]]
];
function inPoly(lon,lat,poly){var inside=false;for(var i=0,j=poly.length-1;i<poly.length;j=i++){
  var xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];
  if(((yi>lat)!==(yj>lat))&&(lon<(xj-xi)*(lat-yi)/(yj-yi)+xi))inside=!inside;}return inside;}
var landDots=[];
(function(){for(var lat=-56;lat<=82;lat+=2.7){for(var lon=-180;lon<180;lon+=2.7){
  for(var p=0;p<LAND.length;p++){if(inPoly(lon,lat,LAND[p])){landDots.push([lon,lat]);break;}}}}})();
var rotY=-2.35,tilt=0.42,targetRot=null,dragging=false,globeVisible=false,arcSeed=0;
var ARCS=[[1,0],[4,0],[2,1],[5,0],[3,2],[6,5],[10,1],[8,4],[7,1],[9,3],[11,2],[0,5]];
function project(lon,lat,R,cx,cy,lift){
  var phi=lat*Math.PI/180,lam=lon*Math.PI/180+rotY;
  var x=Math.cos(phi)*Math.sin(lam);
  var y=Math.sin(phi)*Math.cos(tilt)-Math.cos(phi)*Math.cos(lam)*Math.sin(tilt);
  var z=Math.sin(phi)*Math.sin(tilt)+Math.cos(phi)*Math.cos(lam)*Math.cos(tilt);
  var r=R*(lift||1);
  return{x:cx+x*r,y:cy-y*r,z:z};
}
function unitVec(lon,lat){var phi=lat*Math.PI/180,lam=lon*Math.PI/180;
  return[Math.cos(phi)*Math.sin(lam),Math.sin(phi),Math.cos(phi)*Math.cos(lam)];}
function drawGlobe(now){
  var canvas=$("intelGlobe");if(!canvas)return;
  var ctx=canvas.getContext("2d");if(!ctx)return;
  var dpr=Math.min(window.devicePixelRatio||1,2);
  var w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  var cx=w/2,cy=h/2,R=Math.min(w,h)*0.44;
  var glow=ctx.createRadialGradient(cx,cy,R*0.2,cx,cy,R*1.35);
  glow.addColorStop(0,"rgba(59,130,246,.20)");glow.addColorStop(0.75,"rgba(59,130,246,.05)");glow.addColorStop(1,"rgba(59,130,246,0)");
  ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx,cy,R*1.35,0,7);ctx.fill();
  var sphere=ctx.createRadialGradient(cx-R*0.35,cy-R*0.4,R*0.1,cx,cy,R);
  sphere.addColorStop(0,"rgba(38,64,110,.95)");sphere.addColorStop(0.6,"rgba(13,24,44,.97)");sphere.addColorStop(1,"rgba(5,9,17,.99)");
  ctx.fillStyle=sphere;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();
  ctx.strokeStyle="rgba(125,177,255,.55)";ctx.lineWidth=1.2;ctx.stroke();
  /* graticule */
  ctx.strokeStyle="rgba(125,177,255,.13)";ctx.lineWidth=1;
  for(var gl=-60;gl<=60;gl+=30){ctx.beginPath();var started=false;
    for(var lo=-180;lo<=180;lo+=4){var p=project(lo,gl,R,cx,cy);if(p.z>0){if(!started){ctx.moveTo(p.x,p.y);started=true;}else ctx.lineTo(p.x,p.y);}else started=false;}
    ctx.stroke();}
  for(var gm=-180;gm<180;gm+=30){ctx.beginPath();started=false;
    for(var la=-85;la<=85;la+=4){var q=project(gm,la,R,cx,cy);if(q.z>0){if(!started){ctx.moveTo(q.x,q.y);started=true;}else ctx.lineTo(q.x,q.y);}else started=false;}
    ctx.stroke();}
  /* land dots */
  landDots.forEach(function(d){
    var p=project(d[0],d[1],R,cx,cy);if(p.z<=0.02)return;
    ctx.fillStyle="rgba(150,200,255,"+(0.25+p.z*0.65).toFixed(3)+")";
    ctx.beginPath();ctx.arc(p.x,p.y,Math.max(0.9,R*0.006),0,7);ctx.fill();
  });
  /* simulated arcs */
  ARCS.forEach(function(pair,idx){
    var a=COUNTRIES[pair[0]],b=COUNTRIES[pair[1]];
    var va=unitVec(a.lon,a.lat),vb=unitVec(b.lon,b.lat);
    var dot=Math.max(-1,Math.min(1,va[0]*vb[0]+va[1]*vb[1]+va[2]*vb[2]));
    var omega=Math.acos(dot);if(omega<0.01)return;
    ctx.beginPath();var pen=false;
    for(var t=0;t<=1.001;t+=0.03){
      var s1=Math.sin((1-t)*omega)/Math.sin(omega),s2=Math.sin(t*omega)/Math.sin(omega);
      var vx=s1*va[0]+s2*vb[0],vy=s1*va[1]+s2*vb[1],vz=s1*va[2]+s2*vb[2];
      var lon=Math.atan2(vx,vz)*180/Math.PI,lat=Math.asin(Math.max(-1,Math.min(1,vy)))*180/Math.PI;
      var lift=1+0.20*Math.sin(Math.PI*t);
      var p=project(lon,lat,R,cx,cy,lift);
      if(p.z>-0.25){if(!pen){ctx.moveTo(p.x,p.y);pen=true;}else ctx.lineTo(p.x,p.y);}else pen=false;
    }
    ctx.strokeStyle=idx%3===0?"rgba(255,77,109,.55)":"rgba(111,211,242,.42)";
    ctx.lineWidth=1.3;ctx.stroke();
    if(!reduced){
      var pt=((now/2600)+(idx*0.17))%1;
      var s1b=Math.sin((1-pt)*omega)/Math.sin(omega),s2b=Math.sin(pt*omega)/Math.sin(omega);
      var wx=s1b*va[0]+s2b*vb[0],wy=s1b*va[1]+s2b*vb[1],wz=s1b*va[2]+s2b*vb[2];
      var plon=Math.atan2(wx,wz)*180/Math.PI,plat=Math.asin(Math.max(-1,Math.min(1,wy)))*180/Math.PI;
      var pp=project(plon,plat,R,cx,cy,1+0.20*Math.sin(Math.PI*pt));
      if(pp.z>0){ctx.fillStyle=idx%3===0?"#ff8299":"#a8e6fa";ctx.beginPath();ctx.arc(pp.x,pp.y,2.6,0,7);ctx.fill();}
    }
  });
  /* markers */
  COUNTRIES.forEach(function(c){
    var p=project(c.lon,c.lat,R,cx,cy);c._x=p.x;c._y=p.y;c._z=p.z;
    if(p.z<=0.03)return;
    var isSel=c===selectedCountry;
    if(!reduced||isSel){
      var ring=((now/1400)+(c.lon/360))%1;
      ctx.strokeStyle=c.home?"rgba(67,217,154,"+(0.7*(1-ring)).toFixed(3)+")":"rgba(255,77,109,"+(0.55*(1-ring)).toFixed(3)+")";
      ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(p.x,p.y,5+ring*13,0,7);ctx.stroke();
    }
    ctx.fillStyle=c.home?"#43d99a":(isSel?"#ffffff":"#ff8299");
    ctx.beginPath();ctx.arc(p.x,p.y,isSel?5:3.8,0,7);ctx.fill();
    ctx.strokeStyle="rgba(255,255,255,.85)";ctx.lineWidth=1.2;ctx.stroke();
    if(isSel||c.home){
      ctx.fillStyle="#e8eff9";ctx.font="700 12px Manrope,sans-serif";ctx.textAlign="center";
      ctx.fillText(c.city,p.x,p.y-14);
    }
  });
}
var lastFrame=0;
function globeLoop(now){
  requestAnimationFrame(globeLoop);
  if(!globeVisible||document.hidden)return;
  if(now-lastFrame<33)return; /* ~30fps cap for battery */
  lastFrame=now;
  if(!dragging&&!reduced){
    if(targetRot!=null){
      var diff=targetRot-rotY;
      while(diff>Math.PI)diff-=2*Math.PI;while(diff<-Math.PI)diff+=2*Math.PI;
      rotY+=diff*0.06;if(Math.abs(diff)<0.002)targetRot=null;
    }else rotY+=0.0016;
  }
  drawGlobe(now);
}
(function initGlobe(){
  var canvas=$("intelGlobe");if(!canvas)return;
  var lastX=0,lastY=0,moved=0;
  canvas.addEventListener("pointerdown",function(e){dragging=true;moved=0;lastX=e.clientX;lastY=e.clientY;targetRot=null;
    try{canvas.setPointerCapture(e.pointerId);}catch(err){}});
  canvas.addEventListener("pointermove",function(e){
    if(!dragging)return;
    var dx=e.clientX-lastX,dy=e.clientY-lastY;moved+=Math.abs(dx)+Math.abs(dy);
    rotY+=dx*0.006;tilt=Math.max(-0.15,Math.min(1.15,tilt+dy*0.004));
    lastX=e.clientX;lastY=e.clientY;drawGlobe(performance.now());
  });
  function endDrag(e){
    if(!dragging)return;dragging=false;
    if(moved<7){
      var rect=canvas.getBoundingClientRect(),mx=e.clientX-rect.left,my=e.clientY-rect.top,best=null,bestD=26;
      COUNTRIES.forEach(function(c){if(c._z>0.03){var d=Math.hypot(c._x-mx,c._y-my);if(d<bestD){bestD=d;best=c;}}});
      if(best){selectedCountry=best;renderCountry();}
    }
  }
  canvas.addEventListener("pointerup",endDrag);
  canvas.addEventListener("pointercancel",function(){dragging=false;});
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(es){es.forEach(function(en){globeVisible=en.isIntersecting;if(globeVisible)drawGlobe(performance.now());});},{threshold:0.05}).observe(canvas);
  }else globeVisible=true;
  window.addEventListener("resize",function(){if(globeVisible)drawGlobe(performance.now());},{passive:true});
  window.addEventListener("orientationchange",function(){setTimeout(function(){drawGlobe(performance.now());},250);});
  drawGlobe(performance.now());
  setTimeout(function(){drawGlobe(performance.now());},350);
  requestAnimationFrame(globeLoop);
})();

/* ---------- render all + refresh orchestration ---------- */
function renderAll(){
  renderKpis();renderTicker();renderKevChart();renderSeverity();renderVendors();
  renderEpssInto($("epssChart"),8);renderEpssInto($("socEpss"),7);
  renderNvdInto($("nvdList"),8);renderNvdInto($("socNvd"),6);
  renderKevInto($("kevList"),8);renderKevInto($("socKev"),6);
  renderAcscInto($("acscList"),8);renderAcscInto($("socAcsc"),6);
  renderNewsInto($("newsList"),9);renderNewsInto($("socNews"),7);
  renderGh();renderDb();renderSources();renderCountry();
}
function refreshAll(manual){
  if(refreshing)return Promise.resolve();
  var now=Date.now();
  if(manual&&now-lastRefreshAt<20000){
    notify("Feeds are rate-limited — please wait a few seconds between manual refreshes.");
    return Promise.resolve();
  }
  refreshing=true;lastRefreshAt=now;
  var btn=$("intelRefresh"),socBtn=$("socRefresh");
  [btn,socBtn].forEach(function(b){if(b){b.disabled=true;b.textContent="Refreshing…";}});
  var jobs=[fetchKEV(),fetchNVD(),fetchGH()];
  return Promise.allSettled(jobs).then(function(){
    renderAll();
    return Promise.allSettled([fetchEPSS(),fetchACSC(),fetchNews()]);
  }).then(function(){
    renderAll();
    refreshing=false;
    [btn,socBtn].forEach(function(b){if(b){b.disabled=false;b.textContent=b===btn?"Refresh now":"Refresh feeds";}});
    if(manual)notify(liveCount()>0?("Intelligence updated — "+liveCount()+" live sources connected."):"Live sources unreachable — showing the last verified snapshot.");
    scheduleAuto();
  }).catch(function(){
    refreshing=false;
    [btn,socBtn].forEach(function(b){if(b){b.disabled=false;b.textContent=b===btn?"Refresh now":"Refresh feeds";}});
    renderAll();scheduleAuto();
  });
}
function scheduleAuto(){
  clearTimeout(autoTimer);
  var sel=$("autoRefresh");if(!sel)return;
  var secs=Number(sel.value);if(!secs)return;
  nextAutoAt=Date.now()+secs*1000;
  autoTimer=setTimeout(function(){
    if(document.hidden){scheduleAuto();return;}
    refreshAll(false);
  },secs*1000);
}
var refreshBtn=$("intelRefresh");
if(refreshBtn)refreshBtn.addEventListener("click",function(){refreshAll(true);});
var socRefreshBtn=$("socRefresh");
if(socRefreshBtn)socRefreshBtn.addEventListener("click",function(){refreshAll(true);});
var autoSel=$("autoRefresh");
if(autoSel)autoSel.addEventListener("change",function(){
  scheduleAuto();
  notify(Number(autoSel.value)?("Auto-refresh on — every "+(Number(autoSel.value)/60)+" minutes."):"Auto-refresh off.");
});

/* ---------- full-screen SOC overlay ---------- */
var socOverlay=$("socOverlay"),socClockTimer=null,lastFocus=null;
function tickClocks(){
  var now=new Date();
  try{$("socClockSyd").textContent=now.toLocaleTimeString("en-AU",{hour12:false,timeZone:"Australia/Sydney"});}catch(e){$("socClockSyd").textContent=now.toLocaleTimeString("en-AU",{hour12:false});}
  $("socClockUtc").textContent=now.toISOString().slice(11,19);
}
function openSoc(){
  if(!socOverlay)return;
  lastFocus=document.activeElement;
  socOverlay.hidden=false;
  document.body.classList.add("soc-open");
  renderAll();tickClocks();
  clearInterval(socClockTimer);socClockTimer=setInterval(tickClocks,1000);
  var closeBtn=$("socClose");if(closeBtn)closeBtn.focus();
  if(socOverlay.requestFullscreen){
    var p=socOverlay.requestFullscreen();
    if(p&&p.catch)p.catch(function(){/* overlay still covers viewport */});
  }
}
function closeSoc(){
  if(!socOverlay||socOverlay.hidden)return;
  socOverlay.hidden=true;
  document.body.classList.remove("soc-open");
  clearInterval(socClockTimer);
  if(document.fullscreenElement&&document.exitFullscreen){
    var p=document.exitFullscreen();if(p&&p.catch)p.catch(function(){});
  }
  if(lastFocus&&lastFocus.focus)lastFocus.focus();
}
var socOpenBtn=$("socOpen");if(socOpenBtn)socOpenBtn.addEventListener("click",openSoc);
var socCloseBtn=$("socClose");if(socCloseBtn)socCloseBtn.addEventListener("click",closeSoc);
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&socOverlay&&!socOverlay.hidden)closeSoc();
});
document.addEventListener("fullscreenchange",function(){
  if(!document.fullscreenElement&&socOverlay&&!socOverlay.hidden&&document.body.classList.contains("soc-open")){
    /* user pressed Esc in native fullscreen: keep overlay, they can Exit */
  }
});

/* ---------- init: snapshot first, live on approach ---------- */
buildCountryChips();
renderAll();
function startLive(){
  if(started)return;started=true;
  refreshAll(false);
}
if(location.hash==="#intelligence")startLive();
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){if(en.isIntersecting){startLive();io.disconnect();}});
  },{rootMargin:"700px 0px"});
  io.observe($("intelligence"));
}else startLive();
scheduleAuto();
})();
