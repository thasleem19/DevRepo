
import './App.css';
import React, { useState ,useEffect} from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useDispatch,useSelector } from 'react-redux';
import { addEmployeedata,fetchdatafromdb,deteletedatafromdb} from './Slices/EmplistSlicer';

function Employeecrud() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(fetchdatafromdb())
  },[dispatch])
  const { Employeelist, loading, error } = useSelector(
        (state) => state.tsnm
    );
  const handleSubmit = async (e) => {
    e.preventDefault();

    const employeedata = {
      title,
      description
    };

    try {
      await dispatch(addEmployeedata(employeedata)).unwrap();

      setTitle('');
      setDescription('');
    } catch (error) {
      console.log(error);
    }
  };


// DELETE STUDENT
    const handleDelete = (id) => {
      console.log(id)
        dispatch(deteletedatafromdb(id));
    };
  return (
    <div className="container-fluid task-page">
      <div className="row justify-content-center align-items-center min-vh-100">

        <div className="col-12 col-md-8 col-lg-5">

          <div className="card task-card border-0">

            <div className="card-header task-header text-center border-0">
              <div className="task-icon">
                <i className="bi bi-clipboard-check"></i>
              </div>

              <h3 className="fw-bold mt-3 mb-2">
                Create New Task
              </h3>

              <p className="mb-0">
                Add your task details below
              </p>
            </div>

            <div className="card-body p-4 p-md-5">

              <form onSubmit={handleSubmit}>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Task Title
                  </label>

                  <input
                    type="text"
                    className="form-control custom-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter your task title"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Description
                  </label>

                  <textarea
                    className="form-control custom-input"
                    rows="5"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Write your task description..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 submit-btn"
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Create Task
                </button>

              </form>

            </div>

            <div className="card-footer bg-white border-0 p-4">

  <h5 className="fw-bold mb-3 text-dark">
    <i className="bi bi-list-task me-2 text-primary"></i>
    Task List
  </h5>

  <div className="table-responsive">
    <table className="table table-hover table-bordered align-middle">

      <thead className="table-light">
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Description</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {Employeelist.map((data,index)=>{
     
         return ( <tr key={data.id}>
          <td>{index + 1}</td>
          <td>{data.title}</td>
          <td>{data.description}</td>
          <td className="text-nowrap">
            <button className="btn btn-sm btn-outline-primary me-2">
              Edit
            </button>
            <button className="btn btn-sm btn-outline-danger" onClick={()=>handleDelete(data._id)}>
              Delete
            </button>
          </td>
        </tr>
         );
})}
      

       

      </tbody>

    </table>
  </div>

</div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Employeecrud;
