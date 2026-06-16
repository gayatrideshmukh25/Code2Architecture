import AdmZip from "adm-zip";
export const extractZip = (zipPath, outputPath) => {
  const zip = new AdmZip(zipPath);
  zip.extractAllTo(outputPath, true);
  console.log("Zip Extracted Carefully");
};
// module.export = { extractZip };
