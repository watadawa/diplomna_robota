import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { RegistrationEntity } from "../registrations/registration.entity";
import { UserEntity } from "../users/user.entity";
import { EventStatus } from "./event-status.enum";

@Entity("events")
export class EventEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => UserEntity, (user) => user.events, { nullable: false })
  organizer: UserEntity;

  @Column()
  title: string;

  @Column({ type: "text" })
  description: string;

  @Column()
  category: string;

  @Column()
  location: string;

  @Column({ name: "start_at", type: "timestamptz" })
  startAt: Date;

  @Column({ name: "end_at", type: "timestamptz" })
  endAt: Date;

  @Column()
  capacity: number;

  @Column({ type: "enum", enum: EventStatus, default: EventStatus.Draft })
  status: EventStatus;

  @OneToMany(() => RegistrationEntity, (registration) => registration.event)
  registrations: RegistrationEntity[];
}
