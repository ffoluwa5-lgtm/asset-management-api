import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AssetStatus } from '@prisma/client';
import { CreateMaintenanceDto } from './dto/create-maintenance.dto';

@Injectable()
export class MaintenanceService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateMaintenanceDto) {
    await this.prisma.asset.update({
      where: { id: dto.assetId },
      data: {
        status: AssetStatus.MAINTENANCE,
      },
    });

    return this.prisma.maintenance.create({
      data: dto,
      include: {
        asset: true,
      },
    });
  }

  findAll() {
    return this.prisma.maintenance.findMany({
      include: {
        asset: true,
      },
    });
  }

  async complete(id: number) {
    const maintenance = await this.prisma.maintenance.update({
      where: { id },
      data: {
        status: 'COMPLETED',
      },
    });

    await this.prisma.asset.update({
      where: {
        id: maintenance.assetId,
      },
      data: {
        status: AssetStatus.AVAILABLE,
      },
    });

    return maintenance;
  }
}