const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;

function routeParser(code) {
  const ast = parser.parse(code, {
    sourceType: "unambiguous",
  });

  const routes = [];

  traverse(ast, {
    CallExpression(path) {
      const callee = path.node.callee;

      // must be something.get/post/put/delete
      if (callee.type === "MemberExpression") {
        const method = callee.property?.name;

        const allowedMethods = ["get", "post", "put", "delete", "patch"];

        if (!allowedMethods.includes(method)) return;

        const args = path.node.arguments;

        if (!args || args.length < 2) return;

        routes.push({
          method: method.toUpperCase(),
          path: args[0]?.value,
          handler: args[args.length - 1]?.name || "anonymous",
        });
      }
    },
  });
  // console.log(routes);

  return routes;
}

module.exports = { routeParser };
