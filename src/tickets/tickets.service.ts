import { Injectable } from '@nestjs/common';
import { AiService } from '../ai/ai.service';
import { EmailService } from '../email/email.service';
import { CreateTicketDto } from './dto/create-ticket.dto';

@Injectable()
export class TicketsService {
  // simple in-memory storage — just an array. Resets when server restarts.
  private tickets: any[] = [];

  constructor(
    private readonly aiService: AiService,
    private readonly emailService: EmailService,
  ) {}

  async createTicket(dto: CreateTicketDto) {
    // 1. Ask AI to classify the ticket
    const triageResult = await this.aiService.triageTicket(dto.message);

    // 2. Save it (in memory for now)
    const ticket = {
      id: this.tickets.length + 1,
      email: dto.email,
      message: dto.message,
      ...triageResult,
      createdAt: new Date(),
    };
    this.tickets.push(ticket);

    // 3. Send the acknowledgement email
    await this.emailService.sendAcknowledgement(
      dto.email,
      triageResult.category,
      triageResult.suggestedReply,
    );

    // 4. Return the result to whoever called the API
    return ticket;
  }

  getAllTickets() {
    return this.tickets;
  }
}