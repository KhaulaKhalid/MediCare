import React from 'react'
import { Button, Form, Input, notification, Select } from 'antd'
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../../config/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { Option } from 'antd/es/mentions';

const Register = () => {

    const [api, contextHolder] = notification.useNotification();
    const navigate = useNavigate ();


     const onFinish = async (values) => {
     console.log('Success:', values);
     try {
        const res = await createUserWithEmailAndPassword(auth, values.email, values.password)
        
        const newUserId = res.user.uid;

        await setDoc (doc(db, "users", newUserId), {
            name: values.name,
            email: values.email,
            role: values.role,
            uid: newUserId,
        })

           api.success({
            title: `Account Created`,
            description: `Your ${values.role} account was created successfully!`,
            placement: 'topRight'
           })

           setTimeout (() => {
            navigate ("/login")
           }, 1500 );
     }

        catch (error) {
            console.log (error);
            api.error ({
             title: `Error in Account Creation`,
            description: error.message || 'Please try again later!',
            placement: 'topRight', })
        }      
    };

  return (
    <div className='bg-[#DEE8DE] h-screen flex justify-center items-center py-10'>

        {/* ----Form---- */}

      {contextHolder}

       <div className='relative w-120 h-150 rounded-4xl overflow-hidden bg-gradient-to-br from-[#021d1d] via-[#083536] to-[#03191a]'>
              
              {/*----------Glow-----  */}
              <div className='absolute -mt-40 -right-32 w-[700px] h-[700px] rounded full bg-cyan-300/10 blur-[90px]' />

              {/* -----smoke----- */}
              
              <div className='absolute mt-10 ml-20 w-80 h-80 rounded-full bg-cyan-300/10 blur-[80px]' />
              <div className="absolute bottom-0 right-40 w-96 h-96 rounded-full bg-emerald-300/10 blur-[90px]" />
               <div className="absolute top-20 right-10 w-60 h-60 rounded-full bg-teal-300/10 blur-[70px]" />

               
               <div className='relative z-10 px-10 py-12'>
       
       <h2 className='text-4xl font-bold text-center text-white mb-6' > Create Account </h2>

        <Form
    name="register"
    onFinish={onFinish}
    layout= "vertical"
  >
    
    <Form.Item
      label={<span className="text-gray-200 font-medium">Name</span>}
      name="name"
      rules={[{ required: true, message: 'Please input your username!' }]}
    >
      <Input placeholder= "Enter your Name"  
      className="!bg-white/10 !border-white/20 !text-white placeholder:!text-gray-400"/>
    </Form.Item>


      <Form.Item
            label={<span className="text-gray-200 font-medium">Email</span>}
            name="email"
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Please enter a valid email!' }
            ]}
          >
            <Input  placeholder= "Enter your Email" 
            className="!bg-white/10 !border-white/20 !text-white placeholder:!text-gray-400" ></Input>
          </Form.Item>


    <Form.Item
      label={<span className="text-gray-200 font-medium"> Password </span>}
      name="password"
      rules={[{ required: true, message: 'Please input your password!' }]}
    >
      <Input.Password  placeholder= "Enter your Password" className="!bg-white/10 !border-white/20 !text-white placeholder:!text-gray-400"  />
    </Form.Item>

      
        <Form.Item
            label={<span className="text-gray-200 font-medium"> Role </span>}
            name="role"
            rules={[{ required: true, message: 'Please select a role!' }]}
          >
            <Select placeholder="Select your role" className="!bg-white/10 !border-white/20 !text-white placeholder:!text-gray-400">
              <Option value="Physiotherapist"> Physiotherapist </Option>
              <Option value="Patient"> Patient </Option>
            </Select>
          </Form.Item>


    <Form.Item label={null}>
      <Button type="primary" htmlType="submit" className="w-full !mt-2 !h-11 !rounded-xl !bg-[#33A9B1]  hover:!bg-[#218289]  !border-none !font-semibold" >
        Register
      </Button>
    </Form.Item>
  </Form>

    <p className="text-center text-gray-300"> Already Have an Account? <Link to= "/Login"  className="!text-cyan-300 !pl-2 font-semibold hover:text-cyan-200" > 
    SignIn Now </Link>  </p>

     </div>


             </div>


    
      
    </div>
  )
}

export default Register
