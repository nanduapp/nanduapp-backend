const UserAddresses = require("../models/UserAddresses.model");

exports.CreateUserAddress = async (req, res) => {
  try {
    let { user, addresses } = req.body;
    let existingUser = await UserAddresses.findOne({ user });
    if (existingUser) {
      existingUser.addresses.push(...addresses);
      await existingUser.save();
      return res.status(200).json({
        errorcode: 0,
        status: true,
        message: "Address created  successfully",
        data: existingUser,
      });
    } else {
      const newAddress = new UserAddresses({
        user,
        addresses,
      });

      await newAddress.save();
      return res.status(200).json({
        errorcode: 0,
        status: true,
        message: "Address created  successfully",
        data: newAddress,
      });
    }
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

exports.GetAllAddressofUser=async(req,res)=>{
    try{
let {id}=req.params

        let listData=await UserAddresses.find({user:id}).sort({created_ts:-1})
        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Get all Addresses of user successfully",
            data: listData,
          });


    }catch(error){
 console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
}
}

exports.DeleteAddressByID = async (req, res) => {
    try {
      const { userId, addressId } = req.params;
  
      
      if (!userId || !addressId) {
        return res.status(400).json({
          errorcode: 2,
          status: false,
          message: "Both userId and addressId should be present",
          data: null,
        });
      }
  
  
      const userAddress = await UserAddresses.findOne({ user: userId });
  
   
      if (!userAddress) {
        return res.status(404).json({
          errorcode: 3,
          status: false,
          message: "User not found",
          data: null,
        });
      }
  

      const addressIndex = userAddress.addresses.findIndex(
        (address) => address._id == addressId
      );
  
console.log("addressIndex", addressIndex);
      if (addressIndex === -1) {
        return res.status(404).json({
          errorcode: 4,
          status: false,
          message: "Address not found",
          data: null,
        });
      }
  
     
      userAddress.addresses.splice(addressIndex, 1);
  
     
      await userAddress.save();
  
      return res.status(200).json({
        errorcode: 0,
        status: true,
        message: "Address deleted successfully",
        data: null,
      });
    } catch (error) {
      console.error("Error:", error.message);
      return res.status(500).json({
        errorcode: 5,
        status: false,
        message: "Internal server error",
        data: error,
      });
    }
  };




  exports.EditAddressByID = async (req, res) => {
    try {
      const { userId, addressId } = req.params;
  
      if (!userId || !addressId) {
        return res.status(400).json({
          errorcode: 2,
          status: false,
          message: "Both userId and addressId should be present",
          data: null,
        });
      }
  
      const userAddress = await UserAddresses.findOne({ user: userId });
  
      if (!userAddress) {
        return res.status(404).json({
          errorcode: 3,
          status: false,
          message: "User not found",
          data: null,
        });
      }
  
      const addressToUpdate = userAddress.addresses.find(
        (address) => address._id == addressId
      );
  
      if (!addressToUpdate) {
        return res.status(404).json({
          errorcode: 4,
          status: false,
          message: "Address not found",
          data: null,
        });
      }
  
      // Update the address fields based on the request body
      for (const key in req.body) {
        if (key in addressToUpdate) {
          addressToUpdate[key] = req.body[key];
        }
      }
  
      await userAddress.save();
  
      return res.status(200).json({
        errorcode: 0,
        status: true,
        message: "Address updated successfully",
        data: addressToUpdate,
      });
    } catch (error) {
      console.error("Error:", error.message);
      return res.status(500).json({
        errorcode: 5,
        status: false,
        message: "Internal server error",
        data: error,
      });
    }
  };
  