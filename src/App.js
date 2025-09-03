 import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css'; 
import { Container, Row, Col, Button, Navbar, Nav, Table, Toast } from 'react-bootstrap';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function App() {
   let [formData,setformData]=useState({
      Uname:'',
      Uemail:'',
      Uphone:'',
      Umessage:'',
      index:'',
   })

   let[userData,setuserData]=useState([])

   let getValue=(e)=>{
      let oldData={...formData}
      let inputName=e.target.name;
      let inputValue=e.target.value;
      oldData[inputName]=inputValue;
      setformData(oldData)
   }
 let handleSubmit = (event) => {
  event.preventDefault();

  let currentUserformData = {
    Uname: formData.Uname,
    Uemail: formData.Uemail,
    Uphone: formData.Uphone,
    Umessage: formData.Umessage,
  };

  // ✅ define once, and when editing ignore the row being edited
  const editIndex = formData.index === "" ? -1 : Number(formData.index);
  const checkFilterUser = userData.filter(
    (v, i) =>
      (v.Uemail === formData.Uemail || v.Uphone === formData.Uphone) &&
      (editIndex === -1 || i !== editIndex)
  );

  if (formData.index === "") {
    // ADD
    if (checkFilterUser.length === 1) {
      toast.error("Email or Phone already exists");
    } else {
      let olduserData = [...userData, currentUserformData];
      setuserData(olduserData);
      console.log(olduserData);

      setformData({
        Uname: "",
        Uemail: "",
        Uphone: "",
        Umessage: "",
        index: "",
      });
    }
  } else {
    // EDIT
    let oldData = userData;

    // ❌ remove the inner "let checkFilterUser = ..." (we already defined it above)

    if (checkFilterUser.length === 0) {
      oldData[editIndex]["Uname"] = formData.Uname;
      oldData[editIndex]["Uemail"] = formData.Uemail;
      oldData[editIndex]["Uphone"] = formData.Uphone;
      oldData[editIndex]["Umessage"] = formData.Umessage;
      setuserData(oldData);
      setformData({
        Uname: "",
        Uemail: "",
        Uphone: "",
        Umessage: "",
        index: "",
      });
    } else {
      toast.error("Email or phone already exists");
    }
  }
};

let deleteRow=(indexNumber)=>{

    let filterDataafterDelete = userData.filter((v,i)=> i !==indexNumber);
       toast.success("Data Deleted Successfully");
      setuserData(filterDataafterDelete);
}

let editRow=(indexNumber)=>{
   let editData = userData.filter((v,i)=>i===indexNumber)[0];
   console.log(editData)
    editData['index']=indexNumber;
    console.log(editData)
    setformData(editData);
}


  return (
    <div className="App">
      <Container fluid>
          <ToastContainer />
         <Container>
            <Row>
               <Col className='text-center py-5'>
                  <h1>Enquiry Now</h1>
               </Col>
            </Row>
            <Row>
               <Col lg={5}>
                  <form onSubmit={handleSubmit}>
                     <div className='pb-3'>
                        <label className='form-label'>Name</label>
                        <input type='text' name='Uname' onChange={getValue} value={formData.Uname} className='form-control'/>
                     </div>
                     <div className='pb-3'>
                        <label className='form-label'>Email</label>
                        <input type='text' name='Uemail' onChange={getValue} value={formData.Uemail} className='form-control'/>
                     </div>
                     <div className='pb-3'>
                        <label className='form-label'>Phone</label>
                        <input type='text' name='Uphone' onChange={getValue} value={formData.Uphone} className='form-control'/>
                     </div>
                     <div className='pb-3'>
                        <label className='form-label'>Message</label>
                        <textarea name='Umessage' onChange={getValue} value={formData.Umessage} rows='3' className='form-control'/>
                     </div>
                     <button className='btn btn-primary'>
                        {formData.index !=="" ? "Update" :"save"}
                     </button>
                  </form>
               </Col>
               <Col lg={7}>
               <Table striped bordered hover>
       <thead>
  <tr>
    <th>Id</th>
    <th>Name</th>
    <th>Email</th>
    <th>Phone</th>      {/* <-- added */}
    <th>Message</th>
    <th>action</th>
  </tr>
</thead>

      
      <tbody>
          {userData.length> 0
          
          ? 

          userData.map((obj,i)=>{
            return(
               <tr key={i}>
          <td>{i+1}</td>
          <td>{obj.Uname}</td>
          <td>{obj.Uemail}</td>
          <td>{obj.Uphone}</td>
          <td>{obj.Umessage}</td>
          <td>
            <button onClick={()=>deleteRow(i)}>Delete</button>
            <button onClick={()=>editRow(i)}>Update</button>


          </td>
        </tr>
            )
          })
            
        :
        <tr>
         <td colSpan={6}>Not Data Found</td>
        </tr>
      }
        
        </tbody>
        </Table>
               </Col>
            </Row>
         </Container>
      </Container>
    </div>
  );
}

export default App;
