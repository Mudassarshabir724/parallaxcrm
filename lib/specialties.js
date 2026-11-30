// Each specialty has an intro and four billing focus areas.
export const specialties = [
  {
    slug: "ambulatory-surgery-center-billing",
    name: "Ambulatory Surgery Center",
    intro:
      "ASCs bill a facility fee for the use of the operating room, staff and supplies, separate from the surgeon's professional fee. Payment rules differ by payer and by procedure.",
    points: [
      ["Facility fee accuracy", "Procedures are matched to each payer's ASC payment groups and covered procedure lists so the facility claim reflects the correct rate."],
      ["Implants and supplies", "High cost implants and devices are billed according to each contract, whether carved out or bundled."],
      ["Discontinued procedures", "Modifiers 73 and 74 are applied correctly when a procedure is stopped before or after anesthesia begins."],
      ["Multiple procedure rules", "Reductions for multiple procedures are applied and verified against contracted payments."],
    ],
  },
  {
    slug: "mental-health-medical-billing",
    name: "Mental Health",
    intro:
      "Behavioral health billing depends on time based codes, session limits and varied provider types. Small documentation gaps can cause large denials.",
    points: [
      ["Time based psychotherapy codes", "Codes such as 90832, 90834 and 90837 are selected by documented session length."],
      ["Authorization and visit limits", "We track authorized sessions and renewals so care is not interrupted by a payer limit."],
      ["Telehealth rules", "Place of service, modifiers and state licensure requirements are applied to virtual sessions."],
      ["Mixed provider types", "Billing and credentialing support for psychologists, LCSWs, LPCs, MFTs and supervised clinicians."],
    ],
  },
  {
    slug: "internal-medicine-medical-billing",
    name: "Internal Medicine",
    intro:
      "Internists manage complex, chronic patients across many visit types. Billing success depends on choosing the right evaluation and management level and capturing every billable service.",
    points: [
      ["E/M level selection", "Visits are coded using medical decision making or total time, in line with current guidelines."],
      ["Preventive and problem visits", "Modifier 25 is used appropriately when a problem is addressed during a preventive visit."],
      ["Chronic care programs", "Chronic care management and annual wellness visits are captured with the required documentation."],
      ["Risk adjustment", "Diagnoses are documented and coded to reflect patient complexity for value based contracts."],
    ],
  },
  {
    slug: "allergy-and-immunology-medical-billing",
    name: "Allergy and Immunology",
    intro:
      "Allergy practices bill many small, unit based services such as tests and immunotherapy doses. Counting units correctly is the difference between full payment and a denial.",
    points: [
      ["Allergy testing units", "Percutaneous and intradermal tests, such as 95004 and 95024, are billed by the number of tests performed."],
      ["Immunotherapy preparation", "Antigen preparation, such as 95165, is billed per dose and supported by vial records."],
      ["Injection services", "Single and multiple injection codes are used correctly with or without antigen supply."],
      ["Medical necessity", "Diagnosis codes are linked to tests and treatments to meet payer policies."],
    ],
  },
  {
    slug: "pathology-medical-billing",
    name: "Pathology",
    intro:
      "Pathology billing splits work between professional interpretation and technical lab services, with different rules for hospital and independent labs.",
    points: [
      ["Professional and technical components", "Modifiers 26 and TC are used to bill the correct component for your arrangement."],
      ["Surgical pathology coding", "Specimen levels such as 88305 are coded from the gross and microscopic documentation."],
      ["Client and direct billing", "We manage billing to facilities, patients and payers according to state and payer rules."],
      ["Laboratory compliance", "CLIA certification and test specific payer policies are checked before billing."],
    ],
  },
  {
    slug: "pain-management-medical-billing",
    name: "Pain Management",
    intro:
      "Interventional pain care is closely reviewed by payers. Strong documentation and exact procedure details protect your claims.",
    points: [
      ["Injection coding", "Epidural, facet and joint injections are coded by level, laterality and guidance method."],
      ["Medical necessity policies", "Local and payer policies are checked for conservative care history and diagnostic requirements."],
      ["Radiofrequency ablation", "Prerequisite diagnostic blocks and repeat limits are tracked before treatment is scheduled."],
      ["Drug testing", "Presumptive and definitive testing are documented and billed according to payer limits."],
    ],
  },
  {
    slug: "oncology-medical-billing",
    name: "Oncology",
    intro:
      "Oncology combines high cost drugs, complex regimens and heavy authorization requirements. Small unit errors can mean large losses.",
    points: [
      ["Chemotherapy administration", "Infusion and injection codes are chosen by drug type, time and sequence."],
      ["Drug billing", "HCPCS J codes, NDCs and units are matched to what was administered."],
      ["Waste reporting", "Modifiers JW and JZ are applied to discarded and zero waste drug lines as required."],
      ["Authorizations and trials", "Regimen approvals and clinical trial billing are tracked separately and carefully."],
    ],
  },
  {
    slug: "psychiatry-medical-billing",
    name: "Psychiatry",
    intro:
      "Psychiatrists often combine medication management with therapy in a single visit. Coding both correctly requires attention to time and documentation.",
    points: [
      ["E/M with psychotherapy add on", "Add on codes such as 90833, 90836 and 90838 are billed with the right primary service."],
      ["Diagnostic evaluations", "Initial evaluations such as 90792 are separated from follow up visits."],
      ["Telepsychiatry", "Modifiers, place of service and cross state licensing are managed for remote visits."],
      ["Collaborative care", "Collaborative care management codes are tracked with required time and registry documentation."],
    ],
  },
  {
    slug: "obstetrics-and-gynecology-medical-billing",
    name: "Obstetrics and Gynecology",
    intro:
      "OB/GYN billing revolves around the global obstetric package and the many exceptions to it. Tracking the whole pregnancy is essential.",
    points: [
      ["Global obstetric package", "Packages such as 59400, 59510 and 59610 are billed with prenatal, delivery and postpartum care tracked together."],
      ["Partial and transferred care", "When a patient arrives late or leaves early, we bill the right split of services."],
      ["Well woman and problem visits", "Modifier 25 is used when a problem is managed alongside routine care."],
      ["Ultrasound and procedures", "Ultrasounds and in office procedures are coded with medical necessity linked to diagnoses."],
    ],
  },
  {
    slug: "neurology-medical-billing",
    name: "Neurology",
    intro:
      "Neurology billing mixes cognitive visits, diagnostic testing and injectable drugs, each with its own rules for units and authorization.",
    points: [
      ["EEG and nerve studies", "EEG and EMG and nerve conduction studies are billed by study type and number of nerves tested."],
      ["Botulinum toxin", "Drug codes, units and chemodenervation procedure codes are matched to documented sites."],
      ["Sleep studies", "Home and facility sleep testing is billed with required interpretation and authorization."],
      ["Imaging authorization", "Advanced imaging requests are prepared with the clinical support that benefit managers expect."],
    ],
  },
  {
    slug: "podiatry-medical-billing",
    name: "Podiatry",
    intro:
      "Podiatry sits between routine and medical care. Payers often exclude routine foot care unless specific clinical findings are documented.",
    points: [
      ["Routine foot care rules", "Medicare class findings and Q modifiers are documented to support covered services."],
      ["Nail and skin procedures", "Debridement and paring services, such as 11720 and 11721, are coded by number of nails."],
      ["Diabetic foot care", "Systemic conditions and risk categories are linked to services that qualify for coverage."],
      ["Surgical and DME billing", "Procedures, global periods and orthotic or DME claims are managed with correct modifiers."],
    ],
  },
  {
    slug: "pediatric-medical-billing",
    name: "Pediatric",
    intro:
      "Pediatric billing is driven by preventive visits, vaccines and age specific codes, along with Medicaid and vaccine program rules.",
    points: [
      ["Preventive visit coding", "Age based preventive codes are billed with modifier 25 when a sick visit happens at the same time."],
      ["Vaccines", "Vaccine product and administration codes are matched, including counseling based codes where payers allow."],
      ["Vaccine program billing", "Vaccines for Children program supply and administration fees are handled separately."],
      ["Screenings", "Developmental, behavioral and other screenings are billed with the proper instruments and units."],
    ],
  },
  {
    slug: "gastroenterology-medical-billing",
    name: "Gastroenterology",
    intro:
      "A screening colonoscopy can become diagnostic mid procedure, and payers treat those cases differently. Getting that handoff right is central to GI billing.",
    points: [
      ["Screening versus diagnostic", "Modifier PT and payer specific rules are applied when a screening turns diagnostic."],
      ["Endoscopy code families", "Codes are selected by the most extensive procedure performed, such as biopsy or polypectomy."],
      ["Anesthesia coordination", "Billing is aligned with anesthesia providers and facility claims for the same case."],
      ["Pathology links", "Pathology findings are tied back to the procedure claim for proper diagnosis coding."],
    ],
  },
  {
    slug: "cardiology-medical-billing",
    name: "Cardiology",
    intro:
      "Cardiology blends office visits, in office diagnostics and procedures. Component billing and frequent authorization requirements add complexity.",
    points: [
      ["Global and split billing", "Echocardiograms and stress tests are billed global, professional or technical depending on ownership of the equipment."],
      ["Monitoring and devices", "Holter, event monitor and device interrogation services are billed with required time periods."],
      ["Catheterization and interventions", "Procedure families are coded with the full set of services performed."],
      ["Authorizations", "Advanced imaging and nuclear studies are authorized before scheduling."],
    ],
  },
  {
    slug: "anesthesia-medical-billing",
    name: "Anesthesia",
    intro:
      "Anesthesia is paid by a formula of base units, time units and modifying units, multiplied by a conversion factor. Accurate time and modifiers are everything.",
    points: [
      ["Unit calculation", "Base, time and modifying units are calculated from the anesthesia record and verified against payment."],
      ["Time documentation", "Start and stop times are checked for completeness before claims are filed."],
      ["Provider modifiers", "Modifiers such as AA, QK, QY and QZ reflect who performed or supervised the care."],
      ["Physical status", "ASA physical status modifiers are applied where payers recognize them."],
    ],
  },
  {
    slug: "radiology-medical-billing",
    name: "Radiology",
    intro:
      "Radiology revenue depends on correct component billing and on authorizations that are often managed by outside benefit managers.",
    points: [
      ["Professional and technical billing", "Modifiers 26 and TC are applied to match your ownership and reading arrangements."],
      ["Authorization through benefit managers", "Radiology benefit manager approvals are confirmed before the exam."],
      ["Contrast and add on codes", "Contrast, bilateral and add on services are coded from the order and report."],
      ["Report completeness", "Reports are checked for the clinical indication and findings that support medical necessity."],
    ],
  },
  {
    slug: "ophthalmology-medical-billing",
    name: "Ophthalmology",
    intro:
      "Eye practices bill both medical and routine vision services, and payers keep the two separate. Choosing the right benefit is the first step.",
    points: [
      ["Medical versus vision plans", "Visits are routed to medical or vision coverage depending on the reason for the exam."],
      ["Eye visit codes", "Eye exam codes and general E/M codes are selected according to documentation and payer policy."],
      ["Surgery and global periods", "Cataract and other surgeries are billed with the correct modifiers and global periods."],
      ["Diagnostic imaging", "Testing such as optical coherence tomography is linked to supporting diagnoses and frequency limits."],
    ],
  },
  {
    slug: "orthopedic-medical-billing",
    name: "Orthopedic",
    intro:
      "Orthopedic billing is shaped by global surgical periods, implants, injuries from work or accidents, and heavy use of modifiers.",
    points: [
      ["Global periods", "Zero, ten and ninety day global periods are tracked so follow up visits are billed or bundled correctly."],
      ["Surgical modifiers", "Modifiers such as 57, 58 and 79 are used to separate decisions for surgery, staged and unrelated procedures."],
      ["Fracture care and injections", "Fracture treatment and joint injections are coded with supplies and imaging guidance where applicable."],
      ["Injury related claims", "Workers' compensation, auto and liability cases are billed through the right carrier."],
    ],
  },
  {
    slug: "urology-medical-billing",
    name: "Urology",
    intro:
      "Urology includes frequent in office procedures and expensive injectable drugs, both of which need exact documentation.",
    points: [
      ["In office procedures", "Cystoscopy, biopsy and similar services are coded from procedure notes and supplies used."],
      ["Stone treatment", "Lithotripsy and stent related services are coded with the correct laterality and sessions."],
      ["Injectable drugs", "Drug codes and units for common urologic injectables are matched to administration records."],
      ["Lab and pathology coordination", "PSA and pathology services are linked to diagnoses and ordering providers."],
    ],
  },
  {
    slug: "urgent-care-medical-billing",
    name: "Urgent Care",
    intro:
      "Urgent care combines high volume, many payers and a mix of visits and procedures. Speed and accuracy have to go together.",
    points: [
      ["E/M levels and procedures", "Visit levels and procedures billed on the same day use modifier 25 where supported."],
      ["Place of service", "Place of service 20 and payer enrollment as an urgent care facility are verified."],
      ["After hours and supplies", "After hours services, supplies and in house medications are billed according to each payer."],
      ["Occupational medicine", "Employer paid visits and workers' compensation cases are separated from insurance billing."],
    ],
  },
  {
    slug: "dermatology-medical-billing",
    name: "Dermatology",
    intro:
      "Dermatology covers both medical and cosmetic care, with a heavy mix of procedures. Separating them cleanly keeps claims compliant.",
    points: [
      ["Medical versus cosmetic", "Cosmetic services are identified and billed to the patient while medical services go to insurance."],
      ["Biopsy and destruction coding", "Biopsy, destruction and excision codes are chosen by method, size and site."],
      ["Mohs surgery", "Staged Mohs procedures are billed by stage and site with pathology documentation."],
      ["Edits and modifiers", "National Correct Coding Initiative edits are reviewed so modifiers 25 and 59 are used only when supported."],
    ],
  },
  {
    slug: "wound-care-medical-billing",
    name: "Wound Care",
    intro:
      "Wound care claims are often reviewed for medical necessity and measurement detail. Documentation is the foundation.",
    points: [
      ["Debridement coding", "Debridement is coded by depth and surface area, using wound measurements from the note."],
      ["Skin substitutes", "Product codes, units and wastage are matched to payer coverage policies."],
      ["Hyperbaric oxygen", "Covered conditions and session counts are tracked for authorization and billing."],
      ["Documentation standards", "Measurements, wound history and treatment response are verified to support continued care."],
    ],
  },
  {
    slug: "nephrology-medical-billing",
    name: "Nephrology",
    intro:
      "Nephrology includes monthly dialysis management, chronic kidney disease visits and transplant care, each billed by different rules.",
    points: [
      ["Monthly dialysis management", "ESRD related monthly services are billed by patient age and number of face to face visits."],
      ["Chronic kidney disease visits", "Office and hospital visits are coded to the stage and complications documented."],
      ["Vascular access", "Access creation and maintenance procedures are billed with correct site and laterality."],
      ["Transplant coordination", "Pre and post transplant services are tracked across facilities and payers."],
    ],
  },
];

export const getSpecialty = (slug) => specialties.find((s) => s.slug === slug);

export const specialtyFaqs = (name) => [
  {
    q: `Do you have coders who understand ${name.toLowerCase()} billing?`,
    a: `Yes. We assign billers and coders with experience in ${name.toLowerCase()} and give them specialty specific audits and payer rules.`,
  },
  {
    q: "Will you work inside our existing system?",
    a: "Yes. We work in your EHR and practice management software, so your workflows and records stay in one place.",
  },
  {
    q: `Can you help reduce denials for ${name.toLowerCase()} claims?`,
    a: "Yes. We review denial patterns, fix their causes in coding and front end workflows, and appeal denials that should have been paid.",
  },
  {
    q: "Do you support practices of every size?",
    a: "Yes. We work with solo providers, small groups and larger multi location organizations, and scale the team to your volume.",
  },
  {
    q: "How do we get started?",
    a: "Contact us for a free review of your current billing. We will show where revenue may be leaking and propose a plan and timeline.",
  },
];
