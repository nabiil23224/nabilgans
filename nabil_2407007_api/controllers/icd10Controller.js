const ICD10 = require("../models/Icd10");
const crudFactory = require("../utils/crudFactory");
const response = require("../utils/response");

/*
|--------------------------------------------------------------------------
| Factory CRUD
|--------------------------------------------------------------------------
*/
const crud = crudFactory({
  Model: ICD10,
  entity: "ICD10",
  module: "MASTER",
  searchFields: ["code", "name"],
});

/*
|--------------------------------------------------------------------------
| Search ICD10
|--------------------------------------------------------------------------
| GET /api/icd10/search?keyword=I10
| GET /api/icd10/search?keyword=hipertensi
|--------------------------------------------------------------------------
*/
const search = async (req, res) => {
  try {
    const keyword = (req.query.keyword || "").trim();

    const filter = {
      is_deleted: false,
    };

    if (keyword) {
      filter.$or = [
        {
          code: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          name: {
            $regex: keyword,
            $options: "i",
          },
        },
      ];
    }

    const data = await ICD10.find(filter)
      .select("_id code name")
      .sort({ code: 1 })
      .limit(20)
      .lean();

    return response.success(res, {
      message: "Berhasil mengambil data ICD-10",
      data,
    });
  } catch (err) {
    return response.error(res, {
      message: err.message,
      err,
    });
  }
};

module.exports = {
  ...crud,
  search,
};