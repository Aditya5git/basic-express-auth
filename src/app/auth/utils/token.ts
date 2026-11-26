import JWT from 'jsonwebtoken';

export interface userTokenPayload {
    id: string;
}

const JWT_SECRET_KEY='jonsnowistargaryen'
export function createUserToken(payload: userTokenPayload){
    const token=JWT.sign(payload,JWT_SECRET_KEY)
    return token
}

export function verifyUserToken(token:string){
    try{

        const payload=JWT.verify(token,JWT_SECRET_KEY) as userTokenPayload
        return payload
    }
    catch(error){
        return null
    }
}