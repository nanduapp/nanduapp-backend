const Breedinsemencenter = require("../models/Breedinsemencenter.model");
const Semencenter=require("../models/Semencenter.model");

exports.getAll=async(req,res)=>{
    try{


        let list=await Breedinsemencenter.find({})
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


exports.getSemencentersByBreedId = async (req, res) => {
    try {
        const { breedId } = req.params;


        const breedinsemencenter = await Breedinsemencenter.findOne({ breed: breedId });

        if (!breedinsemencenter) {
            return res.status(200).json({
                errorcode: 1,
                status: false,
                message: "Breedinsemencenter not found for the given Breed ID",
                data: null
            });
        }


        await breedinsemencenter.populate('semen')
        await breedinsemencenter.populate('bulls')

        const responseData = breedinsemencenter.semen.map(semencenter => ({
            semencenter: semencenter,
            bulls: breedinsemencenter.bulls.filter(bull => bull.semen.equals(semencenter._id))
        }));
        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Get Semencenters  and bulls by Breed ID successfully",
            data: responseData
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


exports.SearchSemencenter = async (req, res) => {
    try {
        const searchQuery = req.query.query; // Extract the 'query' parameter
        
        // Find Semencenter documents where the 'name' field matches the search query
        const semencenter = await Semencenter.findOne({ name: { $regex: searchQuery, $options: 'i' } });

        if (!semencenter) {
            return res.status(404).json({
                errorcode: 1,
                status: false,
                message: "No Semencenter found matching the search query",
                data: null
            });
        }

        // Find BreedInsemencenter documents associated with the found Semencenter
        const breedinsemencenters = await Breedinsemencenter.find({ semen: semencenter._id })
                                                            .populate('semen');
console.log(breedinsemencenters)
        if (breedinsemencenters.length === 0) {
            return res.status(404).json({
                errorcode: 1,
                status: false,
                message: "No BreedInsemencenter found associated with the searched Semencenter",
                data: null
            });
        }
        
        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "BreedInsemencenter found successfully",
            data: breedinsemencenters
        });
    } catch (error) {
        console.error("Error:", error.message);
        return res.status(500).json({
            errorcode: 5,
            status: false,
            message: "Internal Server Error",
            data: null
        });
    }
};