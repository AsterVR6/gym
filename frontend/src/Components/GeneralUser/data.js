import axios from "axios";

const getMonthlyJoined = async () => {
    try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:4000/members/monthly-members", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
        });

        return res.data;
    } catch (error) {
        console.error("Error fetching monthly joined members: ", error);
        throw error;
    }
}
const expiringInThreeDays = async () => {
    try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:4000/members/within-3-days-expiring", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
        });

        return res.data;
    } catch (error) {
        console.error("Error fetching monthly joined members: ", error);
        throw error;
    }
}






const fourToSevenDaysExpire = async () => {
    try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:4000/members/within-4-7-expiring", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
        });

        return res.data;
    } catch (error) {
        console.error("Error fetching monthly joined members: ", error);
        throw error;
    }
}
const Expired = async () => {
    try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:4000/members/expired", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
        });

        return res.data;
    } catch (error) {
        console.error("Error fetching monthly joined members: ", error);
        throw error;
    }
}
const Inactive = async () => {
    try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:4000/members/inactive", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
        });

        return res.data;
    } catch (error) {
        console.error("Error fetching monthly joined members: ", error);
        throw error;
    }
}

export { getMonthlyJoined, expiringInThreeDays, fourToSevenDaysExpire, Expired, Inactive };