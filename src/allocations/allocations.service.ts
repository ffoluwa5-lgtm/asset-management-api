import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AssetStatus } from '@prisma/client';
import { CreateAllocationDto } from './dto/create-allocation.dto';

@Injectable()
export class AllocationsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateAllocationDto) {
    await this.prisma.asset.update({
      where: { id: dto.assetId },
      data: {
        status: AssetStatus.ALLOCATED,
      },
    });

    return this.prisma.allocation.create({
      data: dto,
      include: {
        asset: true,
        user: true,
      },
    });
  }

  findAll() {
    return this.prisma.allocation.findMany({
      include: {
        asset: true,
        user: true,
      },
    });
  }

  async returnAsset(id: number) {
    const allocation = await this.prisma.allocation.update({
      where: { id },
      data: {
        returnedAt: new Date(),
      },
    });

    await this.prisma.asset.update({
      where: {
        id: allocation.assetId,
      },
      data: {
        status: AssetStatus.AVAILABLE,
      },
    });

    return allocation;
  }
}