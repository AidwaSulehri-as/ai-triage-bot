import { Injectable } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class EmailService {
  private resend: Resend;

  constructor() {
    this.resend = new Resend(process.env.RESEND_API_KEY);
  }

  async sendAcknowledgement(to: string, category: string, suggestedReply: string) {
    return this.resend.emails.send({
      from: 'Support Bot <onboarding@resend.dev>',
      to,
      subject: `We received your ${category} request`,
      html: `
        <p>Hi there,</p>
        <p>Thanks for reaching out. We've logged your ticket as <strong>${category}</strong> priority.</p>
        <p>Here's a quick initial response while our team reviews it in detail:</p>
        <p><em>${suggestedReply}</em></p>
        <p>— The Support Team</p>
      `,
    });
  }
}