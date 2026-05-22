import { Controller, Get, Param, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../../guards/jwt-auth.guard";
import { Roles } from "../../guards/roles.decorator";
import { RolesGuard } from "../../guards/roles.guard";
import { UserRole } from "../users/role.enum";
import { AnalyticsService } from "./analytics.service";

@Controller("events")
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.Organizer, UserRole.SystemAdmin)
  @Get(":id/analytics")
  getEventAnalytics(@Param("id") eventId: string) {
    return this.analyticsService.getEventAnalytics(eventId);
  }
}
