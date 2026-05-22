import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { DataSource } from "typeorm";
import { EventEntity } from "../events/event.entity";
import { NotificationsService } from "../notifications/notifications.service";
import { TicketEntity } from "../tickets/ticket.entity";
import { TicketStatus } from "../tickets/ticket-status.enum";
import { generateTicketCode } from "../tickets/ticket.rules";
import { UserEntity } from "../users/user.entity";
import { RegistrationEntity } from "./registration.entity";
import { RegistrationStatus } from "./registration-status.enum";
import { RegistrationRuleError, assertCanRegister } from "./registration.rules";

@Injectable()
export class RegistrationsService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly notificationsService: NotificationsService,
  ) {}

  async register(eventId: string, user: UserEntity) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const event = await queryRunner.manager.findOne(EventEntity, {
        where: { id: eventId },
        lock: { mode: "pessimistic_write" },
      });
      if (!event) {
        throw new NotFoundException("Event not found");
      }

      const existing = await queryRunner.manager
        .createQueryBuilder(RegistrationEntity, "registration")
        .where("registration.eventId = :eventId", { eventId })
        .andWhere("registration.userId = :userId", { userId: user.id })
        .andWhere("registration.status != :cancelled", { cancelled: RegistrationStatus.Cancelled })
        .getOne();

      const confirmedCount = await queryRunner.manager.count(RegistrationEntity, {
        where: { event: { id: eventId }, status: RegistrationStatus.Confirmed },
      });

      assertCanRegister({
        eventStatus: event.status,
        alreadyRegistered: Boolean(existing),
        confirmedCount,
        capacity: event.capacity,
      });

      const registration = queryRunner.manager.create(RegistrationEntity, {
        event,
        user,
        status: RegistrationStatus.Confirmed,
      });
      const savedRegistration = await queryRunner.manager.save(registration);

      const ticket = queryRunner.manager.create(TicketEntity, {
        registration: savedRegistration,
        ticketCode: generateTicketCode(event.id, savedRegistration.id),
        status: TicketStatus.Active,
        issuedAt: new Date(),
      });
      const savedTicket = await queryRunner.manager.save(ticket);

      await queryRunner.commitTransaction();
      await this.notificationsService.recordRegistrationCreated(event.id, user.id);

      return { registration: savedRegistration, ticket: savedTicket };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      if (error instanceof RegistrationRuleError) {
        if (error.code === "EVENT_NOT_PUBLISHED") {
          throw new BadRequestException("Event is not open for registration");
        }
        throw new ConflictException(error.code);
      }
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
