import { getCompanies } from './companyService';
import { getTransporters } from './transporterService';
import { getDrivers } from './driverService';

/**
 * Aggregates all entities (Companies, Transporters, Drivers) 
 * for compliance-related lists (KYC, Bank, Document Control).
 */
export const getComplianceRequests = async (type = 'KYC') => {
  const [companies, transporters, drivers] = await Promise.all([
    getCompanies(),
    getTransporters(),
    getDrivers()
  ]);

  const mapEntity = (entity, role) => ({
    id: entity.id,
    ticketId: `TKT-${role.substring(0,1)}-${entity.id.slice(-4)}`,
    entityId: entity.id,
    name: entity.businessName || entity.name,
    role: role,
    mobile: entity.contactPhone || entity.phone || 'N/A',
    contactPerson: entity.contactPerson || entity.name,
    kycStatus: entity.kycStatus || 'Pending',
    bankStatus: entity.bank_verification_status || 'Pending Review',
    docStatus: entity.document_status || 'Pending',
    dateApplied: entity.createdDate.toLocaleDateString(),
    lastActive: entity.lastActiveOn.toLocaleDateString(),
    method: 'Offline' // Defaulting for now
  });

  const all = [
    ...companies.map(e => mapEntity(e, 'Company')),
    ...transporters.map(e => mapEntity(e, 'Transporter')),
    ...drivers.map(e => mapEntity(e, 'Driver'))
  ];

  return all;
};
