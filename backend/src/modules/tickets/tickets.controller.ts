import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { IsString } from "class-validator";
import { JwtAuthGuard } from "../../guards/jwt-auth.guard";
import { Roles } from "../../guards/roles.decorator";
import { RolesGuard } from "../../guards/roles.guard";
import { UserRole } from "../users/role.enum";
import { TicketsService } from "./tickets.service";

class CheckInTicketDto {
  @IsString()
  ticketCode: string;
}

@Controller("tickets")
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.VenueAdmin, UserRole.SystemAdmin)
  @Post("check-in")
  checkIn(@Body() dto: CheckInTicketDto) {
    return this.ticketsService.checkIn(dto.ticketCode);
  }
}
