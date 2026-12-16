import {
  IsArray,
  IsInt,
  IsNotEmpty,
  Min,
  ArrayMinSize,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateInsuredPersonDto } from './create-insured-person.dto';

export class CreateOrderItemDto {
  @IsInt()
  @Min(1)
  planId!: number;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateInsuredPersonDto)
  insuredPersons!: CreateInsuredPersonDto[];
}
