import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { EventEntity } from "../events/event.entity";
import { RegistrationEntity } from "../registrations/registration.entity";
import { RegistrationStatus } from "../registrations/registration-status.enum";
import { TicketEntity } from "../tickets/ticket.entity";
import { TicketStatus } from "../tickets/ticket-status.enum";

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(EventEntity)
    private readonly eventsRepository: Repository<EventEntity>,
    @InjectRepository(RegistrationEntity)
    private readonly registrationsRepository: Repository<RegistrationEntity>,
    @InjectRepository(TicketEntity)
    private readonly ticketsRepository: Repository<TicketEntity>,
  ) {}

  async getEventAnalytics(eventId: string) {
    const event = await this.eventsRepository.findOne({ where: { id: eventId } });
    if (!event) {
      throw new NotFoundException("Event not found");
    }

    const totalRegistrations = await this.registrationsRepository.count({
      where: { event: { id: eventId } },
    });
    const confirmedRegistrations = await this.registrationsRepository.count({
      where: { event: { id: eventId }, status: RegistrationStatus.Confirmed },
    });
    const checkedIn = await this.ticketsRepository.count({
      where: {
        status: TicketStatus.CheckedIn,
        registration: { event: { id: eventId } },
      },
    });

    const capacityUsage = event.capacity ? Math.round((confirmedRegistrations / event.capacity) * 100) : 0;

    return {
      eventId,
      capacity: event.capacity,
      totalRegistrations,
      confirmedRegistrations,
      checkedIn,
      remainingSeats: Math.max(event.capacity - confirmedRegistrations, 0),
      capacityUsage,
    };
  }
}
