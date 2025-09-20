import jwt from 'jsonwebtoken'

export function validateJWTCookie(roles) {
    return function(req, res, next) {
        const { token } = req.cookies;
    
        if (!token) {
          return res.status(401).send({ success: false, message: 'Cookie de autenticacion no proporcionada' });
        }
        
        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
          if (err) {
            return res.status(403).json({ success: false, message: 'Usuario no autorizado para realizar esta accion' });
          }
          if (roles.length > 0 && !roles.includes(decoded.user_role)) {
            return res.status(403).json({ success: false, message: 'Rol no autorizado para realizar esta accion' });
          }
          next(); 
        })
    };
  }