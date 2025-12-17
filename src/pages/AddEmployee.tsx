import { useState } from 'react';
import { useAddEmployee } from '../store/AddEmployee';

const AddEmployee = () => {
  const { addEmployeeData, addEmployeeStatus, addEmployeeMessage, addEmployeeLoading, addEmployee }:any = useAddEmployee();
      
      const [formData, setFormData] = useState({
          name: "",
          email: "",
          contact: "",
          status: "",
          salary: "",
      });
  
    const handleChange = (e:any) => {
      const { name, value } = e.target;
      setFormData({
        ...formData,
        [name]: value,
      });
    };
  
    const handleSubmit = () => {
      addEmployee({
      emp_name: formData?.name,
      emp_mailid: formData?.email,
      emp_contact: formData.contact,
      emp_status: formData?.status,
      salary: formData?.salary
      });
      if(addEmployeeStatus === 200){
          alert(addEmployeeMessage);
      }else{
          alert("Failed to Add employee");
      }
    }
  
    return (
      <>
        <form onSubmit={handleSubmit} className="mx-[400px] my-[400px] bg-cyan-800 flex flex-col gap-4">
        <h2 className='text-center'>Add Employee</h2>
        <div>
          <label>Name:</label>
          <input className="ml-[10px] bg-white" type="text" name="name" value={formData.name} onChange={handleChange}/>
        </div>
        <div>
          <label>Email:</label>
          <input className="ml-[10px] bg-white" type="email" name="email" value={formData.email} onChange={handleChange}/>
        </div>
        <div>
          <label>Contact:</label>
          <input className="ml-[10px] bg-white" type="text" name="contact" value={formData.contact} onChange={handleChange}/>
        </div>
        <div>
          <label>Status:</label>
          <input className="ml-[10px] bg-white" type="text" name="status" value={formData.status} onChange={handleChange}/>
        </div>
        <div>
          <label>Salary:</label>
          <input className="ml-[10px] bg-white" type="text" name="salary" value={formData.salary} onChange={handleChange}/>
        </div>
        <button className="bg-red-500" type="submit">{addEmployeeLoading ? "Loading..." : "Register"}</button>
      </form>
      </>
    )
}
export default AddEmployee;
