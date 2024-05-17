var crypto = require('crypto');
const hash = crypto.createHash('sha256');

class User{
    constructor(fullName, affiliation, email, password){
        this.fullName = fullName;
        this.affiliation = affiliation;
        this.email = email;
        this.encryptedPassword = hash.update(password).digest('base64');
    }

    getEncryptedPassword(){
        return this.encryptedPassword;
    }
}

module.exports = User;