/**
 * @module schemas/validationSchemas.ts
 * Zod validation schemas for authentication, post creation, messaging, and profile settings.
 */
import { z } from 'zod';

export const loginSchema = z.object({
  identifier: z.string().trim().min(2, 'Please enter your email, username, or mobile.'),
  password: z.string().trim().min(1, 'Please enter your password.'),
});

export const registerSchema = z
  .object({
    mobile: z.string().trim().min(7, 'Enter a valid mobile number.'),
    otp: z.string().trim().min(4, 'Enter the 4–6 digit OTP code.'),
    username: z.string().trim().min(2, 'Username must be at least 2 characters.'),
    password: z.string().min(6, 'Password must be at least 6 characters.'),
    confirmPassword: z.string().min(6, 'Confirm your password.'),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const resetPasswordSchema = z
  .object({
    code: z.string().trim().min(4, 'Enter the verification code.'),
    password: z.string().min(6, 'New password must be at least 6 characters.'),
    confirmPassword: z.string().min(6, 'Confirm your new password.'),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const personalProfileSchema = z.object({
  name: z.string().trim().min(2, 'Name is required.'),
  username: z.string().trim().min(2, 'Username is required.'),
  email: z.string().trim().email('Enter a valid email address.'),
  phone: z.string().trim().min(6, 'Enter a valid phone number.'),
  location: z.string().trim().min(2, 'Location is required.'),
  bio: z.string().max(120, 'Bio must be 120 characters or less.'),
});

export const chatMessageSchema = z.object({
  text: z.string().trim().min(1, 'Message cannot be empty.').max(2000),
});

export function validateWithSchema<T>(
  schema: z.ZodType<T>,
  data: unknown
): { success: true; data: T } | { success: false; error: string } {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  }
  return {
    success: false,
    error: result.error.issues[0]?.message || 'Validation failed.',
  };
}
