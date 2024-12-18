const BranchHead = require('../models/BranchHead.model')
const Branch = require('../models/Branch.model')
const { Types: { ObjectId } } = require('mongoose');

exports.createBranchHead = async (req, res) => {
    try {
        let { name, email, number, address } = req.body;
        let branchHeadExist = await BranchHead.findOne({ email: email });

        if (branchHeadExist) {
            return res.status(403).json({
                errorcode: 2,
                status: false,
                message: "Email already in use",
                data: null
            });
        }

        let newBranchHead = new BranchHead({
            profilepic: req.file && req.file.location ? req.file.location : null,
            name,
            email,
            number,
            address
        });

        newBranchHead = await newBranchHead.save();

        // if (branch) {
        //     const pushProductInBranch = await Branch.findByIdAndUpdate(
        //         { _id: branch },
        //         { branchHead: newBranchHead?._id }
        //     );

        //     return res.status(201).json({
        //         errorcode: 0,
        //         status: true,
        //         message: "Branch Head added successfully",
        //         data: { newBranchHead, pushProductInBranch }
        //     });
        // }

        return res.status(201).json({
            errorcode: 0,
            status: true,
            message: "Branch Head added successfully",
            data: newBranchHead
        });

    } catch (error) {
        console.log("error", error.message);
        return res.status(500).json({
            errorcode: 5,
            status: false,
            message: "Internal server error",
            data: error
        });
    }
};



exports.getAllBranchHead = async (req, res) => {
    try {
        let branchHeadList = await BranchHead.find({}).populate([
            {
                path: "branch",
                model: "Branch",
                select: "image name address pincode area city state country totalProducts branchHead status",
            },
        ])
            .sort({ created_ts: -1 });

        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Get all branch Head List successfully",
            data: branchHeadList,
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


exports.deleteBranchHead = async (req, res) => {
    try {
        let { id } = req.params;
        if (!id)
            return res.status(403).json({
                errorcode: 2,
                status: false,
                message: "BranchHead id should be present",
                data: null,
            });

        let branchHead = await BranchHead.findById({ _id: id });
        if (!branchHead)
            return res.status(404).json({
                errorcode: 2,
                status: false,
                message: "BranchHead not found",
                data: null,
            });

        await BranchHead.deleteOne({ _id: id });
        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "BranchHead deleted successfully",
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


exports.editBranchHead = async (req, res) => {
    try {
        const { branchHeadId, name, email, number, address } = req.body;

        if (!branchHeadId) {
            return res.status(403).json({
                errorcode: 1,
                status: false,
                message: "BranchHead Id should be present",
                data: null,
            });
        }

        const editBranchHead = await BranchHead.findById(branchHeadId);

        if (!editBranchHead) {
            return res.status(404).json({
                errorcode: 2,
                status: false,
                message: "BranchHead not found",
                data: null,
            });
        }

        editBranchHead.name = name || editBranchHead.name;
        editBranchHead.profilepic = req.file && req.file.location ? req.file.location : editBranchHead.profilepic;
        editBranchHead.number = number || editBranchHead.number;
        editBranchHead.email = email || editBranchHead.email;
        editBranchHead.address = address || editBranchHead.address;

        await editBranchHead.save();

        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Profile edited successfully",
            data: editBranchHead,
        });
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



exports.getBranchHeadById = async (req, res) => {
    try {
        const { id } = req.params;
        const getData = await BranchHead.findById(id)
            .sort({ created_ts: -1 });
        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Successfully retrieved all branch head by id",
            data: getData,
        });
    } catch (error) {
        console.log("error", error.message);
        return res.status(500).json({
            errorcode: 5,
            status: false,
            message: "Internal server error",
            data: error,
        });
    }
}

exports.getBranchHeadByBranchId = async (req, res) => {
    try {
        const { id } = req.params;
        const getData = await BranchHead.findOne({ branch: id }).populate([
            {
                path: "branch",
                model: "Branch",
                select: "image name address pincode area city state country totalProducts branchHead status",
            },
        ])
            .sort({ created_ts: -1 });
        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Successfully retrieved all branch head by branch id",
            data: getData,
        });
    } catch (error) {
        console.log("error", error.message);
        return res.status(500).json({
            errorcode: 5,
            status: false,
            message: "Internal server error",
            data: error,
        });
    }
}


exports.getAllAppointedBranchHead = async (req, res) => {
    try {
        let branchHeadList = await BranchHead.find({ status: "appointed" }).populate([
            {
                path: "branch",
                model: "Branch",
                select: "image name address pincode area city state country totalProducts branchHead status",
            },
        ])
            .sort({ created_ts: -1 });

        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Get all branch Head List successfully",
            data: branchHeadList,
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

exports.getAllNotAppointedBranchHead = async (req, res) => {
    try {
        let branchHeadList = await BranchHead.find({ status: "not appointed" })
            .sort({ created_ts: -1 });

        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Get all branch Head List successfully",
            data: branchHeadList,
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