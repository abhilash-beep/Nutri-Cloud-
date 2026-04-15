export const initialLicenses = [
  { 
    id: '1', 
    name: 'FSSAI License', 
    status: 'active', 
    expiry: '2026-12-15', 
    description: 'Food Safety and Standards Authority of India registration.', 
    kitchen: 'Koregaon Park Kitchen',
    pdfUrl: 'https://www.fssai.gov.in/cms/food-safety-and-standards-regulations.php',
    renewalUrl: 'https://foscos.fssai.gov.in/'
  },
  { 
    id: '2', 
    name: 'GST Registration', 
    status: 'active', 
    expiry: 'N/A', 
    description: 'Goods and Services Tax registration for business operations.', 
    kitchen: 'All Kitchens',
    pdfUrl: 'https://www.gst.gov.in/',
    renewalUrl: 'https://www.gst.gov.in/'
  },
  { 
    id: '3', 
    name: 'Fire NOC', 
    status: 'pending', 
    expiry: '2026-05-20', 
    description: 'No Objection Certificate from the Fire Department.', 
    kitchen: 'Baner Tech Hub',
    pdfUrl: '#',
    renewalUrl: 'https://maharashtrafireservice.gov.in/'
  },
  { 
    id: '4', 
    name: 'Trade License', 
    status: 'expired', 
    expiry: '2026-03-01', 
    description: 'Municipal license to carry out trade in the local area.', 
    kitchen: 'Kothrud Central',
    pdfUrl: '#',
    renewalUrl: 'https://pmc.gov.in/en/trade-license'
  },
  { 
    id: '5', 
    name: 'Health Trade License', 
    status: 'required', 
    expiry: 'N/A', 
    description: 'Mandatory health clearance for food establishments.', 
    kitchen: 'Viman Nagar Cloud',
    pdfUrl: '#',
    renewalUrl: 'https://pmc.gov.in/en/health-department'
  },
];

export const kitchens = [
  'Koregaon Park Kitchen',
  'Baner Tech Hub',
  'Viman Nagar Cloud',
  'Kothrud Central',
  'Hinjewadi IT Kitchen',
  'All Kitchens'
];
