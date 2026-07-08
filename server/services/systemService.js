const os = require("os");
const { execSync } = require("child_process");

// Get IP Address
const getIPAddress = () => {
    const interfaces = os.networkInterfaces();

    for (const interfaceName in interfaces) {
        for (const network of interfaces[interfaceName]) {
            if (network.family === "IPv4" && !network.internal) {
                return network.address;
            }
        }
    }

    return "Not available";
};

// Convert uptime seconds into readable format
const formatUptime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    return `${hours} Hours ${minutes} Minutes`;
};

// Get System Information
const getSystemInfo = () => {
    let firewallStatus;
    let recentLogs;

    // Check Firewall Status
    try {
        firewallStatus = execSync("ufw status")
            .toString()
            .trim();
    } catch (error) {
        firewallStatus = "Permission required to check UFW status";
    }

    // Get Recent System Logs
    try {
        recentLogs = execSync("journalctl -n 5 --no-pager")
            .toString()
            .trim();
    } catch (error) {
        recentLogs = "Unable to retrieve system logs";
    }

    // Generate Security Recommendations
    const recommendations = [];

    if (
        firewallStatus.includes("inactive") ||
        firewallStatus.includes("Permission")
    ) {
        recommendations.push(
            "Check and enable the system firewall."
        );
    }

    if (recommendations.length === 0) {
        recommendations.push(
            "No immediate security issues detected."
        );
    }

    // Return System Information
    return {
        hostname: os.hostname(),
        platform: os.platform(),
        architecture: os.arch(),
        uptime: formatUptime(os.uptime()),
        firewall: firewallStatus,
        ipAddress: getIPAddress(),
        logs: recentLogs,
        recommendations: recommendations
    };
};

module.exports = {
    getSystemInfo
};
