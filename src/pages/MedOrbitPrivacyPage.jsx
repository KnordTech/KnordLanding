import { PolicyLayout } from './PrivacyPage.jsx';

// MedOrbit privacy policy (web app and mobile app). DRAFT wording for legal review before the app-store submission.
// Keep it consistent with the app-store privacy answers: location only at check-in / check-out, no advertising tracking.
const SECTIONS = [
  {
    id: 'who-we-are',
    title: '1. About MedOrbit and this policy',
    body: [
      'MedOrbit is a hospital growth and patient relationship platform made by Knord Technologies (“Knord”, “we”, “us”), an India-based software company. It includes the MedOrbit web application and the MedOrbit mobile app for Android and iPhone.',
      'Hospitals use MedOrbit to manage patient enquiries, referrals from doctors, appointments, communication and their field teams. This policy explains what personal data MedOrbit handles, why, and the choices people have.',
    ],
  },
  {
    id: 'roles',
    title: '2. Who is responsible for your data',
    body: [
      'Each hospital decides why and how personal data of its patients, enquirers, referring practitioners and staff is processed in MedOrbit. Under India’s Digital Personal Data Protection Act 2023, the hospital is the Data Fiduciary, and Knord is its Data Processor: we process that data only on the hospital’s instructions and under a contract with it.',
      'If you are a patient or enquirer, the hospital’s own privacy notice, shown when your consent is taken or sent to you as a link, applies first, and the hospital’s grievance officer is your first point of contact.',
      'Knord is responsible for data it collects for its own purposes, such as enquiries on this website (see our main Data Privacy Policy at /privacy) and support requests sent to us directly.',
    ],
  },
  {
    id: 'data',
    title: '3. What data MedOrbit handles',
    bullets: [
      'Patients and enquirers: name, mobile number, email, city or PIN code, preferred language, the department or service asked about, appointment details, consent records for each purpose, messages and call notes about appointments, and where the enquiry came from (for example a doctor’s referral or an ad campaign). MedOrbit is not meant for diagnoses, test results or clinical notes, and staff are asked not to enter them.',
      'Referring practitioners: name, registration number and council, speciality, clinic name and address, contact details, preferred language and referral counts.',
      'Hospital staff: name, work email, role, team, territories, sign-in records, and for field staff the visits they plan and record.',
      'Field visit location: when a field executive taps Check in or Check out for a visit, the app records the location, time, accuracy and device at that moment. Location is never collected in the background or between visits.',
      'Technical data: sign-in and security logs, device type and app version, needed to keep the service secure and working.',
    ],
  },
  {
    id: 'mobile-app',
    title: '4. The MedOrbit mobile app',
    bullets: [
      'Location: used only while the app is open, at check-in and check-out of a visit, after the user has seen a notice explaining it. Background location is switched off in the app itself.',
      'Face ID or fingerprint unlock (optional): handled by your phone. MedOrbit never receives your fingerprint or face data.',
      'Speaker: used to read the consent notice aloud to a patient, if the user chooses.',
      'No advertising: the app has no advertising, no advertising identifiers and no third-party tracking, and we do not sell data.',
    ],
  },
  {
    id: 'use',
    title: '5. How the data is used',
    bullets: [
      'To arrange and confirm appointments, send reminders and follow up, with the patient’s consent for each purpose',
      'To book appointments in the hospital’s information system and record attendance confirmed by it',
      'To track referrals from doctors as factual attribution (never to calculate any payment to doctors)',
      'To plan and verify field visits by the hospital’s staff',
      'To produce reports for the hospital’s management',
      'To keep MedOrbit secure, prevent misuse and meet legal obligations',
    ],
  },
  {
    id: 'sharing',
    title: '6. Who data is shared with',
    bullets: [
      'The hospital that uses MedOrbit, and only the staff whose role needs it',
      'Services the hospital connects under its own accounts: its hospital information system (for example Mednet), WhatsApp Business Platform by Meta (for messages a patient agreed to receive), Meta and Google lead forms, and its payment gateway',
      'Knord’s service providers that host and back up MedOrbit in India, and an email service for staff invitations, all bound by confidentiality and data-protection terms',
      'Authorities, where the law requires it',
    ],
    after: ['We do not sell personal data, and we do not use it for advertising or to train artificial-intelligence models.'],
  },
  {
    id: 'storage',
    title: '7. Where data is stored and how it is protected',
    body: [
      'MedOrbit data is stored on servers in India, and encrypted backups are kept in India. Each hospital has its own encrypted database. Data is encrypted in transit and at rest, staff sign in with two-step verification, access depends on each person’s role, and important actions are recorded in an audit trail.',
    ],
  },
  {
    id: 'retention',
    title: '8. How long data is kept',
    body: [
      'Each hospital sets how long each kind of record is kept, in line with its legal obligations. When that period ends, MedOrbit deletes the data, unless it is under a legal hold. When a hospital stops using MedOrbit, its data is returned to it and then deleted, including from backups as they expire.',
    ],
  },
  {
    id: 'rights',
    title: '9. Your rights and choices',
    bullets: [
      'Patients and enquirers: you can ask the hospital to access, correct or erase your data, withdraw any consent (as easily as you gave it, for example by replying STOP to a WhatsApp message or using the link the hospital sends you), or raise a grievance. Contact the hospital’s grievance officer named in its notice.',
      'Staff and referring practitioners: you can ask your hospital, or us, to access, correct or delete your data.',
      'If a grievance is not resolved, you may complain to the Data Protection Board of India.',
    ],
  },
  {
    id: 'delete-account',
    title: '10. Deleting a MedOrbit account',
    body: [
      'Staff and referring practitioners can ask for their MedOrbit account and its personal data to be deleted. Email hello@knordtechnologies.com with the subject “Delete my MedOrbit account”, from the email address used to sign in, and include the hospital code. We confirm the request with you and the hospital, and delete the account within 30 days.',
      'Some records may be kept where the hospital must keep them by law, for example audit records or records of a patient’s consent; they are no longer linked to an active account and are deleted when their retention period ends.',
    ],
  },
  {
    id: 'children',
    title: '11. Children',
    body: [
      'MedOrbit accounts are only for adults working for or with a hospital. Where a hospital records an enquiry about a child, the hospital is responsible for obtaining the consent of a parent or lawful guardian.',
    ],
  },
  {
    id: 'changes',
    title: '12. Changes to this policy',
    body: ['We may update this policy. The “Last updated” date above changes when we do, and hospitals are told about material changes.'],
  },
  {
    id: 'contact',
    title: '13. Contact',
    bullets: [
      'Knord Technologies, India',
      'Email: hello@knordtechnologies.com (privacy questions and account deletion)',
      'Patients: please contact your hospital’s grievance officer first',
    ],
  },
];

export default function MedOrbitPrivacyPage() {
  return (
    <PolicyLayout
      docTitle="MedOrbit Privacy Policy — Knord Technologies"
      title="MedOrbit Privacy Policy"
      lastUpdated="1 December 2026"
      intro="How the MedOrbit web application and mobile app handle personal data of patients, referring practitioners and hospital staff."
      sections={SECTIONS}
    />
  );
}
