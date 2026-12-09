
import React, { useState } from 'react'
import { Button, Form, Input } from "antd";
import axios from 'axios'
import { Toaster } from "react-hot-toast";
import slugify from 'react-slugify';

const CreateProduct = () => {
  const [slug, setSlug] = useState("")
  const [image, setImage] = useState([])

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

  const handleImage = (e) => {
    setImage(Array.from(e.target.files));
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
        rules={[{ required: true, message: "Please input your Product Name!" }]}
      >
        <Input onChange={(e) => setSlug(e.target.value)} />
      </Form.Item>

      <Form.Item
        label="Product Description"
        name="productdescription"
        rules={[{ required: true, message: "Please input your Product Description!" }]}
      >
        <Input />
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

      <label className='ml-36 mr-10' htmlFor="">
        Slug:
        <input
          className='ml-6 mb-5 border border-black/30 py-1 px-4 rounded-md inline'
          defaultValue={slugify(slug)}
          type="text"
          disabled
        />
      </label>

      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Create
        </Button>
      </Form.Item>

      <Toaster position="bottom-center" />

    </Form>
  )
}

export default CreateProduct
