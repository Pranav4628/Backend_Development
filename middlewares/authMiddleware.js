const jwt = require('jsonwebtoken')

function auth(req,res,next) {
    
    const token = req.headers?.authorization?.split(" ")[1];

    if(!token) {
        return res.status(401).json({
            message : 'Unauthorized'
        });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded) {
        return res.status(401).json({
            message : 'Unauthorized'
        });
    }
    
    // If everything is correct
    console.log('This is a custom Middleware');
    console.log(decoded);

    req.user = decoded;   // Here req.user will contain the user details which will be used in controllers to display user data
    
    next();
}

function checkRole(user) {

    return function(req,res,next) {
        console.log(user);
        
        let isAvailable = user.includes(req.user.role);
        console.log("Data", isAvailable);

        if (!isAvailable) {
            return res.status(401).json({
                message : 'Unauthorized'
            });
        }
        next();
    }
}

module.exports = {
    auth,
    checkRole
}