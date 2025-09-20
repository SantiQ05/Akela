import {dbConnection} from '../utils/dbconnection.js'
import {constants} from '../utils/constants.js'
import bcrypt from 'bcrypt'

class UserService{
    async userRegister(name, email, password, birthdate){
        try{ 
            let mysqlConnection = await dbConnection.getConnection()
            if(!mysqlConnection){
                return constants.CONNECTION_ERROR
            }
            let userExists = await this.checkIfUserExists(email)
            if(!userExists){
                let hashedPassword = await this.encryptPassword(password)
                await mysqlConnection.query(
                    `CALL sp_user_signup('${name}', '${email}', '${hashedPassword}', '${birthdate}')`
                );
                return constants.USER_REGISTERED_SUCCESSFUL 
            }
            return constants.USER_ALREADY_EXISTS

        }catch(error){
            console.log("Error de conexion a la base de datos: ", error)
            return constants.DATABASE_SERVER_ERROR
        }
        
    }

    async checkIfUserExists(email){
        try{ 
            let [results, metadata] = await this.findUserInDatabase(email)
            if(results){
                if(results.length === 0){
                    return false
                }
                return true
            }
            return false
        }catch(error){
            console.log('Error mysql al verficiar si el usuario existe')
            return false
        }
    }

    async findUserInDatabase(email){
        try{ 
            let mysqlConnection = await dbConnection.getConnection()
            if(!mysqlConnection){
                return false
            }
            const [results] = await mysqlConnection.query(
                `CALL sp_user_signin('${email}')`
            ); 
            return results
        }catch(error){
            console.log('Error mysql al verficiar si el usuario existe')
            return false
        }
    }

    async encryptPassword(plainTextPassword) {
        try {
            const salt = await bcrypt.genSalt(10);
            const hash = await bcrypt.hash(plainTextPassword, salt);
            return hash;
        } catch (err) {
            console.error('Error al encriptar contraseña:', err);
            return '';
        }
    }

    async userLogin(email, password){
        try{ 
            let [foundUser, metadata] = await this.findUserInDatabase(email)
            if(foundUser){
                if(foundUser.length === 0){
                    return [constants.USER_NOT_EXISTS, null]
                }
                let hashedPassword = foundUser[0].password
                let passwordMatch = await this.decryptPassword(password, hashedPassword)
                if(!passwordMatch){
                    return [constants.PASSWORD_NOT_MATCH, null]
                }

                delete foundUser[0].password;
                return [constants.USER_AUTHENTICATED, foundUser[0]]
            }
        }catch(error){
            console.log("Error al iniciar sesion", error)
            return [constants.DATABASE_SERVER_ERROR, null]
        }
    }

    async decryptPassword(plainTextPassword, hashedPassword){
        try {
            const result = await bcrypt.compare(plainTextPassword, hashedPassword);
            return result; 
        } catch (err) {
            console.error('Error al comparar contraseñas:', err);
            return false;
        }
    }



}

export const userService = new UserService()