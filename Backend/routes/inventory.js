import express from 'express';
import {productService} from '../services/productService.js';
import {constants} from '../utils/constants.js';
import { validateJWTCookie } from '../middleware/token.js';
import {roleConstants} from '../utils/roleConstants.js'

var router = express.Router();

router.get('/products/featured', async(req, res) => {
    try{
        let [resultConstant, results] = await productService.getAllFeaturedProducts()
        if(resultConstant === constants.DATABASE_SERVER_ERROR){
            return res.status(500).json({
                success: false,
                message: "products featured retrieve failed, database error"
            })
        }
        if(resultConstant === constants.PRODUCTS_RETRIEVED_SUCCESSFUL){
            return res.status(200).json({
                success: true,
                message: "products featured retrieve successful",
                data: results
            })
        }
        if(resultConstant === constants.CONNECTION_ERROR){
            return res.status(500).json({
                success: false,
                message: "Connection error"
            })
        }
    }catch(error){
        console.log("Error al obtener los productos destacados: ", error)
        return res.status(500).json({
            success: false,
            message: "products featured retrieve failed, internal server error"
        })
    }    
})

router.get('/products/all', async(req, res) => {
    try{
        let [resultConstant, results] = await productService.getAllProducts()
        if(resultConstant === constants.DATABASE_SERVER_ERROR){
            return res.status(500).json({
                success: false,
                message: "products retrieve failed, database error"
            })
        }
        if(resultConstant === constants.PRODUCTS_RETRIEVED_SUCCESSFUL){
            return res.status(200).json({
                success: true,
                message: "products retrieve successful",
                data: results
            })
        }
        if(resultConstant === constants.CONNECTION_ERROR){
            return res.status(500).json({
                success: false,
                message: "Connection error"
            })
        }
    }catch(error){
        console.log("Error al obtener los productos: ", error)
        return res.status(500).json({
            success: false,
            message: "products retrieve failed, internal server error"
        })
    }    
})

router.get('/product/:id', async(req, res) => {
    try{
        if(!req.params.id){
            return res.status(422).json({
                success: false,
                message: "mising query parameter"
            })
        }
        let idProduct = req.params.id;
        let [resultConstant, results] = await productService.getProductById(idProduct)
        if(resultConstant === constants.DATABASE_SERVER_ERROR){
            return res.status(500).json({
                success: false,
                message: "product retrieve failed, database error"
            })
        }
        if(resultConstant === constants.PRODUCTS_RETRIEVED_SUCCESSFUL){
            return res.status(200).json({
                success: true,
                message: "product retrieve successful",
                data: results
            })
        }
        if(resultConstant === constants.CONNECTION_ERROR){
            return res.status(500).json({
                success: false,
                message: "Connection error"
            })
        }
    }catch(error){
        console.log("Error al obtener el product: ", error)
        return res.status(500).json({
            success: false,
            message: "product retrieve failed, internal server error"
        })
    }    
})

router.post('/products', validateJWTCookie([roleConstants.ADMIN]), async(req,res) => {
    if(!req.body.name || !req.body.description || !req.body.price || !req.body.size || !req.body.petCategory){
        return res.status(422).json({
            success: false,
            message: "the request body has a mising parameter"
        })
    }
    let name = req.body.name
    let description = req.body.description
    let price = req.body.price
    let size = req.body.size
    let petCategory = req.body.petCategory

    try{
        let resultConstant = await productService.createProduct(name, description, price, size, petCategory)
        if(resultConstant === constants.DATABASE_SERVER_ERROR){
            return res.status(500).json({
                success: false,
                message: "product not registered, database error"
            })
        }
        if(resultConstant === constants.PRODUCT_CREATED_SUCCESSFUL){
            return res.status(200).json({
                success: true,
                message: "product created successful"
            })
        }
        if(resultConstant === constants.PRODUCT_ALREADY_EXISTS){
            return res.status(409).json({
                success: false,
                message: "This product already exists"
            })
        }
        if(resultConstant === constants.CONNECTION_ERROR){
            return res.status(500).json({
                success: false,
                message: "Connection error"
            })
        }
    }catch(error){
        console.log("Error al registrar el product: ", error)
        return res.status(500).json({
            success: false,
            message: "Product not registered, internal server error"
        })
    }    

})

router.put('/products', validateJWTCookie([roleConstants.ADMIN]), async (req, res) => {
    if (!req.body.idProduct || !req.body.name || !req.body.description || !req.body.price || !req.body.size || !req.body.petCategory || !req.body.avaliableQuantity) {
        return res.status(422).json({
            success: false,
            message: "The request body has a missing parameter"
        })
    }

    let idProduct = req.body.idProduct;
    let name = req.body.name;
    let description = req.body.description;
    let price = req.body.price;
    let size = req.body.size;
    let petCategory = req.body.petCategory;
    let avaliableQuantity = req.body.avaliableQuantity;

    try {
        let resultConstant = await productService.updateProduct(idProduct, name, description, price, size, petCategory, avaliableQuantity);

        if (resultConstant === constants.DATABASE_SERVER_ERROR) {
            return res.status(500).json({
                success: false,
                message: "Product not registered, database error"
            })
        }
        if (resultConstant === constants.PRODUCT_UPDATED_SUCCESSFUL) {
            return res.status(200).json({
                success: true,
                message: "Product updated successfully"
            })
        }
        if (resultConstant === constants.PRODUCT_NOT_EXISTS) {
            return res.status(404).json({
                success: false,
                message: "This product does not exist"
            })
        }
        if (resultConstant === constants.PRODUCT_ALREADY_EXISTS) {
            return res.status(400).json({
                success: false,
                message: "Other product already exists"
            })
        }   
        if (resultConstant === constants.CONNECTION_ERROR) {
            return res.status(500).json({
                success: false,
                message: "Connection error"
            })
        }
    } catch (error) {
        console.log("Error updating product: ", error);
        return res.status(500).json({
            success: false,
            message: "Product not updated, internal server error"
        })
    }
})


router.delete('/product/:id', validateJWTCookie([roleConstants.ADMIN]), async(req,res) => {
    try{
        if(!req.params.id){
            return res.status(422).json({
                success: false,
                message: "mising query parameter"
            })
        }
        let idProduct = req.params.id;
        let resultConstant = await productService.deleteProduct(idProduct)
        if(resultConstant === constants.DATABASE_SERVER_ERROR){
            return res.status(500).json({
                success: false,
                message: "product deleted failed, database error"
            })
        }
        if(resultConstant === constants.PRODUCT_DELETED_SUCCESSFUL){
            return res.status(200).json({
                success: true,
                message: "product deleted successful",
            })
        }
        if(resultConstant === constants.CONNECTION_ERROR){
            return res.status(500).json({
                success: false,
                message: "Connection error"
            })
        }
    }catch(error){
        console.log("Error al eliminar el product: ", error)
        return res.status(500).json({
            success: false,
            message: "product delete failed, internal server error"
        })
    }    
})

export const inventory = router



