import logo from './logo.svg';
import './App.css';




import { Routes, Route } from "react-router-dom"

// practice
import Navbar from "./Navbar.js"
import TodoSingle from "./Todofiles-1/TodoSingle.js"
import TodoDouble from './Todofiles-1/TodoDouble.js';
import Form from './FormTodo-2/Form.js';
import FormInputSplit from './ComponentFormSplit-3/FormInputSplit.js';
import FormRedux from './ReduxTodo-4.js/FormRedux.js';
import FormModal from './ModalComponent-5/Form.js'
import RoutingTable from './RoutingModal.js-6/RoutingModalTable.js';
import RoutingForm from './RoutingModal.js-6/RoutingForm.js';

function App() {
  return (
    <>


      <Navbar />

      {/* <RoutingForm /> */}


      <Routes>
        <Route path="/tod" element={< TodoSingle />} />
        <Route path="/dob" element={< TodoDouble />} />
        <Route path="/form" element={<Form />} />
        <Route path="/comp" element={<FormInputSplit />} />
        <Route path="/redux" element={<FormRedux />} />
        <Route path="/modal" element={<FormModal />} />
        <Route path="/routingmodal" element={<RoutingTable />} />
        <Route path="/routingForm" element={<RoutingForm />} />
      </Routes>


      {/* <FormInput /> */}
      {/* <FirstData />
      <Modals />
      <FormInput />

      <Table /> */}
    </>
  );
}


export default App;
