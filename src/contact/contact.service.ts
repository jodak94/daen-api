import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import { ContactDto } from './dto/contact.dto';

const sesClient = new SESClient({ region: 'us-east-1' });

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  async sendContactEmail(dto: ContactDto): Promise<void> {
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head><meta charset="UTF-8" /></head>
      <body style="font-family: Arial, sans-serif; background: #f4f4f4; padding: 24px;">
        <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
          <div style="background: #2D7A27; padding: 24px 32px;">
            <h1 style="color: #ffffff; margin: 0; font-size: 20px;">Nuevo contacto desde la web</h1>
          </div>
          <div style="padding: 32px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 16px; background: #f9f9f9; border: 1px solid #e5e5e5; font-weight: bold; width: 30%;">Nombre</td>
                <td style="padding: 12px 16px; border: 1px solid #e5e5e5;">${escapeHtml(dto.name)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; background: #f9f9f9; border: 1px solid #e5e5e5; font-weight: bold;">Email</td>
                <td style="padding: 12px 16px; border: 1px solid #e5e5e5;">${escapeHtml(dto.email)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; background: #f9f9f9; border: 1px solid #e5e5e5; font-weight: bold;">Teléfono</td>
                <td style="padding: 12px 16px; border: 1px solid #e5e5e5;">${dto.phone ? escapeHtml(dto.phone) : '—'}</td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; background: #f9f9f9; border: 1px solid #e5e5e5; font-weight: bold; vertical-align: top;">Mensaje</td>
                <td style="padding: 12px 16px; border: 1px solid #e5e5e5; white-space: pre-wrap;">${escapeHtml(dto.message)}</td>
              </tr>
            </table>
            <p style="margin-top: 24px; color: #888; font-size: 12px;">
              Este mensaje fue enviado desde el formulario de contacto de daenlab.com
            </p>
          </div>
        </div>
      </body>
      </html>
    `;

    try {
      await sesClient.send(
        new SendEmailCommand({
          Source: process.env.SES_FROM_EMAIL,
          Destination: {
            ToAddresses: [process.env.SES_TO_EMAIL!],
          },
          ReplyToAddresses: [dto.email],
          Message: {
            Subject: {
              Data: `Nuevo contacto desde la web — ${dto.name}`,
              Charset: 'UTF-8',
            },
            Body: {
              Html: {
                Data: html,
                Charset: 'UTF-8',
              },
            },
          },
        }),
      );
    } catch (err) {
      this.logger.error('Failed to send contact email', err);
      throw new InternalServerErrorException('No se pudo enviar el mensaje. Intente más tarde.');
    }
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
