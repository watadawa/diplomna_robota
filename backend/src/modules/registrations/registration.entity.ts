import { Column, CreateDateColumn, Entity, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { EventEntity } from "../events/event.entity";
import { TicketEntity } from "../tickets/ticket.entity";
import { UserEntity } from "../users/user.entity";
import { RegistrationStatus } from "./registration-status.enum";

@Entity("registrations")
export class RegistrationEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => EventEntity, (event) => event.registrations, { nullable: false })
  event: EventEntity;

  @ManyToOne(() => UserEntity, (user) => user.registrations, { nullable: false })
  user: UserEntity;

  @Column({ type: "enum", enum: RegistrationStatus, default: RegistrationStatus.Confirmed })
  status: RegistrationStatus;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @OneToOne(() => TicketEntity, (ticket) => ticket.registration)
  ticket: TicketEntity;
}
