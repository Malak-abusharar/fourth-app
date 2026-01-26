import { useDocument } from "react-firebase-hooks/firestore";
import {  deleteField, doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/Config.js";
import Footer from "component/Footer.js";
import Header from "component/Header.js";
export default function TitleSection({user, id, titleInput}) {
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

        if(value){
  return (
  <section className="title center">
          <h1>
            <input
            onChange={ async (eo) => {
              titleInput(eo)
            }
            }
              defaultValue={value.data().titleTask}
              className="title-input center"
              type="text"
            />
            <i className="fas fa-edit"></i>
          </h1>
          <button onClick={ async () => {
            console.log("delete waiting");
            await updateDoc(doc(db, user.uid, id), {
titleTask: deleteField()
});
  console.log("delete done");
          }
          }
           className="delete">Delete Title</button>
        </section>
  )
  }
}
