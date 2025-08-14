import {Card, CardBody, CardHeader, Row, Col} from "react-bootstrap"
import { useState,useEffect } from "react"
import axios from "axios"


const Posts = ()=> {
const [posts,setPosts]=useState([]);
async function fetchdata(){
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
    setPosts(response.data);
}
useEffect(()=>{
    fetchdata();
},[])

return(
    <div className="container mb-3">
        <Row className="g-4">
   {posts.map((post)=>{
        return( 
            <Col key={post.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
      <Card className="h-100" style={{border:'2px solid white', marginBottom:"24px"}} >
      
    <CardHeader style={{textAlign:"left"}}>
    <h5>{post.title}</h5>
        </CardHeader>
<CardBody style={{textAlign:"left"}}>
   <strong>user id:</strong>{post.userId}<br/>
   <strong>Id:</strong>{post.id}<br/>
   <strong>Body:</strong>{post.body}<br/>
</CardBody>
</Card>
</Col> 
)} )}
</Row>
</div>
)
    
}
export default Posts