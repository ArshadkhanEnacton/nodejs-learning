const express = require('express');
// const app = express();

const router = express.Router();

// let users = [{
//     id: 1, name: 'John',
//     age: 30
// },{
//     id: 2, name: 'Jane',
//     age: 25
// },{
//     id: 3, name: 'Bob',
//     age: 35     }
// ]
 
// router.get('/',(req, res)=>
// {
//     res.json(users);
// });
// //get by id
// router.get('/:id',(req,res)=>{
//     const id = Number(req.params.id);

//     const user = users.find(u =>  u.id === id);

//    if(!user){
//     return res.status(404).json({message: 'User not found'});
//    }
//    res.json(user);
// })

// // post - create user

// router.post('/',(req, res)=>{
//     const newIndex = users.length + 1;
//     const newUser = {
//         id: newIndex,
//         name: req.body.name,
//         age: req.body.age
//     }

//       users.push(newUser);
//     res.status(202).json(users);
// })

// // put- edit

// router.put('/:id',(req, res)=>{
//     const user = users.find( u => u.id === Number(req.params.id));
//     if(!user){
//         return res.status(404).json({message: 'User not found'});
//     }
//     user.name = req.body.name;
//     user.age = req.body.age;
//     res.status(202).json(user);
// })

// // delete 
// router.delete('/:id', (req, res)=>{
//     const userIndex = users.findIndex(u => u.id === Number(req.params.id));
//     if(userIndex === -1){
//         return res.status(404).json({message:'No data found with this Id'});
//     }

//    users =  users.filter(u=> u.id !== Number(req.params.id));

//     res.status(202).json(users)
// })
const checkOwnership = require("../../middleware/checkOwnership");
const authorizeRoles = require("../../middleware/authorizeRoles");
const { getUsers, getUserById , createUser, deleteUser, updateUser, changePassword} = require('../../controllers/userController');
const asyncHandler = require('../../utils/asyncHandler') 
const validate = require("../../middleware/validate");
const passwordSchema = require("../../validators/passwordValidator");
const userSchema = require("../../validators/userValidator");
const authMiddleware = require("../../middleware/authMiddleware");

router.get(
  "/admin",
  authMiddleware,
  authorizeRoles("admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome Admin!"
    });
  }
);
router.get('/', authMiddleware, asyncHandler(getUsers)); 
router.post('/',authMiddleware,validate(userSchema),asyncHandler(createUser));

router.patch(
  "/change-password",
  authMiddleware,
  validate(passwordSchema),
  asyncHandler(changePassword)
);
router.get('/:id',authMiddleware, asyncHandler(getUserById));
router.delete('/:id', authMiddleware,checkOwnership, asyncHandler(deleteUser)); 
router.put(
  "/:id",
  authMiddleware,
  checkOwnership,
  validate(userSchema),
  asyncHandler(updateUser)
);

module.exports = router;