import mysql from "mysql2/promise";

export const conexion = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "pruebaincidencias",
  port: 3306,
  multipleStatements: false,
});

// export const conexion = mysql.createPool({
//   host: "localhost",
//   user: "alf",
//   password: "alf",
//   database: "alf",
//   port: 3306,
//   multipleStatements: false,
// });
