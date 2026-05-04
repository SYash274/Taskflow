const bcrypt = require('bcryptjs');
const db = require('./backend/db/database');

[
  { name:'Admin User',  email:'admin@demo.com',  password:'password123', role:'admin'  },
  { name:'Alice Member',email:'member@demo.com', password:'password123', role:'member' },
  { name:'Bob Dev',     email:'bob@demo.com',    password:'password123', role:'member' },
].forEach(u => {
  if (!db.userByEmail(u.email)) {
    db.createUser({...u, password: bcrypt.hashSync(u.password,10)});
    console.log('Created:', u.email);
  } else {
    console.log('Exists: ', u.email);
  }
});
console.log('\nLogin with: admin@demo.com / password123');
