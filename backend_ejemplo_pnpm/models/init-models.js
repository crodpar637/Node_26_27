var DataTypes = require("sequelize").DataTypes;
var _notas = require("./notas");

function initModels(sequelize) {
  var notas = _notas(sequelize, DataTypes);


  return {
    notas,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
