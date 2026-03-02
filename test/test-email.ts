import { handler } from '../src/email-sender';

const mockSQSEvent = {
  Records: [
    {
      body: JSON.stringify({
        name: 'José Enciso',
        email: 'josedacak@gmail.com',
        message: 'Prueba local de correo',
        phone: '0981123456',
      }),
      messageId: 'test-123',
      receiptHandle: 'test',
      attributes: {} as any,
      messageAttributes: {},
      md5OfBody: 'test',
      eventSource: 'aws:sqs',
      eventSourceARN: 'arn:aws:sqs:us-east-1:123456789:test',
      awsRegion: 'us-east-1',
    },
  ],
};

handler(mockSQSEvent, {} as any, {} as any);