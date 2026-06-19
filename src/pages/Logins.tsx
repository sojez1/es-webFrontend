import { useState } from "react"
import MyTextInput from "../composants/MyTextInput";
import MyButtons from "../composants/MyButtons";
import { publicAxios } from "../axiosConfig.tsx/MyAxios";

type loginProps = {
  username:string,
  password:string,
  ecoleId: number
}

const loginUrl:string = "/authentifier/login";


export default function Logins() {

  const [loginData, setLoginData] = useState<loginProps>({
    username:"",
    password:"",
    ecoleId:0
  });

  
  const handleLoginDataChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
    const {name, value} = e.target;
    setLoginData((prev)=>({
      ...prev,
      [name]:name ==="ecoleId"?Number(value):value,
    }));
  }



  const onSubmitBtn = async (e: React.SubmitEvent)=>{
    e.preventDefault();
    try{
      const req = await publicAxios.post(loginUrl, loginData);
      console.log(req.data);
      localStorage.setItem("accessToken", req.data);
    } catch(error){
      {error && console.log(error)}
    }
  }

  return (
    <div>
        
        <div>
          <form onSubmit={onSubmitBtn}>
            <label> Welcome to EasySchool</label>
            <p>Veuillez vous connecter a votre compte</p>
            <MyTextInput required label="email" name="username" value={loginData.username} onValueChange={handleLoginDataChange}/>
            <MyTextInput required label="mot de passe" name="password" value={loginData.password} onValueChange={handleLoginDataChange}/>
            <MyTextInput required label="ecole ID" name="ecoleId" value={loginData.ecoleId} onValueChange={handleLoginDataChange}/>
            <MyButtons label="connexion" type="submit"/>
          </form>
        </div>
    </div>
  )
}
