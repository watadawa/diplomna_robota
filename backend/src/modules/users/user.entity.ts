import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { EventEntity } from "../events/event.entity";
import { RegistrationEntity } from "../registrations/registration.entity";
import { UserRole } from "./role.enum";

@Entity("users")
export class UserEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ name: "password_hash" })
  passwordHash: string;

  @Column({ name: "full_name" })
  fullName: string;

  @Column({ type: "enum", enum: UserRole, default: UserRole.Participant })
  role: UserRole;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @OneToMany(() => EventEntity, (event) => event.organizer)
  events: EventEntity[];

  @OneToMany(() => RegistrationEntity, (registration) => registration.user)
  registrations: RegistrationEntity[];
}
