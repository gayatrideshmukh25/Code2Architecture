const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;

function controllerParser(code) {
  const ast = parser.parse(code, {
    sourceType: "unambiguous",
  });
  const ignoredObjects = [
    "console",
    "req",
    "res",
    "resp",
    "response",
    "jwt",
    "bcrypt",
    "rows",
    "row",
    "months",
    "values",
    "Date",
    "Math",
    "JSON",
  ];
  const controllers = [];

  traverse(ast, {
    AssignmentExpression(path) {
      const left = path.node.left;

      // exports.postlogin = ...
      if (left.type === "MemberExpression" && left.object.name === "exports") {
        const controllerName = left.property.name;

        const models = new Set();
        const operations = new Set();

        path.traverse({
          CallExpression(innerPath) {
            const callee = innerPath.node.callee;

            // Must be something.method()
            if (callee.type !== "MemberExpression") {
              return;
            }

            if (!callee.object?.name || !callee.property?.name) {
              return;
            }

            if (ignoredObjects.includes(callee.object.name)) {
              return;
            }

            models.add(callee.object.name);
            operations.add(callee.property.name);
          },
        });

        controllers.push({
          controller: controllerName,
          models: [...models],
          operations: [...operations],
        });
      }
    },
  });
  // console.log(controllers);
  return controllers;
}

module.exports = { controllerParser };
