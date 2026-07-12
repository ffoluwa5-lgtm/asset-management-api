import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AssetStatus } from '@prisma/client';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getStats() {
    const [
      totalAssets,
      totalCategories,
      totalUsers,
      available,
      allocated,
      maintenance,
      retired,
      allocations,
      valueAggregate,
      recentAssets,
    ] = await Promise.all([
      this.prisma.asset.count(),
      this.prisma.category.count(),
      this.prisma.user.count(),
      this.prisma.asset.count({ where: { status: AssetStatus.AVAILABLE } }),
      this.prisma.asset.count({ where: { status: AssetStatus.ALLOCATED } }),
      this.prisma.asset.count({ where: { status: AssetStatus.MAINTENANCE } }),
      this.prisma.asset.count({ where: { status: AssetStatus.RETIRED } }),
      this.prisma.allocation.count(),
      this.prisma.asset.aggregate({ _sum: { currentValue: true } }),
      this.prisma.asset.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { category: true },
      }),
    ]);

    return {
      totalAssets,
      totalCategories,
      totalUsers,
      available,
      allocated,
      maintenance,
      retired,
      allocations,
      totalValue: valueAggregate._sum.currentValue || 0,
      recentAssets,
    };
  }
}