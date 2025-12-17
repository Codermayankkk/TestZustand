import { create } from "zustand";
import { AxiosService } from "./AxiosService";
import { base_url, endPoints } from "./constants";

export const useRemoveEmployee = create((set:any) => ({
    removeEmployeeLoading: false,
    removeEmployeeStatus: "",
    removeEmployeeMessage: "",
    removeEmployeeData: [],

    removeEmployee: async (id:number) => {
        try{
            set({removeEmployeeLoading: true});
            const response = await AxiosService({
                method: "get",
                base_url: base_url,
                endPoint: endPoints.removeEmployee + `/${id}`,
                isAuth: false,
            })
            if(response){
                 set({
                    removeEmployeeLoading: false,
                    removeEmployeeStatus: response?.status,
                    removeEmployeeMessage: "Employee remove successfully",
                    removeEmployeeData: response?.data,
                 })
            }else{
                throw new Error("API failed");
            }
        }catch(error:any)
        {
            set({removeEmployeeLoading: false, removeEmployeeStatus: "", removeEmployeeMessage: "", removeEmployeeData: []})
        }
    },
}));