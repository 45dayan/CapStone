import mysql from "mysql2"

export const db = mysql.createPool({
  host: process.env.DB_HOST || "capstone-mysql",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "blog",
  multipleStatements: true,
  waitForConnections: true,
  connectionLimit: 10,
  allowPublicKeyRetrieval: true
})

db.query(`
  CREATE TABLE IF NOT EXISTS users (id INT AUTO_INCREMENT PRIMARY KEY, username VARCHAR(45) NOT NULL, email VARCHAR(255) NOT NULL, password VARCHAR(255) NOT NULL, img VARCHAR(255));
  CREATE TABLE IF NOT EXISTS posts (id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(255) NOT NULL, \`desc\` VARCHAR(1000) NOT NULL, img VARCHAR(255) NOT NULL, date DATETIME NOT NULL, uid INT NOT NULL, cat VARCHAR(45), FOREIGN KEY (uid) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE);
`, (err) => console.log(err ? err.message : "Tables ready"))
