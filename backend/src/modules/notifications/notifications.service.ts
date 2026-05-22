import { Injectable, Logger } from "@nestjs/common";

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  async recordRegistrationCreated(eventId: string, userId: string): Promise<void> {
    this.logger.log(`Registration notification queued for event=${eventId}, user=${userId}`);
  }
}
