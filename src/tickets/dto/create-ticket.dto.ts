import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateTicketDto {
  @ApiProperty({ example: 'customer@example.com', description: 'Email to send the acknowledgement to' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'My invoice charged me twice this month, please help.', description: 'The customer support message' })
  @IsString()
  @MinLength(10)
  message: string;
}