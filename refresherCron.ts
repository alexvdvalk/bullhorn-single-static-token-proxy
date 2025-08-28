import { getBHToken } from "bullhorn-api-helper";
import schedule from "node-schedule";
import { updateBullhornCredentialStore } from "./BullhornCredentialStore";

const every30Minutes = "*/30 * * * *";

const REFRESHER_CRON = process.env.REFRESHER_CRON || every30Minutes;

export const startRefresherCron = async () => {
    console.log("Starting token refresh cron job, running initial refresh");
    // Run initial refresh
    await refreshApp();
    schedule.scheduleJob(REFRESHER_CRON, async () => {
        console.log("Running token refresh cron job", new Date().toISOString());
        try {
            await refreshApp();
        } catch (error) {
            console.error("Error refreshing tokens:", error);
        }
    }
    );
}

process.on('SIGINT', function () {
    schedule.gracefulShutdown()
        .then(() => process.exit(0))
})




const refreshApp = async () => {
    if (!process.env.BH_USERNAME || !process.env.BH_PASSWORD || !process.env.BH_CLIENT_ID || !process.env.BH_CLIENT_SECRET || !process.env.BH_CLUSTER) {
        throw new Error("Missing Bullhorn credentials");
    }

    try {
        const token = await getBHToken(process.env.BH_USERNAME, process.env.BH_PASSWORD, process.env.BH_CLIENT_ID, process.env.BH_CLIENT_SECRET, process.env.BH_CLUSTER);
        token.restUrl = token.restUrl.slice(0, -1); // rest url ends with a/ which is not needed
        console.log("got Token", token);
        updateBullhornCredentialStore(token.restUrl, token.BhRestToken, token.sessionExpires);

        console.log("Refreshed token for app ", process.env.BH_USERNAME);
    } catch (error) {
        console.error("Error refreshing tokens for app ", process.env.BH_USERNAME);
    }
}