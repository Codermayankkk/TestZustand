import { create } from "zustand";
import { AxiosService } from "./AxiosService";
import { base_url, endPoints } from "./constants";

export const useUpdateEmployee = create((set:any) => ({
    updateEmployeeLoading: false,
    updateEmployeeStatus: "",
    updateEmployeeMessage: "",
    updateEmployeeData: [],
 
    updateEmployee: async (id:number, payload:any) => {
        try{
            set({updateEmployeeLoading: true});
            const response = await AxiosService({
                method: "put",
                base_url: base_url,
                endPoint: endPoints.updateEmployee + `/${id}`,
                data: payload,
                isAuth: false,
            })
            if(response){
                 set({
                    updateEmployeeLoading: false,
                    updateEmployeeStatus: response?.status,
                    updateEmployeeMessage: "Employee updated successfully",
                    updateEmployeeData: response?.data,
                 })
            }else{
                throw new Error("API failed");
            }
        }catch(error:any)
        {
            set({updateEmployeeLoading: false, updateEmployeeStatus: "", updateEmployeeMessage: "", updateEmployeeData: []})
        }
    },
}));