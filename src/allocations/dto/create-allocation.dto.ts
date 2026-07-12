import { IsInt } from 'class-validator';

export class CreateAllocationDto {
  @IsInt()
  assetId: number;

  @IsInt()
  userId: number;
}