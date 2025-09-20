import mysql from 'mysql2/promise';

const connection = mysql.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 20,
    queueLimit: 0,
});

class DBconnection{
    async getConnection(){
        try{
            return connection
        }catch(error){
            console.log("Error de conexion a la base de datos: ", error)
            return false
        }
        
    }
}

export const dbConnection = new DBconnection()
