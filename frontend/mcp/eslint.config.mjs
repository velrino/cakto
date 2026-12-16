import next from "eslint-config-next/core-web-vitals";

const zones = [
  {
    target: ["app", "modules/home"],
    from: "modules/mcp",
    except: ["index.ts", "content.ts"],
    message: "Use @/modules/mcp or its server-safe content entry point.",
  },
  {
    target: "app",
    from: "modules/home",
    except: ["cube/index.ts", "globe/index.ts", "shared/index.ts"],
    message:
      "Use the public entry point for the home variant or shared layout.",
  },
  {
    target: ["shared", "components/ui", "lib"],
    from: "modules",
    message: "Keep application primitives independent of domain modules.",
  },
  {
    target: "modules/mcp",
    from: "modules/home",
    message: "Keep MCP functionality independent of the home page.",
  },
  ...["cube", "globe"].map((variant) => ({
    target: [
      "modules/home/shared",
      "modules/home/" + (variant === "cube" ? "globe" : "cube"),
    ],
    from: "modules/home/" + variant,
    message: "Move behavior used by both variants to modules/home/shared.",
  })),
];

export default [
  ...next,
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    rules: {
      "import/no-restricted-paths": [
        "error",
        { basePath: import.meta.dirname, zones },
      ],
    },
  },
];
