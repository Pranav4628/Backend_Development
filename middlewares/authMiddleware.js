function auth(req,res,next) {
    console.log('This is a custom Middleware');
    next();
}

module.exports = auth;