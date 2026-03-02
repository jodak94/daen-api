import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs';
import { ContactDto } from './dto/contact.dto';

const sqsClient = new SQSClient({ region: 'us-east-1' });

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  async sendContactEmail(dto: ContactDto): Promise<void> {
    try {
      await sqsClient.send(
        new SendMessageCommand({
          QueueUrl: process.env.CONTACT_QUEUE_URL,
          MessageBody: JSON.stringify(dto),
        }),
      );
    } catch (err) {
      this.logger.error('Failed to enqueue contact message', err);
      throw new InternalServerErrorException('No se pudo enviar el mensaje. Intente más tarde.');
    }
  }
}
