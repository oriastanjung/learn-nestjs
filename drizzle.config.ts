import { defineConfig } from "drizzle-kit"
import { DATABASE_URL } from "@/config/index.js"

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/modules/**/entities/*.entity.ts",
  out: "./drizzle",
  dbCredentials: {url : DATABASE_URL!}
})
