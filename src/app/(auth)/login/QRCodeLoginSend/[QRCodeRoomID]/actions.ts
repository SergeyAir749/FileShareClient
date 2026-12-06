'use server'

import axios from "axios";

const soketUrl = process.env.NEXT_PUBLIC_SERVER_SOCET_URL;

export const getQRCodeRoomIsThere = async (QRCodeLoginRoomID: string) => {
    try {
        console.log('QRCodeLoginRoomID:', QRCodeLoginRoomID);
        
        const response = await axios.get(`${soketUrl}/api/login/QRCode/RoomIsThere/${QRCodeLoginRoomID}`);
        
        console.log(response);
        return response.data
    } catch (error) {

        console.log(error);

        if (axios.isAxiosError(error)) {
            const serverMessage = error;
            //console.log(serverMessage);

            if (serverMessage.response?.data?.msg != undefined) {
                console.log("error:", serverMessage.response?.data?.msg);
                return {status: false, msg: serverMessage.response?.data?.msg};
            } else {
                // throw new Error(serverMessage.message);
                return {status: false, msg: serverMessage.message};
            }
        }
    }
};
