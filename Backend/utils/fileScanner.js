const fs = require("fs");
const path = require("path");
const { routeParser } = require("../parsers/routeParser");
const { controllerParser } = require("../parsers/controllerParser");

function scanFolder(folderPath, allRoutes = [], allControllers = []) {
  const files = fs.readdirSync(folderPath);

  files.forEach((file) => {
    const fullPath = path.join(folderPath, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      scanFolder(fullPath, allRoutes, allControllers);
    } else if (file.endsWith(".js") && fullPath.includes("Routes")) {
      const code = fs.readFileSync(fullPath, "utf8");

      const routes = routeParser(code);

      allRoutes.push(...routes);

      console.log(`Route file scanned: ${fullPath}`);
    } else if (file.endsWith(".js") && fullPath.includes("controller")) {
      const code = fs.readFileSync(fullPath, "utf8");

      const controllers = controllerParser(code);

      allControllers.push(...controllers);

      console.log(`Controller file scanned: ${fullPath}`);
    }
  });

  return {
    routes: allRoutes,
    controllers: allControllers,
  };
}

module.exports = { scanFolder };
