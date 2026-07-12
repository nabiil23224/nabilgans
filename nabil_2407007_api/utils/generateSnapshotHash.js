const SHA256 =
require("crypto-js/sha256");

module.exports = (data) => {

  const cleanData = JSON.parse(
    JSON.stringify(data)
  );

  delete cleanData.createdAt;
  delete cleanData.updatedAt;
  delete cleanData.__v;
  delete cleanData._id;
  console.log("Data for Snapshot Hash:", data);
  console.log("Clean Data for Snapshot Hash:", cleanData);
  return SHA256(
    JSON.stringify(cleanData)
  ).toString();

};