import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ContactDto } from './dto/contact.dto';
import { ContactService } from './contact.service';

// Throttling is handled at the API Gateway level (httpApi.throttling in serverless.yml)
@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  @HttpCode(HttpStatus.ACCEPTED)
  async send(@Body() dto: ContactDto) {
    await this.contactService.sendContactEmail(dto);
    return { message: 'Mensaje recibido. Te contactaremos pronto.' };
  }
}
