import {
  IsArray,
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateOrderItemDto } from './create-order-item.dto';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  buyerFirstName!: string;

  @IsString()
  @IsNotEmpty()
  buyerLastName!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @Matches(/^\d{10}$/, {
    message: 'หมายเลขโทรศัพท์ต้องมี 10 หลัก',
  })
  phone!: string;

  @IsString()
  @IsNotEmpty()
  shippingAddress!: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items!: CreateOrderItemDto[];
}
