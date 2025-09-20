import express from 'express';
import {formService} from '../services/formService.js';
import {constants} from '../utils/constants.js';

var router = express.Router();

router.post('/send-message', async(req, res) => {
    if(!req.body.name || !req.body.email || !req.body.phone || !req.body.petCategory || !req.body.message){
        return res.status(422).json({
            success: false,
            message: "the request body has a mising parameter"
        })
    } 
    let name = req.body.name
    let email = req.body.email
    let phone = req.body.phone
    let petCategory = req.body.petCategory
    let message = req.body.message

    try{
        let resultConstant = await formService.formRegister(name, email, phone, petCategory, message)
        if(resultConstant === constants.DATABASE_SERVER_ERROR){
            return res.status(500).json({
                success: false,
                message: "form not sumbitted, database error"
            })
        }
        if(resultConstant === constants.FORM_SUMBITTED){
            return res.status(200).json({
                success: true,
                message: "form sumbitted successful"
            })
        }
        if(resultConstant === constants.CONNECTION_ERROR){
            return res.status(500).json({
                success: false,
                message: "Connection error"
            })
        }
    }catch(error){
        console.log("Error al llenar formulario: ", error)
        return res.status(500).json({
            success: false,
            message: "form not sumbitted, internal server error"
        })
    }

}) 

export const contactForm = router