'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Estudiante extends Model {
    static associate(models) {}
  }

  Estudiante.init(
    {
      nombre: DataTypes.STRING,
      edad: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'Estudiante',
      tableName: 'Estudiantes',
    }
  );

  return Estudiante;
};
