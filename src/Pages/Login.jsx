import { Button, Form, Input, notification, Select } from 'antd';
import { signInWithEmailAndPassword } from 'firebase/auth';
import React from 'react'
import { auth, db } from '../../config/firebase';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';

const Login = () => {
  
  const [api, contextHolder] = notification.useNotification();
  const navigate = useNavigate ();
  const {setUser} =useContext (AuthContext)

  const onFinish = async (values) => {
  try {
    const res = await signInWithEmailAndPassword (auth, values.email, values.password)
    const user = res.user;

     const userDoc = await getDoc(doc(db, 'users', user.uid));

        if (userDoc.exists()) {

        const userData = userDoc.data();
        console.log('User data from Firestore:', userData);
       
    setUser (userData);
    
    api.success ({
          message: `Welcome, ${userData.name}!`,
          description: `You are logged in as a ${userData.role}.`,
          placement: 'topRight',
    })

    if (userData.role === 'Patient'){
      navigate ("/Patientdashboard")
    }
    else if (userData.role === 'Physiotherapist'){
      navigate ("/Physiodashboard")
    }
    else {
      navigate ("/")
    }
    
  } }
  
    catch (error) {
      console.log (error);
      api.error ({
        message: 'Login Failed',
        description: error.message,
        placement: 'topRight'
      })

    }
};

  return (
   <div className="bg-[#DEE8DE] h-screen flex justify-center items-center py-10">
  {contextHolder}

  <div className="relative w-[480px] rounded-4xl overflow-hidden bg-gradient-to-br from-[#021d1d] via-[#083536] to-[#03191a] shadow-2xl">

    {/* Glow */}
    <div className="absolute -top-40 -right-32 w-[700px] h-[700px] rounded-full bg-cyan-300/10 blur-[90px]" />

    {/* Smoke */}
    <div className="absolute top-10 left-16 w-80 h-80 rounded-full bg-cyan-300/10 blur-[80px]" />
    <div className="absolute bottom-0 right-36 w-96 h-96 rounded-full bg-emerald-300/10 blur-[90px]" />
    <div className="absolute top-20 right-10 w-60 h-60 rounded-full bg-teal-300/10 blur-[70px]" />

    <div className="relative z-10 px-10 py-12">
      <Form
        name="login"
        onFinish={onFinish}
        layout="vertical"
      >
        <h2 className="text-4xl font-bold text-center text-white mb-7">
          Login
        </h2>

        <Form.Item
          label={<span className="text-gray-200 font-medium">Email</span>}
          name="email"
          rules={[
            { required: true, message: "Please input your email!" },
            { type: "email", message: "Please enter a valid email!" },
          ]} >
          <Input
            size="large"
            className="!bg-white/10 !border-white/20 !text-white placeholder:!text-gray-400"
            placeholder="Enter your email"
          />
        </Form.Item>

        <Form.Item
          label={<span className="text-gray-200 font-medium">Password</span>}
          name="password"
          rules={[
            { required: true, message: "Please input your password!" },
          ]}
        >
          <Input.Password
            size="large"
            className="!bg-white/10 !border-white/20 !text-white"
            placeholder="Enter your password"
          />
        </Form.Item>

        <Form.Item className="mt-8 mb-5">
          <Button
            type="primary"
            htmlType="submit"
            className="w-full !mt-2 !h-11 !rounded-xl !bg-[#33A9B1]  hover:!bg-[#218289]  !border-none !font-semibold"
          >
            Login
          </Button>
        </Form.Item>

        <p className="text-center text-gray-300">
          Don't Have an Account?
          <Link
            to="/register"
            className="!text-cyan-300 font-semibold pl-2 hover:text-cyan-200"
          >
            Sign Up Now
          </Link>
        </p>
      </Form>
    </div>
  </div>
</div>
  )
}

export default Login;
