var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NexiClient_1;
import { BadGatewayException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
let NexiClient = NexiClient_1 = class NexiClient {
    config;
    log = new Logger(NexiClient_1.name);
    constructor(config) {
        this.config = config;
    }
    async call(path, init) {
        const base = this.config.get('NEXI_BASE_URL') ?? 'https://test.api.dibspayment.eu';
        const res = await fetch(`${base}${path}`, {
            ...init,
            headers: {
                'Content-Type': 'application/json',
                Authorization: this.config.getOrThrow('NEXI_SECRET_KEY'),
            },
            signal: AbortSignal.timeout(15_000),
        });
        if (!res.ok) {
            this.log.error(`Nexi ${path} -> ${res.status}: ${await res.text()}`);
            throw new BadGatewayException({ code: 'nexi_error', message: 'تعذّر الاتصال ببوابة الدفع' });
        }
        return (await res.json());
    }
    createPayment(body) {
        return this.call('/v1/payments', {
            method: 'POST',
            body: JSON.stringify(body),
        });
    }
    getPayment(id) {
        return this.call(`/v1/payments/${id}`);
    }
};
NexiClient = NexiClient_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], NexiClient);
export { NexiClient };
//# sourceMappingURL=nexi.client.js.map