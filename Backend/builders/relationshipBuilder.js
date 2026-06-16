function relationshipBuilder(routes, controllers) {
  const relationships = [];

  routes.forEach((route) => {
    const controllerInfo = controllers.find(
      (c) => c.controller === route.handler,
    );

    if (controllerInfo) {
      relationships.push({
        route: route.path,
        method: route.method,
        controller: controllerInfo.controller,
        models: controllerInfo.models,
        operations: controllerInfo.operations,
      });
    }
  });
  // console.log("Relationships:", relationships);
  return relationships;
}

module.exports = { relationshipBuilder };
