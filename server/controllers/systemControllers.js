const { getSystemInfo } = require("../services/systemService");

const getSystem = (req, res) => {
    const systemInfo = getSystemInfo();

    res.json({
        status: "success",
        data: systemInfo
    });
};

module.exports = {
    getSystem
};
