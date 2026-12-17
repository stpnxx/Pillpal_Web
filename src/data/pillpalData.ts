export interface CareSyncMode {
  id: 'view_only' | 'monitor' | 'full_caregiver';
  label: string;
  tagline: string;
  description: string;
  permissions: string[];
}

export const ALL_CARESYNC_PERMISSIONS = [
  'View care recipient profile',
  'View medication schedule',
  'Receive missed-dose alerts',
  'Receive repeated missed-dose alerts',
  'Receive refill alerts',
  'View selected adherence insights',
  'View dose logs & history',
  'Manage medications & schedules',
] as const;

export const CARESYNC_MODES: CareSyncMode[] = [
  {
    id: 'view_only',
    label: 'View Only',
    tagline: 'Light visibility for trusted caregivers',
    description:
      'Ideal when a caregiver simply needs to check the current medication list and schedule without receiving alerts or making changes.',
    permissions: [
      'View care recipient profile',
      'View medication schedule',
    ],
  },
  {
    id: 'monitor',
    label: 'Monitor',
    tagline: 'Proactive alerts & adherence insights',
    description:
      'Adds real-time missed-dose, repeated missed-dose, and low-refill push notifications plus selected adherence insights—still read-only.',
    permissions: [
      'View care recipient profile',
      'View medication schedule',
      'Receive missed-dose alerts',
      'Receive repeated missed-dose alerts',
      'Receive refill alerts',
      'View selected adherence insights',
    ],
  },
  {
    id: 'full_caregiver',
    label: 'Full Caregiver',
    tagline: 'Coordinated hands-on care',
    description:
      'Grants full permission to log doses on behalf of the care recipient, manage medications and schedules, and track expenses with full actor attribution.',
    permissions: [...ALL_CARESYNC_PERMISSIONS],
  },
];

export interface MedicationFormItem {
  name: string;
  unitHint: string;
  category: 'oral' | 'liquid' | 'topical' | 'specialized';
  summary: string;
}

export const MEDICATION_FORMS: MedicationFormItem[] = [
  { name: 'Tablet', unitHint: 'tablet', category: 'oral', summary: 'Standard scored or coated oral tablets.' },
  { name: 'Capsule', unitHint: 'capsule', category: 'oral', summary: 'Hard-shell or softgel capsules.' },
  { name: 'Syrup', unitHint: 'mL', category: 'liquid', summary: 'Measured liquid oral solutions.' },
  { name: 'Suspension', unitHint: 'mL', category: 'liquid', summary: 'Shake-well liquid concentrations.' },
  { name: 'Drops', unitHint: 'drop', category: 'liquid', summary: 'Eye, ear, or oral precision drops.' },
  { name: 'Injection', unitHint: 'vial / syringe', category: 'specialized', summary: 'Scheduled or PRN injectable doses.' },
  { name: 'Cream', unitHint: 'dose', category: 'topical', summary: 'Topical dermatological creams.' },
  { name: 'Ointment', unitHint: 'dose', category: 'topical', summary: 'Protective topical ointments.' },
  { name: 'Inhaler', unitHint: 'puff / actuation', category: 'specialized', summary: 'Metered-dose and dry-powder inhalers.' },
  { name: 'Patch', unitHint: 'patch', category: 'topical', summary: 'Transdermal timed-release patches.' },
  { name: 'Powder', unitHint: 'sachet', category: 'oral', summary: 'Dissolvable oral sachets & powders.' },
  { name: 'Suppository', unitHint: 'suppository', category: 'specialized', summary: 'Targeted suppository formulations.' },
  { name: 'Other', unitHint: 'dose', category: 'specialized', summary: 'Custom regimens & specialty forms.' },
];

export const INSTALL_STEPS = [
  {
    step: '01',
    title: 'Download the Android APK',
    summary:
      'Tap the Download APK button on your Android phone to fetch the latest signed release directly from GitHub Releases.',
    tip: 'Works on Android 8.0+ devices. File size is typically under 30 MB.',
  },
  {
    step: '02',
    title: 'Allow Install from Unknown Sources',
    summary:
      'When Android prompts you, open Settings and enable "Allow from this source" for your browser or file manager.',
    tip: 'You can turn this toggle back off right after PillPal finishes installing.',
  },
  {
    step: '03',
    title: 'Install, Sign In & Enable Alerts',
    summary:
      'Tap Install, open PillPal, create your account, and allow notifications so scheduled dose and CareSync alerts arrive on time.',
    tip: 'Both care recipients and caregivers use the same PillPal app.',
  },
] as const;
