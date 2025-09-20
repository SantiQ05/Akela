import express from 'express';
import {userService} from '../services/userService.js';
import {constants} from '../utils/constants.js';
import jwt from 'jsonwebtoken'
import { validateJWTCookie } from '../middleware/token.js';
import { roleConstants } from '../utils/roleConstants.js';

var router = express.Router();


router.post('/signup', async(req,res) => {
    if(!req.body.name || !req.body.email || !req.body.password || !req.body.birthdate){
        return res.status(422).json({
            success: false,
            message: "the request body has a mising parameter"
        })
    } 
    let name = req.body.name
    let email = req.body.email
    let password = req.body.password
    let birthdate = req.body.birthdate
    
    try{
        let resultConstant = await userService.userRegister(name, email, password, birthdate)
        if(resultConstant === constants.DATABASE_SERVER_ERROR){
            return res.status(500).json({
                success: false,
                message: "user not registered, database error"
            })
        }
        if(resultConstant === constants.USER_REGISTERED_SUCCESSFUL){
            return res.status(200).json({
                success: true,
                message: "user registered successful"
            })
        }
        if(resultConstant === constants.USER_ALREADY_EXISTS){
            return res.status(409).json({
                success: false,
                message: "This user already exists"
            })
        }
        if(resultConstant === constants.CONNECTION_ERROR){
            return res.status(500).json({
                success: false,
                message: "Connection error"
            })
        }
    }catch(error){
        console.log("Error al registrar el usuario: ", error)
        return res.status(500).json({
            success: false,
            message: "user not registered, internal server error"
        })
    }
})

router.post('/signin', async(req,res) => {
    if(!req.body.email || !req.body.password){
        return res.status(422).json({
            success: false,
            message: "the request body has a mising parameter"
        })
    } 
    let email = req.body.email
    let password = req.body.password
    try{
        let [ resultConstant, userData ] = await userService.userLogin(email, password)
        if(resultConstant === constants.DATABASE_SERVER_ERROR){
            return res.status(500).json({
                success: false,
                message: "user not authenticated, database error"
            })
        }
        if(resultConstant === constants.USER_AUTHENTICATED){
            const token = jwt.sign({ user_id: userData.idUser, user_role: userData.idRole }, process.env.JWT_SECRET, { expiresIn: '1h' });
            res.cookie('token', token, {
                httpOnly: true,
                secure: false,
                sameSite: 'Strict',
                maxAge: 1000 * 60 * 60 
              });

            return res.status(200).json({
                success: true,
                message: "user authenticated successful",
            })
        }
        if(resultConstant === constants.USER_NOT_EXISTS){
            return res.status(404).json({
                success: false,
                message: "This email not exists"
            })
        }
        if(resultConstant === constants.PASSWORD_NOT_MATCH){
            return res.status(403).json({
                success: false,
                message: "Password is incorrect"
            })
        }
    }catch(error){
        console.log("Error al iniciar sesion del usuario: ", error)
        return res.status(500).json({
            success: false,
            message: "user not authenticated, internal server error"
        })
    }

})

router.get('/profile', (req, res) => {
    const { token } = req.cookies;
  
    if (!token) {
      return res.status(401).json({ success: false, message: 'No autenticado' });
    }
  
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      return res.status(200).json({ user_id: payload.user_id, user_role: payload.user_role });
    } catch (err) {
      return res.status(401).json({ message: 'Token inválido' });
    }
});

router.get('/logout', validateJWTCookie([roleConstants.ADMIN, roleConstants.CLIENT]), (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: true,
            sameSite: 'Strict'
          });
          return res.status(200).json({ success: true, message: 'Logout exitoso' });
    } catch(error) {
        console.log("Error al cerrar sesion: ", error)
        return res.status(500).json({ success: true, message: 'Logout fallido' });
    }
});

export const auth = router