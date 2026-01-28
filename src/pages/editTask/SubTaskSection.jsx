import { useDocument } from "react-firebase-hooks/firestore";
import { arrayUnion, doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/Config.js";
import Footer from "component/Footer.js";
import Header from "component/Header.js";
import Moment from "react-moment";
import { useState } from "react";
export default function SubTaskSection({ user, id, completedCheckBox, trashIcon }) {
  const [value, loading, error] = useDocument(doc(db, user.uid, id));
  const [showAddTask, setShowAddTask] = useState(false);
    const [subTask, setSubTask] = useState("");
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
  if (value) {
    return (
      <section className="sub-task mtt">
        <div className="parent-time">
          <p className="time">
            Created: <Moment fromNow date={value.data().id} />
          </p>
          <div>
            <input
              onChange={async (eo) => {
                 completedCheckBox(eo)
              }}
              checked={value.data().completed}
              id="checkbox"
              type="checkbox"
            />
            <label htmlFor="checkbox">Completed </label>
          </div>
        </div>

        <ul>
          {value.data().details.map((item, index) => {
            return (
              <li key={index} className="card-task flex">
                <p> {item} </p>
                <i onClick={() => {
                  trashIcon(item);
                }
                } className="fas fa-trash"></i>
              </li>
            );
          })}
        </ul>
      {showAddTask &&    <form style={{flexDirection:"row"}}
       className="add-new-task">
          <input 
          value={subTask}
          onChange={(eo) => {
            setSubTask(eo.target.value);
          }
          }
            className="add-task" type="text"/>
          <button className="add"
          onClick={ async(eo) => {
            eo.preventDefault()
            console.log("waiting add");
            await updateDoc(doc(db, user.uid, id), {
details: arrayUnion(subTask),
});
console.log("add done");
setShowAddTask(false);
setSubTask("");
          }
          }
          >Add</button>
          <button className="cancle"
            onClick={(eo) => {
                eo.preventDefault()
              setShowAddTask(false);
              setSubTask("");
            }
            }>cancle</button>
        </form>}

      <div className="mt center">
            <button className="add-more-btn"
            onClick={() => {
              setShowAddTask(true);
            }
            }>
              Add more <i className="fas fa-plus"></i>
            </button>
      </div>

      </section>
    );
  }
}
