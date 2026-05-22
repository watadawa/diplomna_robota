import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserRole } from "../users/role.enum";
import { UserEntity } from "../users/user.entity";
import { CreateEventDto } from "./dto/create-event.dto";
import { UpdateEventDto } from "./dto/update-event.dto";
import { EventEntity } from "./event.entity";
import { EventStatus } from "./event-status.enum";

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(EventEntity)
    private readonly eventsRepository: Repository<EventEntity>,
  ) {}

  async create(dto: CreateEventDto, organizer: UserEntity): Promise<EventEntity> {
    const event = this.eventsRepository.create({
      ...dto,
      startAt: new Date(dto.startAt),
      endAt: new Date(dto.endAt),
      status: dto.status ?? EventStatus.Draft,
      organizer,
    });

    return this.eventsRepository.save(event);
  }

  findPublished(): Promise<EventEntity[]> {
    return this.eventsRepository.find({
      where: { status: EventStatus.Published },
      relations: { organizer: true, registrations: true },
      order: { startAt: "ASC" },
    });
  }

  async findOne(id: string): Promise<EventEntity> {
    const event = await this.eventsRepository.findOne({
      where: { id },
      relations: { organizer: true, registrations: true },
    });
    if (!event) {
      throw new NotFoundException("Event not found");
    }
    return event;
  }

  async update(id: string, dto: UpdateEventDto, user: UserEntity): Promise<EventEntity> {
    const event = await this.findOne(id);
    this.assertCanManage(event, user);

    Object.assign(event, {
      ...dto,
      startAt: dto.startAt ? new Date(dto.startAt) : event.startAt,
      endAt: dto.endAt ? new Date(dto.endAt) : event.endAt,
    });

    return this.eventsRepository.save(event);
  }

  async publish(id: string, user: UserEntity): Promise<EventEntity> {
    const event = await this.findOne(id);
    this.assertCanManage(event, user);
    event.status = EventStatus.Published;
    return this.eventsRepository.save(event);
  }

  async getParticipants(id: string, user: UserEntity) {
    const event = await this.findOne(id);
    this.assertCanManage(event, user);
    return event.registrations ?? [];
  }

  assertCanManage(event: EventEntity, user: UserEntity) {
    const isOwner = event.organizer.id === user.id;
    const isAdmin = user.role === UserRole.SystemAdmin;
    if (!isOwner && !isAdmin) {
      throw new ForbiddenException("You cannot manage this event");
    }
  }
}
