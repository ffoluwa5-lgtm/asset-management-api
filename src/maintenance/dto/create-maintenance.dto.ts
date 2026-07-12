import {
  IsString,
  IsNumber,
  IsOptional,
  IsInt,
} from 'class-validator';

export class CreateMaintenanceDto {
  @IsString()
  description: string;

  @IsOptional()
  @IsNumber()
  cost?: number;

  @IsString()
  status: string;

  @IsInt()
  assetId: number;
}