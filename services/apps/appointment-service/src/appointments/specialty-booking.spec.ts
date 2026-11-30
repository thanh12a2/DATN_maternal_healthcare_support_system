import { AppointmentDomainService } from './appointment.service';

describe('booking requires the service specialty', () => {
  const doctor = { doctorId: 'doctor-1', status: 'DOCTOR_OPERATIONAL_STATUS_ACTIVE', specialtyIds: ['obstetrics', 'gynecology'], consultationRankCode: 'BASIC' };
  const auth = { userId: 'manager', role: 'CLINIC_MANAGER' } as any;
  const slotQuery = { serviceId: 'service-1', selectionMode: 'DOCTOR', doctorId: doctor.doctorId, from: '2027-01-04T01:00:00Z', to: '2027-01-04T05:00:00Z' } as any;
  let db: any, deps: any, service: AppointmentDomainService;

  beforeEach(() => {
    db = {
      appointment: { findUnique: jest.fn().mockResolvedValue({ id: 'appointment-1', specialtyId: 'obstetrics' }) },
      appointmentIdempotencyRecord: { findUnique: jest.fn().mockResolvedValue(null) },
      slotHold: { findUnique: jest.fn().mockResolvedValue({ id: 'hold-1', status: 'ACTIVE', expiresAt: new Date(Date.now() + 600000), patientId: 'patient-1', doctorId: doctor.doctorId, serviceId: 'service-1', rankCode: 'BASIC', startAt: new Date(slotQuery.from) }) },
      $transaction: jest.fn(),
    };
    deps = {
      offering: jest.fn().mockResolvedValue({ offering: { requiredSpecialtyId: 'obstetrics' } }),
      doctorEligibility: jest.fn().mockResolvedValue({ doctor: { ...doctor } }),
      eligibleDoctors: jest.fn().mockResolvedValue({ doctors: [] }),
      doctorAvailability: jest.fn().mockResolvedValue({ availableIntervals: [] }),
      patientEligibility: jest.fn().mockResolvedValue({ eligibleForBooking: true }),
    };
    service = new AppointmentDomainService(db, deps, { publish: jest.fn() } as any);
  });

  it.each([
    { ...doctor, specialtyIds: ['maternal-medicine'] },
    { ...doctor, specialtyIds: [] },
    { ...doctor, status: 'DOCTOR_OPERATIONAL_STATUS_INACTIVE' },
    undefined,
  ])('rejects an ineligible doctor before querying slots', async (candidate) => {
    deps.doctorEligibility.mockResolvedValue({ doctor: candidate });
    await expect(service.listBookableSlots(slotQuery, auth)).rejects.toMatchObject({ code: 'DOCTOR_NOT_ELIGIBLE' });
    expect(deps.doctorAvailability).not.toHaveBeenCalled();
  });

  it('allows an active doctor assigned to the required specialty, including a secondary specialty', async () => {
    deps.offering.mockResolvedValue({ offering: { requiredSpecialtyId: 'gynecology' } });
    await expect(service.listBookableSlots(slotQuery, auth)).resolves.toEqual({ items: [], nextPageToken: null });
    expect(deps.doctorAvailability).toHaveBeenCalledWith(doctor.doctorId, expect.any(Date), expect.any(Date), expect.anything());
  });

  it('rejects a service with no configured specialty', async () => {
    deps.offering.mockResolvedValue({ offering: {} });
    await expect(service.listBookableSlots(slotQuery, auth)).rejects.toMatchObject({ code: 'SERVICE_SPECIALTY_NOT_CONFIGURED' });
    expect(deps.doctorEligibility).not.toHaveBeenCalled();
  });

  it('also excludes mismatched doctors from automatic rank selection', async () => {
    deps.eligibleDoctors.mockResolvedValue({ doctors: [{ ...doctor, specialtyIds: ['other-specialty'] }] });
    await expect(service.listBookableSlots({ ...slotQuery, selectionMode: 'RANK', doctorId: undefined }, auth)).resolves.toEqual({ items: [], nextPageToken: null });
    expect(deps.doctorAvailability).not.toHaveBeenCalled();
  });

  it.each(['hold', 'confirm', 'reassign'])('prevents bypassing the specialty requirement during %s', async (action) => {
    deps.doctorEligibility.mockResolvedValue({ doctor: { ...doctor, specialtyIds: ['other-specialty'] } });
    const result = action === 'hold'
      ? service.createHold({ patientId: 'patient-1', serviceId: 'service-1', selectionMode: 'DOCTOR', requestedDoctorId: doctor.doctorId, startAt: slotQuery.from, endAt: slotQuery.to } as any, auth, 'specialty-hold')
      : action === 'confirm'
        ? service.createAppointment({ holdId: 'hold-1' } as any, auth, 'specialty-confirm')
        : service.reassign('appointment-1', { doctorId: doctor.doctorId } as any, auth, 'specialty-reassign');
    await expect(result).rejects.toMatchObject({ code: 'DOCTOR_NOT_ELIGIBLE' });
    expect(deps.doctorAvailability).not.toHaveBeenCalled();
    expect(db.$transaction).not.toHaveBeenCalled();
  });
});
