import {useState,useEffect} from "react"
import axios from "axios"
import {Table} from "react-bootstrap"
const Post = ()=>{
const [post,setPost]=useState([]);
async function fetchData(){
const response= await axios.get("https://jsonplaceholder.typicode.com/posts");
setPost(response.data);
    }
useEffect (()=>{
  fetchData();
},[])
return(
    <Table responsive bordered striped hover>
<thead>
    <tr>
        <th>userId</th>
        <th>id</th>
        <th>Title</th>
        <th>Body</th>
    </tr>
</thead>
<tbody>
 {post.map((post,key)=>{
return(
    <tr key={key}>
        <td>{key+1}</td>
        <td>{post.id}</td>
        <td>{post.title}</td>
        <td>{post.body}</td>
    </tr>
)})}    
</tbody>
    </Table>
)
} 
export default Post