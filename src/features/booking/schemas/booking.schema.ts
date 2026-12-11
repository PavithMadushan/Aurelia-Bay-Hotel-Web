import { z } from 'zod';

export const bookingSchema = z
  .object({
    fullName: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
    checkIn: z.iso.date(),
    checkOut: z.iso.date(),
    guests: z.number().int().min(1).max(10),
  })
  .refine(
    (data) => data.checkOut > data.checkIn,
    {
      message: 'Check-out must be after check-in.',
      path: ['checkOut'],
    },
  );

export type BookingInput = z.infer<typeof bookingSchema>;