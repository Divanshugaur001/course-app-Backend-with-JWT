const jwt=require('jsonwebtoken');
const secret=require("../index");
function adminMiddleware(req,res,next){
    const  token=req.headers.authorization;
    const word=token.split(" ");
    const jwtToken=word[1];
    const decodedValue=jwt.verify(jwtToken,secret);

    if(decodedValue.username){
        next();
    }
    else{
        res.status(403).json({
            msg: "you are authenticated"
        });
    }
}

module.exports=adminMiddleware;