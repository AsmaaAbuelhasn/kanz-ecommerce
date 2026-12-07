
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    token: string;
  }

  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"];

    kanzToken: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    kanzToken: string;
  }
}
