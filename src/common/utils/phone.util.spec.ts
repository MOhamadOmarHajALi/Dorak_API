import { normalizeSyrianPhone } from "./phone.util.js";

describe('normalizeSyrianPhone', () => {

  it('should normalize local Syrian phone number', () => {
    expect(normalizeSyrianPhone('0944123456'))
      .toBe('+963944123456');
  });

  it('should normalize international phone number', () => {
    expect(normalizeSyrianPhone('+963944123456'))
      .toBe('+963944123456');
  });

  it('should normalize phone number with 00963', () => {
    expect(normalizeSyrianPhone('00963944123456'))
      .toBe('+963944123456');
  });

  it('should return null for invalid phone number', () => {
    expect(normalizeSyrianPhone('123456'))
      .toBeNull();
  });
  it('should normalize phone with spaces', () => {
  expect(normalizeSyrianPhone('09 44 123 456'))
    .toBe('+963944123456');
});

it('should normalize phone with dashes', () => {
  expect(normalizeSyrianPhone('09-44-123-456'))
    .toBe('+963944123456');
});

it('should reject invalid Syrian prefix', () => {
  expect(normalizeSyrianPhone('+963844123456'))
    .toBeNull();
});

it('should reject invalid international format', () => {
  expect(normalizeSyrianPhone('+9630944123456'))
    .toBeNull();
});

});