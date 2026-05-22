import { Body, Controller, Get, Param, Patch, Post, Put, UseGuards } from "@nestjs/common";
import { CurrentUser } from "../../guards/current-user.decorator";
import { JwtAuthGuard } from "../../guards/jwt-auth.guard";
import { Roles } from "../../guards/roles.decorator";
import { RolesGuard } from "../../guards/roles.guard";
import { UserRole } from "../users/role.enum";
import { UserEntity } from "../users/user.entity";
import { CreateEventDto } from "./dto/create-event.dto";
import { UpdateEventDto } from "./dto/update-event.dto";
import { EventsService } from "./events.service";

@Controller("events")
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  findPublished() {
    return this.eventsService.findPublished();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.eventsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.Organizer, UserRole.SystemAdmin)
  @Post()
  create(@Body() dto: CreateEventDto, @CurrentUser() user: UserEntity) {
    return this.eventsService.create(dto, user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.Organizer, UserRole.SystemAdmin)
  @Patch(":id")
  update(@Param("id") id: string, @Body() dto: UpdateEventDto, @CurrentUser() user: UserEntity) {
    return this.eventsService.update(id, dto, user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.Organizer, UserRole.SystemAdmin)
  @Put(":id")
  replace(@Param("id") id: string, @Body() dto: UpdateEventDto, @CurrentUser() user: UserEntity) {
    return this.eventsService.update(id, dto, user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.Organizer, UserRole.SystemAdmin)
  @Post(":id/publish")
  publish(@Param("id") id: string, @CurrentUser() user: UserEntity) {
    return this.eventsService.publish(id, user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.Organizer, UserRole.SystemAdmin)
  @Get(":id/participants")
  getParticipants(@Param("id") id: string, @CurrentUser() user: UserEntity) {
    return this.eventsService.getParticipants(id, user);
  }
}
