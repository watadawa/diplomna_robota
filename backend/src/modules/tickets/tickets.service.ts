import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { TicketEntity } from "./ticket.entity";
import { TicketStatus } from "./ticket-status.enum";
import { TicketRuleError, assertCanCheckIn } from "./ticket.rules";

@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(TicketEntity)
    private readonly ticketsRepository: Repository<TicketEntity>,
  ) {}

  async checkIn(ticketCode: string): Promise<TicketEntity> {
    const ticket = await this.ticketsRepository.findOne({
      where: { ticketCode },
      relations: { registration: { event: true, user: true } },
    });

    if (!ticket) {
      throw new NotFoundException("Ticket not found");
    }

    try {
      assertCanCheckIn(ticket.status);
    } catch (error) {
      if (error instanceof TicketRuleError) {
        throw new ConflictException(error.code);
      }
      throw error;
    }

    ticket.status = TicketStatus.CheckedIn;
    ticket.checkedInAt = new Date();
    return this.ticketsRepository.save(ticket);
  }
}
