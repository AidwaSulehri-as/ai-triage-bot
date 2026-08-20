import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';

@ApiTags('tickets')
@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  @ApiOperation({ summary: 'Submit a new support ticket — gets AI-triaged and an email is sent' })
  @ApiResponse({ status: 201, description: 'Ticket created and processed successfully' })
  create(@Body() dto: CreateTicketDto) {
    return this.ticketsService.createTicket(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all submitted tickets' })
  findAll() {
    return this.ticketsService.getAllTickets();
  }
}