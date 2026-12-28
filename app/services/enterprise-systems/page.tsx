import ServicePage from '@/components/ServicePage'

export default function Page() {
  return (
    <ServicePage
      title="CRMs, HR and stock systems built around your team"
      intro="When spreadsheets and ready-made software stop fitting, we build the tool your staff will actually use: leads, attendance, stock, billing and reports in one place."
      price="CRM or internal tool"
      need="crm"
      work={["Lead Management System", "Enterprise HRMS"]}
      items={[["Lead CRM", "Every enquiry assigned, called and followed up, with live dashboards for managers."], ["Attendance and HR", "Employee records and attendance, connected to biometric machines."], ["Stock and billing", "Items by batch and expiry, GST invoices and low-stock alerts."], ["Roles and records", "Each person sees only what they should, and changes are logged."]]}
    />
  )
}
