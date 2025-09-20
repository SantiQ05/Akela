import {dbConnection} from '../utils/dbconnection.js'
import {constants} from '../utils/constants.js'

class FormService{
    async formRegister(name, email, phone, petCategory, message){
        try{ 
            let mysqlConnection = await dbConnection.getConnection()
            if(!mysqlConnection){
                return constants.CONNECTION_ERROR
            }
            await mysqlConnection.query(
                `CALL sp_contactForm('${name}', '${email}', '${phone}', '${petCategory}', '${message}')`
            );
            return constants.FORM_SUMBITTED
        }catch(error){
            console.log("Error de conexion a la base de datos: ", error)
            return constants.DATABASE_SERVER_ERROR
        }
    }
}

export const formService = new FormService()