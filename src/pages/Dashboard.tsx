import { useEffect } from "react";
import DataTable from "react-data-table-component";
import { FaEdit } from "react-icons/fa";
import { IoTrashBin } from "react-icons/io5";
// @ts-ignore
import { useNavigate } from "react-router";
import { useGetEmpDataStore } from "../store/GetEmpDataStore";
import { useRemoveEmployee } from "../store/RemoveEmployee";

const Dashboard = () => {
    const navigate = useNavigate();

    const { data, status, message, loading, getEmpData } = useGetEmpDataStore();
    const { removeEmployeeData, removeEmployeeStatus, removeEmployeeMessage, removeEmployeeLoading, removeEmployee }:any = useRemoveEmployee();

    useEffect(() => {
        getEmpData();
    }, [getEmpData]);
    
    const handleDelete = (row:any) => {
        removeEmployee(row.empid);
        if(removeEmployeeStatus === 200){
            alert(removeEmployeeMessage);
        }else{
            alert("Failed to remove employee");
        }
        getEmpData();
    }
    
    const columns = [
        { name: 'Employee ID',selector: (row:any) => row.empid, sortable: true },
        { name: 'Employee Name', selector: (row:any) => row.emp_name, sortable: true },
        { name: 'Employee Mail ID', selector: (row:any) => row.emp_mailid, sortable: true },
        { name: 'Employee Contact', selector: (row:any) => row.emp_contact, sortable: true },
        { name: 'Employee status', selector: (row:any) => row.emp_status, sortable: true },
        { name: 'Employee Salary', selector: (row:any) => row.salary, sortable: true },
        {
            name: "Action",
            cell: (row:any) => (
                <>
                    <div className="flex-row gap-8">
                        <button onClick={() => {navigate(`/update/${row?.empid}`)}}><FaEdit size={20}/></button>
                        <button onClick={() => {handleDelete(row)}}><IoTrashBin size={20}/></button>
                    </div>
                </>
            ),
            width: "100px",
        }
    ];
  return (
    <>
      <div className="p-[100px] h-screen w-full bg-cyan-900">
        <button onClick={() => {navigate(`/add`)}} className="bg-amber-50 mb-[10px]">
            Add Employee
        </button>
        <DataTable
            columns={columns}
            progressPending={loading || removeEmployeeLoading}
            data={data} 
            pagination
        />
      </div>
    </>
  )
}

export default Dashboard;