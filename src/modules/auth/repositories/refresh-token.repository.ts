import { type TransactionDatabase } from '@/lib/drizzle-orm/database.js';
import {
  AuthenticationStorage,
  type RefreshTokenRecord,
  type RefreshTokenStore,
} from '@nestjs/authentication';
import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, gt, inArray, isNull, lt, min } from 'drizzle-orm';
import { refreshTokens } from '../entities/refresh-tokens.entity.js';

const MAX_FAMILIES_PER_USER = 10;

@Injectable()
export class RefreshTokenRepository implements RefreshTokenStore {
  constructor(
    @InjectDrizzle() private readonly txHost: TransactionDatabase,
    storage: AuthenticationStorage,
  ) {
    storage.registerSource({ refreshTokens: this });
  }

  async getRefreshToken(id: string): Promise<RefreshTokenRecord | undefined> {
    const row = await this.txHost.tx.query.refreshTokens.findFirst({
      where: {
        id,
      },
    });

    if (!row) return undefined;

    const { revoked: _revoked, usedAt, claims, ...record } = row;
    return {
      ...record,
      ...(usedAt && { usedAt }),
      ...(claims && { claims }),
    };
  }

  async saveRefreshToken(record: RefreshTokenRecord): Promise<void> {
    await this.txHost.tx
      .delete(refreshTokens)
      .where(lt(refreshTokens.familyExpiresAt, record.createdAt));

    const isNewFamily = !(await this.familyExists(record.familyId));
    if (isNewFamily)
      await this.revokeOldestFamilies(record.userId, record.createdAt);

    await this.txHost.tx.insert(refreshTokens).values(record);
  }

  async markRefreshTokenUsed(id: string, at: Date): Promise<boolean> {
    const updated = await this.txHost.tx
      .update(refreshTokens)
      .set({ usedAt: at })
      .where(and(eq(refreshTokens.id, id), isNull(refreshTokens.usedAt)))
      .returning({ id: refreshTokens.id });
    return updated.length === 1;
  }

  async revokeRefreshTokenFamily(familyId: string): Promise<void> {
    await this.txHost.tx
      .update(refreshTokens)
      .set({ revoked: true })
      .where(eq(refreshTokens.familyId, familyId));
  }

  async isRefreshTokenFamilyRevoked(familyId: string): Promise<boolean> {
    const row = await this.txHost.tx.query.refreshTokens.findFirst({
      where: { familyId, revoked: true },
      columns: { id: true },
    });
    return row !== undefined;
  }

  async revokeUserRefreshTokens(userId: string): Promise<void> {
    await this.txHost.tx
      .update(refreshTokens)
      .set({ revoked: true })
      .where(eq(refreshTokens.userId, userId));
  }

  private async familyExists(familyId: string): Promise<boolean> {
    const row = await this.txHost.tx.query.refreshTokens.findFirst({
      where: { familyId },
      columns: { id: true },
    });
    return row !== undefined;
  }

  // ponytail: two concurrent sign-ins can leave 11 families; lock the user row if it must be exact.
  private async revokeOldestFamilies(userId: string, now: Date): Promise<void> {
    const activeFamilies = await this.txHost.tx
      .select({ familyId: refreshTokens.familyId })
      .from(refreshTokens)
      .where(
        and(
          eq(refreshTokens.userId, userId),
          eq(refreshTokens.revoked, false),
          gt(refreshTokens.familyExpiresAt, now),
        ),
      )
      .groupBy(refreshTokens.familyId)
      .orderBy(asc(min(refreshTokens.createdAt)));

    const excess = activeFamilies.length - (MAX_FAMILIES_PER_USER - 1);
    if (excess <= 0) return;

    const oldest = activeFamilies
      .slice(0, excess)
      .map((family) => family.familyId);
    await this.txHost.tx
      .update(refreshTokens)
      .set({ revoked: true })
      .where(inArray(refreshTokens.familyId, oldest));
  }
}
