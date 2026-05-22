import { Controller, Param, Post, UseGuards } from "@nestjs/common";
import { CurrentUser } from "../../guards/current-user.decorator";
import { JwtAuthGuard } from "../../guards/jwt-auth.guard";
import { Roles } from "../../guards/roles.decorator";
import { RolesGuard } from "../../guards/roles.guard";
import { UserRole } from "../users/role.enum";
import { UserEntity } from "../users/user.entity";
import { RegistrationsService } from "./registrations.service";

@Controller("events")
export class RegistrationsController {
  constructor(private readonly registrationsService: RegistrationsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.Participant, UserRole.Organizer, UserRole.SystemAdmin)
  @Post(":eventId/register")
  register(@Param("eventId") eventId: string, @CurrentUser() user: UserEntity) {
    return this.registrationsService.register(eventId, user);
  }
}
