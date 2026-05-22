import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { RegistrationEntity } from "../registrations/registration.entity";
import { TicketStatus } from "./ticket-status.enum";

@Entity("tickets")
export class TicketEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @OneToOne(() => RegistrationEntity, (registration) => registration.ticket, { nullable: false })
  @JoinColumn({ name: "registration_id" })
  registration: RegistrationEntity;

  @Column({ name: "ticket_code", unique: true })
  ticketCode: string;

  @Column({ type: "enum", enum: TicketStatus, default: TicketStatus.Active })
  status: TicketStatus;

  @Column({ name: "issued_at", type: "timestamptz" })
  issuedAt: Date;

  @Column({ name: "checked_in_at", type: "timestamptz", nullable: true })
  checkedInAt?: Date | null;
}
