import { useDocument } from "react-firebase-hooks/firestore";
import { doc} from "firebase/firestore";
import { db } from "../../firebase/Config.js";
import Footer from "component/Footer.js";
import Header from "component/Header.js";
import { useRef } from "react";
export default function TitleSection({user, id, titleInput}) {
    const [value, loading, error] = useDocument(doc(db, user.uid, id));
      const inputElement = useRef(null);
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
            style={{textDecoration:value.data().completed? "line-through red wavy" : null}}
            ref={inputElement}
            onChange={ async (eo) => {
              titleInput(eo)
            }
            }
              defaultValue={value.data().titleTask}
              className="title-input center"
              type="text"
            />
            <i onClick={() => {
              inputElement.current.focus()
            }
            }
             className="fas fa-edit"></i>
          </h1>
        </section>
  )
  }
}
