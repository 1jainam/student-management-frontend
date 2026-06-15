// Dummy data generators for dashboard tables/charts.
// Replace these with real API calls later (see laravel_dashboard_api.md).

const names = [
  'Naushad Ahmad','Deepak Kumar','Jenisha R','Mohammed Hashir','Vattayutham M','Nisarudeen Ibrahim',
  'Suthar Hiteshkumar Lilabhai','Nagoor Meeran Ismail','Karthik S','Retheesh Kumar G','Ndintume Okaile',
  'Binku Sawant Singh','Atul Potdukhe','Ganesh Kumar Gangadharan Pillai','Mirkar Muzammil Hasan',
  'Chinnirathod','Ratna Kowtilya Ande','Mushindasha Moses','Katrina Ngondjodhi Hangolo',
  'Dipakkumar Prajapati','Petronella J Dausas','Rahul Sharma','Priya Patel','Amit Verma',
  'Sneha Joshi','Vikram Singh','Ananya Iyer','Rohit Mehta','Pooja Nair','Arjun Reddy',
]

function pad(n) { return String(n).padStart(7, '0') }

function randomDate() {
  const day = 1 + Math.floor(Math.random() * 12)
  return `${day < 10 ? '0' + day : day} Jun 2026`
}

function genRows(count, withMobile = true) {
  const rows = []
  for (let i = 0; i < count; i++) {
    const name = names[i % names.length]
    rows.push({
      name,
      id: `123${pad(300 + i)}`.slice(0, 7),
      email: `${name.toLowerCase().replace(/\s+/g, '')}${i}@gmail.com`,
      mobile: withMobile ? `9${Math.floor(100000000 + Math.random() * 899999999)}` : undefined,
      date: randomDate(),
    })
  }
  return rows
}

// 100+ rows for each pending table
export const pendingEmailVerification = genRows(110, true)
export const pendingProfileApprovals = genRows(105, false)
export const pendingProfileSubmission = genRows(120, true)

// Sales dashboard stat cards
export const salesStats = [
  { title: 'TOTAL CLAIMS', value: 0 },
  { title: 'NEW STUDENT REVENUE', value: 0 },
  { title: 'INSTALLMENTS REVENUE', value: 0 },
  { title: 'TOTAL LEADS', value: 0 },
]

// Service dashboard
export const examRequestData = [
  { month: 'Jun 2026', uploads: 2, requests: 4093, answers: 868, pending: 2551 },
]

export const examChartData = [
  { name: 'Jun 2026', Requests: 4093, Uploads: 2, Answers: 868, Pending: 2551 },
]

export const ticketsStats = [
  { title: 'PENDING', value: 25, bg: '#fef5e4' },
  { title: 'IN-PROGRESS', value: 6, bg: '#e3f2fd' },
  { title: 'COMPLETED', value: 139, bg: '#e0f5f2' },
  { title: 'CLAIMED TICKET PENDING COUNT', value: 80, bg: '#fde8e4' },
]

export const evaluationStats = {
  totalEvaluation: 864,
  totalCompleted: 2,
  totalPending: 862,
}

export const evaluationPieData = [
  { name: 'Total Completed Answer Sheets', value: 2, color: '#0ab39c' },
  { name: 'Total Pending', value: 862, color: '#f7b84b' },
]

export const learningDeliveryStats = [
  { title: 'TOTAL LECTURES UPLOADED', value: 0 },
  { title: 'PPTS UPLOADED', value: 0 },
  { title: 'READING NOTES UPLOADED', value: 0 },
  { title: 'E-BOOKS UPLOADED', value: 0 },
]

export const examPapersOverview = [
  { title: 'ACTIVE PAPER SUBJECTS', value: 0 },
  { title: 'DEACTIVATED PAPER SUBJECTS', value: 0 },
]

// Accounts dashboard
export const accountsStats = [
  { title: 'REFERRAL CREDITS', value: '500', subtitle: 'Available credit balance' },
  { title: 'CANDIDATES WITH NO EMI', value: '1,125', subtitle: 'Enrollment records' },
  { title: 'PDC PENDING AMOUNT', value: '₹3,40,457', subtitle: 'Current unpaid amount' },
  { title: 'PENDING PDC RECORDS', value: '9,415', subtitle: 'Open collection items' },
]

export const monthlySalesGrowth = [
  { month: '2026-01', revenue: 850000, enrollments: 6 },
  { month: '2026-02', revenue: 920000, enrollments: 7 },
  { month: '2026-03', revenue: 1100000, enrollments: 9 },
  { month: '2026-04', revenue: 980000, enrollments: 8 },
  { month: '2026-05', revenue: 1050000, enrollments: 8 },
  { month: '2026-06', revenue: 1306228, enrollments: 9 },
]

export const monthlySalesTable = [
  { month: '2026-06', enrollments: 9, revenue: '₹13,06,228', installments: '₹10,90,169', freshPayments: '₹2,16,059', upgraded: 1 },
]

// Referral summary - 100+ rows
const companies = ['ABM','EGA','SHELL ENERGY INDIA PRIVATE LIMITED','Khorixas','Indorama','TCS','Infosys','Wipro','-']
const locations = ['Dubai','Surat','Namibia','India','UAE','Mumbai','Delhi','Chennai']
const statuses = ['Pending', 'Approved', 'Rejected']

export const referralSummary = Array.from({ length: 110 }, (_, i) => ({
  referralId: `#${461 - i}`,
  name: names[i % names.length],
  email: `${names[i % names.length].toLowerCase().replace(/\s+/g, '')}${i}@example.com`,
  mobile: `+9${Math.floor(100000000 + Math.random() * 899999999)}`,
  company: companies[i % companies.length],
  designation: ['Site Engineer','Senior Technician','Administrative Officer','Field Officer Electrical','Helper','Manager'][i % 6],
  location: locations[i % locations.length],
  referredOn: `2026-06-${String((i % 28) + 1).padStart(2, '0')} ${String(8 + (i % 12)).padStart(2, '0')}:00:00`,
  referrer: names[(i + 3) % names.length],
  claimedBy: i % 3 === 0 ? names[(i + 7) % names.length] : '-',
  status: statuses[i % statuses.length],
  credit: 0,
}))
