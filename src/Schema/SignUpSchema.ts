
import { z } from "zod";

const signUpSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Name must be at least 3 characters"),

    email: z
      .string()
      .trim()
      .email("Please enter a valid email"),

    phone: z
      .string()
      .regex(
        /^01[0125][0-9]{8}$/,
        "Please enter a valid Egyptian phone number"
      ),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters"),

    rePassword: z
      .string()
      .min(1, "Please confirm your password"),
  })
  .refine(
    (data) => data.password === data.rePassword,
    {
      message: "Passwords do not match",
      path: ["rePassword"],
    }
  );

export default signUpSchema;
