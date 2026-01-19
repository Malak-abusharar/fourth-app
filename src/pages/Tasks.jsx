import Header from "../component/Header.js";
import Footer from "../component/Footer.js";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../firebase/Config.js";
import { useEffect } from "react";
import "./Tasks.css";
import { Link } from "react-router";
import Model from "shared/Model.jsx";
import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
export default function Tasks() {
  const [user, loading, error] = useAuthState(auth);
const [array, setArray] = useState([]);
const [subTask, setSubTask] = useState("");
const [title, setTitle] = useState("");
const addBTN = () => {
  array.push(subTask)
  console.log(array)
  setSubTask("")
}

  let navigate = useNavigate();
  useEffect(() => {
    if (!user && !loading) {
      navigate("/");
    }
    if (user) {
      if (!user.emailVerified) {
        navigate("/");
      }
    }
  });
  const [showModel, setShowModel] = useState(false);
  const closeModel = () => {
    setShowModel(false);
  };
  if (loading) {
    return (
      <div>
        <Header />
        <main>
          <p>loading...</p>
        </main>
        <Footer />
      </div>
    );
  }
  if (error) {
    return (
      <div>
        <Header />
        <main>
          <p>Error: {error.message}</p>
        </main>
        <Footer />
      </div>
    );
  }
  if (user) {
    if (user.emailVerified) {
      return (
        <div>
          <Helmet>
            <title>Tasks Pges</title>
          </Helmet>
          <Header />
          <main className="task">
            <section className="layout">
              {/* filted data */}
              <section className="btn flex">
                <select id="options">
                  <option value="">All Tasks</option>
                  <option value="">Completed</option>
                  <option value="">Not Completed</option>
                </select>
                <button>Newest first</button>
                <button>Oldest fist</button>
                <button
                  className="mt"
                  onClick={() => {
                    setShowModel(true);
                  }}
                >
                  Add task <i className="fas fa-plus"></i>
                </button>
                {showModel && (
                  <Model closeModel={closeModel}>
                    <div className="task-model">
                      <input
                        onChange={(eo) => {
                       setTitle(eo.target.value)
                        }}
                        required
                        placeholder="task :"
                        type="text"
                        value={title}
                      />
                      <div className="sub-task">
                        <input
                          onChange={(eo) => {
                            setSubTask(eo.target.value)
                          }}
                          placeholder="sub task :"
                          type="text"
                          value={subTask}
                        />
                        <button
                          onClick={(eo) => {
                            eo.preventDefault();
                            addBTN()
                          }}
                        >
                          add
                        </button>
                      </div>
                      {array.map((item) => (
                        <li key={item}>{item}</li>
                      )
                      )}
                      <button
                        onClick={ async (eo) => {
                          eo.preventDefault();
                          console.log("waiting")
                          const idTask = new Date().getTime();
                          await setDoc(doc(db, user.uid, `${idTask}`), {
            id: idTask,
            titleTask: title,
            details: array,
});
console.log("done")
setArray([])
setTitle("")
                        }}
                      >
                        Submit
                      </button>
                    </div>
                  </Model>
                )}
              </section>
              {/* all tasks */}
              <section className="all-task">
                <article dir="auto" className="one-task">
                  <Link to="/edit-task">
                    <h2>New Task</h2>
                    <ul>
                      <li>Sub task 1</li>
                      <li>Sub task 2</li>
                    </ul>
                    <p className="time">a day ago</p>
                  </Link>
                </article>
              </section>
            </section>
          </main>
          <Footer />
        </div>
      );
    }
  }
}
