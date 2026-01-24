import { useDocument } from "react-firebase-hooks/firestore";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/Config.js";
import Footer from "component/Footer.js";
import Header from "component/Header.js";
import Moment from "react-moment";
export default function SubTaskSection({ user, id, completedCheckBox, trashIcon }) {
  const [value, loading, error] = useDocument(doc(db, user.uid, id));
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
      </section>
    );
  }
}
