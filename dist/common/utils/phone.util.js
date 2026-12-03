export function normalizeSyrianPhone(raw) {
    const d = raw.replace(/[\s\-()]/g, '');
    const m = d.match(/^(?:\+963|00963|0)?(9\d{8})$/);
    return m ? `+963${m[1]}` : null;
}
//# sourceMappingURL=phone.util.js.map