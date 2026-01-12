import Header from "../component/Header.js";
import Footer from "../component/Footer.js";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config.js";
import { useEffect } from "react";
import "./Tasks.css";
export default function Tasks() {
  const [user, loading, error] = useAuthState(auth);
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
                <button className="mt">
                  Add task <i className="fa-solid fa-plus"></i>
                </button>
              </section>
              {/* all tasks */}
              <section className="all-task">
                <article dir="auto" className="one-task">
                  <h2>New Task</h2>
                  <ul>
                    <li>Sub task 1</li>
                    <li>Sub task 2</li>
                  </ul>
                  <p className="time">a day ago</p>
                </article>
                  <article dir="auto" className="one-task">
                  <h2>تاسك جديدة</h2>
                  <ul>
                    <li>تاسك 1</li>
                    <li>تاسك 2</li>
                  </ul>
                  <p className="time">قبل يوم</p>
                </article>
                <article dir="auto" className="one-task">
                  <h2>New Task</h2>
                  <ul>
                    <li>Sub task 1</li>
                    <li>Sub task 2</li>
                  </ul>
                  <p className="time">a day ago</p>
                </article>
                  <article dir="auto" className="one-task">
                  <h2>New Task</h2>
                  <ul>
                    <li>Sub task 1</li>
                    <li>Sub task 2</li>
                  </ul>
                  <p className="time">a day ago</p>
                </article>
                <article dir="auto" className="one-task">
                  <h2>New Task</h2>
                  <ul>
                    <li>Sub task 1</li>
                    <li>Sub task 2</li>
                  </ul>
                  <p className="time">a day ago</p>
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
