const ServiceType = require("../models/ServiceType");
const crudFactory = require("../utils/crudFactory");
module.exports = crudFactory({
  Model: ServiceType,
  entity: "SERVICE_TYPE",
  module: "MASTER",
  searchFields: ["code", "name"],
});