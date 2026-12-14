import 'server-only';
import mongoose, { Schema, model, models } from 'mongoose';

interface RateLimitResult {
  ok: boolean;
  retryAfter: number;
}

interface MemoryBucket {
  count: number;
  expiresAt: number;
}

const globalForRateLimit = globalThis as unknown as {
  __darRateLimits?: Map<string, MemoryBucket>;
};

if (!globalForRateLimit.__darRateLimits) {
  globalForRateLimit.__darRateLimits = new Map();
}

const RateLimitSchema = new Schema(
  {
    _id: { type: String, required: true },
    count: { type: Number, required: true, default: 0 },
    expiresAt: { type: Date, required: true },
  },
  { versionKey: false }
);
RateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const RateLimitModel = models.RateLimit || model('RateLimit', RateLimitSchema, 'ratelimits');

export async function rateLimit(
  key: string,
  limit: number,
  windowSec: number
): Promise<RateLimitResult> {
  const now = Date.now();

  if (process.env.MONGODB_URI && mongoose.connection.readyState === 1) {
    const existing = await RateLimitModel.findById(key).lean<{
      count: number;
      expiresAt: Date;
    } | null>();

    if (existing && new Date(existing.expiresAt).getTime() > now) {
      if (existing.count >= limit) {
        const retryAfter = Math.max(
          1,
          Math.ceil((new Date(existing.expiresAt).getTime() - now) / 1000)
        );
        return { ok: false, retryAfter };
      }
      await RateLimitModel.updateOne({ _id: key }, { $inc: { count: 1 } });
      return { ok: true, retryAfter: 0 };
    }

    const expiresAt = new Date(now + windowSec * 1000);
    await RateLimitModel.findByIdAndUpdate(
      key,
      { $set: { count: 1, expiresAt } },
      { upsert: true }
    );
    return { ok: true, retryAfter: 0 };
  }

  const map = globalForRateLimit.__darRateLimits!;
  const bucket = map.get(key);

  if (!bucket || bucket.expiresAt <= now) {
    map.set(key, { count: 1, expiresAt: now + windowSec * 1000 });
    return { ok: true, retryAfter: 0 };
  }

  if (bucket.count >= limit) {
    const retryAfter = Math.max(1, Math.ceil((bucket.expiresAt - now) / 1000));
    return { ok: false, retryAfter };
  }

  bucket.count += 1;
  return { ok: true, retryAfter: 0 };
}
