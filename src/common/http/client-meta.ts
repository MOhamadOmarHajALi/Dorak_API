import type { Request } from 'express';

export interface ClientMeta { ip?: string; userAgent?: string }

export const clientMeta = (req: Request): ClientMeta => ({
  ip: req.ip,
  userAgent: req.headers['user-agent'],
});