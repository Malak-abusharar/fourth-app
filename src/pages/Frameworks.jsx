import Header from "../component/Header.js";
import Footer from "../component/Footer.js";
import Content from "../component/Content.js";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config.js";
import { useEffect } from "react";
import { useState } from "react";
export default function Frameworks() {
  const [user, loading, error] = useAuthState(auth);
  const [array, setArray] = useState(["html","css","js"])
  let navigate = useNavigate();  
    useEffect(() => {
      if (!user && !loading) {
        navigate("/");
      }
      if(user){
          if(!user.emailVerified){
          navigate("/")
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
    if(user){
      if(user.emailVerified){
  return (
    <div>
      <Helmet>
        <title>Frameworks Pges</title>
      </Helmet>
      <Header />
      {/* <Content data="Framework" /> */}
  {array.map((item) => (
    <div  key={item}>
       <h1>{item}</h1>
    </div>
  )
  )}

{/* 
  <h1>html</h1>
  <h1>css</h1>
  <h1>js</h1> */}
      <Footer />
    </div>
  );
      }
      
    }

}
