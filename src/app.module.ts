import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PartsModule } from './parts/parts.module';
import { DevicesModule } from './devices/devices.module';
import { InterventionsModule } from './interventions/interventions.module';

@Module({
  imports: [AuthModule, UsersModule, PartsModule, DevicesModule, InterventionsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
