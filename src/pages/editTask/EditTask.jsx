import "./EditTask.css";
import Header from "../../component/Header";
import Footer from "../../component/Footer";
import { Helmet } from "react-helmet-async";
import { auth, db } from "../../firebase/Config.js";
import { useAuthState } from "react-firebase-hooks/auth";
import TitleSection from "./TitleSection";
import SubTaskSection from "./SubTaskSection";
import ButtonsSection from "./ButtonsSection";
import { useNavigate, useParams } from "react-router-dom";
import { arrayRemove, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { useState } from "react";
const EditTask = () => {
  const [user, loading, error] = useAuthState(auth);
  let { stringId } = useParams();
  // Title Section
  const titleInput = async (eo) => {
    await updateDoc(doc(db, user.uid, stringId), {
      titleTask: eo.target.value,
    });
  };
  // SubTask Section
  const trashIcon = async (item) => {
    await updateDoc(doc(db, user.uid, stringId), {
details: arrayRemove(item),
});

  };
  const completedCheckBox = async (eo) => {
      // console.log(eo.target);
                // console.log(eo.target.value)
                // console.log(eo.target.type)
                console.log(eo.target.checked);
                if (eo.target.checked) {
                  await updateDoc(doc(db, user.uid, stringId), {
                    completed: true,
                  });
                } else {
                  await updateDoc(doc(db, user.uid, stringId), {
                    completed: false,
                  });
                }
  };
  let navigate = useNavigate();
  const [showData, setShowData] = useState(false);
  // BTNS Section
  const deleteBTN = async () => {
            setShowData(true);
    await deleteDoc(doc(db, user.uid, stringId ));
            navigate("/Tasks",{replace: true });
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
    return (
      <div>
        <Helmet>
          <title>Edit Task Pges</title>
        </Helmet>
        <Header />
    {showData? (<main><p>loading</p></main>) : (  <div className="edit-task">
          {/* title  */}
          <TitleSection user={user} id={stringId} titleInput={titleInput} />
          {/* sub task */}
          <SubTaskSection user={user} id={stringId} completedCheckBox={completedCheckBox} trashIcon={trashIcon} />
          {/* buttons */}
          <ButtonsSection user={user} id={stringId} deleteBTN={deleteBTN} />
        </div>)}
        <Footer />
      </div>
    );
  }
};

export default EditTask;
