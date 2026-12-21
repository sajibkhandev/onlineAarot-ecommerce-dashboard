
import React, { useEffect, useState } from 'react'
import { Button, Form, Input,Select } from "antd";
import axios from 'axios'
import { Toaster } from "react-hot-toast";
import slugify from 'react-slugify';

const CreateVarient = () => {
  const [slug, setSlug] = useState("")
  const [image, setImage] = useState([])
  const [alldata, setAllData] = useState([])

  const onFinish = async (values) => {

    const formData = new FormData();

    formData.append("name", values.productname);
    formData.append("descripation", values.productdescription);
    formData.append("regulerprice", values.regularprice);
    formData.append("saleprice", values.saleprice);
    formData.append("slug", slugify(slug));

    image.forEach((img) => {
      formData.append("image", img);
    });

    let data = await axios.post(
      "http://localhost:3000/api/v1/product/createproduct",
      formData
    );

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
  const onChange = value => {
  console.log(`selected ${value}`);
};
const onSearch = value => {
  console.log('search:', value);
};

  const handleImage = (e) => {
    setImage(Array.from(e.target.files));
  }

  useEffect(()=>{
 async function allproduct(){
    let data=await axios.get("http://localhost:3000/api/v1/product/viewproduct")
    let arr=[]
    data.data.map(item=>{
      arr.push(
         {
        value: item._id,
        label: item.name,
      },
       
      )
    })
    setAllData(arr)


    
  }
  allproduct()

},[])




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
    <label className='ml-24 ' htmlFor="">
      Product Name: 
        <Select
        className='ml-3! my-4! w-[66%]'
    showSearch={{ optionFilterProp: 'label', onSearch }}
    placeholder="Select a person"
    onChange={onChange}
    options={alldata}
  />
    </label>

      <Form.Item
        label="Variant Name"
        name="variantname"
        rules={[{ required: true, message: "Please input your Product Name!" }]}
      >
        <Input onChange={(e) => setSlug(e.target.value)} />
      </Form.Item>

     

      <Form.Item
        label="Image"
        name="image"
        rules={[{ required: true, message: "Please input your Product Image!" }]}
      >
        <Input
          multiple
          accept="image/*"
          onChange={handleImage}
          type="file"
        />
      </Form.Item>

      <Form.Item
        label="Regular Price"
        name="regularprice"
        rules={[{ required: true, message: "Please input your Regular Price!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Sale Price"
        name="saleprice"
        rules={[{ required: true, message: "Please input your Sale Price!" }]}
      >
        <Input />
      </Form.Item>

     

      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Create
        </Button>
      </Form.Item>

      <Toaster position="bottom-center" />

    </Form>
  )
}

export default CreateVarient
