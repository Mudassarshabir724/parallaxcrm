// Extra sections for each service page: offerings, why it matters, risks, partner note, more FAQs.
export const serviceExtras = {
  "medical-billing-and-coding": {
    offerings: [
      "Charge entry and demographic checks",
      "Diagnosis and procedure coding by certified coders",
      "Modifier and bundling review",
      "Claim scrubbing and electronic submission",
      "Payment posting and variance review",
      "Coding audits and provider education",
    ],
    importanceTitle: "Why accurate billing and coding matter",
    importance: [
      "Payers pay what the claim says, so the claim has to say the right thing",
      "Correct codes protect you in payer audits and record reviews",
      "Fast, clean submission shortens the time to payment",
      "Consistent coding makes your financial reports trustworthy",
      "Patients get fewer surprise bills when charges are correct",
    ],
    importanceLead:
      "Billing and coding errors are quiet leaks. A missed modifier, a diagnosis that does not support a procedure or a late submission each cost a little, and over a year they add up to real money.",
    risksTitle: "What goes wrong without strong coding",
    risks: [
      { t: "Denials and rework", d: "Mismatched codes are rejected automatically, which means staff time spent fixing claims that should have been paid the first time." },
      { t: "Underpayment", d: "Services documented but not coded, or coded at a lower level than the note supports, never reach the payer as earned revenue." },
      { t: "Audit exposure", d: "Over coding is as risky as under coding. Unsupported levels invite recoupment requests and extra scrutiny." },
    ],
    partner:
      "A dedicated billing and coding partner gives you trained reviewers, current code books and payer knowledge without hiring and training a full team. Your providers keep their focus on care, and you see the results in monthly reports.",
    faqsMore: [
      { q: "Do you code from our notes or from superbills?", a: "Either. We prefer the full clinical note because it supports the code, but we can work from superbills and query your providers for anything missing." },
      { q: "How do you stay current with code changes?", a: "Our coders update to each new CPT, ICD-10-CM and HCPCS release and review payer bulletins as they are published." },
    ],
  },
  "credentialing-services": {
    offerings: [
      "Individual and group payer enrollment",
      "CAQH ProView setup and attestation",
      "NPI and PECOS record maintenance",
      "Medicare and Medicaid enrollment",
      "Re-credentialing and revalidation",
      "License, DEA and insurance expiration tracking",
    ],
    importanceTitle: "Why credentialing deserves attention",
    importanceLead:
      "Credentialing does not feel urgent until a claim is denied because the provider is not in network. By then, weeks of revenue may already be at risk.",
    importance: [
      "You cannot bill most payers until the provider is enrolled and effective",
      "Delays push back the day a new provider becomes profitable",
      "Lapsed re-credentialing can end participation without warning",
      "Inconsistent records across databases slow every application",
      "Accurate profiles protect your listing in payer directories",
    ],
    risksTitle: "The cost of credentialing mistakes",
    risks: [
      { t: "Unpaid visits", d: "Care delivered before an effective date is often not payable, and retroactive dates are never guaranteed." },
      { t: "Stalled applications", d: "A missing document or mismatched address can park an application for weeks until someone notices." },
      { t: "Terminated participation", d: "Missed revalidation deadlines can remove a provider from a network and interrupt referrals." },
    ],
    partner:
      "Our coordinators handle credentialing every day, so we know which payers need what and how to chase a stalled file. You hand over documents once and get a tracker that shows exactly where each application stands.",
    faqsMore: [
      { q: "Can you enroll providers with a new group NPI?", a: "Yes. We help set up the group identifiers and contracts as well as each individual provider's enrollment." },
      { q: "What do you need from us to start?", a: "Licenses, board certificates, CV, malpractice certificate, DEA registration if applicable, and your tax ID and NPI details." },
    ],
  },
  "denial-management": {
    offerings: [
      "Daily review of remittances and rejections",
      "Appeal letter preparation and submission",
      "Correction and resubmission of denied claims",
      "Denial trend and root cause analysis",
      "Underpayment identification and dispute",
      "Staff coaching on denial prevention",
    ],
    importanceTitle: "Why denial management matters",
    importanceLead:
      "Every denial is a claim that did not do its job the first time. Working them quickly recovers cash and, more importantly, shows what to fix upstream.",
    importance: [
      "Most denials can be corrected if they are worked before deadlines pass",
      "Faster follow up lowers the cost of collecting each dollar",
      "Trend data points to the exact step in your workflow that is failing",
      "Rules from payers and plans change often, so denial patterns shift",
      "Fewer denials mean steadier cash flow and less staff stress",
    ],
    risksTitle: "What unmanaged denials do to a practice",
    risks: [
      { t: "Lost revenue", d: "Denials that nobody works are written off, and the same errors keep producing new ones." },
      { t: "Slower payments", d: "Each rework cycle adds weeks before the claim is paid, if it is paid at all." },
      { t: "Staff burnout", d: "Chasing denials between other tasks is frustrating work that is easy to postpone." },
    ],
    partner:
      "A specialist team works denials as a full time job. We know the appeal routes for each payer and the evidence that wins, and we report what we find so your practice gets better, not just busier.",
    faqsMore: [
      { q: "How quickly do you act on a denial?", a: "Denials are reviewed as remittances arrive and assigned a next step right away, with a target of working them within a few business days." },
      { q: "Do you track appeal deadlines?", a: "Yes. Each denial is stored with its payer deadline so appeals are filed before the window closes." },
    ],
  },
  "worker-compensation": {
    offerings: [
      "Claim and carrier verification at intake",
      "Authorization and treatment plan submission",
      "State form and report preparation",
      "Fee schedule based billing",
      "Adjuster follow up and status tracking",
      "Dispute and reconsideration support",
    ],
    importanceTitle: "Why workers' compensation billing is different",
    importanceLead:
      "These claims do not follow the normal health insurance path. The payer is an employer's carrier, the rules are set by the state and every bill needs the right paperwork.",
    importance: [
      "Fee schedules and forms differ in every state",
      "Treatment often needs approval before it is provided",
      "Adjusters change and notes get lost, so follow up must be persistent",
      "Patients generally cannot be balance billed on accepted claims",
      "Late or incomplete reports can delay or reduce payment",
    ],
    risksTitle: "Where workers' compensation bills go wrong",
    risks: [
      { t: "Wrong payer", d: "A work injury billed to health insurance is denied, and rebilling takes time and may miss filing limits." },
      { t: "Missing authorization", d: "Services without required approval are often unpayable regardless of medical need." },
      { t: "Slow adjuster response", d: "Without regular follow up, bills sit in queues for months." },
    ],
    partner:
      "We keep state fee schedules, forms and deadlines on hand for the states you serve, and we follow up with carriers on a steady cadence so injury care is paid correctly and on time.",
    faqsMore: [
      { q: "Do you handle attorney and lien situations?", a: "We coordinate records, balances and lien paperwork with attorneys when your practice treats patients involved in a legal claim." },
      { q: "Can you work both injury and regular billing?", a: "Yes. We keep occupational claims separate from insurance claims so each follows its own rules." },
    ],
  },
  "accounts-receivable-in-medical-billing": {
    offerings: [
      "Daily claim status checks by aging bucket",
      "Payer portal and direct payer follow up",
      "Appeal and reconsideration of stuck claims",
      "Patient balance statements and reminders",
      "Credit balance and refund review",
      "Aging and days in A/R reporting",
    ],
    importanceTitle: "Why A/R management matters",
    importanceLead:
      "Accounts receivable is working capital sitting outside your bank account. Collecting it faster gives you room to pay staff, buy equipment and grow.",
    importance: [
      "The older a claim gets, the less likely it is to be paid in full",
      "Payer filing and appeal limits can close without warning",
      "Aging reports reveal which payers or services are slowing you down",
      "Steady follow up keeps small issues from becoming write offs",
      "Predictable cash flow makes planning easier",
    ],
    risksTitle: "What happens when A/R is neglected",
    risks: [
      { t: "Cash flow gaps", d: "Money you have earned arrives months late or not at all." },
      { t: "Timely filing losses", d: "Claims that pass the payer's deadline are usually unrecoverable." },
      { t: "Hidden problems", d: "Without aging analysis, payer slowdowns and systemic errors go unnoticed." },
    ],
    partner:
      "Our A/R specialists work through your balances every day with a clear next action on each account. You see the aging shrink, and you see which causes are driving it.",
    faqsMore: [
      { q: "Can you work A/R from a previous billing company?", a: "Yes. We assess the old balances, separate recoverable claims from those past deadlines and work the rest." },
      { q: "How do you report progress?", a: "With aging summaries, days in A/R and a list of the largest open balances, shared on the schedule you choose." },
    ],
  },
  "revenue-cycle-management": {
    offerings: [
      "Registration and eligibility checks",
      "Prior authorization support",
      "Coding, charge entry and claim submission",
      "Payment posting and reconciliation",
      "Denial management and A/R follow up",
      "Patient billing and collections",
      "Credentialing and enrollment",
      "Performance dashboards and reviews",
    ],
    importanceTitle: "Why manage the revenue cycle as one system",
    importanceLead:
      "Each stage of the cycle hands work to the next. A problem at registration shows up as a denial three weeks later, so fixing it means looking at the whole chain.",
    importance: [
      "Front end accuracy prevents a large share of denials",
      "Shared data lets you spot patterns that a single department would miss",
      "One accountable team removes finger pointing between vendors",
      "Consistent metrics show whether changes are working",
      "A connected process scales when you add providers or locations",
    ],
    risksTitle: "Problems with a fragmented revenue cycle",
    risks: [
      { t: "Disconnected hand offs", d: "Information lost between registration, coding and billing becomes errors on the claim." },
      { t: "No single view", d: "Different tools and vendors report different numbers, and nobody owns the result." },
      { t: "Reactive fixes", d: "Teams spend their time on this week's denials instead of removing their causes." },
    ],
    partner:
      "With one partner running the cycle, you get a single set of numbers, a named manager and a steady cadence of reviews. We can take the whole cycle or the stages where you need help most.",
    faqsMore: [
      { q: "What results should we expect?", a: "Results depend on where you start. We set targets for collection rate, denial rate and days in A/R after the baseline review, and report against them every month." },
      { q: "Do we lose control of our finances?", a: "No. Payments go to your accounts, you keep full access to reports and you approve any write offs." },
    ],
  },
  "eligibility-verification": {
    offerings: [
      "Coverage checks before each scheduled visit",
      "Copay, deductible and coinsurance summaries",
      "Authorization and referral requirement flags",
      "Primary and secondary insurance identification",
      "Telehealth benefit confirmation",
      "Same day checks for add on appointments",
    ],
    importanceTitle: "Why eligibility verification matters",
    importanceLead:
      "Many denials are decided before the patient walks in. If coverage has lapsed or the plan changed, nothing the coder does later can fix the claim.",
    importance: [
      "It confirms coverage is active on the date of service",
      "It tells your front desk what to collect at check in",
      "It exposes authorization and referral requirements early",
      "It routes claims to the right payer in the right order",
      "It lets you warn patients before they receive a surprise bill",
    ],
    risksTitle: "What skipping verification costs",
    risks: [
      { t: "Inactive coverage", d: "Claims for patients without active coverage are rejected and often impossible to collect." },
      { t: "Surprise balances", d: "Patients who learn their deductible after the visit are slower to pay and more likely to complain." },
      { t: "Wrong payer order", d: "Billing the secondary plan first creates denials and delays." },
    ],
    partner:
      "Verification is repetitive and time sensitive, which suits a dedicated team. We check coverage ahead of the schedule and put clear notes where your front desk can use them.",
    faqsMore: [
      { q: "Where do you record the results?", a: "In your practice management or EHR system in a consistent format, so staff always know where to look." },
      { q: "Do you handle changes close to the visit date?", a: "Yes. When coverage changes or a new appointment is added, we verify again and alert your front desk." },
    ],
  },
  "prior-authorization": {
    offerings: [
      "Authorization requirement research by payer and service",
      "Request preparation and submission",
      "Clinical documentation gathering",
      "Status tracking and payer follow up",
      "Extension and unit tracking",
      "Appeals of denied authorizations",
    ],
    importanceTitle: "Why prior authorization matters",
    importanceLead:
      "Prior authorization is a payer's checkpoint before care. Pass it and the claim is protected, miss it and the claim may be denied even when the treatment was appropriate.",
    importance: [
      "It confirms the plan agrees the service is medically necessary",
      "It protects the practice from avoidable denials",
      "It gives patients certainty about coverage before treatment",
      "It prevents scheduling surprises for imaging and procedures",
      "It keeps expiring approvals from lapsing mid treatment",
    ],
    risksTitle: "What goes wrong without a process",
    risks: [
      { t: "Denied claims", d: "Services that needed approval and did not get it are frequently denied outright." },
      { t: "Delayed care", d: "Late or incomplete requests push back procedures and frustrate patients." },
      { t: "Clinical staff overload", d: "Nurses and providers lose hours to hold music and payer forms." },
    ],
    partner:
      "We keep current on authorization rules and build strong submissions, so approvals arrive faster and your clinical staff stay focused on patients.",
    faqsMore: [
      { q: "How do you know which services need authorization?", a: "We check each payer's current requirements by plan and procedure code rather than relying on old lists." },
      { q: "Do you track expiration dates?", a: "Yes. We record approved dates and units and request extensions before they run out." },
    ],
  },
  "virtual-medical-scribe": {
    offerings: [
      "Real time visit documentation in your EHR",
      "Specialty trained scribes for outpatient, urgent care and more",
      "Template and preference setup for each provider",
      "Telehealth visit documentation",
      "Chart preparation before appointments",
      "Weekly quality feedback",
    ],
    importanceTitle: "Why documentation support matters",
    importanceLead:
      "Charting is a leading cause of provider burnout and a leading cause of billing errors. Better notes, written closer to the visit, help in both ways.",
    importance: [
      "Providers get time back instead of finishing notes at night",
      "Patients receive more eye contact and attention",
      "Complete notes support the level of service billed",
      "Faster chart completion speeds up claim submission",
      "Consistent structure makes coding and audits easier",
    ],
    risksTitle: "The cost of heavy charting",
    risks: [
      { t: "After hours work", d: "Providers spend evenings completing notes, which affects retention and morale." },
      { t: "Thin documentation", d: "Rushed notes miss details that support diagnoses and the level of service." },
      { t: "Billing delays", d: "Unsigned charts hold claims back until they are finished." },
    ],
    partner:
      "A virtual scribe team gives you trained documentation help without extra desks or equipment. Providers stay in charge of every note and sign off before it becomes part of the record.",
    faqsMore: [
      { q: "Which specialties do your scribes support?", a: "Emergency, outpatient, ENT, urgent care, nurse and group practice scribing are available, and we match scribes to your specialty." },
      { q: "How is patient privacy protected?", a: "Scribes sign confidentiality agreements, use role based access and follow HIPAA safeguards for audio and records." },
    ],
  },
  "patient-billing": {
    offerings: [
      "Clear, plain language statements",
      "Online, phone and mail payment options",
      "Billing questions answered by trained staff",
      "Payment plan setup within your limits",
      "Reminder schedules before any escalation",
      "Credit balance and refund handling",
    ],
    importanceTitle: "Why patient billing matters",
    importanceLead:
      "Patients now carry more of the cost of care, so their experience with the bill affects both your collections and your reputation.",
    importance: [
      "High deductible plans make patient balances larger and more common",
      "Confusing statements are the top reason bills go unpaid",
      "Quick, kind answers resolve disputes before they escalate",
      "Flexible options help patients pay in full over time",
      "A good billing experience builds loyalty to your practice",
    ],
    risksTitle: "What poor patient billing causes",
    risks: [
      { t: "Unpaid balances", d: "Statements that people cannot understand sit in drawers." },
      { t: "Strained relationships", d: "Aggressive or unclear collection erodes trust built in the exam room." },
      { t: "Staff distraction", d: "Front desk time goes to billing calls instead of patients in the building." },
    ],
    partner:
      "We take patient billing calls and statements off your front desk and handle them with the tone you would want. You decide the policies, and we follow them consistently.",
    faqsMore: [
      { q: "Can you offer payment plans?", a: "Yes, within the terms you approve, such as minimum payments and plan length." },
      { q: "Who answers patient questions?", a: "Trained billing specialists who understand explanation of benefits documents and can walk patients through them." },
    ],
  },
  "digital-marketing": {
    offerings: [
      "WordPress and custom website development",
      "Search engine optimization and local listings",
      "Paid search and social media advertising",
      "Content writing for patient questions",
      "Outbound telemarketing for practice services",
      "Reputation and review support",
    ],
    importanceTitle: "Why digital presence matters for practices",
    importanceLead:
      "Most patients look you up before they call. What they find in those first few seconds shapes whether they book.",
    importance: [
      "Search is where many patients begin choosing a provider",
      "A clear site answers questions your front desk would otherwise field",
      "Local visibility brings nearby patients who are ready to book",
      "Consistent reviews reassure new patients",
      "Tracking shows which efforts bring in actual appointments",
    ],
    risksTitle: "What a weak online presence costs",
    risks: [
      { t: "Invisible practice", d: "If you do not appear in local results, patients book with whoever does." },
      { t: "Lost trust", d: "An outdated or slow website suggests the same about the care." },
      { t: "Wasted spend", d: "Advertising without tracking makes it impossible to tell what works." },
    ],
    partner:
      "We combine web, search and advertising with healthcare awareness, including privacy and advertising rules. You get reports tied to calls and appointments, not just clicks.",
    faqsMore: [
      { q: "Do you build websites from scratch?", a: "Yes. We build custom coded sites and WordPress sites, depending on your needs and budget." },
      { q: "Is outbound telemarketing included?", a: "It is available as an option for practices that want proactive outreach, with scripts agreed in advance." },
    ],
  },
};
