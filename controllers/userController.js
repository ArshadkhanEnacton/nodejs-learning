const userServices = require('../services/userService');
const { successResponse } = require("../utils/response");
const getUsers =async (req,res)=>{
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

if (page < 1) {
    page = 1;
  }

  if (limit < 1) {
    limit = 10;
  }

  if (limit > 100) {
    limit = 100;
  }

    const search = req.query.search || "";
    const sort = req.query.sort || "name";

const result = await userServices.getUsers(
  page,
  limit,
  search,sort
);
    return successResponse(res, 200, "Users fetched successfully", result);

}

// const getUserById = (req,res,next)=>{
       
//         const users = userServices.getUserById(Number(req.params.id));
//         res.json(users);
         
// }

const getUserById = async (req, res, next)=>{
  const id = req.params.id;
  const user = await userServices.getUserById(id);
  return successResponse(res, 200, "User fetched successfully", {user});
  
}

// const createUser = (req,res)=>{
//     const { name, age } = req.body;

//   const newUser = userServices.createUser(name, age);

//   res.status(201).json(newUser);
// }

const createUser = async(req,res)=>{
  const {name, age, password} = req.body;
  const newuser = await userServices.createUser(name, age, password);
  
  return successResponse(res, 201, "User created successfully", {
    newuser
  });
}

// const updateUser = (req, res) => {
//   const id = Number(req.params.id);

//   const { name, age } = req.body;

//   const updatedUser = userService.updateUser(id, name, age);

//   if (!updatedUser) {
//     return res.status(404).json({
//       message: "User not found"
//     });
//   }

//   res.status(200).json(updatedUser);
// };

const updateUser = async (req, res) => {
  const {name, age} = req.body;
  const updatedUser = await userServices.updateUser(req.params.id, name, age);

  

  

    return successResponse(res, 200, "User updated successfully", {
  user: updatedUser
});
}

// const deleteUser = (req, res) => {
//   const id = Number(req.params.id);

//   const deletedUser = userService.deleteUser(id);

//   if (!deletedUser) {
//     return res.status(404).json({
//       message: "User not found"
//     });
//   }

//   res.status(200).json({
//     message: "User deleted",
//     user: deletedUser
//   });
// };

const deleteUser = async ( req, res ) =>{
  const deletedUser = await userServices.deleteUser(req.params.id);
   
  return successResponse(res, 200, "User deleted successfully");
}

const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  //  console.log("Authenticated user:", req.user);
  // console.log("User ID:", req.user?.id);

  await userServices.changePassword(
    req.user.id,
    currentPassword,
    newPassword
  );

  return successResponse(res, 200, "Password changed successfully");
};
module.exports={
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser,
    changePassword
}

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
 


// const getUserById = (req, res) => {
//     const id = Number(req.params.id);

//     const user = users.find(u => u.id === id);

//     if (!user) {
//         return res.status(404).json({
//             message: 'User not found'
//         });
//     }

//     res.json(user);
// };

// const createUser = (req, res) =>{
//     const newUser = {
//         id: (users.length + 1),
//         name: req.body.name,
//         age: req.body.age
//     }
//     users.push(newUser);
//     res.json(users)
// }

// const updateUser=(req,res) =>{
//     const user = users.find(u=> u.id === Number(req.params.id))

//     if(!user ){
//         res.json({message:'User not found'})
//     }

//     user.name = req.body.name;
//     user.age = req.body.age;

//     res.json(user);

// }

// const deleteUser = (req, res) => {

//     const userIndex = users.findIndex(
//         u => u.id === Number(req.params.id)
//     );

//     if (userIndex === -1) {
//         return res.status(404).json({
//             message: 'User not found'
//         });
//     }

//     const deletedUser = users.splice(userIndex, 1);

//     res.json({
//         message: 'User deleted',
//         user: deletedUser[0]
//     });
// };


// module.exports = { 
//     deleteUser,
//     getUserById,
//     createUser,
//     updateUser
// };