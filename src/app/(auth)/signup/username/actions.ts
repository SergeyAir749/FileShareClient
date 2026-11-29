'use server'

import { cookieSetFunServer } from "@/components/cookieSetFun";
import axios from "axios";
import { cookies } from 'next/headers';

const apiUrl = process.env.NEXT_PUBLIC_SERVER_API_URL;

interface cookiesResponseObjTypes {
    name: string,
    value: string,
    maxAge: string,
    httpOnly: boolean,
    SameSite: string,
    path: string,
    secure: boolean,
}

export const isGuestFunServer = async () => {
    try {

        const cookiesStore = await cookies();
        const token = cookiesStore.get("token")?.value;

        const response = await axios.get(apiUrl + '/api/user/isguest', {
            headers: {
                authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        console.log(response.data);
        
        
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

export const isUserInDBServer = async (userData: object) => {
    try {
        const response = await axios.post(apiUrl + '/api/user/isTheUserInDB', userData);
        console.log(response.headers);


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