import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ContactModule } from './contact/contact.module';

// ThrottlerModule removed: in-memory store doesn't share state across Lambda instances.
// Rate limiting is handled by API Gateway (httpApi.throttling in serverless.yml).
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ContactModule,
  ],
})
export class AppModule {}
