import React, { useEffect, useState } from 'react'
import { Flex, Space, Table, Tag } from 'antd';
import axios from 'axios'

const ViewProduct = () => {
  let [alldata,setAllData]=useState([])

  const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Image',
    dataIndex: 'image',
    key: 'image',
    render: text => <img width="50px" src={text} alt=''/>,
  },
  {
    title: 'Regular Price',
    dataIndex: 'regularprice',
    key: 'regularprice',
  },
  {
    title: 'Sale Price',
    dataIndex: 'saleprice',
    key: 'saleprice',
  },
  {
    title: 'Slug',
    dataIndex: 'slug',
    key: 'slug',
  },
 
  {
    title: 'Action',
    key: 'action',
    render: (_, record) => (
      <Space size="medium">
        <a>Edit</a>
        <a>Delete</a>
      </Space>
    ),
  },
];

useEffect(()=>{
 async function allproduct(){
    let data=await axios.get("http://localhost:3000/api/v1/product/viewproduct")
    let arr=[]
    data.data.map(item=>{
      arr.push(
        {
         name: item.name,
         image: item.image[0],
         regularprice: item.regularprice,
         saleprice:item.saleprice,
         slug:item.slug
      
       }
      )
    })
    setAllData(arr)


    
  }
  allproduct()

},[])
  return (
   <Table columns={columns} dataSource={alldata} />
  )
}

export default ViewProduct