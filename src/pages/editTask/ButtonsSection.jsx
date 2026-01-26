import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../../firebase/Config.js";
import Header from "component/Header.js";
import Footer from "component/Footer.js";
import { useNavigate } from "react-router-dom";
export default function ButtonsSection({user, id, deleteBTN}) {
    const [value, loading, error] = useCollection(collection(db, user.uid));
    let navigate = useNavigate();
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
   <section>
          <div>
            <button onClick={() => {
              deleteBTN();
            }
            }
            className="delete">Delete task</button>
          </div>
        </section>
  )
}
}
