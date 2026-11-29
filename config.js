var config = {};
config.metrics = {};

config.withingsClientID = process.env.WITHINGS_CLIENT_ID;
config.withingsClientSecret = process.env.WITHINGS_CLIENT_SECRET;
config.withingsState = "random_string_here";

config.data_dir = "./"; 
config.output_dir = config.data_dir + ".withings2gsheets/";

// Common settings
config.gsheets_key_path = config.output_dir + "withings2gsheets-service-account.json";

// Define Users
config.users = [
    {
        id: "drw", // Daniel
        height: 1.85,
        token_path: config.output_dir + "drw_tokens.json",
        timestamp_path: config.output_dir + "drw_last_sync.json",
        driveFileName: "drw_withings_bodyscan_data.csv",
        driveFolderId: "1I6FkzRilTBm0zYHTzOqRwuzbJlsPxEo1", // Daniel's Source Sub-Folder
        metricList: "1,6,91,130,155,158,170" 
    },
    {
        id: "aflw", // April
        height: 1.65, 
        token_path: config.output_dir + "aflw_tokens.json",
        timestamp_path: config.output_dir + "aflw_last_sync.json",
        driveFileName: "aflw_withings_bodyscan_data.csv",
        driveFolderId: "1OANAnD07A2mDXLckIYZZvqlG4aWrA39H", // April's Source Sub-Folder
        metricList: "1,6,91,130,155,158,170"
    }
];

// Map Withings Metric Type IDs to readable names
config.metrics = {
    "1": "Weight (kg)",
    "6": "Body Fat (%)",
    "91": "Pulse Wave Velocity (m/s)",
    "130": "AFib Status",
    "155": "Vascular Age (years)",
    "158": "Nerve Health Score",
    "170": "Visceral Fat Rating" 
};

module.exports = config;
