import { z } from 'zod';

// Auth schemas
export const signUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(12, 'Password must be at least 12 characters')
    .regex(/[A-Z]/, 'Password must contain uppercase letter')
    .regex(/[0-9]/, 'Password must contain number')
    .regex(/[^a-zA-Z0-9]/, 'Password must contain special character'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
});

export const signInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const mfaSetupSchema = z.object({
  secret: z.string(),
  backupCodes: z.array(z.string()),
});

export const mfaVerifySchema = z.object({
  code: z.string().length(6, 'Must be 6 digits').regex(/^\d+$/, 'Must contain only digits'),
});

// Client schemas
export const clientSchema = z.object({
  name: z.string().min(1, 'Client name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  address: z.string().optional(),
  notes: z.string().optional(),
  preferredCurrency: z.string().optional(),
});

// Invoice line item schema
export const lineItemSchema = z.object({
  description: z.string().min(1, 'Description is required'),
  quantity: z.number().positive('Quantity must be positive'),
  unitPrice: z.number().positive('Unit price must be positive'),
});

// Invoice schemas
export const invoiceSchema = z.object({
  clientId: z.string().min(1, 'Client is required'),
  invoiceNumber: z.string().min(1, 'Invoice number is required'),
  issueDate: z.date(),
  dueDate: z.date(),
  lineItems: z.array(lineItemSchema).min(1, 'At least one line item is required'),
  tax: z.number().min(0).max(100).optional().default(0),
  currency: z.string().optional().default('USD'),
  notes: z.string().optional(),
});

// Reminder preference schema
export const reminderPreferenceSchema = z.object({
  reminder1DaysBefore: z.number().int().positive('Must be positive'),
  reminder2OnDueDate: z.boolean(),
  reminder3DaysAfter: z.number().int().positive('Must be positive'),
  reminderFrequency: z.number().int().positive('Must be positive'),
  reminderTone: z.enum(['PROFESSIONAL', 'FRIENDLY', 'FIRM', 'FINAL_NOTICE']),
  emailEnabled: z.boolean(),
  smsEnabled: z.boolean(),
});

// Subscription schema
export const subscriptionSchema = z.object({
  plan: z.enum(['FREE', 'PRO', 'BUSINESS', 'ENTERPRISE']),
});

// Payment schema
export const paymentSchema = z.object({
  invoiceId: z.string(),
  amount: z.number().positive('Amount must be positive'),
  method: z.enum(['STRIPE', 'BANK_TRANSFER', 'CASH', 'CHEQUE', 'OTHER']),
});

// Profile schema
export const profileSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  businessName: z.string().optional(),
  businessAddress: z.string().optional(),
  preferredCurrency: z.string().optional(),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type ClientInput = z.infer<typeof clientSchema>;
export type InvoiceInput = z.infer<typeof invoiceSchema>;
export type LineItemInput = z.infer<typeof lineItemSchema>;
export type ReminderPreferenceInput = z.infer<typeof reminderPreferenceSchema>;
export type PaymentInput = z.infer<typeof paymentSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
