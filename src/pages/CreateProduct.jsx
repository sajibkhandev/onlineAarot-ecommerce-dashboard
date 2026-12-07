
import React, { useState } from 'react'
import { Button, Checkbox, Form, Input } from "antd";
import axios from 'axios'
import toast, { Toaster } from "react-hot-toast";
import { useSelector } from 'react-redux'
import slugify from 'react-slugify';

const CreateProduct = () => {
  const [slug,setSlug]=useState("")
  const [image,setImage]=useState("")
  
  
   const onFinish = async (values) => {
   
    
    
    
    let data = await axios.post("http://localhost:3000/api/v1/product/createproduct", {
      name:values.productname,
      descripation:values.productdescription,
      image:image,
      regulerprice:values.regularprice,
      saleprice:values.saleprice,
      slug:slug,

    },
    {
      headers:{
        "Content-Type":"multipart/form-data"
      }
    }
  )
    if (data.data.success == "Product Created") {
     alert("Product Created")
    } else if (data.data.error == "Product Existed") {
      alert("Product Existed")

    }
    console.log(data.data);

  }

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  const handleImage=(e)=>{
    setImage(e.target.files[0]);
    
  }
  return (
    <Form
     
      name="basic"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >
     


      <Form.Item
        label="Product Name"
        name="productname"
        rules={[{ required: true, message: "Please input your Product Name!" }]}>
        <Input onChange={(e)=>setSlug(e.target.value)}/>
      </Form.Item>

      <Form.Item
        label="Product Description"
        name="productdescription"
        rules={[{ required: true, message: "Please input your Product Description!" }]}>
        <Input />
      </Form.Item>
      <Form.Item
        label="Image"
        name="image"
        rules={[{ required: true, message: "Please input your Product Image!" }]}>
        <Input onChange={handleImage} type="file"/>
      </Form.Item>

      <Form.Item
        label="Regular Price"
        name="regularprice"
        rules={[{ required: true, message: "Please input your Regular Price!" }]}>
        <Input />
      </Form.Item>

      <Form.Item
        label="Sale Price"
        name="saleprice"
        rules={[{ required: true, message: "Please input your Sale Price!" }]}>
        <Input />
      </Form.Item>
      <label className=' ml-36 mr-10' htmlFor="">Slug: 
      <input className='ml-6 mb-5 border border-black/30 py-1 px-4 rounded-md inline' defaultValue={slugify(slug)} type="text" disabled />

      </label>



      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Create
        </Button>
      </Form.Item>
      <Toaster
        position="bottom-center"
        reverseOrder={false}
        gutter={8}
        containerClassName=""
        containerStyle={{}}
        toasterId="default"
        toastOptions={{
          // Define default options
          className: '',
          duration: 5000,
          removeDelay: 1000,
          style: {
            background: '#363636',
            color: '#fff',
          },

          // Default options for specific types
          success: {
            duration: 3000,
            iconTheme: {
              primary: 'green',
              secondary: 'black',
            },
          },
        }}
      />

    </Form>
  )
}

export default CreateProduct