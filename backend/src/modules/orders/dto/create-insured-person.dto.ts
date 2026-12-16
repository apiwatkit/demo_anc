import {
  IsDateString,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
} from 'class-validator';

export class CreateInsuredPersonDto {
  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @IsDateString()
  dateOfBirth!: string;

  @IsString()
  @Matches(/^\d{13}$/, {
    message: 'เลขบัตรประชาชนต้องมี 13 หลัก',
  })
  nationalId!: string;
}
