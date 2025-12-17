import axios from "axios";
 
export const AxiosService = ({ method, base_url, endPoint, data, ContentType, isAuth }:any) => {
    return axios({
            method: method,
            url: base_url + endPoint,
            data: method === 'get' ? undefined : data,
            headers: isAuth ?
                {
                    'Content-Type': ContentType ? ContentType : 'application/json',
                    // Authorization: `${accessToken}`,
                }
                :
                {
                    'Content-Type': ContentType ? ContentType : 'application/json',
                },
        });
};