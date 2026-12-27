// BASE_PATH is "/diya-ui" on GitHub Pages and empty on localhost.
export default {
  output: "export",
  trailingSlash: true,
  turbopack: { root: import.meta.dirname },
  basePath: process.env.BASE_PATH ?? "",
  env: { NEXT_PUBLIC_BASE_PATH: process.env.BASE_PATH ?? "" },
}
