// services/userService.js

const AppError = require('../errors/AppError')
const User = require('../models/User');
const mongoose = require("mongoose");

 const bcrypt = require("bcryptjs");

const getUsers = async (page, limit, search,sort) => {
  const allowedSortFields = ["name", "age", "_id"];

let sortField = sort;
let sortOrder = 1;

if (sort.startsWith("-")) {
  sortField = sort.substring(1);
  sortOrder = -1;
}

if (!allowedSortFields.includes(sortField)) {
  sortField = "name";
  sortOrder =   1;
}

const sortObject = {
  [sortField]: sortOrder
};
  const skip = (page - 1) * limit;

  const filter = search
    ? {
        name: {
          $regex: search,
          $options: "i"
        }
      }
    : {};

  const users = await User.find(filter).sort(sortObject)
    .skip(skip)
    .limit(limit)
    ;

  const totalUsers = await User.countDocuments(filter);

  return {
    users,
    pagination: {
      page,
      limit,
      totalUsers,
      totalPages: Math.ceil(totalUsers / limit)
    }
  };
};
// const createUser = (name, age) => {
//   const newUser = {
//     id: users.length + 1,
//     name: name,
//     age: age
//   };

//   users.push(newUser);

//   return newUser;
// };

const createUser = async (name, age, password) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await  User.create({
    name: name,
    age: age,
    password: hashedPassword
  });

const userObject = newUser.toObject();
  delete userObject.password;

  return userObject;
};

// const getUserById = (id) => {
//   const user = users.find(u => u.id === id);

//   if(!user){
//     throw new AppError('User Not Found', 404);
//   }

//   return user;
// };

const getUserById = async (id) => {
   if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid user ID", 400);
  }
  const user = await User.findById(id);
  
  if(!user){
    throw new AppError('User Not Found', 404);
  }
  return user;
}

// const updateUser = (id, name, age) => {
//   const user = users.find(u => u.id === id);

//   if (!user) {
//     return null;
//   }

//   user.name = name;
//   user.age = age;

//   return user;
// };
// const deleteUser = (id) => {
//   const userIndex = users.findIndex(u => u.id === id);

//   if (userIndex === -1) {
//     return null;
//   }

//   const deletedUser = users.splice(userIndex, 1);

//   return deletedUser[0];
// };
const updateUser = async (id, name, age) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid user ID", 400);
  }
  const user = await User.findByIdAndUpdate(
    id,
    {
       name,
       age
    },
    {new:true , runValidators:true},

  );

   if (!user) {
    throw new AppError("User not found", 404);
  }

  return user;
}

const deleteUser = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid user ID", 400);
  }
  const user = await User.findByIdAndDelete(id);
  
  if (!user) {
    throw new AppError("User not found", 404);
  }

  return user;
}

const changePassword = async (userId, currentPassword, newPassword) => {
  const user = await User.findById(userId).select("+password");

  if (!user) {
    throw new AppError("User not found", 404);
  }

  const isPasswordValid = await bcrypt.compare(
    currentPassword,
    user.password
  );

  if (!isPasswordValid) {
    throw new AppError("Current password is incorrect", 400);
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  user.password = hashedPassword;

  await user.save();

  return true;
};

module.exports = {
    getUsers ,
   createUser,
    getUserById,
    updateUser,
    deleteUser,
    changePassword
};