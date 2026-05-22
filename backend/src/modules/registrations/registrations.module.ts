import { Module, forwardRef } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { EventEntity } from "../events/event.entity";
import { NotificationsModule } from "../notifications/notifications.module";
import { TicketEntity } from "../tickets/ticket.entity";
import { TicketsModule } from "../tickets/tickets.module";
import { RegistrationEntity } from "./registration.entity";
import { RegistrationsController } from "./registrations.controller";
import { RegistrationsService } from "./registrations.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([RegistrationEntity, EventEntity, TicketEntity]),
    forwardRef(() => TicketsModule),
    NotificationsModule,
  ],
  controllers: [RegistrationsController],
  providers: [RegistrationsService],
  exports: [RegistrationsService],
})
export class RegistrationsModule {}
