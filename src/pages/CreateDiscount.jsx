import React, { useState } from 'react'
import { Button, Checkbox, Form, Input } from "antd";
import toast, { Toaster } from "react-hot-toast";
import { Select } from 'antd';
import axios from 'axios'

const CreateDiscount = () => {
  const [discounttype,setDiscountType]=useState("")
  const onFinish = async (values) => {
const data = await axios.post("http://localhost:3000/api/v1/product/creatediscount",{
     discountname:values.discountname,
     discountamount:values.discountamount,
     discounttype:discounttype,
     discountrange:values.discountrange
})

   console.log(data.data);

   
    

  }

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };



  const onChange = value => {
    setDiscountType(value);
  };
  const onSearch = value => {
    console.log(value);
  };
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
        label="Discount Name"
        name="discountname"
        rules={[{ required: true, message: "Please input your Discount Name!" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label="Discount Amount"
        name="discountamount"
        rules={[{ required: true, message: "Please input your Discount Amount!" }]}
      >
        <Input />
      </Form.Item>

     <label className='ml-25!' htmlFor="">Discount Type:
       <Select
       className='ml-3! mb-5! w-[66%]'
        showSearch={{ optionFilterProp: 'label', onSearch }}
        placeholder="Select a person"
        onChange={onChange}
        options={[
          {
            value: 'fixed',
            label: 'Fixed',
          },
          {
            value: 'percentage',
            label: 'Percentage',
          },
          {
            value: 'deliverycharge',
            label: 'Delivery Charge',
          },
        ]}
      />
     </label>

       <Form.Item
        label="Discount Range"
        name="discountrange"
        rules={[{ required: true, message: "Please input your Discount Range!" }]}
      >
        <Input />
      </Form.Item>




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

export default CreateDiscount