
import { z } from "zod";

const checkoutSchema = z.object({
  details: z.string().min(5, "Please enter your delivery address"),
  phone: z
    .string()
    .min(11, "Phone number must be 11 digits")
    .max(11, "Phone number must be 11 digits")
    .regex(/^01[0125][0-9]{8}$/, "Please enter a valid Egyptian phone number"),
  city: z.string().min(2, "Please enter your city"),
});

export default checkoutSchema;
