// Legal entity details shown on public pages (SSM registration, Bayarcash PCA-2026-3511).
export const company = {
  name: 'Developers Hub Sdn. Bhd.',
  registration: '202001019928 / 1376248-V',
  phone: '011-6269 6173',
  phoneHref: 'tel:+601162696173',
  email: 'support@gatherhub.app',
  address: [
    '37A, Jalan Harmonium 23/13',
    'Taman Desa Tebrau',
    '81100 Johor Bahru',
    'Johor, Malaysia',
  ],
} as const

export const operator = `${company.name} (${company.registration})`
