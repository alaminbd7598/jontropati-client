import "server-only";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient, ObjectId } from "mongodb";
import { passwordProblem } from "./validation";

// The build has no database, so a placeholder keeps it from failing. Nothing connects until a request.
const client = new MongoClient(process.env.MONGODB_URI?.trim() || "mongodb://127.0.0.1:27017", {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 8000,
});
const database = client.db(process.env.DB_NAME?.trim() || "jontropati");

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  process.env.BETTER_AUTH_URL?.trim() || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

const googleId = process.env.GOOGLE_CLIENT_ID?.trim();
const googleSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
export const googleReady = Boolean(googleId && googleSecret);

const createAuth = () => betterAuth({
  appName: "Jontropati",
  baseURL: siteUrl,
  secret: process.env.BETTER_AUTH_SECRET?.trim(),
  database: mongodbAdapter(database, { client }),
  onAPIError: { errorURL: "/login" },
  emailAndPassword: { enabled: true, minPasswordLength: 6, autoSignIn: true },
  socialProviders: googleReady
    ? { google: { clientId: googleId!, clientSecret: googleSecret!, prompt: "select_account" } }
    : {},
  user: {
    additionalFields: {
      role: { type: "string", input: false, defaultValue: "customer" },
      phone: { type: "string", input: false, defaultValue: "" },
      address: { type: "string", input: false, defaultValue: "" },
      blocked: { type: "boolean", input: false, defaultValue: false },
      // Set on the register form. It can only ever ask for the owner role, never admin.
      joinAsOwner: { type: "boolean", required: false, defaultValue: false },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const problem = passwordProblem(String(ctx.body?.password ?? ""));
      if (problem) throw new APIError("BAD_REQUEST", { message: problem });
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => ({
          data: { ...user, role: (user as { joinAsOwner?: boolean }).joinAsOwner === true ? "owner" : "customer" },
        }),
      },
    },
    session: {
      create: {
        before: async (session) => {
          const user = await database.collection("user").findOne({ _id: new ObjectId(session.userId) });
          if (user?.blocked) throw new APIError("FORBIDDEN", { message: "This account is suspended." });
        },
      },
    },
  },
  plugins: [
    jwt({
      jwt: {
        issuer: "jontropati",
        audience: "jontropati-api",
        expirationTime: "1h",
        definePayload: ({ user }) => ({ email: user.email, role: user.role }),
      },
    }),
    nextCookies(),
  ],
});

let auth: ReturnType<typeof createAuth> | undefined;

/**
 * Better Auth starts building indexes as soon as it is created. On Vercel that work can be frozen halfway
 * and leave the connection broken, so it is created only once a request has a working connection.
 * connect() does nothing when the client is already connected.
 */
export async function getAuth() {
  await client.connect().catch(() => client.connect());
  return (auth ??= createAuth());
}
