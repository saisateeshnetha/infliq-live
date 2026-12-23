import { describe, expect, it } from 'vitest';
import {
  chatMessageSchema,
  loginSchema,
  personalProfileSchema,
  registerSchema,
  resetPasswordSchema,
  validateWithSchema,
} from '../schemas/validationSchemas';

describe('validationSchemas', () => {
  it('validates login credentials', () => {
    expect(
      validateWithSchema(loginSchema, { identifier: 'john@mail.com', password: 'secret' }).success
    ).toBe(true);

    const invalid = validateWithSchema(loginSchema, { identifier: 'a', password: '' });
    expect(invalid.success).toBe(false);
  });

  it('enforces matching passwords on registration and reset', () => {
    const mismatch = validateWithSchema(registerSchema, {
      mobile: '+15550101',
      otp: '1234',
      username: 'johndoe',
      password: 'password1',
      confirmPassword: 'password2',
    });
    expect(mismatch.success).toBe(false);

    const resetOk = validateWithSchema(resetPasswordSchema, {
      code: '123456',
      password: 'newpassword',
      confirmPassword: 'newpassword',
    });
    expect(resetOk.success).toBe(true);
  });

  it('validates personal profile and chat message constraints', () => {
    expect(
      validateWithSchema(personalProfileSchema, {
        name: 'John Doe',
        username: 'johndoe.design',
        email: 'john@example.com',
        phone: '+1 555 014 8821',
        location: 'San Francisco, US',
        bio: 'Product designer',
      }).success
    ).toBe(true);

    expect(validateWithSchema(chatMessageSchema, { text: '   ' }).success).toBe(false);
    expect(validateWithSchema(chatMessageSchema, { text: 'Hello!' }).success).toBe(true);
  });
});
