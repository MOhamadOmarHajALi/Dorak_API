import type { Request } from 'express';
export interface ClientMeta {
    ip?: string;
    userAgent?: string;
}
export declare const clientMeta: (req: Request) => ClientMeta;
