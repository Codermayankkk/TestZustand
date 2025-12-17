import { create } from "zustand";
import { AxiosService } from "./AxiosService";
import { base_url, endPoints } from "./constants";

export const useGetEmpDataStore = create((set:any) => ({
    loading: false,
    status: "",
    message: "",
    data: [],
    
    getEmpData: async () => {
        try{
            set({loading: true});
            const response = await AxiosService({
                method: "get",
                base_url: base_url,
                endPoint: endPoints.employeeData,
                isAuth: false,
            })
            if(response) {
                set({
                    loading: false,
                    status: response?.status,
                    message: "Data get successfully",
                    data: response?.data
                });
            }else{
                throw new Error('API failed');
            }
        }catch(error:any){
            set({ loading: false, status: "", message: "", data: [] });
        }
    },
}));