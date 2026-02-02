import { Link } from "react-router-dom";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection, limit, orderBy, query } from "firebase/firestore";
import { db } from "../../firebase/Config.js";
import Header from "component/Header.js";
import Footer from "component/Footer.js";
import Moment from "react-moment";
export default function AllTaskSection({user}) {
// const [value, loading, error] = useCollection(collection(db, user.uid));
  const [value, loading, error] = useCollection(
  query(collection(db, user.uid),orderBy("id","desc"))
  );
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
  if(value){
  return (
<div>
        <section className="btn flex">
                  <select id="options">
                    <option value="">All Tasks</option>
                    <option value="">Completed</option>
                    <option value="">Not Completed</option>
                  </select>
                  <button>Newest first</button>
                  <button>Oldest fist</button>
                  
                </section>
    <section className="all-task">
      {value.docs.length === 0 && 
      <h1>Congratuations! You have completed your task</h1>}
      {value.docs.map((item) => {
        return(
  <article key={item.id} dir="auto" className="one-task">
                      <Link className="task-link" to={`/edit-task/${item.data().id}`}>
                        <h2>{item.data().titleTask}</h2>
                        <ul>
                          {item.data().details.map((item, index) => {
                              if(index <2){
                            return(
                                 <li key={index}>{item}</li>
                            )
                            }
                          }
                          )}
                        </ul>
                        <p className="time"><Moment fromNow date={item.data().id} /></p>
                      </Link>
                    </article>
        )
      }
      )}
                  </section>
</div>
  )
}
}
