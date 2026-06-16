import path from "path";
import { extractZip } from "../utils/extractZip.js";
import { scanFolder } from "../utils/fileScanner.js";
import { relationshipBuilder } from "../builders/relationshipBuilder.js";
import { graphBuilder } from "../builders/graphBuilder.js";

export const uploadController = (req, resp) => {
  try {
    const zipPath = req.file.path;

    const outputFolder = path.join("extracted", Date.now().toString());
    const allRoutes = [];
    const allControllers = [];
    extractZip(zipPath, outputFolder);
    const result = scanFolder(outputFolder, allRoutes, allControllers);
    const relationships = relationshipBuilder(
      result.routes,
      result.controllers,
    );

    const graph = graphBuilder(relationships);

    console.log(graph);

    console.log(relationships);

    console.log("File uploaded successfully");

    resp.status(200).json({
      success: true,
      message: "ZIP uploaded and extracted successfully",
      graph,
      extractedTo: outputFolder,
    });
  } catch (err) {
    console.log("Error in uploading file", err);

    resp.status(500).json({
      success: false,
      message: "Error in uploading file",
    });
  }
};
