const auditService = require("../services/auditService");


const auditWebsite = async (req, res) => {

    try {

        const { url } = req.body;


        if (!url) {

            return res.status(400).json({

                success: false,
                error: "URL is required"

            });

        }


        const report = await auditService(url);


        return res.status(200).json({

            success: true,
            data: report

        });


    } catch (error) {


        return res.status(500).json({

            success: false,
            error: error.message

        });

    }

};



module.exports = {
    auditWebsite
};