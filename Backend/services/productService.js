import {dbConnection} from '../utils/dbconnection.js'
import {constants} from '../utils/constants.js'

class ProductService{
    async getProductById(idProduct){
        try{ 
            let mysqlConnection = await dbConnection.getConnection()
            if(!mysqlConnection){
                return [constants.CONNECTION_ERROR, null]
            }
            let [results, metadata] = await mysqlConnection.query(
                `CALL sp_get_product('${idProduct}')`
            );
            return [constants.PRODUCTS_RETRIEVED_SUCCESSFUL, results[0]]
        }catch(error){
            console.log("Error de conexion a la base de datos: ", error)
            return [constants.DATABASE_SERVER_ERROR, null]
        }
    }

    async getAllFeaturedProducts() {
        try{ 
            let mysqlConnection = await dbConnection.getConnection()
            if(!mysqlConnection){
                return [constants.CONNECTION_ERROR, null]
            }
            let [results, metadata] = await mysqlConnection.query(
                `CALL sp_get_featured_products()`
            );
            return [constants.PRODUCTS_RETRIEVED_SUCCESSFUL , results[0]]
        }catch(error){
            console.log("Error de conexion a la base de datos: ", error)
            return [constants.DATABASE_SERVER_ERROR, null]
        }
    }

    async getAllProducts(){
        try{ 
            let mysqlConnection = await dbConnection.getConnection()
            if(!mysqlConnection){
                return [constants.CONNECTION_ERROR, null]
            }
            let [results, metadata] = await mysqlConnection.query(
                `CALL sp_get_all_products()`
            );
            return [constants.PRODUCTS_RETRIEVED_SUCCESSFUL , results[0]]
        }catch(error){
            console.log("Error de conexion a la base de datos: ", error)
            return [constants.DATABASE_SERVER_ERROR, null]
        }
    }
    
    async createProduct(name, description, price, size, petCategory){
        try{ 
            let mysqlConnection = await dbConnection.getConnection()
            if(!mysqlConnection){
                return constants.CONNECTION_ERROR
            }
            let productExists = await this.checkIfProductExists(name, size)
            if(!productExists){
                await mysqlConnection.query(
                    `CALL sp_create_product('${name}', '${description}', '${price}', '${size}' , '${petCategory}')`
                );
                return constants.PRODUCT_CREATED_SUCCESSFUL 
            }
            return constants.PRODUCT_ALREADY_EXISTS

        }catch(error){
            console.log("Error de conexion a la base de datos: ", error)
            return constants.DATABASE_SERVER_ERROR
        }
        
    }

    async checkIfProductExists(name, size){
        try{ 
            let [results, metadata] = await this.findProductInDatabase(name, size)
            if(results){
                if(results.length === 0){
                    return false
                }
                return true
            }
            return false
        }catch(error){
            console.log('Error mysql al verficiar si el producto existe')
            return false
        }
    }

    async checkIfProductExistsById(idProduct){
        try{ 
            let [results, metadata] = await this.findProductInDatabaseById(idProduct)
            if(results){
                if(results.length === 0){
                    return false
                }
                return true
            }
            return false
        }catch(error){
            console.log('Error mysql al verficiar si el producto existe')
            return false
        }
    }

    async checkIfOtherProductExists(idProduct, name, size) {
        try {
            let [results] = await this.findProductInDatabase(name, size);
            if (results.length > 0) {
                let product = results[0]; 
                if (product.idProduct !== idProduct) {
                    return true;
                }
            }
            return false; 
        } catch (error) {
            console.log('Error mysql al verificar duplicados');
            return false;
        }
    }


    async findProductInDatabase(name, size){
        try{ 
            let mysqlConnection = await dbConnection.getConnection()
            if(!mysqlConnection){
                return false
            }
            const [results] = await mysqlConnection.query(
                `CALL sp_find_product('${name}', '${size}')`
            ); 
            return results
        }catch(error){
            console.log('Error mysql al verficiar si el uproducto existe')
            return false
        }
    }

    async findProductInDatabaseById(idProduct){
        try{ 
            let mysqlConnection = await dbConnection.getConnection()
            if(!mysqlConnection){
                return false
            }
            const [results] = await mysqlConnection.query(
                `CALL sp_find_product_by_id('${idProduct}')`
            ); 
            return results
        }catch(error){
            console.log('Error mysql al verficiar si el uproducto existe')
            return false
        }
    }


    async updateProduct(idProduct, name, description, price, size, petCategory, avaliableQuantity) {
        try {
            let mysqlConnection = await dbConnection.getConnection();
            if (!mysqlConnection) {
                return constants.CONNECTION_ERROR;
            }
            let productExistsById = await this.checkIfProductExistsById(idProduct);
            if (!productExistsById) {
                return constants.PRODUCT_NOT_EXISTS;
            }
            let duplicateProduct = await this.checkIfOtherProductExists(idProduct, name, size);
            if (duplicateProduct) {
                return constants.PRODUCT_ALREADY_EXISTS;
            }
            await mysqlConnection.query(
                `CALL sp_update_product('${idProduct}', '${name}', '${description}', '${price}', '${size}', '${petCategory}', '${avaliableQuantity}')`
            );
            return constants.PRODUCT_UPDATED_SUCCESSFUL;
        } catch (error) {
            console.log("Error de conexion a la base de datos: ", error);
            return constants.DATABASE_SERVER_ERROR;
        }
    }

    async deleteProduct(productId) {
        try{ 
            let mysqlConnection = await dbConnection.getConnection()
            if(!mysqlConnection){
                return constants.CONNECTION_ERROR
            }
            await mysqlConnection.query(
                `CALL sp_delete_product('${productId}')`
            );
            return constants.PRODUCT_DELETED_SUCCESSFUL
        }catch(error){
            console.log("Error de conexion a la base de datos: ", error)
            return constants.DATABASE_SERVER_ERROR
        }
    }
    
    
}

export const productService = new ProductService()