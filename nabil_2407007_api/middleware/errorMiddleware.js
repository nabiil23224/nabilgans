const response = require('../utils/response');

const notFound = (req, res, next) => {

  return response.error(res, {
    code: 404,
    message: 'Endpoint tidak ditemukan',
  });

};

const errorHandler = (err, req, res, next) => {

  return response.error(res, {
    code: res.statusCode !== 200
      ? res.statusCode
      : 500,
    message: err.message || 'Internal Server Error',
    err,
  });

};

module.exports = {
  notFound,
  errorHandler,
};