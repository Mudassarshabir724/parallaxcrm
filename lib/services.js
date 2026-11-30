import { serviceExtras } from "@/lib/serviceExtras";

const baseServices = [
  {
    slug: "medical-billing-and-coding",
    title: "Medical Billing and Coding",
    icon: "claim",
    short:
      "Accurate coding and clean claim submission that keeps your revenue moving and your denials low.",
    lead:
      "Every dollar your practice earns starts with a correct code and a complete claim. We handle both, from charge entry to payment posting.",
    intro: [
      "Medical billing and coding is the translation layer between patient care and payment. A certified coder reads the clinical note and assigns CPT, ICD-10-CM and HCPCS codes that describe what happened and why. A biller then turns those codes into a claim that meets each payer's rules.",
      "When either step slips, the result is a denial, a delay or an underpayment. ParallaxRCM pairs credentialed coders with billing specialists who know payer behavior, so claims leave your practice ready to be paid.",
    ],
    sections: [
      {
        h: "Coding that reflects the care you delivered",
        p: "Our coders review documentation against current CPT, ICD-10-CM and HCPCS Level II guidelines. We check that diagnosis codes support the procedures billed, that modifiers are applied correctly, and that the level of service matches the documentation. When a note is unclear, we send a query to the provider instead of guessing.",
      },
      {
        h: "Claims scrubbed before they go out",
        p: "Each claim passes through payer specific edits and National Correct Coding Initiative checks before submission. Missing demographics, mismatched modifiers and invalid code pairs are fixed up front, which is how we keep first pass acceptance high and rework low.",
      },
      {
        h: "Payment posting and reconciliation",
        p: "We post payments and adjustments line by line, compare them to contracted rates, and flag underpayments for appeal. You receive regular reports that reconcile what was billed, what was paid and what is still open.",
      },
    ],
    steps: [
      { t: "Charge capture", d: "We collect encounters from your EHR or superbills and confirm nothing is missing." },
      { t: "Coding and review", d: "Certified coders assign and audit codes against the clinical documentation." },
      { t: "Claim submission", d: "Scrubbed claims go to payers electronically, usually within one business day of coding." },
      { t: "Posting and follow up", d: "Payments are posted, variances reviewed and open claims worked until they resolve." },
    ],
    benefits: [
      "Certified coders for each specialty",
      "Fewer rejections and denials",
      "Faster claim turnaround",
      "Coding audits with provider feedback",
      "Compliance with current code sets",
      "Clear monthly reporting",
    ],
    faqs: [
      {
        q: "Which systems do you work in?",
        a: "We work inside most major EHR and practice management systems. If you use something less common, we will confirm access and workflow during onboarding.",
      },
      {
        q: "Who is responsible when a claim is denied?",
        a: "We work every denial that comes from a billing or coding issue at no extra step for your staff. When a denial traces back to missing documentation, we tell you exactly what is needed.",
      },
      {
        q: "How often will I see reports?",
        a: "Monthly financial reports are standard. Weekly snapshots are available for practices that want closer visibility.",
      },
    ],
  },
  {
    slug: "credentialing-services",
    title: "Credentialing Services",
    icon: "badge",
    short:
      "Provider enrollment and payer credentialing handled from application to approval, so you can see patients sooner.",
    lead:
      "A provider who is not enrolled cannot be paid. We manage the paperwork, follow ups and renewals that keep you in network.",
    intro: [
      "Credentialing verifies a provider's education, licensure, training and work history. Payer enrollment then connects that provider to an insurance plan so claims can be paid. Both steps involve long forms, primary source verification and months of waiting.",
      "ParallaxRCM manages the entire cycle. We prepare accurate applications, keep your CAQH profile current, and follow up with payers until you have an effective date in writing.",
    ],
    sections: [
      {
        h: "Applications done right the first time",
        p: "Most delays come from incomplete or inconsistent applications. We collect your documents once, check them for gaps, and submit complete packets so payers are not forced to stop and ask for more.",
      },
      {
        h: "CAQH and NPI maintenance",
        p: "We create and maintain your CAQH ProView profile, make sure your NPPES record matches, and complete the periodic attestations that payers require. Out of date profiles are a common reason for terminated participation.",
      },
      {
        h: "Re-credentialing and tracking",
        p: "We track license, DEA and malpractice expiration dates and start re-credentialing early. You get a status tracker that shows every payer, every submission date and the next action.",
      },
    ],
    steps: [
      { t: "Document collection", d: "We gather licenses, certifications, CV, malpractice history and identifiers in one secure packet." },
      { t: "Profile setup", d: "CAQH, NPPES and PECOS records are created or corrected so they all agree." },
      { t: "Payer submission", d: "Applications are submitted to each target payer with tracking numbers recorded." },
      { t: "Follow up to approval", d: "We chase every pending application until a participation effective date is confirmed." },
    ],
    benefits: [
      "Individual and group enrollment",
      "Medicare, Medicaid and commercial payers",
      "CAQH profile management",
      "Re-credentialing reminders",
      "New practice and new provider onboarding",
      "Live status tracker",
    ],
    faqs: [
      {
        q: "How long does credentialing take?",
        a: "It varies by payer and state. Many commercial plans take roughly 60 to 120 days, and some take longer. Starting early is the best way to avoid gaps in revenue.",
      },
      {
        q: "Can you credential a brand new practice?",
        a: "Yes. We help with group NPI, tax ID setup, group contracts and individual provider enrollment so your launch date does not depend on payer timelines alone.",
      },
      {
        q: "Do you handle Medicare enrollment?",
        a: "Yes. We prepare and submit Medicare enrollment through PECOS and manage reassignments and revalidations.",
      },
    ],
  },
  {
    slug: "denial-management",
    title: "Denial Management",
    icon: "shield",
    short:
      "Root cause analysis, fast appeals and prevention so denied claims turn into collected revenue.",
    lead:
      "Denials are not just lost revenue, they are a signal. We recover what was denied and fix the cause so it stops happening.",
    intro: [
      "A denied claim is a payer's decision not to pay as submitted. Some denials are soft and can be corrected and resubmitted. Others are hard denials that need a formal appeal with supporting records.",
      "Practices often write off denials because staff lack the time to work them. ParallaxRCM works every denial, categorizes it, and feeds the findings back into front end and coding workflows.",
    ],
    sections: [
      {
        h: "Every denial categorized",
        p: "We sort denials by reason code and root cause: eligibility, authorization, coding, medical necessity, timely filing, duplicate claim and more. That breakdown shows where your process leaks and which fix will save the most money.",
      },
      {
        h: "Appeals written for the payer",
        p: "Our appeal letters cite the payer's own policy, attach the relevant clinical documentation, and meet the filing deadline. We track first level and second level appeals so nothing expires unnoticed.",
      },
      {
        h: "Prevention built into your workflow",
        p: "Each month we review denial trends with your team and recommend changes, such as tighter eligibility checks, template updates for documentation, or edits in your claim scrubber.",
      },
    ],
    steps: [
      { t: "Identify", d: "Remittances are reviewed daily and denied or underpaid lines are pulled into a work queue." },
      { t: "Diagnose", d: "Each denial is tagged with a root cause and assigned the right fix." },
      { t: "Correct or appeal", d: "Soft denials are corrected and resubmitted. Hard denials go to formal appeal." },
      { t: "Prevent", d: "Trends are reviewed monthly and process changes are agreed with your team." },
    ],
    benefits: [
      "Daily denial work queues",
      "Appeal tracking with deadlines",
      "Root cause reporting",
      "Underpayment detection",
      "Payer specific appeal templates",
      "Lower denial rates over time",
    ],
    faqs: [
      {
        q: "Do you work old denials?",
        a: "We can review older denials if they are still within the payer's appeal or timely filing window. We will tell you which ones are worth pursuing.",
      },
      {
        q: "What denial rate should we aim for?",
        a: "Benchmarks vary by specialty and payer mix. We measure your current rate during onboarding and set a realistic improvement target.",
      },
      {
        q: "Will you contact payers directly?",
        a: "Yes. We call payer representatives, use their portals and submit appeals on your behalf.",
      },
    ],
  },
  {
    slug: "worker-compensation",
    title: "Workers' Compensation Billing",
    icon: "helmet",
    short:
      "State compliant billing for work related injuries, including carrier follow up and fee schedule review.",
    lead:
      "Workers' compensation follows its own rules, forms and fee schedules. We bill it correctly so you are paid for injury care.",
    intro: [
      "When an employee is hurt at work, the claim goes to the employer's workers' compensation carrier, not to the patient's health insurance. Each state sets its own fee schedule, reporting forms and deadlines.",
      "ParallaxRCM handles the paperwork that comes with occupational injuries so your clinicians can focus on treatment and return to work planning.",
    ],
    sections: [
      {
        h: "Claim setup and carrier verification",
        p: "We confirm that a claim exists, obtain the claim number, adjuster contact and date of injury, and verify that treatment is authorized. Missing these details at the start is the most common reason workers' compensation bills sit unpaid.",
      },
      {
        h: "State fee schedules and required forms",
        p: "Reimbursement is usually tied to a state fee schedule, and many states require specific forms or medical reports alongside the bill. We apply the correct schedule and attach the supporting reports.",
      },
      {
        h: "Follow up with adjusters",
        p: "Adjusters and carriers move at their own pace. We track every bill, follow up on a regular cadence, and escalate to the dispute process when payment is unreasonably delayed or reduced.",
      },
    ],
    steps: [
      { t: "Intake", d: "Employer, carrier, claim number and injury details are verified at the first visit." },
      { t: "Authorization", d: "Treatment plans are submitted for approval where the state requires it." },
      { t: "Billing", d: "Bills and reports are sent on the correct forms using the state fee schedule." },
      { t: "Follow up and disputes", d: "Unpaid or reduced bills are chased and, if needed, taken through the state dispute process." },
    ],
    benefits: [
      "State specific forms and fee schedules",
      "Adjuster and carrier follow up",
      "Authorization tracking",
      "Lien and attorney coordination",
      "Occupational medicine and orthopedics experience",
      "Dispute and reconsideration support",
    ],
    faqs: [
      {
        q: "Can the patient be billed for a work injury?",
        a: "In most states providers are restricted from balance billing patients for accepted workers' compensation claims. We apply your state's rules before any patient statement is sent.",
      },
      {
        q: "What if the claim is denied by the carrier?",
        a: "We help determine the reason and whether to bill the patient's health plan, appeal the decision or wait for a determination, depending on your state.",
      },
      {
        q: "Do you support multi state practices?",
        a: "Yes. We maintain fee schedule and form requirements for each state where you operate.",
      },
    ],
  },
  {
    slug: "accounts-receivable-in-medical-billing",
    title: "Accounts Receivable Management",
    icon: "ledger",
    short:
      "Disciplined follow up on unpaid claims and patient balances to shorten days in A/R and protect cash flow.",
    lead:
      "Unpaid claims are money you have already earned. Our A/R team works every aging bucket until the balance is resolved.",
    intro: [
      "Accounts receivable is the total owed to your practice by payers and patients. The older a balance gets, the harder it is to collect, and many payers enforce strict timely filing and appeal limits.",
      "We monitor A/R every day, prioritize by age and value, and follow up with a clear next action on every account.",
    ],
    sections: [
      {
        h: "Aging analysis with a plan for each bucket",
        p: "We segment A/R into 0 to 30, 31 to 60, 61 to 90, 91 to 120 and over 120 days. Each bucket has its own playbook, from claim status checks on newer balances to appeals and write off review on older ones.",
      },
      {
        h: "Payer follow up that gets answers",
        p: "Our team uses payer portals and phone calls to get specific claim status, not generic updates. Every contact is logged with a reference number, the representative's information and the promised next step.",
      },
      {
        h: "Patient balance resolution",
        p: "After insurance pays, patient responsibility is billed with clear statements and flexible payment options. We handle questions politely and escalate hardship cases to your practice for review.",
      },
    ],
    steps: [
      { t: "Review", d: "Open claims are aged and ranked by value and risk of expiring." },
      { t: "Contact", d: "We check status with the payer and document every response." },
      { t: "Resolve", d: "Claims are corrected, appealed or escalated based on what the payer says." },
      { t: "Report", d: "You see days in A/R, aging distribution and collections trends each month." },
    ],
    benefits: [
      "Lower days in A/R",
      "Timely filing protection",
      "Clear aging reports",
      "Documented payer contacts",
      "Patient balance follow up",
      "Write off review with your approval",
    ],
    faqs: [
      {
        q: "What is a healthy days in A/R?",
        a: "Many practices target somewhere under 40 days, but the right number depends on specialty and payer mix. We benchmark you against similar practices.",
      },
      {
        q: "Can you clean up an existing backlog?",
        a: "Yes. We start with an A/R assessment, then work the backlog from the oldest recoverable balances forward.",
      },
      {
        q: "Do you write off balances?",
        a: "Never without your approval. We recommend adjustments and give you the supporting detail.",
      },
    ],
  },
  {
    slug: "revenue-cycle-management",
    title: "Revenue Cycle Management",
    icon: "cycle",
    short:
      "End to end management of the full revenue cycle, from patient registration through final payment.",
    lead:
      "Revenue cycle management connects every step between a scheduled visit and a closed balance. We run that whole chain for you.",
    intro: [
      "Revenue cycle management, or RCM, covers registration, eligibility, authorization, coding, claim submission, payment posting, denial management, A/R follow up and patient collections. A weak link anywhere reduces what you collect.",
      "Instead of hiring separate vendors for each step, you get one accountable team and one set of numbers. That makes problems easier to see and faster to fix.",
    ],
    sections: [
      {
        h: "Front end: get it right before the visit",
        p: "Registration accuracy, insurance verification and prior authorization prevent a large share of denials. We check these items before the appointment so the claim starts on solid ground.",
      },
      {
        h: "Middle: coding and claims",
        p: "Charges are captured, coded and submitted on a tight turnaround. Scrubbing and payer rules keep rejections low, and electronic remittances are posted automatically where possible.",
      },
      {
        h: "Back end: collect and learn",
        p: "Denials, A/R and patient balances are worked daily. Key metrics such as net collection rate, denial rate, days in A/R and first pass resolution are reported so you can see what is improving.",
      },
    ],
    steps: [
      { t: "Assess", d: "We audit your current cycle and baseline key metrics." },
      { t: "Onboard", d: "Systems, payers and workflows are connected with a defined go live date." },
      { t: "Operate", d: "Our team runs front, middle and back end tasks with daily accountability." },
      { t: "Optimize", d: "Monthly reviews turn data into process improvements." },
    ],
    benefits: [
      "One partner for the entire cycle",
      "Defined KPIs and targets",
      "Dedicated practice manager",
      "Transparent dashboards",
      "Scalable as you add providers",
      "Lower administrative overhead",
    ],
    faqs: [
      {
        q: "Which metrics do you track?",
        a: "Net collection rate, gross collection rate, denial rate, first pass resolution rate, days in A/R, charge lag and patient collection rate.",
      },
      {
        q: "Can we outsource only part of the cycle?",
        a: "Yes. Some practices start with billing and A/R and add eligibility, authorization or credentialing later.",
      },
      {
        q: "How long does onboarding take?",
        a: "Typically two to four weeks, depending on system access, payer setup and the size of your existing A/R.",
      },
    ],
  },
  {
    slug: "eligibility-verification",
    title: "Eligibility Verification",
    icon: "check",
    short:
      "Insurance and benefit checks before every visit to prevent avoidable denials and surprise patient bills.",
    lead:
      "Confirming coverage before the patient arrives is the cheapest denial prevention there is.",
    intro: [
      "Eligibility and benefit verification confirms that a patient's coverage is active and tells you what it includes: copay, deductible, coinsurance, out of pocket maximum and any authorization requirements.",
      "Skipping this step leads to claims rejected for inactive coverage, wrong plan or missing referrals. We verify ahead of the visit and record the results where your front desk can use them.",
    ],
    sections: [
      {
        h: "Verification before every appointment",
        p: "We check upcoming schedules and verify coverage through payer portals and clearinghouses, usually 48 to 72 hours before the visit. Coverage changes found early give your staff time to contact the patient.",
      },
      {
        h: "Benefits translated into plain notes",
        p: "Our verification notes show the amounts that matter: copay due at check in, remaining deductible, coinsurance, visit limits and whether the service needs authorization.",
      },
      {
        h: "Coordination of benefits",
        p: "When a patient has more than one plan, we identify primary and secondary coverage and update records so claims are routed in the right order.",
      },
    ],
    steps: [
      { t: "Pull the schedule", d: "Upcoming appointments are reviewed each day." },
      { t: "Verify", d: "Coverage and benefits are confirmed with the payer." },
      { t: "Document", d: "Results are entered in your system in a consistent format." },
      { t: "Alert", d: "Problems are flagged so the front desk can act before the visit." },
    ],
    benefits: [
      "Fewer eligibility denials",
      "Accurate patient estimates",
      "Better point of service collections",
      "Secondary insurance detection",
      "Authorization flags",
      "Consistent documentation",
    ],
    faqs: [
      {
        q: "How far in advance do you verify?",
        a: "We verify two to three days ahead for scheduled visits and same day for add ons and walk ins.",
      },
      {
        q: "Can you verify telehealth benefits?",
        a: "Yes. We confirm whether the plan covers telehealth for the service and which place of service and modifiers apply.",
      },
      {
        q: "Does verification guarantee payment?",
        a: "No. A verification reflects coverage at the time of the check. It greatly reduces risk but is not a guarantee of payment.",
      },
    ],
  },
  {
    slug: "prior-authorization",
    title: "Prior Authorization",
    icon: "key",
    short:
      "Authorization requests prepared, submitted and tracked so approved care is paid without delay.",
    lead:
      "Prior authorization protects both the patient and the claim. We take the paperwork and phone time off your clinical staff.",
    intro: [
      "Many payers require approval before certain procedures, imaging, medications or specialist visits. If the authorization is missing or expired, the claim can be denied even when the care was medically necessary.",
      "We identify which services need approval for each payer, assemble the clinical evidence and keep requests moving until a decision arrives.",
    ],
    sections: [
      {
        h: "Know what needs approval",
        p: "Payer requirements change often. We maintain a current view of authorization rules by plan and procedure so requests are not missed and unnecessary ones are not filed.",
      },
      {
        h: "Strong clinical submissions",
        p: "We gather chart notes, test results and diagnosis codes that match the payer's medical policy. Complete submissions are approved faster and need fewer peer to peer calls.",
      },
      {
        h: "Tracking, extensions and appeals",
        p: "Each request is tracked from submission to decision. We monitor expiration dates and units, request extensions in time, and support appeals of denied authorizations.",
      },
    ],
    steps: [
      { t: "Determine", d: "We check whether the planned service requires approval for the patient's plan." },
      { t: "Submit", d: "A complete request with clinical support is sent through the payer's preferred channel." },
      { t: "Follow up", d: "We track status and respond to payer questions quickly." },
      { t: "Record", d: "Authorization numbers, dates and units are attached to the account for billing." },
    ],
    benefits: [
      "Fewer authorization denials",
      "Less staff time on hold",
      "Faster scheduling of procedures",
      "Expiration and unit tracking",
      "Appeal support",
      "Imaging, surgery and drug requests",
    ],
    faqs: [
      {
        q: "Do you handle urgent requests?",
        a: "Yes. Urgent and expedited requests are prioritized and submitted the same day.",
      },
      {
        q: "Can you handle pharmacy prior authorizations?",
        a: "We can support medication authorizations when your clinicians provide the required clinical information.",
      },
      {
        q: "What if an authorization is denied?",
        a: "We review the reason, gather additional documentation and file an appeal or arrange a peer to peer review with your provider.",
      },
    ],
  },
  {
    slug: "virtual-medical-scribe",
    title: "Virtual Medical Scribe",
    icon: "pen",
    short:
      "Trained scribes who document visits in real time so providers spend less time on the chart.",
    lead:
      "Documentation drives both care quality and billing accuracy. Our virtual scribes give you back the hours spent charting.",
    intro: [
      "A virtual medical scribe joins the visit remotely, listens, and writes the clinical note in your EHR following your templates. The provider reviews and signs. Visits stay conversational, and notes are ready sooner.",
      "Complete documentation also supports correct coding. Notes that capture history, exam, data reviewed and decision making make it easier to bill the level of service that was actually provided.",
    ],
    sections: [
      {
        h: "Scribes trained for your specialty",
        p: "We match scribes to your specialty and train them on your templates, terminology and preferences. Emergency, outpatient, ENT, urgent care, nurse and group practice scribe support are available.",
      },
      {
        h: "Secure, compliant workflows",
        p: "Scribes work through secure connections under confidentiality agreements and role based access. Audio and notes follow HIPAA safeguards and your organization's policies.",
      },
      {
        h: "Faster notes, better coding",
        p: "Chart completion times drop, and documentation is structured so coders can capture diagnoses and services accurately. Providers keep final authority over every note.",
      },
    ],
    steps: [
      { t: "Match", d: "We select scribes by specialty and schedule needs." },
      { t: "Train", d: "Scribes learn your EHR templates and provider preferences." },
      { t: "Document", d: "Notes are drafted during or right after each visit." },
      { t: "Review", d: "Providers edit and sign, and quality feedback is shared weekly." },
    ],
    benefits: [
      "Less after hours charting",
      "More face time with patients",
      "Specialty trained scribes",
      "Template and EHR customization",
      "Quality review loop",
      "Flexible full or part time coverage",
    ],
    faqs: [
      {
        q: "Does the scribe replace the provider's judgment?",
        a: "No. The scribe records what the provider says and does. The provider reviews, edits and signs every note.",
      },
      {
        q: "Do patients need to consent?",
        a: "Many practices inform patients and obtain consent according to state law and their own policy. We can supply sample language.",
      },
      {
        q: "Can scribes support telehealth?",
        a: "Yes. Tele scribes join video visits and document in the same way as for in person care.",
      },
    ],
  },
  {
    slug: "patient-billing",
    title: "Patient Billing",
    icon: "wallet",
    short:
      "Clear statements, helpful support and flexible payment options that improve patient collections.",
    lead:
      "Patient responsibility is a growing share of practice revenue. We make billing easy to understand and easy to pay.",
    intro: [
      "With high deductible plans common, patients often owe more after insurance. Confusing statements and slow answers lead to unpaid balances and unhappy patients.",
      "We handle statements, phone and email support, payment plans and follow up with a tone that respects the patient relationship you have built.",
    ],
    sections: [
      {
        h: "Statements people can read",
        p: "Our statements show what was billed, what insurance paid, what was adjusted and what is owed, with plain language and a clear way to pay online, by phone or by mail.",
      },
      {
        h: "Responsive patient support",
        p: "Patients with questions reach a billing specialist who can explain charges and explanation of benefits documents. Quick, courteous answers resolve most balances sooner.",
      },
      {
        h: "Payment plans and respectful follow up",
        p: "We set up payment plans within the limits you define and follow a graduated reminder schedule. Accounts are escalated to you before any outside collection step is considered.",
      },
    ],
    steps: [
      { t: "Confirm responsibility", d: "We wait for insurance to finalize and verify the patient balance." },
      { t: "Send statements", d: "Clear statements go out by mail and electronic channels." },
      { t: "Support", d: "Patients get answers and payment options." },
      { t: "Follow up", d: "Reminders continue on a defined schedule until the balance is resolved." },
    ],
    benefits: [
      "Plain language statements",
      "Online payment options",
      "Payment plan setup",
      "Billing support line",
      "Insurance refund and credit balance review",
      "Practice approved escalation rules",
    ],
    faqs: [
      {
        q: "Will patients know who we are?",
        a: "Statements and communications carry your practice name and contact details, with ParallaxRCM listed as the billing office.",
      },
      {
        q: "Do you send accounts to collections?",
        a: "Only if you approve. We prefer to resolve balances directly and keep patients with your practice.",
      },
      {
        q: "Can you handle credit balances?",
        a: "Yes. We review credit balances and issue refunds to patients or payers according to law and your policy.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    icon: "signal",
    short:
      "Websites, search visibility and patient acquisition campaigns built specifically for healthcare practices.",
    lead:
      "A full schedule begins with being found. We help practices reach local patients online and turn visits into appointments.",
    intro: [
      "Patients search for care on their phones, compare reviews and choose in minutes. A fast, clear website and a strong local presence are now part of how a practice fills its schedule.",
      "Our healthcare marketing team builds websites, manages search and local listings, and runs advertising with an eye on compliance and measurable results.",
    ],
    sections: [
      {
        h: "Websites built for patients",
        p: "We design and build fast, mobile friendly practice websites with clear service pages, provider profiles, online scheduling links and accessible design. Custom builds and CMS based sites are both available.",
      },
      {
        h: "Search and local visibility",
        p: "Search engine optimization, Google Business Profile management and local citations help nearby patients find you. We write helpful content that answers the questions patients actually ask.",
      },
      {
        h: "Advertising and reputation",
        p: "We manage search and social advertising, track calls and form submissions, and help you request and respond to reviews in a way that protects patient privacy.",
      },
    ],
    steps: [
      { t: "Discover", d: "We review your audience, services, competitors and goals." },
      { t: "Build", d: "Website, listings and tracking are set up or improved." },
      { t: "Promote", d: "Content and campaigns bring qualified patients to your site." },
      { t: "Measure", d: "Calls, bookings and cost per new patient are reported monthly." },
    ],
    benefits: [
      "Website design and development",
      "Local and organic search",
      "Paid search and social ads",
      "Review management",
      "Call and form tracking",
      "Privacy aware messaging",
    ],
    faqs: [
      {
        q: "Is healthcare marketing different from regular marketing?",
        a: "Yes. Patient privacy, advertising rules and the sensitivity of health topics all shape what is appropriate. We build campaigns with those limits in mind.",
      },
      {
        q: "Do you sell marketing separately from billing?",
        a: "Yes. You can use marketing alone or alongside our revenue cycle services.",
      },
      {
        q: "How soon will we see results?",
        a: "Paid campaigns can start generating inquiries within weeks. Search visibility typically builds over several months.",
      },
    ],
  },
];

export const services = baseServices.map((s) => {
  const x = serviceExtras[s.slug] || {};
  return { ...s, ...x, faqs: [...s.faqs, ...(x.faqsMore || [])] };
});

export const getService = (slug) => services.find((s) => s.slug === slug);
