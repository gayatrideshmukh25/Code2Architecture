const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;

const code = `
router.get("/users", getUsers);
`;

const ast = parser.parse(code);
traverse(ast, {
  CallExpression(path) {
    const route = {
      method: path.node.callee.property.name.toUpperCase(),

      path: path.node.arguments[0].value,

      handler: path.node.arguments[1].name,
    };

    console.log(route);
    // console.log(path.node.callee.object.name);
    // console.log(path.node.callee.property.name);
    // console.log(path.node.arguments[0].value);
    // console.log(path.node.arguments[1].name);
  },
});
