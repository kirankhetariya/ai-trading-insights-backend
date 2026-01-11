import path from "path";
import moduleAlias from "module-alias";

const isProduction =
  process.env.NODE_ENV === "production" || process.argv[1].includes("dist");

if (isProduction) {
  moduleAlias.addAliases({
    "@config": path.join(__dirname, "config"),
    "@controllers": path.join(__dirname, "controllers"),
    "@models": path.join(__dirname, "models"),
    "@services": path.join(__dirname, "services"),
    "@utils": path.join(__dirname, "utils"),
    "@middleware": path.join(__dirname, "middleware"),
    "@routes": path.join(__dirname, "routes"),
    "@app-types": path.join(__dirname, "types"),
    "@constants": path.join(__dirname, "constants"),
    "@validations": path.join(__dirname, "validations"),
  });
}
