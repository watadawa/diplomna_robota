import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AnalyticsModule } from "./modules/analytics/analytics.module";
import { AuthModule } from "./modules/auth/auth.module";
import { EventsModule } from "./modules/events/events.module";
import { EventEntity } from "./modules/events/event.entity";
import { NotificationsModule } from "./modules/notifications/notifications.module";
import { RegistrationsModule } from "./modules/registrations/registrations.module";
import { RegistrationEntity } from "./modules/registrations/registration.entity";
import { TicketsModule } from "./modules/tickets/tickets.module";
import { TicketEntity } from "./modules/tickets/ticket.entity";
import { UserEntity } from "./modules/users/user.entity";
import { UsersModule } from "./modules/users/users.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "postgres",
        host: config.get<string>("DB_HOST", "localhost"),
        port: config.get<number>("DB_PORT", 5432),
        username: config.get<string>("DB_USER", "eventflow"),
        password: config.get<string>("DB_PASSWORD", "eventflow"),
        database: config.get<string>("DB_NAME", "eventflow"),
        entities: [UserEntity, EventEntity, RegistrationEntity, TicketEntity],
        synchronize: config.get<string>("TYPEORM_SYNC", "true") === "true",
      }),
    }),
    AuthModule,
    UsersModule,
    EventsModule,
    RegistrationsModule,
    TicketsModule,
    NotificationsModule,
    AnalyticsModule,
  ],
})
export class AppModule {}
