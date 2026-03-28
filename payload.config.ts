/**
 * Mirror of `payload.config.js` (same schema). Payload CLI loads `.js` first so
 * `generate:importmap` works on Node 23 without the `.ts` → tsx path.
 * When changing collections or fields, update **both** files or run a diff to stay in sync.
 */
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { slugify } from "./lib/slugify.js";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: "users",
  },
  collections: [
    {
      slug: "users",
      auth: true,
      admin: { useAsTitle: "email" },
      fields: [],
    },
    {
      slug: "posts",
      admin: { useAsTitle: "title" },
      access: {
        read: () => true,
      },
      fields: [
        { name: "title", type: "text", required: true },
        { name: "emoji", type: "text", required: true },
        {
          name: "content",
          type: "richText",
          required: false,
        },
        {
          name: "slug",
          type: "text",
          required: true,
          unique: true,
          index: true,
          admin: {
            position: "sidebar",
            readOnly: true,
            description: "Generated from the title for clean URLs.",
          },
        },
      ],
      hooks: {
        beforeChange: [
          ({ data, operation }) => {
            if (operation !== "create" && operation !== "update") return;
            const title = typeof data.title === "string" ? data.title : "";
            if (title) data.slug = slugify(title);
          },
        ],
      },
    },
  ],
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI,
    },
    push: true,
  }),
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET ?? "",
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
