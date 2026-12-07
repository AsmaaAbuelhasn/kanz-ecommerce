
import { z } from "zod";
import signUpSchema from "@/Schema/SignUpSchema";

type SignUpValues = z.infer<typeof signUpSchema>;

export default SignUpValues;
