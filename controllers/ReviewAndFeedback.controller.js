const Bull = require("../models/Bull.model");
const ReviewAndFeedback = require("../models/ReviewAndFeedback.model");

exports.CreateReviewAndFeedBack = async (req, res) => {
    try {
        let { bull, links } = req.body;

        const linkObjects = links.map(link => ({
            link,
        }));
        let newReviewAndFeedBack = new ReviewAndFeedback({
            bull: bull,
            links: linkObjects

        });

        newReviewAndFeedBack = await newReviewAndFeedBack.save();

   
        let bullDoc = await Bull.findById(bull);

       
        if (!bullDoc) {
            return res.status(404).json({
                errorcode: 1,
                status: false,
                message: "Bull not found",
                data: null
            });
        }


        bullDoc.reviews.push(newReviewAndFeedBack._id);


        await bullDoc.save();

        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Review and Feedback added successfully",
            data: newReviewAndFeedBack
        });
    } catch (error) {
        console.log("error", error.message);
        return res.status(500).json({
            errorcode: 5,
            status: false,
            message: error.message,
            data: error
        });
    }
}

exports.getReviewAndFeedBack = async (req, res) => {
    try{

        let listOffeedback= await ReviewAndFeedback.find({}).populate({
            path: "bull",
            select:"name number"
        })
        .sort({ created_ts: -1 });
    
        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Get all Bull successfully",
            data: listOffeedback,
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

exports.deleteReviewAndFeedBack = async (req, res) => {
    try {
      let { id } = req.params;
      if (!id)
        return res.status(403).json({
          errorcode: 2,
          status: false,
          message: "id should be present",
          data: null,
        });
  
      let data = await ReviewAndFeedback.findById({ _id: id });
      if (!data)
        return res.status(404).json({
          errorcode: 2,
          status: false,
          message: "feedback not found",
          data: null,
        });
  
      await ReviewAndFeedback.deleteOne({ _id: id });
      return res.status(200).json({
        errorcode: 0,
        status: true,
        message: "Feedback deleted successfully",
        data: null,
      });
    } catch (error) {
      console.log("error", error.message);
      return res.status(204).json({
        errorcode: 5,
        status: false,
        message: error.message,
        data: error,
      });
    }
  };

  exports.deleteLinkFromReviewAndFeedback = async (req, res) => {
    try {
        const { reviewId, linkId } = req.params;
        if (!reviewId || !linkId)
            return res.status(400).json({
                errorcode: 2,
                status: false,
                message: "Both reviewId and linkId should be present",
                data: null,
            });

        const review = await ReviewAndFeedback.findById(reviewId);
        if (!review)
            return res.status(404).json({
                errorcode: 2,
                status: false,
                message: "Feedback not found",
                data: null,
            });

      
        const linkIndex = review.links.findIndex(link => link._id.toString() === linkId);
        if (linkIndex === -1)
            return res.status(404).json({
                errorcode: 2,
                status: false,
                message: "Link not found",
                data: null,
            });

      
        review.links.splice(linkIndex, 1);

        await review.save();

        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Link deleted successfully",
            data: null,
        });
    } catch (error) {
        console.log("error", error.message);
        return res.status(500).json({
            errorcode: 5,
            status: false,
            message: error.message,
            data: error,
        });
    }
};

exports.getReviewById=async(req,res)=>{
    try{
let {id}=req.params
const getData=await ReviewAndFeedback.findById(id).populate({
    path: "bull",
    select:"name number"
})
return res.status(200).json({
    errorcode: 0,
    status: true,
    message: "Successfully retrieved bull by id",
    data: getData,
})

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