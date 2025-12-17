import { create } from "zustand";
import { AxiosService } from "./AxiosService";
import { base_url, endPoints } from "./constants";

export const useAddEmployee = create((set:any) => ({
    addEmployeeLoading: false,
    addEmployeeStatus: "",
    addEmployeeMessage: "",
    addEmployeeData: [],
 
    addEmployee: async (payload:any) => {
        try{
            set({addEmployeeLoading: true});
            const response = await AxiosService({
                method: "post",
                base_url: base_url,
                endPoint: endPoints.addEmployee,
                data: payload,
                isAuth: false,
            })
            if(response){
                 set({
                    addEmployeeLoading: false,
                    addEmployeeStatus: response?.status,
                    addEmployeeMessage: "Employee Add successfully",
                    addEmployeeData: response?.data,
                 })
            }else{
                throw new Error("API failed");
            }
        }catch(error:any)
        {
            set({addEmployeeLoading: false, addEmployeeStatus: "", addEmployeeMessage: "", addEmployeeData: []})
        }
    },
}));