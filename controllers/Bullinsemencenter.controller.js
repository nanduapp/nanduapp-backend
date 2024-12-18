const Bullinsemencenter= require("../models/Bullinsemencenter.model");

exports.getAll=async(req,res)=>{
    try{


        let list=await Bullinsemencenter.find({})
        .sort({ created_ts: -1 });
        return res.status(200).json({
          errorcode: 0,
          status: true,
          message: "Get all Bull successfully",
          data: list,
        });
    }catch(error){
        console.log("error", error.message);
        return res.status(204).json({
          errorcode: 5,
          status: false,
          message: error.message,
          data: error,
        });
    }
}

exports.getBullsBysemencenterId = async (req, res) => {
    try {
        const { centerId } = req.params;


        const bullsinsemencenter = await Bullinsemencenter.findOne({ semen: centerId });

        if (!bullsinsemencenter) {
            return res.status(404).json({
                errorcode: 1,
                status: false,
                message: "bullsinsemencenter not found for the given Breed ID",
                data: null
            });
        }


        await bullsinsemencenter.populate('bulls')


        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Get Semencenters by Breed ID successfully",
            data: bullsinsemencenter.bulls
        });
    } catch (error) {
        console.error("Error getting Semencenters by Breed ID:", error);
        return res.status(500).json({
            errorcode: 5,
            status: false,
            message: "Internal server error",
            data: error.message
        });
    }
};